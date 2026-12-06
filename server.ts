import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/ai/feedback', async (req, res) => {
    try {
      const { subjectStats, weakTopics, overallAccuracy, totalSessions } = req.body ?? {};
      if (!Array.isArray(subjectStats) || !Array.isArray(weakTopics)) {
        res.status(400).json({ error: 'Invalid analytics payload for AI feedback.' });
        return;
      }

      const ai = getAIClient();
      const prompt = [
        'You are an experienced B.Tech Semester III engineering exam tutor for AKTU/university subjects:',
        'BCS301 Data Structure, BCS302 COA, BOE310 Digital Electronics, BCS303 DSTL, and BCC302 Python Programming.',
        'Analyze this student performance snapshot and generate an actionable, specific study coach report.',
        `Overall Accuracy: ${Number(overallAccuracy) || 0}% across ${Number(totalSessions) || 0} completed sessions.`,
        `Subject Breakdown: ${JSON.stringify(subjectStats).slice(0, 2500)}`,
        `Lowest-Accuracy Topics: ${JSON.stringify(weakTopics).slice(0, 2500)}`,
        'Return concise, concrete technical advice referencing specific formulas, diagrams, derivations, or coding patterns needed for long-answer university exams.',
      ].join('\n\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: '2-3 sentence executive diagnosis of current exam readiness.',
              },
              priorityWeakAreas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    subject: { type: Type.STRING },
                    unit: { type: Type.STRING },
                    topic: { type: Type.STRING },
                    diagnosis: { type: Type.STRING },
                    actionPlan: { type: Type.STRING },
                  },
                  required: ['subject', 'unit', 'topic', 'diagnosis', 'actionPlan'],
                },
              },
              studySchedule: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.STRING },
                    focus: { type: Type.STRING },
                    task: { type: Type.STRING },
                  },
                  required: ['day', 'focus', 'task'],
                },
              },
              examWritingTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['summary', 'priorityWeakAreas', 'studySchedule', 'examWritingTips'],
          },
        },
      });

      const rawText = response.text;
      if (!rawText) {
        res.status(502).json({ error: 'AI service returned an empty response.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to generate AI feedback right now.';
      console.error('[/api/ai/feedback] Error:', message);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/ai/grade-answer', async (req, res) => {
    try {
      const { examPrompt, modelSummary, rubricPoints, studentAnswer } = req.body ?? {};
      if (
        typeof examPrompt !== 'string' ||
        typeof studentAnswer !== 'string' ||
        studentAnswer.trim().length < 10
      ) {
        res.status(400).json({
          error: 'Please write at least a short paragraph (10+ characters) before requesting AI grading.',
        });
        return;
      }

      const ai = getAIClient();
      const prompt = [
        'You are grading a B.Tech Semester III long-answer university exam response on a 0–10 scale.',
        `Exam Question: ${examPrompt}`,
        `Model Summary: ${String(modelSummary ?? '')}`,
        `Key Rubric Points: ${JSON.stringify(Array.isArray(rubricPoints) ? rubricPoints : [])}`,
        `Student Answer: ${studentAnswer.slice(0, 3000)}`,
        'Score fairly out of 10, highlight what the student got right, list specific missing technical points/formulas/diagrams, and provide one model-quality paragraph showing how to strengthen the weakest part.',
      ].join('\n\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              scoreOutOf10: { type: Type.NUMBER },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              missingPoints: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              improvedParagraph: { type: Type.STRING },
            },
            required: ['scoreOutOf10', 'strengths', 'missingPoints', 'improvedParagraph'],
          },
        },
      });

      const rawText = response.text;
      if (!rawText) {
        res.status(502).json({ error: 'AI grader returned an empty response.' });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to grade answer with AI right now.';
      console.error('[/api/ai/grade-answer] Error:', message);
      res.status(500).json({ error: message });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Sem3 ExamPrep Studio listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
