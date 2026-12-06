import type { SM2CardState, SM2Rating } from '../types/study';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MIN_EASE_FACTOR = 1.3;
const DEFAULT_EASE_FACTOR = 2.5;

export function createInitialCard(questionId: string, now: Date = new Date()): SM2CardState {
  return {
    questionId,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: DEFAULT_EASE_FACTOR,
    nextReviewAt: now.toISOString(),
  };
}

/**
 * Pure SuperMemo-2 (SM-2) spaced repetition calculation.
 * quality ratings:
 *  - 1 = Again (lapse: resets repetitions to 0, schedules 1 day)
 *  - 3 = Hard  (pass with difficulty)
 *  - 4 = Good  (standard pass)
 *  - 5 = Easy  (effortless recall)
 */
export function reviewCard(
  card: SM2CardState,
  quality: SM2Rating,
  now: Date = new Date()
): SM2CardState {
  let repetitions = card.repetitions;
  let intervalDays = card.intervalDays;
  let easeFactor = card.easeFactor;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = quality === 5 ? 4 : 1;
    } else if (repetitions === 1) {
      intervalDays = quality === 5 ? 8 : 6;
    } else {
      const multiplier = quality === 3 ? Math.max(1.2, easeFactor - 0.15) : easeFactor;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
      if (quality === 5) {
        intervalDays = Math.round(intervalDays * 1.3);
      }
    }
    repetitions += 1;
  }

  // Standard SM-2 ease factor update
  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < MIN_EASE_FACTOR) {
    easeFactor = MIN_EASE_FACTOR;
  }
  easeFactor = Number(easeFactor.toFixed(2));

  const nextDate = new Date(now.getTime() + intervalDays * MS_PER_DAY);

  return {
    questionId: card.questionId,
    repetitions,
    intervalDays,
    easeFactor,
    nextReviewAt: nextDate.toISOString(),
    lastReviewedAt: now.toISOString(),
    lastQuality: quality,
  };
}

export function previewNextIntervals(
  card: SM2CardState,
  now: Date = new Date()
): Record<SM2Rating, number> {
  return {
    1: reviewCard(card, 1, now).intervalDays,
    3: reviewCard(card, 3, now).intervalDays,
    4: reviewCard(card, 4, now).intervalDays,
    5: reviewCard(card, 5, now).intervalDays,
  };
}

export function isCardDue(card: SM2CardState, now: Date = new Date()): boolean {
  return new Date(card.nextReviewAt).getTime() <= now.getTime();
}

export function getDueCards(
  cardsMap: Record<string, SM2CardState>,
  now: Date = new Date()
): SM2CardState[] {
  return Object.values(cardsMap)
    .filter((card) => isCardDue(card, now))
    .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
}

export function formatIntervalLabel(days: number): string {
  if (days <= 1) return '1 day';
  if (days < 30) return `${days} days`;
  const months = Math.round((days / 30) * 10) / 10;
  return months === 1 ? '1 mo' : `${months} mos`;
}
