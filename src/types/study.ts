export type SubjectId = 'ds' | 'coa' | 'de' | 'dstl' | 'python';

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface UnitMeta {
  unitNumber: number;
  title: string;
  shortTitle: string;
}

export interface SubjectMeta {
  id: SubjectId;
  code: string;
  name: string;
  shortName: string;
  chartColor: string;
  questionsPdf: string;
  solutionsPdf: string;
  units: UnitMeta[];
}

export interface QuizOption {
  id: OptionLetter;
  text: string;
  explanation: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface LongAnswerContent {
  summary: string;
  keyPoints: string[];
  workedExample?: string;
  codeBlock?: {
    language: string;
    code: string;
  };
  comparisonTable?: ComparisonTable;
  examTip: string;
}

export interface QuestionItem {
  id: string;
  subjectId: SubjectId;
  unitNumber: number;
  questionNumber: number;
  topic: string;
  tag: 'Conceptual' | 'Numerical' | 'Coding' | 'Proof & Derivation';
  examPrompt: string;
  quizStem: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
  correctOptionId: OptionLetter;
  longAnswer: LongAnswerContent;
  rubricPoints: string[];
}

export interface FormulaItem {
  id: string;
  subjectId: SubjectId;
  unitNumber: number;
  title: string;
  expression: string;
  variables: string;
  whenToUse: string;
  example: string;
}

export interface SM2CardState {
  questionId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: string; // ISO date string
  lastReviewedAt?: string;
  lastQuality?: number;
}

export type SM2Rating = 1 | 3 | 4 | 5; // Again=1, Hard=3, Good=4, Easy=5

export interface QuestionAttemptDetail {
  questionId: string;
  subjectId: SubjectId;
  unitNumber: number;
  topic: string;
  selectedOptionId?: OptionLetter;
  correctOptionId: OptionLetter;
  isCorrect: boolean;
  writtenAnswer?: string;
  selfCheckedRubricCount?: number;
  totalRubricCount?: number;
  timeSpentSec: number;
}

export interface QuizAttempt {
  id: string;
  mode: 'unit-quiz' | 'unit-test' | 'mixed-practice';
  subjectId: SubjectId | 'all';
  unitNumber: number | null;
  title: string;
  completedAt: string; // ISO timestamp
  durationSec: number;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  details: QuestionAttemptDetail[];
}

export interface AIFeedbackResponse {
  summary: string;
  priorityWeakAreas: {
    subject: string;
    unit: string;
    topic: string;
    diagnosis: string;
    actionPlan: string;
  }[];
  studySchedule: {
    day: string;
    focus: string;
    task: string;
  }[];
  examWritingTips: string[];
}
