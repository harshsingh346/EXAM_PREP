import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  Brain,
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
import { LongAnswerPanel } from './LongAnswerPanel';
import { RichInlineText } from './RichInlineText';

interface QuizSessionViewProps {
  subjectId: SubjectId;
  unitNumber: number;
  questions: QuestionItem[];
  onComplete: (attempt: QuizAttempt) => void;
  onExit: () => void;
  onGoAnalytics: () => void;
  onGoSpacedReview: () => void;
}

export function QuizSessionView({
  subjectId,
  unitNumber,
  questions,
  onComplete,
  onExit,
  onGoAnalytics,
  onGoSpacedReview,
}: QuizSessionViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedByQuestion, setSelectedByQuestion] = useState<Record<string, OptionLetter>>({});
  const [details, setDetails] = useState<QuestionAttemptDetail[]>([]);
  const [finishedAttempt, setFinishedAttempt] = useState<QuizAttempt | null>(null);

  const sessionStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  const subject = SUBJECT_MAP[subjectId];
  const unitTitle = getUnitTitle(subjectId, unitNumber);
  const currentQuestion = questions[currentIdx];
  const selectedOption = currentQuestion ? selectedByQuestion[currentQuestion.id] : undefined;
  const hasAnsweredCurrent = Boolean(selectedOption);

  const handleSelectOption = (optionId: OptionLetter) => {
    if (!currentQuestion || hasAnsweredCurrent) return;
    const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000));
    const isCorrect = optionId === currentQuestion.correctOptionId;

    setSelectedByQuestion((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));

    setDetails((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        subjectId: currentQuestion.subjectId,
        unitNumber: currentQuestion.unitNumber,
        topic: currentQuestion.topic,
        selectedOptionId: optionId,
        correctOptionId: currentQuestion.correctOptionId,
        isCorrect,
        timeSpentSec: elapsedSec,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((idx) => idx + 1);
      questionStartRef.current = Date.now();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const totalDuration = Math.max(5, Math.round((Date.now() - sessionStartRef.current) / 1000));
    const { correctCount, totalCount, scorePercent } = calculateQuizScore(details);

    const attempt: QuizAttempt = {
      id: `quiz-${subjectId}-u${unitNumber}-${Date.now()}`,
      mode: 'unit-quiz',
      subjectId,
      unitNumber,
      title: `${subject.code} Unit ${unitNumber} Quiz · ${
        subject.units.find((u) => u.unitNumber === unitNumber)?.shortTitle ?? ''
      }`,
      completedAt: new Date().toISOString(),
      durationSec: totalDuration,
      scorePercent,
      correctCount,
      totalCount,
      details,
    };

    setFinishedAttempt(attempt);
    onComplete(attempt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setSelectedByQuestion({});
    setDetails([]);
    setFinishedAttempt(null);
    sessionStartRef.current = Date.now();
    questionStartRef.current = Date.now();
  };

  if (finishedAttempt) {
    const mins = Math.floor(finishedAttempt.durationSec / 60);
    const secs = finishedAttempt.durationSec % 60;
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
          <div className="h-1 w-full" style={{ backgroundColor: subject.chartColor }} />
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#0F5132] dark:text-emerald-400 font-semibold">
                Unit Quiz Completed · Saved to History & Spaced Repetition
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1">
                {subject.code} Unit {unitNumber}: {unitTitle}
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6ECE7] dark:divide-[#1D2A25] rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4] dark:bg-[#0E1613]">
              <div className="p-4">
                <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">Quiz Score</p>
                <p className="font-display text-3xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1">
                  {finishedAttempt.scorePercent}%
                </p>
                <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5 tabular-nums">
                  {finishedAttempt.correctCount} of {finishedAttempt.totalCount} correct
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">Time Taken</p>
                <p className="font-display text-3xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1">
                  {mins}m {secs}s
                </p>
                <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
                  Recorded to trend analytics
                </p>
              </div>

              <div className="p-4">
                <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">
                  SM-2 Queue Updated
                </p>
                <p className="font-display text-3xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1">
                  {finishedAttempt.totalCount - finishedAttempt.correctCount}
                </p>
                <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
                  Missed cards prioritized for review
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onGoAnalytics}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Get AI Weak-Area Feedback</span>
              </button>
              <button
                type="button"
                onClick={onGoSpacedReview}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-[#CBD6CD] dark:border-[#24362F] text-[#14201A] dark:text-[#ECF2EE] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Brain className="w-4 h-4" aria-hidden="true" />
                <span>Practice Spaced Review</span>
              </button>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#DCE3DD] dark:border-[#1D2A25] text-[#2A3B32] dark:text-[#C5D4CC] hover:bg-[#F4F6F4] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg text-[#52655B] dark:text-[#8FA69A] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Practice</span>
              </button>
            </div>
          </div>
        </div>

        {/* Question-by-question Recap */}
        <div className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4]/70 dark:bg-[#0E1613]">
            <h2 className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              Question Breakdown
            </h2>
          </div>
          <div className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25]">
            {finishedAttempt.details.map((d, idx) => (
              <div key={d.questionId} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#14201A] dark:text-[#ECF2EE]">
                    Q{idx + 1}. {d.topic}
                  </p>
                  <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A] tabular-nums mt-0.5">
                    Your Answer: {d.selectedOptionId} · Correct: {d.correctOptionId} · {d.timeSpentSec}s
                  </p>
                </div>
                {d.isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Correct</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Incorrect</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const progressPct = Math.round(((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / questions.length) * 100);
  const isCurrentCorrect = selectedOption === currentQuestion.correctOptionId;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Quiz Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52655B] dark:text-[#8FA69A] hover:text-[#14201A] dark:hover:text-[#ECF2EE] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Exit Unit Quiz</span>
        </button>

        <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A] tabular-nums">
          {subject.code} · Unit {unitNumber} · Question {currentIdx + 1} of {questions.length}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-[#DCE3DD] dark:bg-[#1D2A25] overflow-hidden">
        <div
          className="h-full bg-[#0F5132] dark:bg-emerald-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Card */}
      <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-7 space-y-5">
        <div className="space-y-1.5">
          <p className="text-xs font-mono font-medium text-[#5E7267] dark:text-[#8FA69A]">
            {currentQuestion.topic} · {currentQuestion.tag}
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] leading-snug">
            <RichInlineText text={currentQuestion.quizStem} />
          </h1>
        </div>

        {/* Options */}
        <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrectOption = opt.id === currentQuestion.correctOptionId;

            let optionClasses =
              'border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] hover:border-[#0F5132]/50 dark:hover:border-emerald-500/60 hover:bg-[#F4F6F4] dark:hover:bg-[#17231E]';
            if (hasAnsweredCurrent) {
              if (isCorrectOption) {
                optionClasses =
                  'border-emerald-600/70 bg-emerald-50/75 dark:bg-emerald-950/35 dark:border-emerald-500/70';
              } else if (isSelected && !isCorrectOption) {
                optionClasses =
                  'border-rose-500/80 bg-rose-50/75 dark:bg-rose-950/35 dark:border-rose-500/70';
              } else {
                optionClasses =
                  'border-[#E6ECE7] dark:border-[#1D2A25] bg-[#F4F6F4]/60 dark:bg-[#0E1613]/60';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full text-left rounded-xl border p-4 transition-colors ${optionClasses} ${
                  hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                      hasAnsweredCurrent && isCorrectOption
                        ? 'bg-[#0F5132] dark:bg-emerald-600 text-white border-[#0F5132] dark:border-emerald-600'
                        : hasAnsweredCurrent && isSelected && !isCorrectOption
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-[#EBF0EC] dark:bg-[#17231E] text-[#2A3B32] dark:text-[#D5E3DB] border-[#DCE3DD] dark:border-[#24362F]'
                    }`}
                  >
                    {opt.id}
                  </span>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-[#14201A] dark:text-[#ECF2EE] leading-relaxed">
                        <RichInlineText text={opt.text} />
                      </p>
                      {hasAnsweredCurrent && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132] dark:text-emerald-400 shrink-0 whitespace-nowrap">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      )}
                      {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0 whitespace-nowrap">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Your Choice</span>
                        </span>
                      )}
                    </div>

                    {/* Per-option explanation shown for EVERY option (correct and incorrect) */}
                    {hasAnsweredCurrent && (
                      <p className="text-xs leading-relaxed text-[#33463C] dark:text-[#B9CBC1] pt-2 border-t border-[#DCE3DD]/70 dark:border-[#24362F]/80">
                        <RichInlineText text={opt.explanation} />
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Immediate Verdict Banner + Next Action */}
        {hasAnsweredCurrent && (
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E6ECE7] dark:border-[#1D2A25]">
            <div className="flex items-center gap-2.5">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle2
                    className="w-5 h-5 text-[#0F5132] dark:text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-[#0F5132] dark:text-emerald-300">
                    Correct Answer! Review all 4 option rationales and the complete long-form exam
                    solution below.
                  </p>
                </>
              ) : (
                <>
                  <XCircle
                    className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-rose-800 dark:text-rose-300">
                    Incorrect (Correct option is {currentQuestion.correctOptionId}). Study why each
                    option is right or wrong below—added to Spaced Review.
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {currentIdx + 1 < questions.length ? 'Next Question' : 'Finish & Save Quiz'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* Complete Long-Form Exam Solution revealed immediately after answering */}
      {hasAnsweredCurrent && (
        <LongAnswerPanel
          examPrompt={currentQuestion.examPrompt}
          longAnswer={currentQuestion.longAnswer}
          rubricPoints={currentQuestion.rubricPoints}
        />
      )}
    </div>
  );
}
