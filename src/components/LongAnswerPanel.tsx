import { BookOpen, CheckCircle2, Code2, Lightbulb, Table as TableIcon } from 'lucide-react';
import type { LongAnswerContent } from '../types/study';
import { RichInlineText } from './RichInlineText';

interface LongAnswerPanelProps {
  examPrompt?: string;
  longAnswer: LongAnswerContent;
  rubricPoints?: string[];
  title?: string;
}

export function LongAnswerPanel({
  examPrompt,
  longAnswer,
  rubricPoints,
  title = 'Complete Long-Form Exam Solution',
}: LongAnswerPanelProps) {
  return (
    <section className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden">
      <div className="px-5 py-3.5 border-b border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4]/80 dark:bg-[#0E1613] flex items-center gap-2">
        <BookOpen className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0" aria-hidden="true" />
        <h3 className="font-display text-base font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE]">
          {title}
        </h3>
      </div>

      <div className="p-5 sm:p-6 space-y-5 text-sm leading-relaxed text-[#33463C] dark:text-[#C5D4CC]">
        {examPrompt && (
          <div className="pb-4 border-b border-[#E6ECE7] dark:border-[#1D2A25]">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A] mb-1.5">
              University Exam Question
            </p>
            <p className="font-medium text-[#14201A] dark:text-[#ECF2EE]">
              <RichInlineText text={examPrompt} />
            </p>
          </div>
        )}

        <div>
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A] mb-1.5">
            Core Concept & Overview
          </p>
          <p className="text-[#14201A] dark:text-[#ECF2EE]">
            <RichInlineText text={longAnswer.summary} />
          </p>
        </div>

        <div>
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A] mb-2">
            Detailed Point-by-Point Explanation
          </p>
          <ol className="space-y-2.5 list-decimal pl-5 marker:text-[#0F5132] dark:marker:text-emerald-400 marker:font-semibold">
            {longAnswer.keyPoints.map((pt, idx) => (
              <li key={idx} className="pl-1 text-[#2A3B32] dark:text-[#CBD9D1]">
                <RichInlineText text={pt} />
              </li>
            ))}
          </ol>
        </div>

        {longAnswer.workedExample && (
          <div className="rounded-xl bg-[#F4F6F4] dark:bg-[#0E1613] border border-[#DCE3DD] dark:border-[#1D2A25] p-4">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A] mb-2">
              Worked Example / Step-by-Step Trace
            </p>
            <pre className="font-mono text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap text-[#14201A] dark:text-[#DCE8E1] overflow-x-auto">
              {longAnswer.workedExample}
            </pre>
          </div>
        )}

        {longAnswer.codeBlock && (
          <div className="rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25] overflow-hidden">
            <div className="px-3.5 py-2 bg-[#EBF0EC] dark:bg-[#17231E] border-b border-[#DCE3DD] dark:border-[#24362F] flex items-center gap-2 text-xs font-mono font-medium text-[#2A3B32] dark:text-[#B9CBC1]">
              <Code2 className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400" aria-hidden="true" />
              <span>{longAnswer.codeBlock.language.toUpperCase()} Implementation</span>
            </div>
            <pre className="p-4 bg-[#0B110F] text-[#E6F0EA] font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
              <code>{longAnswer.codeBlock.code}</code>
            </pre>
          </div>
        )}

        {longAnswer.comparisonTable && (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A]">
              <TableIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exam Comparison Table</span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#DCE3DD] dark:border-[#1D2A25]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F4F6F4] dark:bg-[#0E1613] border-b border-[#DCE3DD] dark:border-[#1D2A25]">
                    {longAnswer.comparisonTable.headers.map((header, idx) => (
                      <th
                        key={idx}
                        className="px-3.5 py-2.5 font-semibold text-[#14201A] dark:text-[#ECF2EE]"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6ECE7] dark:divide-[#1D2A25]">
                  {longAnswer.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="bg-white dark:bg-[#121B18]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 align-top ${
                            cIdx === 0
                              ? 'font-medium text-[#14201A] dark:text-[#ECF2EE]'
                              : 'text-[#33463C] dark:text-[#C5D4CC]'
                          }`}
                        >
                          <RichInlineText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/50 p-3.5 flex items-start gap-2.5">
          <Lightbulb
            className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <span className="font-semibold text-amber-950 dark:text-amber-200">Exam Tip: </span>
            <span className="text-amber-900/90 dark:text-amber-100/90">
              <RichInlineText text={longAnswer.examTip} />
            </span>
          </div>
        </div>

        {rubricPoints && rubricPoints.length > 0 && (
          <div className="pt-3 border-t border-[#E6ECE7] dark:border-[#1D2A25]">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5E7267] dark:text-[#8FA69A] mb-2">
              Full-Marks Scoring Checklist
            </p>
            <ul className="space-y-1.5">
              {rubricPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#2A3B32] dark:text-[#CBD9D1]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0F5132] dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <RichInlineText text={point} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
