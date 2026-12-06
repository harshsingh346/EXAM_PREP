import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialCard,
  reviewCard,
  previewNextIntervals,
  isCardDue,
  getDueCards,
} from './sm2.ts';

test('SM-2 initial card starts due immediately with default ease factor 2.5', () => {
  const now = new Date('2026-06-01T10:00:00.000Z');
  const card = createInitialCard('coa-u2-q1', now);
  assert.equal(card.repetitions, 0);
  assert.equal(card.intervalDays, 0);
  assert.equal(card.easeFactor, 2.5);
  assert.equal(isCardDue(card, now), true);
});

test('SM-2 Good rating progresses intervals: 1 day -> 6 days -> ~15 days', () => {
  const day0 = new Date('2026-06-01T10:00:00.000Z');
  let card = createInitialCard('ds-u1-q1', day0);

  card = reviewCard(card, 4, day0);
  assert.equal(card.repetitions, 1);
  assert.equal(card.intervalDays, 1);
  assert.equal(card.easeFactor, 2.5);

  const day1 = new Date('2026-06-02T10:00:00.000Z');
  card = reviewCard(card, 4, day1);
  assert.equal(card.repetitions, 2);
  assert.equal(card.intervalDays, 6);

  const day7 = new Date('2026-06-08T10:00:00.000Z');
  card = reviewCard(card, 4, day7);
  assert.equal(card.repetitions, 3);
  assert.equal(card.intervalDays, 15);
});

test('SM-2 Again rating resets repetitions to 0, schedules 1 day, and lowers ease factor (clamped at 1.3)', () => {
  const now = new Date('2026-06-01T10:00:00.000Z');
  let card = createInitialCard('py-u1-q2', now);
  card = reviewCard(card, 4, now);
  card = reviewCard(card, 4, now);
  assert.equal(card.repetitions, 2);

  // Lapse
  card = reviewCard(card, 1, now);
  assert.equal(card.repetitions, 0);
  assert.equal(card.intervalDays, 1);
  assert.ok(card.easeFactor < 2.5);

  // Repeated lapses clamp easeFactor at 1.3
  for (let i = 0; i < 10; i++) {
    card = reviewCard(card, 1, now);
  }
  assert.equal(card.easeFactor, 1.3);
});

test('previewNextIntervals and getDueCards order cards correctly', () => {
  const now = new Date('2026-06-10T12:00:00.000Z');
  const card = createInitialCard('de-u1-q3', now);
  const preview = previewNextIntervals(card, now);
  assert.equal(preview[1], 1);
  assert.equal(preview[4], 1);
  assert.equal(preview[5], 4);

  const due1 = createInitialCard('q1', new Date('2026-06-08T00:00:00.000Z'));
  const due2 = createInitialCard('q2', new Date('2026-06-09T00:00:00.000Z'));
  const future = reviewCard(createInitialCard('q3', now), 5, now);

  const dueList = getDueCards({ q2: due2, q3: future, q1: due1 }, now);
  assert.deepEqual(
    dueList.map((c) => c.questionId),
    ['q1', 'q2']
  );
});
