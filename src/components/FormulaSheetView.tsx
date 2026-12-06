import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Moon,
  Printer,
  Search,
  Sun,
} from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import type { SubjectId } from '../types/study';
import type { ThemeMode } from '../utils/storage';
import { BrandLogo } from './BrandLogo';

interface FormulaSheetViewProps {
  initialSubjectId?: SubjectId;
  initialUnitNumber?: number | 'all';
  standalone?: boolean;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  onExitStandalone?: () => void;
  onOpenStandalone?: (subjectId: SubjectId, unitNumber: number | 'all') => void;
}

export function FormulaSheetView({
  initialSubjectId = 'ds',
  initialUnitNumber = 'all',
  standalone = false,
  theme = 'light',
  onToggleTheme,
  onExitStandalone,
  onOpenStandalone,
}: FormulaSheetViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>(initialSubjectId);
  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>(initialUnitNumber);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (selectedSubject !== 'all' && f.subjectId !== selectedSubject) return false;
      if (selectedUnit !== 'all' && f.unitNumber !== selectedUnit) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        f.expression.toLowerCase().includes(q) ||
        f.variables.toLowerCase().includes(q) ||
        f.whenToUse.toLowerCase().includes(q)
      );
    });
  }, [selectedSubject, selectedUnit, query]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      // Ignore clipboard permission denials cleanly
    }
  };

  const standaloneHref =
    selectedSubject === 'all'
      ? '?view=formulas'
      : `?view=formulas&subject=${selectedSubject}${selectedUnit !== 'all' ? `&unit=${selectedUnit}` : ''}`;

  const activeSubjectMeta = selectedSubject !== 'all' ? SUBJECT_MAP[selectedSubject] : null;

  return (
    <div className={standalone ? 'min-h-screen bg-[#F4F6F4] dark:bg-[#0B110F]' : ''}>
      {standalone && (
        <header className="no-print sticky top-0 z-30 h-16 border-b border-[#DCE3DD] dark:border-[#1D2A25] bg-white/92 dark:bg-[#0F1714]/92 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo size={32} className="shrink-0" />
            <div className="min-w-0">
              <p className="font-display font-semibold text-base text-[#14201A] dark:text-[#ECF2EE] truncate">
                Sem3 Formula Hub
              </p>
              <p className="text-[11px] text-[#5E7267] dark:text-[#8FA69A] truncate">
                Dedicated Unit-Wise Reference Platform · Offline Ready
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#CBD6CD] dark:border-[#24362F] text-[#2A3B32] dark:text-[#D5E3DB] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle color theme"
                className="p-2 rounded-lg border border-[#CBD6CD] dark:border-[#24362F] text-[#2A3B32] dark:text-[#D5E3DB] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
            {onExitStandalone && (
              <button
                type="button"
                onClick={onExitStandalone}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Study Studio</span>
              </button>
            )}
          </div>
        </header>
      )}

      <div className={standalone ? 'max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6' : 'space-y-6'}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DCE3DD] dark:border-[#1D2A25]">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#0F5132] dark:text-emerald-400 font-semibold">
              Reference Desk · {FORMULAS.length} Sheets Indexed
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-1">
              Unit-Wise Formula Sheet Hub
            </h1>
            <p className="mt-1.5 text-sm text-[#52655B] dark:text-[#8FA69A]">
              Quick-reference equations, derivations, complexities, and syntax across all 5 Semester
              III subjects.
            </p>
          </div>

          {!standalone && (
            <div className="no-print flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD6CD] dark:border-[#24362F] bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#D5E3DB] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print / PDF</span>
              </button>

              {onOpenStandalone ? (
                <button
                  type="button"
                  onClick={() =>
                    onOpenStandalone(
                      selectedSubject === 'all' ? 'ds' : selectedSubject,
                      selectedUnit
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#0F5132] hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Standalone Hub</span>
                </button>
              ) : null}

              <a
                href={standaloneHref}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Formula Sheet Hub in a separate browser tab"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#0F5132]/30 dark:border-emerald-700/70 text-[#0F5132] dark:text-emerald-300 hover:bg-[#EBF5EF] dark:hover:bg-emerald-950/40 transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>New Tab</span>
              </a>
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <div className="no-print space-y-3">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter formulas by subject">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSubject === 'all'}
              onClick={() => {
                setSelectedSubject('all');
                setSelectedUnit('all');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                selectedSubject === 'all'
                  ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                  : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#C5D4CC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
              }`}
            >
              All 5 Subjects
            </button>
            {SUBJECTS.map((subj) => (
              <button
                key={subj.id}
                type="button"
                role="tab"
                aria-selected={selectedSubject === subj.id}
                onClick={() => {
                  setSelectedSubject(subj.id);
                  setSelectedUnit('all');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  selectedSubject === subj.id
                    ? 'bg-[#0F5132] text-white border-[#0F5132] dark:bg-emerald-600 dark:border-emerald-600'
                    : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#C5D4CC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
                }`}
              >
                {subj.code} · {subj.shortName}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#788D82] dark:text-[#637B6F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="formula-search-input" className="sr-only">
                Search formulas, laws, or syntax
              </label>
              <input
                id="formula-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search formulas (e.g., Booth, IEEE-754, EMAT, AVL, De Morgan, loc)..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] text-[#14201A] dark:text-[#ECF2EE] placeholder:text-[#788D82] dark:placeholder:text-[#637B6F] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/30 dark:focus:ring-emerald-500/40"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedUnit('all')}
                className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedUnit === 'all'
                    ? 'bg-[#14201A] text-white border-[#14201A] dark:bg-emerald-600 dark:border-emerald-600'
                    : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#C5D4CC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
                }`}
              >
                All Units
              </button>
              {[1, 2, 3, 4, 5].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setSelectedUnit(u)}
                  className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                    selectedUnit === u
                      ? 'bg-[#14201A] text-white border-[#14201A] dark:bg-emerald-600 dark:border-emerald-600'
                      : 'bg-white dark:bg-[#121B18] text-[#2A3B32] dark:text-[#C5D4CC] border-[#DCE3DD] dark:border-[#1D2A25] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E]'
                  }`}
                >
                  Unit {u}
                </button>
              ))}
            </div>
          </div>

          {activeSubjectMeta && selectedUnit !== 'all' && (
            <p className="text-xs font-mono text-[#5E7267] dark:text-[#8FA69A]">
              Showing {activeSubjectMeta.code} · Unit {selectedUnit}:{' '}
              {activeSubjectMeta.units.find((u) => u.unitNumber === selectedUnit)?.title}
            </p>
          )}
        </div>

        {/* Formula Cards */}
        {filteredFormulas.length === 0 ? (
          <div className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#14201A] dark:text-[#ECF2EE]">
              No matching formulas found
            </p>
            <p className="mt-1 text-sm text-[#52655B] dark:text-[#8FA69A]">
              Try clearing the search query or switching back to All Units.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredFormulas.map((item) => {
              const subj = SUBJECT_MAP[item.subjectId];
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#DCE3DD] dark:border-[#1D2A25] bg-white dark:bg-[#121B18] overflow-hidden flex flex-col justify-between break-inside-avoid"
                >
                  <div className="h-1 w-full" style={{ backgroundColor: subj.chartColor }} />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-mono font-medium text-[#5E7267] dark:text-[#8FA69A] tabular-nums">
                            {subj.code} · {subj.shortName} · Unit {item.unitNumber}
                          </p>
                          <h2 className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE] mt-0.5">
                            {item.title}
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.expression)}
                          aria-label={`Copy formula ${item.title}`}
                          className="no-print shrink-0 p-1.5 rounded-lg border border-[#DCE3DD] dark:border-[#24362F] text-[#5E7267] dark:text-[#8FA69A] hover:text-[#14201A] dark:hover:text-[#ECF2EE] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <Check className="w-3.5 h-3.5 text-[#0F5132] dark:text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <pre className="p-3.5 rounded-xl bg-[#F4F6F4] dark:bg-[#0E1613] border border-[#DCE3DD] dark:border-[#1D2A25] font-mono text-xs sm:text-[13px] leading-relaxed text-[#0E3A24] dark:text-emerald-300 whitespace-pre-wrap overflow-x-auto">
                        {item.expression}
                      </pre>

                      <div className="space-y-1.5 text-xs leading-relaxed text-[#52655B] dark:text-[#96ABA0]">
                        <p>
                          <span className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                            Variables / Notes:{' '}
                          </span>
                          {item.variables}
                        </p>
                        <p>
                          <span className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                            When to use:{' '}
                          </span>
                          {item.whenToUse}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E6ECE7] dark:border-[#1D2A25] text-xs text-[#2A3B32] dark:text-[#C5D4CC]">
                      <span className="font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                        Quick Example:{' '}
                      </span>
                      <span className="font-mono text-[12px]">{item.example}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
