import { useMemo, useState } from 'react';
import { Brain, CheckCircle2, Eye, Plus } from 'lucide-react';
import { ALL_QUESTIONS, getQuestionById } from '../data/questions';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import type { SM2CardState, SM2Rating, SubjectId } from '../types/study';
import { formatIntervalLabel, getDueCards, previewNextIntervals } from '../utils/sm2';
import { LongAnswerPanel } from './LongAnswerPanel';
import { RichInlineText } from './RichInlineText';

interface SpacedReviewViewProps {
  sm2Cards: Record<string, SM2CardState>;
  onRateCard: (questionId: string, rating: SM2Rating) => void;
  onEnrollSubjectCards: (subjectId: SubjectId) => void;
}

const RATINGS: { value: SM2Rating; label: string; hint: string; tone: string }[] = [
  {
    value: 1,
    label: 'Again',
    hint: 'Forgot completely',
    tone: 'border-rose-300 dark:border-rose-800/80 bg-rose-50/80 dark:bg-rose-950/45 text-rose-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-900/50',
  },
  {
    value: 3,
    label: 'Hard',
    hint: 'Recalled with effort',
    tone: 'border-amber-300 dark:border-amber-800/80 bg-amber-50/80 dark:bg-amber-950/45 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50',
  },
  {
    value: 4,
    label: 'Good',
    hint: 'Solid exam recall',
    tone: 'border-teal-300 dark:border-teal-800/80 bg-teal-50/80 dark:bg-teal-950/45 text-teal-900 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/50',
  },
  {
    value: 5,
    label: 'Easy',
    hint: 'Instant recall',
    tone: 'border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/45 text-[#0F5132] dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/50',
  },
];

export function SpacedReviewView({
  sm2Cards,
  onRateCard,
  onEnrollSubjectCards,
}: SpacedReviewViewProps) {
  const [filterSubject, setFilterSubject] = useState<SubjectId | 'all'>('all');
  const [revealed, setRevealed] = useState(false);

  const dueCards = useMemo(() => {
    const allDue = getDueCards(sm2Cards);
    if (filterSubject === 'all') return allDue;
    return allDue.filter((c) => getQuestionById(c.questionId)?.subjectId === filterSubject);
  }, [sm2Cards, filterSubject]);

  const activeCard = dueCards[0];
  const activeQuestion = activeCard ? getQuestionById(activeCard.questionId) : undefined;
  const intervalPreview = activeCard ? previewNextIntervals(activeCard) : null;

  const upcomingCards = useMemo(() => {
    const nowMs = Date.now();
    return Object.values(sm2Cards)
      .filter((c) => new Date(c.nextReviewAt).getTime() > nowMs)
      .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime())
      .slice(0, 12);
  }, [sm2Cards]);

  const handleRate = (rating: SM2Rating) => {
    if (!activeCard) return;
    onRateCard(activeCard.questionId, rating);
    setRevealed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DCE3DD] dark:border-[#1D2A25]">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#0F5132] dark:text-emerald-400 font-semibold">
            SuperMemo-2 Retention Engine
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1">
            Spaced Repetition Review
          </h1>
          <p className="mt-1.5 text-sm text-[#52655B] dark:text-[#8FA69A]">
            Long-term memory scheduling powered by SM-2. Questions you miss in quizzes and tests are
            automatically queued here.
          </p>
        </div>

        <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A] tabular-nums shrink-0 whitespace-nowrap">
          Due Now: <strong className="text-[#0F5132] dark:text-emerald-400">{dueCards.length}</strong> ·
          Tracked: {Object.keys(sm2Cards).length} / {ALL_QUESTIONS.length}
        </p>
      </div>

      {/* Subject Filter */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter spaced review deck">
        <button
          type="button"
          role="tab"
          aria-selected={filterSubject === 'all'}
          onClick={() => {
            setFilterSubject('all');
            setRevealed(false);
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
            filterSubject === 'all'
              ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
              : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#C5D4CC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
          }`}
        >
          All Due ({getDueCards(sm2Cards).length})
        </button>
        {SUBJECTS.map((s) => {
          const count = getDueCards(sm2Cards).filter(
            (c) => getQuestionById(c.questionId)?.subjectId === s.id
          ).length;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={filterSubject === s.id}
              onClick={() => {
                setFilterSubject(s.id);
                setRevealed(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                filterSubject === s.id
                  ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#C5D4CC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
              }`}
            >
              {s.shortName} ({count})
            </button>
          );
        })}
      </div>

      {/* Active Flashcard */}
      {activeCard && activeQuestion ? (
        <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
          <div
            className="h-1 w-full"
            style={{ backgroundColor: SUBJECT_MAP[activeQuestion.subjectId].chartColor }}
          />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E7267] dark:text-[#8FA69A] font-mono tabular-nums">
              <span>
                {SUBJECT_MAP[activeQuestion.subjectId].code} · Unit {activeQuestion.unitNumber} ·{' '}
                {activeQuestion.topic}
              </span>
              <span>
                Reps: {activeCard.repetitions} · EF: {activeCard.easeFactor.toFixed(2)}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0F5132] dark:text-emerald-400">
                Active Recall Prompt
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] leading-snug">
                <RichInlineText text={activeQuestion.examPrompt} />
              </h2>
              <p className="text-sm text-[#52655B] dark:text-[#96ABA0] pt-1">
                Quick Check: <RichInlineText text={activeQuestion.quizStem} />
              </p>
            </div>

            {!revealed ? (
              <div className="pt-4 border-t border-[#E6ECE7] dark:border-[#1D2A25]">
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Reveal Full Long-Form Solution</span>
                </button>
              </div>
            ) : (
              <div className="space-y-6 pt-2">
                <LongAnswerPanel
                  longAnswer={activeQuestion.longAnswer}
                  rubricPoints={activeQuestion.rubricPoints}
                  title="Model Answer & Recall Verification"
                />

                <div className="pt-4 border-t border-[#E6ECE7] dark:border-[#1D2A25] space-y-3">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A]">
                    Rate Your Recall Quality (SM-2 Schedules Next Review Automatically)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {RATINGS.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => handleRate(r.value)}
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${r.tone}`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display font-semibold text-base">{r.label}</span>
                          <span className="font-mono text-xs tabular-nums">
                            {intervalPreview ? formatIntervalLabel(intervalPreview[r.value]) : ''}
                          </span>
                        </div>
                        <p className="text-[11px] opacity-85 mt-0.5">{r.hint}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-full bg-[#EBF5EF] dark:bg-emerald-950/60 text-[#0F5132] dark:text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              All Caught Up on Due Reviews
            </h2>
            <p className="text-sm text-[#52655B] dark:text-[#8FA69A] mt-1 max-w-md mx-auto">
              You have completed every due card in this filter. Enroll additional high-probability
              questions from any subject below to expand your SM-2 deck.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {SUBJECTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onEnrollSubjectCards(s.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD6CD] dark:border-[#24362F] text-[#2A3B32] dark:text-[#D5E3DB] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add {s.shortName} Cards</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Upcoming SM-2 Schedule */}
      {upcomingCards.length > 0 && (
        <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4]/70 dark:bg-[#0E1613] flex items-center gap-2">
            <Brain className="w-4 h-4 text-[#0F5132] dark:text-emerald-400" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              Upcoming SM-2 Retention Schedule
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#F4F6F4]/50 dark:bg-[#0E1613]/60 border-b border-[#E6ECE7] dark:border-[#1D2A25] text-[11px] font-mono uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A]">
                  <th className="px-5 py-2.5 font-semibold">Topic</th>
                  <th className="px-4 py-2.5 font-semibold">Subject</th>
                  <th className="px-4 py-2.5 font-semibold">Interval</th>
                  <th className="px-4 py-2.5 font-semibold">Ease</th>
                  <th className="px-5 py-2.5 font-semibold text-right">Next Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25]">
                {upcomingCards.map((c) => {
                  const q = getQuestionById(c.questionId);
                  if (!q) return null;
                  const nextDate = new Date(c.nextReviewAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  });
                  return (
                    <tr key={c.questionId} className="hover:bg-[#F4F6F4]/60 dark:hover:bg-[#17231E]/50 transition-colors">
                      <td className="px-5 py-3 font-medium text-[#14201A] dark:text-[#ECF2EE]">
                        {q.topic}
                      </td>
                      <td className="px-4 py-3 text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
                        {SUBJECT_MAP[q.subjectId].code} U{q.unitNumber}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#2A3B32] dark:text-[#C5D4CC]">
                        {formatIntervalLabel(c.intervalDays)}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#5E7267] dark:text-[#8FA69A]">
                        {c.easeFactor.toFixed(2)}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-xs tabular-nums text-[#2A3B32] dark:text-[#C5D4CC]">
                        {nextDate}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
