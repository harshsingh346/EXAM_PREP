import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileCheck2,
  Loader2,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { SUBJECT_MAP, getUnitTitle } from '../data/subjects';
import type {
  OptionLetter,
  QuestionAttemptDetail,
  QuestionItem,
  QuizAttempt,
  SubjectId,
} from '../types/study';
import { calculateQuizScore } from '../utils/analytics';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { LongAnswerPanel } from './LongAnswerPanel';
import { RichInlineText } from './RichInlineText';

interface AIGradeResult {
  scoreOutOf10: number;
  strengths: string[];
  missingPoints: string[];
  improvedParagraph: string;
}

interface TestSessionViewProps {
  subjectId: SubjectId;
  unitNumber: number;
  questions: QuestionItem[];
  onComplete: (attempt: QuizAttempt) => void;
  onExit: () => void;
  onGoAnalytics: () => void;
}

export function TestSessionView({
  subjectId,
  unitNumber,
  questions,
  onComplete,
  onExit,
  onGoAnalytics,
}: TestSessionViewProps) {
  const isOnline = useOnlineStatus();
  const totalTimeSec = Math.max(600, questions.length * 120 + 300);
  const [secondsLeft, setSecondsLeft] = useState<number>(totalTimeSec);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, OptionLetter>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});
  const [selfChecks, setSelfChecks] = useState<Record<string, Record<number, boolean>>>({});
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [submittedAttempt, setSubmittedAttempt] = useState<QuizAttempt | null>(null);

  // Optional AI long-answer grading state per question
  const [gradingQuestionId, setGradingQuestionId] = useState<string | null>(null);
  const [aiGrades, setAiGrades] = useState<Record<string, AIGradeResult>>({});
  const [aiGradeErrors, setAiGradeErrors] = useState<Record<string, string>>({});

  const startedAtRef = useRef<number>(Date.now());
  const subject = SUBJECT_MAP[subjectId];
  const unitTitle = getUnitTitle(subjectId, unitNumber);

  useEffect(() => {
    if (submittedAttempt) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submittedAttempt]);

  const handleSubmitTest = () => {
    if (submittedAttempt) return;
    const durationSec = Math.max(10, Math.round((Date.now() - startedAtRef.current) / 1000));
    const avgPerQ = Math.max(1, Math.round(durationSec / Math.max(1, questions.length)));

    const details: QuestionAttemptDetail[] = questions.map((q) => {
      const selected = selectedAnswers[q.id];
      const written = writtenAnswers[q.id]?.trim();
      const rubricMap = selfChecks[q.id] ?? {};
      const checkedCount = Object.values(rubricMap).filter(Boolean).length;
      return {
        questionId: q.id,
        subjectId: q.subjectId,
        unitNumber: q.unitNumber,
        topic: q.topic,
        selectedOptionId: selected,
        correctOptionId: q.correctOptionId,
        isCorrect: selected === q.correctOptionId,
        writtenAnswer: written || undefined,
        selfCheckedRubricCount: checkedCount,
        totalRubricCount: q.rubricPoints.length,
        timeSpentSec: avgPerQ,
      };
    });

    const { correctCount, totalCount, scorePercent } = calculateQuizScore(details);
    const attempt: QuizAttempt = {
      id: `test-${subjectId}-u${unitNumber}-${Date.now()}`,
      mode: 'unit-test',
      subjectId,
      unitNumber,
      title: `${subject.code} Unit ${unitNumber} Timed Test · ${
        subject.units.find((u) => u.unitNumber === unitNumber)?.shortTitle ?? ''
      }`,
      completedAt: new Date().toISOString(),
      durationSec,
      scorePercent,
      correctCount,
      totalCount,
      details,
    };

    setSubmittedAttempt(attempt);
    onComplete(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (secondsLeft === 0 && !submittedAttempt) {
      handleSubmitTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const handleAIGradeLongAnswer = async (question: QuestionItem) => {
    const text = writtenAnswers[question.id]?.trim() ?? '';
    if (!isOnline) {
      setAiGradeErrors((prev) => ({
        ...prev,
        [question.id]: 'You are currently offline. Connect to the internet to use AI Long-Answer Grading.',
      }));
      return;
    }
    if (text.length < 15) {
      setAiGradeErrors((prev) => ({
        ...prev,
        [question.id]: 'Write at least 15 characters in your long answer before requesting AI grading.',
      }));
      return;
    }

    setGradingQuestionId(question.id);
    setAiGradeErrors((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });

    try {
      const res = await fetch('/api/ai/grade-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examPrompt: question.examPrompt,
          modelSummary: question.longAnswer.summary,
          rubricPoints: question.rubricPoints,
          studentAnswer: text,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI grading request failed.');
      }
      setAiGrades((prev) => ({ ...prev, [question.id]: data }));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to grade answer right now.';
      setAiGradeErrors((prev) => ({ ...prev, [question.id]: msg }));
    } finally {
      setGradingQuestionId(null);
    }
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedClock = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const answeredCount = Object.keys(selectedAnswers).length;

  // ===================== POST-SUBMISSION FULL REVIEW =====================
  if (submittedAttempt) {
    const takenMin = Math.floor(submittedAttempt.durationSec / 60);
    const takenSec = submittedAttempt.durationSec % 60;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
          <div className="h-1 w-full" style={{ backgroundColor: subject.chartColor }} />
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F5132] dark:text-emerald-400">
                  Unit Test Submitted & Graded
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1">
                  {subject.code} Unit {unitNumber}: {unitTitle}
                </h1>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onGoAnalytics}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>AI Weak-Area Coach</span>
                </button>
                <button
                  type="button"
                  onClick={onExit}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#CBD6CD] dark:border-[#24362F] text-[#2A3B32] dark:text-[#D5E3DB] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Practice</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6ECE7] dark:divide-[#1D2A25] rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4] dark:bg-[#0E1613]">
              <div className="p-4">
                <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">Objective Score</p>
                <p className="font-display text-3xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1">
                  {submittedAttempt.scorePercent}%
                </p>
                <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5 tabular-nums">
                  {submittedAttempt.correctCount} / {submittedAttempt.totalCount} correct
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">Duration</p>
                <p className="font-display text-3xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1">
                  {takenMin}m {takenSec}s
                </p>
                <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
                  Saved to test history
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">
                  Written Responses
                </p>
                <p className="font-display text-3xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1">
                  {Object.values(writtenAnswers).filter((v) => v.trim().length > 0).length}
                </p>
                <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
                  Compare with model solutions below
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Full Per-Option Explanations + Model Long Answers for EVERY question */}
        {questions.map((q, idx) => {
          const picked = selectedAnswers[q.id];
          const isCorrect = picked === q.correctOptionId;
          const written = writtenAnswers[q.id]?.trim();
          const aiGrade = aiGrades[q.id];
          const aiError = aiGradeErrors[q.id];

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E6ECE7] dark:border-[#1D2A25]">
                <div>
                  <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
                    Question {idx + 1} · {q.topic}
                  </p>
                  <h2 className="font-display text-lg font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-0.5">
                    <RichInlineText text={q.quizStem} />
                  </h2>
                </div>
                {isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] dark:text-emerald-400 shrink-0 whitespace-nowrap">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Correct ({picked})</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0 whitespace-nowrap">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {picked ? `Incorrect (Picked ${picked}, Ans ${q.correctOptionId})` : `Unanswered (Ans ${q.correctOptionId})`}
                    </span>
                  </span>
                )}
              </div>

              {/* All 4 Option Explanations */}
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const isAns = opt.id === q.correctOptionId;
                  const isPicked = opt.id === picked;
                  return (
                    <div
                      key={opt.id}
                      className={`p-3.5 rounded-xl border text-xs sm:text-sm space-y-1 ${
                        isAns
                          ? 'border-emerald-600/70 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-500/60'
                          : isPicked
                            ? 'border-rose-500/70 bg-rose-50/70 dark:bg-rose-950/30 dark:border-rose-500/60'
                            : 'border-[#E6ECE7] dark:border-[#1D2A25] bg-[#F4F6F4]/60 dark:bg-[#0E1613]/60'
                      }`}
                    >
                      <p className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                        {opt.id}. <RichInlineText text={opt.text} />
                      </p>
                      <p className="text-[#33463C] dark:text-[#B9CBC1] leading-relaxed">
                        <RichInlineText text={opt.explanation} />
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Student's Written Long Answer & Optional AI Grader */}
              {written && (
                <div className="rounded-xl border border-[#0F5132]/25 dark:border-emerald-800/60 bg-[#EBF5EF]/70 dark:bg-emerald-950/25 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F5132] dark:text-emerald-300">
                      Your Written Exam Answer
                    </p>
                    <button
                      type="button"
                      disabled={gradingQuestionId === q.id}
                      onClick={() => handleAIGradeLongAnswer(q)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {gradingQuestionId === q.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{aiGrade ? 'Re-grade with AI' : 'Grade My Long Answer with AI'}</span>
                    </button>
                  </div>

                  <p className="text-sm text-[#14201A] dark:text-[#ECF2EE] whitespace-pre-wrap">
                    {written}
                  </p>

                  {aiError && (
                    <div className="flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg p-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{aiError}</span>
                    </div>
                  )}

                  {aiGrade && (
                    <div className="pt-3 border-t border-[#0F5132]/20 dark:border-emerald-800/60 space-y-2 text-xs sm:text-sm">
                      <p className="font-display font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums">
                        AI Examiner Score: {aiGrade.scoreOutOf10} / 10
                      </p>
                      <div>
                        <span className="font-semibold text-[#0F5132] dark:text-emerald-400">
                          Strengths:{' '}
                        </span>
                        <span className="text-[#2A3B32] dark:text-[#CBD9D1]">
                          {aiGrade.strengths.join('; ')}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-amber-700 dark:text-amber-400">
                          Missing Points:{' '}
                        </span>
                        <span className="text-[#2A3B32] dark:text-[#CBD9D1]">
                          {aiGrade.missingPoints.join('; ')}
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-white dark:bg-[#121B18] border border-[#DCE3DD] dark:border-[#1D2A25]">
                        <p className="text-xs font-mono font-semibold text-[#5E7267] dark:text-[#8FA69A] mb-1">
                          Model Improvement Paragraph
                        </p>
                        <p className="text-[#14201A] dark:text-[#ECF2EE]">
                          {aiGrade.improvedParagraph}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Full Long-Form Exam Solution */}
              <LongAnswerPanel
                examPrompt={q.examPrompt}
                longAnswer={q.longAnswer}
                rubricPoints={q.rubricPoints}
              />
            </article>
          );
        })}
      </div>
    );
  }

  // ===================== ACTIVE TIMED EXAM INTERFACE =====================
  const activeQuestion = questions[activeIdx];
  if (!activeQuestion) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Exam Header Bar */}
      <div className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onExit}
            aria-label="Leave timed test"
            className="p-2 rounded-lg border border-[#DCE3DD] dark:border-[#24362F] text-[#52655B] dark:text-[#B9CBC1] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
              TIMED UNIT TEST · {subject.code} UNIT {unitNumber}
            </p>
            <h1 className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] truncate">
              {unitTitle}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-sm font-semibold tabular-nums whitespace-nowrap ${
              secondsLeft < 120
                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                : 'border-[#DCE3DD] dark:border-[#24362F] bg-[#F4F6F4] dark:bg-[#0E1613] text-[#14201A] dark:text-[#ECF2EE]'
            }`}
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{formattedClock}</span>
          </div>

          <button
            type="button"
            onClick={handleSubmitTest}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            <span>Submit Test ({answeredCount}/{questions.length})</span>
          </button>
        </div>
      </div>

      {/* Question Navigator Palette */}
      <div className="flex flex-wrap items-center gap-2">
        {questions.map((q, idx) => {
          const isCurrent = idx === activeIdx;
          const isDone = Boolean(selectedAnswers[q.id]);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                isCurrent
                  ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                  : isDone
                    ? 'bg-[#EBF5EF] dark:bg-emerald-950/40 text-[#0F5132] dark:text-emerald-300 border-[#0F5132]/30 dark:border-emerald-700/70'
                    : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#B9CBC1] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#F4F6F4] dark:hover:bg-[#17231E]'
              }`}
            >
              Q{idx + 1}
            </button>
          );
        })}
      </div>

      {/* Active Test Question: Part A (MCQ) + Part B (Long-Answer Written Practice) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Part A: Objective Check */}
        <section className="lg:col-span-7 rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6 space-y-5">
          <div>
            <p className="text-xs font-mono text-[#0F5132] dark:text-emerald-400 font-semibold">
              PART A · CONCEPT & NUMERICAL MCQ ({activeIdx + 1} / {questions.length})
            </p>
            <h2 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1 leading-snug">
              <RichInlineText text={activeQuestion.quizStem} />
            </h2>
          </div>

          <div className="space-y-2.5">
            {activeQuestion.options.map((opt) => {
              const isSelected = selectedAnswers[activeQuestion.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSelectedAnswers((prev) => ({ ...prev, [activeQuestion.id]: opt.id }))
                  }
                  className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#0F5132] bg-[#EBF5EF]/75 dark:bg-emerald-950/35 dark:border-emerald-500'
                      : 'border-[#DCE3DD] dark:border-[#1D2A25] hover:border-[#0F5132]/40 dark:hover:border-emerald-600/50 hover:bg-[#F4F6F4] dark:hover:bg-[#17231E]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                      isSelected
                        ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-600'
                        : 'bg-[#EBF0EC] dark:bg-[#17231E] text-[#2A3B32] dark:text-[#D5E3DB] border-[#DCE3DD] dark:border-[#24362F]'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-sm text-[#14201A] dark:text-[#ECF2EE] leading-relaxed">
                    <RichInlineText text={opt.text} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E6ECE7] dark:border-[#1D2A25] flex items-center justify-between">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#DCE3DD] dark:border-[#24362F] text-[#2A3B32] dark:text-[#C5D4CC] hover:bg-[#F4F6F4] dark:hover:bg-[#17231E] disabled:opacity-40 transition-colors cursor-pointer"
            >
              Previous
            </button>
            {activeIdx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => setActiveIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#14201A] dark:bg-emerald-600 text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors cursor-pointer"
              >
                Submit Unit Test
              </button>
            )}
          </div>
        </section>

        {/* Part B: Long-Answer Written Exam Practice */}
        <section className="lg:col-span-5 rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A] font-semibold">
              PART B · LONG-ANSWER WRITTEN PRACTICE (OPTIONAL)
            </p>
            <p className="text-sm font-medium text-[#14201A] dark:text-[#ECF2EE] mt-1 leading-relaxed">
              <RichInlineText text={activeQuestion.examPrompt} />
            </p>
          </div>

          <div>
            <label
              htmlFor={`written-${activeQuestion.id}`}
              className="block text-xs font-medium text-[#52655B] dark:text-[#8FA69A] mb-1.5"
            >
              Draft your key points, derivation steps, or code (graded after submission):
            </label>
            <textarea
              id={`written-${activeQuestion.id}`}
              rows={7}
              value={writtenAnswers[activeQuestion.id] ?? ''}
              onChange={(e) =>
                setWrittenAnswers((prev) => ({
                  ...prev,
                  [activeQuestion.id]: e.target.value,
                }))
              }
              placeholder="Outline definitions, formulas, diagram labels, or Python/C code..."
              className="w-full rounded-xl border border-[#DCE3DD] dark:border-[#24362F] bg-[#F4F6F4] dark:bg-[#0E1613] p-3 text-sm text-[#14201A] dark:text-[#ECF2EE] placeholder:text-[#788D82] dark:placeholder:text-[#637B6F] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/30 dark:focus:ring-emerald-500/40"
            />
          </div>

          <div className="pt-3 border-t border-[#E6ECE7] dark:border-[#1D2A25]">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A] mb-2">
              Self-Check Rubric Targets
            </p>
            <div className="space-y-1.5">
              {activeQuestion.rubricPoints.map((pt, rIdx) => {
                const checked = Boolean(selfChecks[activeQuestion.id]?.[rIdx]);
                return (
                  <label
                    key={rIdx}
                    className="flex items-start gap-2 text-xs text-[#2A3B32] dark:text-[#C5D4CC] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setSelfChecks((prev) => ({
                          ...prev,
                          [activeQuestion.id]: {
                            ...(prev[activeQuestion.id] ?? {}),
                            [rIdx]: e.target.checked,
                          },
                        }))
                      }
                      className="mt-0.5 rounded border-[#CBD6CD] dark:border-[#24362F] accent-[#0F5132] dark:accent-emerald-500"
                    />
                    <span>
                      <RichInlineText text={pt} />
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
