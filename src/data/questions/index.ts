import type { QuestionItem, SubjectId } from '../../types/study';
import { DS_QUESTIONS } from './ds';
import { COA_QUESTIONS } from './coa';
import { DE_QUESTIONS } from './de';
import { DSTL_QUESTIONS } from './dstl';
import { PYTHON_QUESTIONS } from './python';

export const ALL_QUESTIONS: QuestionItem[] = [
  ...DS_QUESTIONS,
  ...COA_QUESTIONS,
  ...DE_QUESTIONS,
  ...DSTL_QUESTIONS,
  ...PYTHON_QUESTIONS,
];

export const QUESTION_MAP: Record<string, QuestionItem> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, QuestionItem>
);

export function getQuestionsBySubject(subjectId: SubjectId): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId);
}

export function getQuestionsByUnit(subjectId: SubjectId, unitNumber: number): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId && q.unitNumber === unitNumber);
}

export function getQuestionById(id: string): QuestionItem | undefined {
  return QUESTION_MAP[id];
}
