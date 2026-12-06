import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sigma,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import type { QuizAttempt, SM2CardState, SubjectId } from '../types/study';
import { SUBJECT_MAP } from '../data/subjects';
import { getQuestionById } from '../data/questions';
import {
  buildPerformanceTrend,
  computeOverallReadiness,
  computeSubjectStats,
  getWeakTopics,
} from '../utils/analytics';
import { getDueCards } from '../utils/sm2';
import type { ThemeMode } from '../utils/storage';
import { LongAnswerPanel } from './LongAnswerPanel';
import { RichInlineText } from './RichInlineText';

interface DashboardViewProps {
  attempts: QuizAttempt[];
  sm2Cards: Record<string, SM2CardState>;
  theme: ThemeMode;
  onSelectSubject: (subjectId: SubjectId) => void;
  onGoSpacedReview: () => void;
  onGoAnalytics: () => void;
  onGoFormulas: () => void;
  onResetProgress: () => void;
}

export function DashboardView({
  attempts,
  sm2Cards,
  theme,
  onSelectSubject,
  onGoSpacedReview,
  onGoAnalytics,
  onGoFormulas,
  onResetProgress,
}: DashboardViewProps) {
  const [inspectingAttempt, setInspectingAttempt] = useState<QuizAttempt | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const readiness = computeOverallReadiness(attempts);
  const subjectStats = computeSubjectStats(attempts);
  const trendData = buildPerformanceTrend(attempts);
  const dueCards = getDueCards(sm2Cards);
  const weakTopics = getWeakTopics(attempts, 3);

  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1D2A25' : '#E2E9E3';
  const tickColor = isDark ? '#8FA69A' : '#5E7267';
  const trendStroke = isDark ? '#34D399' : '#0F5132';

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#DCE3DD] dark:border-[#1D2A25]">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#52655B] dark:text-[#8FA69A]">
            B.Tech Semester III · 5 Subjects · 25 Units · Offline Ready
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE]">
            Study Readiness & Progress
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoFormulas}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-[#CED8D0] dark:border-[#24362F] bg-white dark:bg-[#121B18] text-[#1D3026] dark:text-[#D5E3DA] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] whitespace-nowrap transition-colors cursor-pointer"
          >
            <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Formula Hub</span>
          </button>
          <button
            type="button"
            onClick={onGoSpacedReview}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5132] text-white hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 whitespace-nowrap transition-colors cursor-pointer"
          >
            <Brain className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">Review Due ({dueCards.length})</span>
          </button>
        </div>
      </div>

      {/* Unified Editorial Readiness Strip (single container, hairline dividers) */}
      <section
        className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#E6ECE7] dark:bg-[#1D2A25] overflow-hidden grid grid-cols-2 lg:grid-cols-4 gap-px"
        aria-label="Study metrics"
      >
        <div className="p-5 sm:p-6 bg-white dark:bg-[#121B18]">
          <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">Overall Accuracy</p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1.5">
            {readiness.overallAccuracy}%
          </p>
          <p className="text-xs text-[#64786D] dark:text-[#849B8F] mt-1 tabular-nums">
            {readiness.totalQuestionsAnswered} questions graded
          </p>
        </div>

        <div className="p-5 sm:p-6 bg-white dark:bg-[#121B18]">
          <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">
            Completed Sessions
          </p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1.5">
            {readiness.totalSessions}
          </p>
          <p className="text-xs text-[#64786D] dark:text-[#849B8F] mt-1 tabular-nums">
            {readiness.totalStudyMinutes} mins logged
          </p>
        </div>

        <div className="p-5 sm:p-6 bg-white dark:bg-[#121B18]">
          <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">
            SM-2 Cards Due Now
          </p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F5132] dark:text-emerald-400 tabular-nums mt-1.5">
            {dueCards.length}
          </p>
          <p className="text-xs text-[#64786D] dark:text-[#849B8F] mt-1 tabular-nums">
            {Object.keys(sm2Cards).length} total tracked
          </p>
        </div>

        <div className="p-5 sm:p-6 bg-white dark:bg-[#121B18]">
          <p className="text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">Subjects Covered</p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#14201A] dark:text-[#ECF2EE] tabular-nums mt-1.5">
            {subjectStats.filter((s) => s.attemptedCount > 0).length} / 5
          </p>
          <p className="text-xs text-[#64786D] dark:text-[#849B8F] mt-1">136 exam Qs offline</p>
        </div>
      </section>

      {/* Performance Trend & Weak Topics Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-8 rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                Performance Trend Over Time
              </h2>
              <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
                Chronological accuracy across your unit quizzes and timed exam tests
              </p>
            </div>
            <button
              type="button"
              onClick={onGoAnalytics}
              className="text-xs font-semibold text-[#0F5132] dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Topic Analytics
            </button>
          </div>

          {trendData.length === 0 ? (
            <div className="h-56 flex flex-col items-center justify-center text-center border border-dashed border-[#CED8D0] dark:border-[#24362F] rounded-xl p-6">
              <p className="text-sm font-medium text-[#1D3026] dark:text-[#D5E3DA]">
                No quiz or test attempts recorded yet
              </p>
              <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-1">
                Complete your first unit quiz below to plot your progress trend.
              </p>
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreAreaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={trendStroke} stopOpacity={0.22} />
                      <stop offset="95%" stopColor={trendStroke} stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="dateLabel" tick={{ fontSize: 12, fill: tickColor }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: tickColor }} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#0F1714' : '#FFFFFF',
                      borderColor: isDark ? '#24362F' : '#DCE3DD',
                      borderRadius: '0.625rem',
                      fontSize: '12px',
                      color: isDark ? '#ECF2EE' : '#14201A',
                    }}
                    formatter={(val) => [`${val ?? 0}%`, 'Score']}
                    labelFormatter={(_label, payload) => payload?.[0]?.payload?.title ?? ''}
                  />
                  <Area
                    type="monotone"
                    dataKey="scorePercent"
                    stroke={trendStroke}
                    strokeWidth={2.5}
                    fill="url(#scoreAreaFill)"
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* Weak Areas Editorial List */}
        <section className="lg:col-span-4 rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                Priority Weak Areas
              </h2>
              <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
                Lowest-scoring topics from recent practice
              </p>
            </div>

            {weakTopics.length === 0 ? (
              <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] py-4">
                Start a unit quiz to identify weak topics and unlock AI study coaching.
              </p>
            ) : (
              <div className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25]">
                {weakTopics.map((item) => (
                  <div
                    key={`${item.subjectId}-${item.unitNumber}-${item.topic}`}
                    className="py-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#5E7267] dark:text-[#8FA69A]">
                        {item.subjectCode} · Unit {item.unitNumber}
                      </span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          item.accuracyPercent < 60
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {item.accuracyPercent}%
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#14201A] dark:text-[#ECF2EE] mt-1 leading-snug line-clamp-2">
                      {item.topic}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onGoAnalytics}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#14201A] text-white hover:bg-[#23362C] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open AI Weak-Area Coach</span>
          </button>
        </section>
      </div>

      {/* 5-Subject Curriculum Grid */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
            Semester III Curriculum
          </h2>
          <span className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
            5 Core Subjects
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {subjectStats.map((s) => (
            <button
              key={s.subjectId}
              type="button"
              onClick={() => onSelectSubject(s.subjectId)}
              className="group text-left rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden hover:border-[#0F5132]/50 dark:hover:border-emerald-500/50 transition-colors flex flex-col justify-between cursor-pointer"
            >
              <div className="h-1 w-full" style={{ backgroundColor: s.chartColor }} />
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-[11px] font-mono text-[#5E7267] dark:text-[#8FA69A]">
                    {s.code}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#14201A] dark:text-[#ECF2EE] mt-1 leading-snug">
                    {s.shortName}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between text-xs tabular-nums">
                    <span className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                      {s.attemptedCount > 0 ? `${s.accuracyPercent}%` : 'Not started'}
                    </span>
                    <span className="text-[#5E7267] dark:text-[#8FA69A]">{s.attemptedCount} Qs</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E6ECE7] dark:bg-[#1D2A25] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${s.attemptedCount > 0 ? s.accuracyPercent : 0}%`,
                        backgroundColor: s.chartColor,
                      }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132] dark:text-emerald-400 pt-1">
                    <span>Practice Units</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Past Quiz & Test History Table */}
      <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E6ECE7] dark:border-[#1D2A25] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              Past Quiz & Test History
            </h2>
            <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
              Inspect any session to review all 4 option rationales and long-form model answers
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E7267] dark:text-[#8FA69A] hover:text-rose-700 dark:hover:text-rose-400 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-rose-700 dark:text-rose-400 font-medium">
                Clear all history & SM-2 cards?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded-md bg-rose-700 text-white font-semibold hover:bg-rose-800 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded-md border border-[#CED8D0] dark:border-[#24362F] text-[#3A4D43] dark:text-[#A3B8AC] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {attempts.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#5E7267] dark:text-[#8FA69A]">
            No completed quizzes or tests yet. Choose any subject above to begin practicing.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#F4F6F4] dark:bg-[#0E1613] border-b border-[#E6ECE7] dark:border-[#1D2A25] text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">
                  <th className="px-6 py-3">Session</th>
                  <th className="px-4 py-3">Mode</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-6 py-3 text-right">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25]">
                {attempts.map((a) => {
                  const dt = new Date(a.completedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });
                  return (
                    <tr
                      key={a.id}
                      className="hover:bg-[#F7FAF7] dark:hover:bg-[#16221E] transition-colors"
                    >
                      <td className="px-6 py-3.5 font-medium text-[#14201A] dark:text-[#ECF2EE]">
                        {a.title}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#52655B] dark:text-[#96ABA0]">
                        {a.mode === 'unit-test' ? 'Timed Unit Test' : 'Unit Quiz'}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#5E7267] dark:text-[#8FA69A] tabular-nums">
                        {dt}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums">
                        <span
                          className={
                            a.scorePercent >= 80
                              ? 'text-[#0F5132] dark:text-emerald-400'
                              : a.scorePercent >= 60
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-rose-700 dark:text-rose-400'
                          }
                        >
                          {a.scorePercent}% ({a.correctCount}/{a.totalCount})
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setInspectingAttempt(a)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] dark:text-emerald-400 hover:underline cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Attempt Detail Review Modal */}
      {inspectingAttempt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Past attempt detailed review"
          className="fixed inset-0 z-50 bg-[#0B110F]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl max-h-[88vh] rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4] dark:bg-[#0B110F] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
                  Past Attempt Review · {inspectingAttempt.scorePercent}% (
                  {inspectingAttempt.correctCount}/{inspectingAttempt.totalCount})
                </p>
                <h2 className="font-display text-lg font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                  {inspectingAttempt.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectingAttempt(null)}
                aria-label="Close attempt review"
                className="p-2 rounded-lg border border-[#DCE3DD] dark:border-[#24362F] text-[#3A4D43] dark:text-[#A3B8AC] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
              {inspectingAttempt.details.map((d, idx) => {
                const q = getQuestionById(d.questionId);
                const subj = SUBJECT_MAP[d.subjectId];
                return (
                  <article
                    key={`${d.questionId}-${idx}`}
                    className="rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
                          {subj?.code} · Unit {d.unitNumber} · Q{idx + 1}
                        </p>
                        <h3 className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE] mt-0.5">
                          <RichInlineText text={q ? q.quizStem : d.topic} />
                        </h3>
                      </div>
                      {d.isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132] dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correct ({d.selectedOptionId})</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>
                            Picked {d.selectedOptionId ?? 'None'} · Correct {d.correctOptionId}
                          </span>
                        </span>
                      )}
                    </div>

                    {q && (
                      <>
                        <div className="space-y-1.5 text-xs">
                          {q.options.map((opt) => (
                            <div
                              key={opt.id}
                              className={`p-3 rounded-lg border ${
                                opt.id === q.correctOptionId
                                  ? 'border-emerald-600/50 bg-emerald-50/60 dark:bg-emerald-950/35'
                                  : opt.id === d.selectedOptionId
                                    ? 'border-rose-500/60 bg-rose-50/60 dark:bg-rose-950/35'
                                    : 'border-[#E6ECE7] dark:border-[#1D2A25]'
                              }`}
                            >
                              <p className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                                {opt.id}. <RichInlineText text={opt.text} />
                              </p>
                              <p className="text-[#4B5F54] dark:text-[#A3B8AC] mt-0.5">
                                <RichInlineText text={opt.explanation} />
                              </p>
                            </div>
                          ))}
                        </div>
                        <LongAnswerPanel
                          examPrompt={q.examPrompt}
                          longAnswer={q.longAnswer}
                          rubricPoints={q.rubricPoints}
                        />
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
