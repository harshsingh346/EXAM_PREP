import type { QuizAttempt, SM2CardState } from '../types/study';
import { createInitialCard, reviewCard } from './sm2';

const ATTEMPTS_KEY = 'sem3_quiz_attempts_v1';
const SM2_KEY = 'sem3_sm2_cards_v1';
const THEME_KEY = 'sem3_theme';

export type ThemeMode = 'light' | 'dark';

function daysAgoIso(daysAgo: number, hourOffset: number = 0): string {
  const dt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000 + hourOffset * 3600 * 1000);
  return dt.toISOString();
}

export function buildSeedAttempts(): QuizAttempt[] {
  return [
    {
      id: 'seed-attempt-1',
      mode: 'unit-quiz',
      subjectId: 'ds',
      unitNumber: 1,
      title: 'BCS301 Unit 1 Quiz · Arrays & Lists',
      completedAt: daysAgoIso(5),
      durationSec: 420,
      scorePercent: 67,
      correctCount: 4,
      totalCount: 6,
      details: [
        {
          questionId: 'ds-u1-q1',
          subjectId: 'ds',
          unitNumber: 1,
          topic: '2D & 3D Array Address Calculation (RMO & CMO)',
          selectedOptionId: 'B',
          correctOptionId: 'A',
          isCorrect: false,
          timeSpentSec: 95,
        },
        {
          questionId: 'ds-u1-q2',
          subjectId: 'ds',
          unitNumber: 1,
          topic: 'Asymptotic Notations, ADT & Time-Space Trade-off',
          selectedOptionId: 'B',
          correctOptionId: 'B',
          isCorrect: true,
          timeSpentSec: 60,
        },
        {
          questionId: 'ds-u1-q3',
          subjectId: 'ds',
          unitNumber: 1,
          topic: 'Polynomial Representation & Addition via Linked List',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 70,
        },
        {
          questionId: 'ds-u1-q4',
          subjectId: 'ds',
          unitNumber: 1,
          topic: 'Arrays vs Linked Lists',
          selectedOptionId: 'C',
          correctOptionId: 'C',
          isCorrect: true,
          timeSpentSec: 55,
        },
        {
          questionId: 'ds-u1-q5',
          subjectId: 'ds',
          unitNumber: 1,
          topic: 'Doubly Linked List & Singly Linked List Operations',
          selectedOptionId: 'A',
          correctOptionId: 'B',
          isCorrect: false,
          timeSpentSec: 80,
        },
        {
          questionId: 'ds-u1-q6',
          subjectId: 'ds',
          unitNumber: 1,
          topic: 'Sparse Matrix & Triplet Representation',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 60,
        },
      ],
    },
    {
      id: 'seed-attempt-2',
      mode: 'unit-test',
      subjectId: 'coa',
      unitNumber: 2,
      title: 'BCS302 Unit 2 Test · ALU & Arithmetic',
      completedAt: daysAgoIso(3),
      durationSec: 780,
      scorePercent: 50,
      correctCount: 3,
      totalCount: 6,
      details: [
        {
          questionId: 'coa-u2-q1',
          subjectId: 'coa',
          unitNumber: 2,
          topic: "Booth's Signed Multiplication Algorithm",
          selectedOptionId: 'C',
          correctOptionId: 'B',
          isCorrect: false,
          timeSpentSec: 150,
        },
        {
          questionId: 'coa-u2-q2',
          subjectId: 'coa',
          unitNumber: 2,
          topic: 'Carry Look-Ahead (CLA) Adder',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 120,
        },
        {
          questionId: 'coa-u2-q3',
          subjectId: 'coa',
          unitNumber: 2,
          topic: 'IEEE-754 Floating-Point Representation',
          selectedOptionId: 'A',
          correctOptionId: 'C',
          isCorrect: false,
          timeSpentSec: 165,
        },
        {
          questionId: 'coa-u2-q4',
          subjectId: 'coa',
          unitNumber: 2,
          topic: 'Array Multiplier',
          selectedOptionId: 'B',
          correctOptionId: 'B',
          isCorrect: true,
          timeSpentSec: 115,
        },
        {
          questionId: 'coa-u2-q5',
          subjectId: 'coa',
          unitNumber: 2,
          topic: 'Arithmetic and Logic Unit (ALU) Design',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 110,
        },
        {
          questionId: 'coa-u2-q6',
          subjectId: 'coa',
          unitNumber: 2,
          topic: 'Signed-Magnitude Division Flowchart',
          selectedOptionId: 'D',
          correctOptionId: 'A',
          isCorrect: false,
          timeSpentSec: 120,
        },
      ],
    },
    {
      id: 'seed-attempt-3',
      mode: 'unit-quiz',
      subjectId: 'de',
      unitNumber: 1,
      title: 'BOE310 Unit 1 Quiz · Boolean & K-Map',
      completedAt: daysAgoIso(2),
      durationSec: 360,
      scorePercent: 80,
      correctCount: 4,
      totalCount: 5,
      details: [
        {
          questionId: 'de-u1-q1',
          subjectId: 'de',
          unitNumber: 1,
          topic: 'Number System Conversions & Complements',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 70,
        },
        {
          questionId: 'de-u1-q2',
          subjectId: 'de',
          unitNumber: 1,
          topic: 'Boolean Algebra Laws & De Morgan Theorems',
          selectedOptionId: 'B',
          correctOptionId: 'B',
          isCorrect: true,
          timeSpentSec: 65,
        },
        {
          questionId: 'de-u1-q3',
          subjectId: 'de',
          unitNumber: 1,
          topic: '4-Variable K-Map Simplification & Don’t Cares',
          selectedOptionId: 'C',
          correctOptionId: 'A',
          isCorrect: false,
          timeSpentSec: 95,
        },
        {
          questionId: 'de-u1-q4',
          subjectId: 'de',
          unitNumber: 1,
          topic: 'Universal Gates (NAND & NOR Realization)',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 65,
        },
        {
          questionId: 'de-u1-q5',
          subjectId: 'de',
          unitNumber: 1,
          topic: 'Quine-McCluskey (Tabulation) Method',
          selectedOptionId: 'B',
          correctOptionId: 'B',
          isCorrect: true,
          timeSpentSec: 65,
        },
      ],
    },
    {
      id: 'seed-attempt-4',
      mode: 'unit-quiz',
      subjectId: 'python',
      unitNumber: 1,
      title: 'BCC302 Unit 1 Quiz · Basics & Control',
      completedAt: daysAgoIso(1),
      durationSec: 310,
      scorePercent: 80,
      correctCount: 4,
      totalCount: 5,
      details: [
        {
          questionId: 'py-u1-q1',
          subjectId: 'python',
          unitNumber: 1,
          topic: 'Python Programming Cycle & Execution Modes',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 55,
        },
        {
          questionId: 'py-u1-q2',
          subjectId: 'python',
          unitNumber: 1,
          topic: 'Operators, Precedence & Associativity',
          selectedOptionId: 'A',
          correctOptionId: 'B',
          isCorrect: false,
          timeSpentSec: 80,
        },
        {
          questionId: 'py-u1-q3',
          subjectId: 'python',
          unitNumber: 1,
          topic: 'Type Conversion & Mutable vs Immutable Data Types',
          selectedOptionId: 'A',
          correctOptionId: 'A',
          isCorrect: true,
          timeSpentSec: 60,
        },
        {
          questionId: 'py-u1-q4',
          subjectId: 'python',
          unitNumber: 1,
          topic: 'Conditional Statements (Leap Year & Largest of Three)',
          selectedOptionId: 'B',
          correctOptionId: 'B',
          isCorrect: true,
          timeSpentSec: 60,
        },
        {
          questionId: 'py-u1-q5',
          subjectId: 'python',
          unitNumber: 1,
          topic: 'Dynamic Typing, Indentation & Variables',
          selectedOptionId: 'B',
          correctOptionId: 'B',
          isCorrect: true,
          timeSpentSec: 55,
        },
      ],
    },
  ];
}

export function buildSeedSM2Cards(): Record<string, SM2CardState> {
  const pastDue = new Date(Date.now() - 12 * 3600 * 1000);
  const dueQuestionIds = [
    'coa-u2-q1',
    'coa-u2-q3',
    'ds-u1-q1',
    'de-u1-q3',
    'dstl-u1-q1',
    'py-u1-q2',
    'ds-u4-q1',
    'coa-u4-q2',
  ];

  const cards: Record<string, SM2CardState> = {};
  for (const id of dueQuestionIds) {
    cards[id] = createInitialCard(id, pastDue);
  }

  // Add a few already-reviewed cards scheduled in the future
  const futureBase = new Date();
  cards['ds-u1-q2'] = reviewCard(createInitialCard('ds-u1-q2', futureBase), 4, futureBase);
  cards['py-u1-q1'] = reviewCard(createInitialCard('py-u1-q1', futureBase), 5, futureBase);
  return cards;
}

export function loadAttempts(): QuizAttempt[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) {
      const seeded = buildSeedAttempts();
      localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return buildSeedAttempts();
  }
}

export function saveAttempts(attempts: QuizAttempt[]): void {
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadSM2Cards(): Record<string, SM2CardState> {
  try {
    const raw = localStorage.getItem(SM2_KEY);
    if (!raw) {
      const seeded = buildSeedSM2Cards();
      localStorage.setItem(SM2_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return buildSeedSM2Cards();
  }
}

export function saveSM2Cards(cards: Record<string, SM2CardState>): void {
  try {
    localStorage.setItem(SM2_KEY, JSON.stringify(cards));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetAllProgress(): {
  attempts: QuizAttempt[];
  sm2Cards: Record<string, SM2CardState>;
} {
  const emptyAttempts: QuizAttempt[] = [];
  const emptyCards: Record<string, SM2CardState> = {};
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(emptyAttempts));
    localStorage.setItem(SM2_KEY, JSON.stringify(emptyCards));
  } catch {
    // Ignore storage errors
  }
  return { attempts: emptyAttempts, sm2Cards: emptyCards };
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // fallback
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }
}
