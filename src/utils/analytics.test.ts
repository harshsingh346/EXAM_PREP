import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuizScore,
  computeSubjectStats,
  computeUnitStats,
  getWeakTopics,
  buildPerformanceTrend,
} from './analytics.ts';
import type { QuizAttempt } from '../types/study.ts';

const sampleAttempts: QuizAttempt[] = [
  {
    id: 'a1',
    mode: 'unit-quiz',
    subjectId: 'coa',
    unitNumber: 2,
    title: 'COA Unit 2 Quiz',
    completedAt: '2026-06-02T10:00:00.000Z',
    durationSec: 300,
    scorePercent: 50,
    correctCount: 1,
    totalCount: 2,
    details: [
      {
        questionId: 'coa-u2-q1',
        subjectId: 'coa',
        unitNumber: 2,
        topic: "Booth's Algorithm",
        selectedOptionId: 'A',
        correctOptionId: 'B',
        isCorrect: false,
        timeSpentSec: 120,
      },
      {
        questionId: 'coa-u2-q2',
        subjectId: 'coa',
        unitNumber: 2,
        topic: 'CLA Adder',
        selectedOptionId: 'A',
        correctOptionId: 'A',
        isCorrect: true,
        timeSpentSec: 180,
      },
    ],
  },
  {
    id: 'a2',
    mode: 'unit-test',
    subjectId: 'ds',
    unitNumber: 1,
    title: 'DS Unit 1 Test',
    completedAt: '2026-06-01T10:00:00.000Z',
    durationSec: 400,
    scorePercent: 100,
    correctCount: 2,
    totalCount: 2,
    details: [
      {
        questionId: 'ds-u1-q1',
        subjectId: 'ds',
        unitNumber: 1,
        topic: 'Array Addressing',
        selectedOptionId: 'A',
        correctOptionId: 'A',
        isCorrect: true,
        timeSpentSec: 200,
      },
      {
        questionId: 'ds-u1-q2',
        subjectId: 'ds',
        unitNumber: 1,
        topic: 'Asymptotic Notations',
        selectedOptionId: 'B',
        correctOptionId: 'B',
        isCorrect: true,
        timeSpentSec: 200,
      },
    ],
  },
];

test('calculateQuizScore handles empty and non-empty detail arrays', () => {
  assert.deepEqual(calculateQuizScore([]), { correctCount: 0, totalCount: 0, scorePercent: 0 });
  assert.deepEqual(calculateQuizScore(sampleAttempts[0].details), {
    correctCount: 1,
    totalCount: 2,
    scorePercent: 50,
  });
});

test('computeSubjectStats returns all 5 subjects with accurate percentages', () => {
  const stats = computeSubjectStats(sampleAttempts);
  assert.equal(stats.length, 5);
  const coa = stats.find((s) => s.subjectId === 'coa');
  const ds = stats.find((s) => s.subjectId === 'ds');
  const py = stats.find((s) => s.subjectId === 'python');
  assert.equal(coa?.accuracyPercent, 50);
  assert.equal(ds?.accuracyPercent, 100);
  assert.equal(py?.attemptedCount, 0);
});

test('computeUnitStats covers all 25 units and classifies readiness correctly', () => {
  const units = computeUnitStats(sampleAttempts);
  assert.equal(units.length, 25);
  const coaU2 = units.find((u) => u.subjectId === 'coa' && u.unitNumber === 2);
  const dsU1 = units.find((u) => u.subjectId === 'ds' && u.unitNumber === 1);
  const pyU5 = units.find((u) => u.subjectId === 'python' && u.unitNumber === 5);
  assert.equal(coaU2?.status, 'Needs Focus');
  assert.equal(dsU1?.status, 'Exam Ready');
  assert.equal(pyU5?.status, 'Not Started');
});

test('getWeakTopics ranks lowest accuracy topics first and buildPerformanceTrend sorts chronologically', () => {
  const weak = getWeakTopics(sampleAttempts, 3);
  assert.equal(weak[0].topic, "Booth's Algorithm");
  assert.equal(weak[0].accuracyPercent, 0);

  const trend = buildPerformanceTrend(sampleAttempts);
  assert.equal(trend.length, 2);
  // a2 is June 1 (earlier) so it must appear before a1 (June 2)
  assert.equal(trend[0].attemptId, 'a2');
  assert.equal(trend[1].attemptId, 'a1');
});
