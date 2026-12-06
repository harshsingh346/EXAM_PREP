import type { QuestionAttemptDetail, QuizAttempt, SubjectId } from '../types/study';
import { SUBJECTS } from '../data/subjects';

export interface SubjectAnalytics {
  subjectId: SubjectId;
  code: string;
  name: string;
  shortName: string;
  chartColor: string;
  attemptedCount: number;
  correctCount: number;
  accuracyPercent: number;
  sessionsCount: number;
}

export interface UnitAnalytics {
  subjectId: SubjectId;
  subjectCode: string;
  subjectShortName: string;
  unitNumber: number;
  unitTitle: string;
  unitShortTitle: string;
  attemptedCount: number;
  correctCount: number;
  accuracyPercent: number;
  status: 'Not Started' | 'Needs Focus' | 'Developing' | 'Exam Ready';
}

export interface TrendPoint {
  attemptId: string;
  label: string;
  dateLabel: string;
  scorePercent: number;
  mode: QuizAttempt['mode'];
  title: string;
}

export interface WeakTopicSummary {
  subjectId: SubjectId;
  subjectCode: string;
  subjectName: string;
  unitNumber: number;
  unitTitle: string;
  topic: string;
  attemptedCount: number;
  correctCount: number;
  accuracyPercent: number;
}

export function calculateQuizScore(details: QuestionAttemptDetail[]): {
  correctCount: number;
  totalCount: number;
  scorePercent: number;
} {
  const totalCount = details.length;
  if (totalCount === 0) {
    return { correctCount: 0, totalCount: 0, scorePercent: 0 };
  }
  const correctCount = details.filter((d) => d.isCorrect).length;
  const scorePercent = Math.round((correctCount / totalCount) * 100);
  return { correctCount, totalCount, scorePercent };
}

export function computeSubjectStats(attempts: QuizAttempt[]): SubjectAnalytics[] {
  return SUBJECTS.map((subject) => {
    let attemptedCount = 0;
    let correctCount = 0;
    let sessionsCount = 0;

    for (const attempt of attempts) {
      const subjectDetails = attempt.details.filter((d) => d.subjectId === subject.id);
      if (subjectDetails.length > 0) {
        sessionsCount += 1;
        attemptedCount += subjectDetails.length;
        correctCount += subjectDetails.filter((d) => d.isCorrect).length;
      }
    }

    const accuracyPercent =
      attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    return {
      subjectId: subject.id,
      code: subject.code,
      name: subject.name,
      shortName: subject.shortName,
      chartColor: subject.chartColor,
      attemptedCount,
      correctCount,
      accuracyPercent,
      sessionsCount,
    };
  });
}

export function computeUnitStats(attempts: QuizAttempt[]): UnitAnalytics[] {
  const results: UnitAnalytics[] = [];

  for (const subject of SUBJECTS) {
    for (const unit of subject.units) {
      let attemptedCount = 0;
      let correctCount = 0;

      for (const attempt of attempts) {
        for (const detail of attempt.details) {
          if (detail.subjectId === subject.id && detail.unitNumber === unit.unitNumber) {
            attemptedCount += 1;
            if (detail.isCorrect) correctCount += 1;
          }
        }
      }

      const accuracyPercent =
        attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

      let status: UnitAnalytics['status'] = 'Not Started';
      if (attemptedCount > 0) {
        if (accuracyPercent < 60) status = 'Needs Focus';
        else if (accuracyPercent < 80) status = 'Developing';
        else status = 'Exam Ready';
      }

      results.push({
        subjectId: subject.id,
        subjectCode: subject.code,
        subjectShortName: subject.shortName,
        unitNumber: unit.unitNumber,
        unitTitle: unit.title,
        unitShortTitle: unit.shortTitle,
        attemptedCount,
        correctCount,
        accuracyPercent,
        status,
      });
    }
  }

  return results;
}

export function getWeakTopics(
  attempts: QuizAttempt[],
  maxItems: number = 8
): WeakTopicSummary[] {
  const map = new Map<string, WeakTopicSummary>();

  for (const attempt of attempts) {
    for (const detail of attempt.details) {
      const subject = SUBJECTS.find((s) => s.id === detail.subjectId);
      const unit = subject?.units.find((u) => u.unitNumber === detail.unitNumber);
      const key = `${detail.subjectId}|${detail.unitNumber}|${detail.topic}`;

      const existing = map.get(key);
      if (existing) {
        existing.attemptedCount += 1;
        if (detail.isCorrect) existing.correctCount += 1;
        existing.accuracyPercent = Math.round(
          (existing.correctCount / existing.attemptedCount) * 100
        );
      } else {
        map.set(key, {
          subjectId: detail.subjectId,
          subjectCode: subject?.code ?? detail.subjectId.toUpperCase(),
          subjectName: subject?.shortName ?? detail.subjectId,
          unitNumber: detail.unitNumber,
          unitTitle: unit?.shortTitle ?? `Unit ${detail.unitNumber}`,
          topic: detail.topic,
          attemptedCount: 1,
          correctCount: detail.isCorrect ? 1 : 0,
          accuracyPercent: detail.isCorrect ? 100 : 0,
        });
      }
    }
  }

  return Array.from(map.values())
    .sort((a, b) => {
      if (a.accuracyPercent !== b.accuracyPercent) {
        return a.accuracyPercent - b.accuracyPercent;
      }
      return b.attemptedCount - a.attemptedCount;
    })
    .slice(0, maxItems);
}

export function buildPerformanceTrend(attempts: QuizAttempt[]): TrendPoint[] {
  const chronological = [...attempts].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );

  return chronological.map((attempt, idx) => {
    const dt = new Date(attempt.completedAt);
    const dateLabel = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return {
      attemptId: attempt.id,
      label: `#${idx + 1}`,
      dateLabel,
      scorePercent: attempt.scorePercent,
      mode: attempt.mode,
      title: attempt.title,
    };
  });
}

export function computeOverallReadiness(attempts: QuizAttempt[]): {
  overallAccuracy: number;
  totalQuestionsAnswered: number;
  totalSessions: number;
  totalStudyMinutes: number;
} {
  if (attempts.length === 0) {
    return {
      overallAccuracy: 0,
      totalQuestionsAnswered: 0,
      totalSessions: 0,
      totalStudyMinutes: 0,
    };
  }
  let correct = 0;
  let total = 0;
  let durationSec = 0;

  for (const a of attempts) {
    correct += a.correctCount;
    total += a.totalCount;
    durationSec += a.durationSec;
  }

  return {
    overallAccuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
    totalQuestionsAnswered: total,
    totalSessions: attempts.length,
    totalStudyMinutes: Math.max(1, Math.round(durationSec / 60)),
  };
}
