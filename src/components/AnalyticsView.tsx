import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertCircle, Loader2, Play, Sparkles, WifiOff } from 'lucide-react';
import type { AIFeedbackResponse, QuizAttempt, SubjectId } from '../types/study';
import { SUBJECTS } from '../data/subjects';
import {
  computeOverallReadiness,
  computeSubjectStats,
  computeUnitStats,
  getWeakTopics,
} from '../utils/analytics';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { ThemeMode } from '../utils/storage';

interface AnalyticsViewProps {
  attempts: QuizAttempt[];
  theme: ThemeMode;
  onStartUnitQuiz: (subjectId: SubjectId, unitNumber: number) => void;
}

export function AnalyticsView({ attempts, theme, onStartUnitQuiz }: AnalyticsViewProps) {
  const isOnline = useOnlineStatus();
  const [filterSubject, setFilterSubject] = useState<SubjectId | 'all'>('all');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiFeedback, setAiFeedback] = useState<AIFeedbackResponse | null>(null);

  const readiness = useMemo(() => computeOverallReadiness(attempts), [attempts]);
  const subjectStats = useMemo(() => computeSubjectStats(attempts), [attempts]);
  const allUnits = useMemo(() => computeUnitStats(attempts), [attempts]);
  const weakTopics = useMemo(() => getWeakTopics(attempts, 10), [attempts]);

  const displayedUnits = useMemo(() => {
    const base =
      filterSubject === 'all'
        ? allUnits
        : allUnits.filter((u) => u.subjectId === filterSubject);
    return [...base].sort((a, b) => {
      if (a.attemptedCount === 0 && b.attemptedCount > 0) return 1;
      if (a.attemptedCount > 0 && b.attemptedCount === 0) return -1;
      return a.accuracyPercent - b.accuracyPercent;
    });
  }, [allUnits, filterSubject]);

  const handleGenerateAIFeedback = async () => {
    if (!isOnline) {
      setAiError(
        'You are offline. Reconnect to the internet to generate AI-powered weak-area feedback.'
      );
      return;
    }

    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch('/api/ai/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          overallAccuracy: readiness.overallAccuracy,
          totalSessions: readiness.totalSessions,
          subjectStats: subjectStats.map((s) => ({
            code: s.code,
            name: s.shortName,
            accuracyPercent: s.accuracyPercent,
            attemptedCount: s.attemptedCount,
          })),
          weakTopics: weakTopics.map((w) => ({
            subject: `${w.subjectCode} ${w.subjectName}`,
            unit: `Unit ${w.unitNumber} (${w.unitTitle})`,
            topic: w.topic,
            accuracyPercent: w.accuracyPercent,
            attemptedCount: w.attemptedCount,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate AI coaching feedback.');
      }
      setAiFeedback(data as AIFeedbackResponse);
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach AI feedback service.');
    } finally {
      setAiLoading(false);
    }
  };

  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1D2A25' : '#E2E9E3';
  const tickColor = isDark ? '#8FA69A' : '#5E7267';

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DCE3DD] dark:border-[#1D2A25]">
        <div>
          <p className="text-xs font-mono text-[#52655B] dark:text-[#8FA69A]">
            25 Syllabus Units · Topic Diagnostics · AI Remediation Plan
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1">
            Topic Analytics & AI Study Coach
          </h1>
        </div>

        <button
          type="button"
          disabled={aiLoading}
          onClick={handleGenerateAIFeedback}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#0F5132] text-white hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-60 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          {aiLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{aiFeedback ? 'Refresh AI Feedback' : 'Generate AI Weak-Area Feedback'}</span>
        </button>
      </div>

      {/* AI Study Coach Panel */}
      <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              AI-Powered Weak-Area Diagnosis
            </h2>
            <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
              Analyzes your exact missed topics across Data Structure, COA, DE, DSTL, and Python to
              build an exam-ready remediation plan.
            </p>
          </div>
          {!isOnline && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Offline</span>
            </span>
          )}
        </div>

        {aiError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 p-4 flex items-start gap-2.5 text-sm text-rose-800 dark:text-rose-200"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{aiError}</span>
          </div>
        )}

        {aiLoading && (
          <div className="py-8 flex flex-col items-center justify-center gap-3 text-sm text-[#52655B] dark:text-[#96ABA0]">
            <Loader2 className="w-6 h-6 animate-spin text-[#0F5132] dark:text-emerald-400" />
            <p>Analyzing your 5-subject performance metrics and preparing study recommendations...</p>
          </div>
        )}

        {!aiLoading && !aiFeedback && !aiError && (
          <div className="rounded-xl border border-dashed border-[#CED8D0] dark:border-[#24362F] bg-[#F4F6F4]/70 dark:bg-[#0E1613] p-6 text-center space-y-2">
            <p className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              Ready to diagnose your weak units
            </p>
            <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] max-w-lg mx-auto leading-relaxed">
              Click “Generate AI Weak-Area Feedback” above to receive targeted topic action plans,
              a multi-day revision schedule, and university exam writing tips based on your actual
              quiz and test history.
            </p>
          </div>
        )}

        {aiFeedback && !aiLoading && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-[#EBF5EF] dark:bg-emerald-950/35 border border-[#C6E1D0] dark:border-emerald-800/60">
              <p className="text-xs font-mono font-semibold text-[#0F5132] dark:text-emerald-300 mb-1">
                Executive Readiness Summary
              </p>
              <p className="text-sm text-[#14201A] dark:text-[#ECF2EE] leading-relaxed">
                {aiFeedback.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {aiFeedback.priorityWeakAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4]/60 dark:bg-[#0E1613] p-4 space-y-2"
                >
                  <p className="text-xs font-mono text-rose-700 dark:text-rose-400 font-semibold">
                    {area.subject} · {area.unit}
                  </p>
                  <h3 className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                    {area.topic}
                  </h3>
                  <p className="text-xs text-[#4B5F54] dark:text-[#96ABA0] leading-relaxed">
                    <strong className="text-[#14201A] dark:text-[#ECF2EE]">Diagnosis: </strong>
                    {area.diagnosis}
                  </p>
                  <p className="text-xs text-[#2F4238] dark:text-[#C4D6CC] leading-relaxed">
                    <strong className="text-[#14201A] dark:text-[#ECF2EE]">Action Plan: </strong>
                    {area.actionPlan}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2.5">
                <h3 className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                  Recommended Revision Schedule
                </h3>
                <div className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25] rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25]">
                  {aiFeedback.studySchedule.map((slot, idx) => (
                    <div key={idx} className="p-3.5 text-xs space-y-0.5">
                      <p className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                        {slot.day} · {slot.focus}
                      </p>
                      <p className="text-[#52655B] dark:text-[#96ABA0]">{slot.task}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-base font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                  High-Scoring University Exam Tips
                </h3>
                <ul className="space-y-2 text-xs text-[#2F4238] dark:text-[#C4D6CC] list-disc pl-5">
                  {aiFeedback.examWritingTips.map((tip, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Subject Accuracy Comparison Bar Chart */}
      <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
            Subject-Wise Mastery Comparison
          </h2>
          <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
            Average accuracy across all attempted questions per subject
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectStats} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="shortName" tick={{ fontSize: 12, fill: tickColor }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: tickColor }} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#0F1714' : '#FFFFFF',
                  borderColor: isDark ? '#24362F' : '#DCE3DD',
                  borderRadius: '0.625rem',
                  fontSize: '12px',
                  color: isDark ? '#ECF2EE' : '#14201A',
                }}
                formatter={(val) => [`${val ?? 0}%`, 'Accuracy']}
              />
              <Bar dataKey="accuracyPercent" radius={[6, 6, 0, 0]}>
                {subjectStats.map((entry) => (
                  <Cell key={entry.subjectId} fill={entry.chartColor} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Unit-Wise Mastery Matrix */}
      <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E6ECE7] dark:border-[#1D2A25] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              Unit-Wise Performance Matrix
            </h2>
            <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] mt-0.5">
              Sorted weakest-first so you can drill high-leverage units directly
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFilterSubject('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap cursor-pointer ${
                filterSubject === 'all'
                  ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#121B18] text-[#2F4238] dark:text-[#B4C7BC] border-[#DCE3DD] dark:border-[#1D2A25]'
              }`}
            >
              All 25 Units
            </button>
            {SUBJECTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFilterSubject(s.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap cursor-pointer ${
                  filterSubject === s.id
                    ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                    : 'bg-white dark:bg-[#121B18] text-[#2F4238] dark:text-[#B4C7BC] border-[#DCE3DD] dark:border-[#1D2A25]'
                }`}
              >
                {s.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-[#F4F6F4] dark:bg-[#0E1613] border-b border-[#E6ECE7] dark:border-[#1D2A25] text-xs font-medium text-[#5E7267] dark:text-[#8FA69A]">
                <th className="px-6 py-3">Subject & Unit</th>
                <th className="px-4 py-3">Attempted</th>
                <th className="px-4 py-3">Accuracy</th>
                <th className="px-4 py-3">Readiness</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25]">
              {displayedUnits.map((u) => (
                <tr
                  key={`${u.subjectId}-u${u.unitNumber}`}
                  className="hover:bg-[#F7FAF7] dark:hover:bg-[#16221E] transition-colors"
                >
                  <td className="px-6 py-3.5">
                    <p className="font-mono text-xs text-[#5E7267] dark:text-[#8FA69A]">
                      {u.subjectCode} · {u.subjectShortName} · Unit {u.unitNumber}
                    </p>
                    <p className="font-medium text-[#14201A] dark:text-[#ECF2EE] mt-0.5">
                      {u.unitTitle}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#52655B] dark:text-[#96ABA0]">
                    {u.correctCount} / {u.attemptedCount}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums text-[#14201A] dark:text-[#ECF2EE]">
                    {u.attemptedCount > 0 ? `${u.accuracyPercent}%` : '—'}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-semibold">
                    <span
                      className={
                        u.status === 'Exam Ready'
                          ? 'text-[#0F5132] dark:text-emerald-400'
                          : u.status === 'Developing'
                            ? 'text-amber-700 dark:text-amber-400'
                            : u.status === 'Needs Focus'
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-[#7A8F83] dark:text-[#6C8276]'
                      }
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onStartUnitQuiz(u.subjectId, u.unitNumber)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5132] dark:text-emerald-400 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Drill Unit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
