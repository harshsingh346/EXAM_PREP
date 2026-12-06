import { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Play,
  Sigma,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { getQuestionsByUnit } from '../data/questions';
import type { SubjectId } from '../types/study';
import type { UnitAnalytics } from '../utils/analytics';
import { LongAnswerPanel } from './LongAnswerPanel';

interface PracticeHubViewProps {
  unitStats: UnitAnalytics[];
  initialSubjectId?: SubjectId;
  onStartQuiz: (subjectId: SubjectId, unitNumber: number) => void;
  onStartTest: (subjectId: SubjectId, unitNumber: number) => void;
  onOpenFormulas: (subjectId: SubjectId, unitNumber: number) => void;
}

export function PracticeHubView({
  unitStats,
  initialSubjectId = 'ds',
  onStartQuiz,
  onStartTest,
  onOpenFormulas,
}: PracticeHubViewProps) {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>(initialSubjectId);
  const [expandedSolutionsUnit, setExpandedSolutionsUnit] = useState<number | null>(null);

  const subject = SUBJECT_MAP[activeSubjectId];

  const getUnitMetric = (unitNumber: number) =>
    unitStats.find((u) => u.subjectId === activeSubjectId && u.unitNumber === unitNumber);

  return (
    <div className="space-y-7">
      <div className="pb-5 border-b border-[#DCE3DD] dark:border-[#1D2A25]">
        <p className="text-xs font-mono text-[#52655B] dark:text-[#8FA69A]">
          Interactive Unit-Wise Quizzes · Timed Exam Tests · Model Solutions
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1">
          Subject Practice & Unit Tests
        </h1>
      </div>

      {/* Subject Selector Segmented Bar */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Select Semester III subject"
      >
        {SUBJECTS.map((s) => {
          const isActive = s.id === activeSubjectId;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveSubjectId(s.id);
                setExpandedSolutionsUnit(null);
              }}
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#121B18] text-[#2F4238] dark:text-[#B4C7BC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
              }`}
            >
              <span className="font-mono text-xs opacity-80 mr-1.5">{s.code}</span>
              <span>{s.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Active Subject Banner & Original PDFs */}
      <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
        <div className="h-1 w-full" style={{ backgroundColor: subject.chartColor }} />
        <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
              {subject.code} · 5 Units · High-Probability Exam Bank
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#14201A] dark:text-[#ECF2EE] mt-0.5">
              {subject.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={subject.questionsPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#CED8D0] dark:border-[#24362F] text-[#1D3026] dark:text-[#D5E3DA] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] whitespace-nowrap"
            >
              <FileText
                className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>Original Questions PDF</span>
            </a>
            <a
              href={subject.solutionsPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#CED8D0] dark:border-[#24362F] text-[#1D3026] dark:text-[#D5E3DA] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] whitespace-nowrap"
            >
              <BookOpen
                className="w-3.5 h-3.5 text-[#0E7490] dark:text-cyan-400"
                aria-hidden="true"
              />
              <span>Original Solutions PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* Unit List */}
      <div className="space-y-4">
        {subject.units.map((unit) => {
          const questions = getQuestionsByUnit(activeSubjectId, unit.unitNumber);
          const metric = getUnitMetric(unit.unitNumber);
          const isSolutionsOpen = expandedSolutionsUnit === unit.unitNumber;

          return (
            <article
              key={unit.unitNumber}
              className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden"
            >
              <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5E7267] dark:text-[#8FA69A] tabular-nums">
                    <span className="font-mono font-semibold text-[#0F5132] dark:text-emerald-400">
                      Unit 0{unit.unitNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{questions.length} Exam Questions</span>
                    <span aria-hidden="true">·</span>
                    {metric && metric.attemptedCount > 0 ? (
                      <span
                        className={
                          metric.accuracyPercent >= 80
                            ? 'text-[#0F5132] dark:text-emerald-400 font-semibold'
                            : metric.accuracyPercent >= 60
                              ? 'text-amber-700 dark:text-amber-400 font-semibold'
                              : 'text-rose-700 dark:text-rose-400 font-semibold'
                        }
                      >
                        Accuracy {metric.accuracyPercent}% ({metric.status})
                      </span>
                    ) : (
                      <span>Not Attempted Yet</span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                    {unit.title}
                  </h3>

                  <p className="text-xs text-[#5E7267] dark:text-[#8FA69A] line-clamp-2">
                    Topics: {questions.map((q) => q.topic).join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onStartQuiz(activeSubjectId, unit.unitNumber)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5132] text-white hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Unit Quiz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartTest(activeSubjectId, unit.unitNumber)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#CED8D0] dark:border-[#24362F] bg-[#F4F6F4] dark:bg-[#17231E] text-[#14201A] dark:text-[#ECF2EE] hover:bg-[#E6ECE7] dark:hover:bg-[#1F2F28] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Timed Test</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenFormulas(activeSubjectId, unit.unitNumber)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#DCE3DD] dark:border-[#1D2A25] text-[#2F4238] dark:text-[#B4C7BC] hover:bg-[#F4F6F4] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Formulas</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSolutionsUnit(isSolutionsOpen ? null : unit.unitNumber)
                    }
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg text-[#52655B] dark:text-[#96ABA0] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Study Solutions</span>
                    {isSolutionsOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {isSolutionsOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#E6ECE7] dark:border-[#1D2A25] bg-[#F4F6F4]/70 dark:bg-[#0E1613] space-y-5">
                  <p className="text-xs font-mono font-medium text-[#5E7267] dark:text-[#8FA69A]">
                    Complete Long-Form Solutions · {subject.code} Unit {unit.unitNumber}
                  </p>
                  {questions.map((q) => (
                    <LongAnswerPanel
                      key={q.id}
                      title={`Q${q.questionNumber}. ${q.topic}`}
                      examPrompt={q.examPrompt}
                      longAnswer={q.longAnswer}
                      rubricPoints={q.rubricPoints}
                    />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
