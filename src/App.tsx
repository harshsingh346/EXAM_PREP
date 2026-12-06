import { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { QuizAttempt, SM2CardState, SM2Rating, SubjectId } from './types/study';
import { getQuestionsBySubject, getQuestionsByUnit } from './data/questions';
import { computeUnitStats } from './utils/analytics';
import { createInitialCard, getDueCards, reviewCard } from './utils/sm2';
import {
  loadAttempts,
  loadSM2Cards,
  loadTheme,
  resetAllProgress,
  saveAttempts,
  saveSM2Cards,
  saveTheme,
  type ThemeMode,
} from './utils/storage';
import { InstallAppModal, OfflineBanner, PWAInstallButton } from './components/PWAControls';
import { usePWAInstall } from './hooks/usePWAInstall';
import { DashboardView } from './components/DashboardView';
import { PracticeHubView } from './components/PracticeHubView';
import { QuizSessionView } from './components/QuizSessionView';
import { TestSessionView } from './components/TestSessionView';
import { SpacedReviewView } from './components/SpacedReviewView';
import { FormulaSheetView } from './components/FormulaSheetView';
import { AnalyticsView } from './components/AnalyticsView';
import { BrandLogo } from './components/BrandLogo';
import { PreloaderScreen } from './components/PreloaderScreen';

type AppTab = 'dashboard' | 'practice' | 'spaced-review' | 'formulas' | 'analytics';

interface ActiveSession {
  mode: 'quiz' | 'test';
  subjectId: SubjectId;
  unitNumber: number;
}

function getInitialFormulaQuery(): {
  isStandalone: boolean;
  subjectId: SubjectId;
  unitNumber: number | 'all';
} {
  if (typeof window === 'undefined') {
    return { isStandalone: false, subjectId: 'ds', unitNumber: 'all' };
  }
  const params = new URLSearchParams(window.location.search);
  const isStandalone = params.get('view') === 'formulas';
  const subjParam = params.get('subject');
  const validSubjects: SubjectId[] = ['ds', 'coa', 'de', 'dstl', 'python'];
  const subjectId = validSubjects.includes(subjParam as SubjectId)
    ? (subjParam as SubjectId)
    : 'ds';
  const unitRaw = Number(params.get('unit'));
  const unitNumber = unitRaw >= 1 && unitRaw <= 5 ? unitRaw : 'all';
  return { isStandalone, subjectId, unitNumber };
}

export default function App() {
  const initialQuery = useMemo(() => getInitialFormulaQuery(), []);
  const [standaloneFormulas, setStandaloneFormulas] = useState<boolean>(initialQuery.isStandalone);
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [practiceSubject, setPracticeSubject] = useState<SubjectId>('ds');
  const [formulaContext, setFormulaContext] = useState<{
    subjectId: SubjectId;
    unitNumber: number | 'all';
  }>({
    subjectId: initialQuery.subjectId,
    unitNumber: initialQuery.unitNumber,
  });
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const pwa = usePWAInstall();
  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') !== '1';
  });

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() => loadAttempts());
  const [sm2Cards, setSm2Cards] = useState<Record<string, SM2CardState>>(() => loadSM2Cards());

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  const unitStats = useMemo(() => computeUnitStats(attempts), [attempts]);
  const dueCount = useMemo(() => getDueCards(sm2Cards).length, [sm2Cards]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCompleteAttempt = (attempt: QuizAttempt) => {
    const updatedAttempts = [attempt, ...attempts];
    setAttempts(updatedAttempts);
    saveAttempts(updatedAttempts);

    const now = new Date();
    const nextCards: Record<string, SM2CardState> = { ...sm2Cards };
    for (const detail of attempt.details) {
      const existing = nextCards[detail.questionId] ?? createInitialCard(detail.questionId, now);
      if (detail.isCorrect) {
        nextCards[detail.questionId] = reviewCard(existing, 4, now);
      } else {
        const lapsed = reviewCard(existing, 1, now);
        nextCards[detail.questionId] = {
          ...lapsed,
          nextReviewAt: now.toISOString(),
        };
      }
    }
    setSm2Cards(nextCards);
    saveSM2Cards(nextCards);
  };

  const handleRateSM2Card = (questionId: string, rating: SM2Rating) => {
    const now = new Date();
    const current = sm2Cards[questionId] ?? createInitialCard(questionId, now);
    const updated = {
      ...sm2Cards,
      [questionId]: reviewCard(current, rating, now),
    };
    setSm2Cards(updated);
    saveSM2Cards(updated);
  };

  const handleEnrollSubjectCards = (subjectId: SubjectId) => {
    const now = new Date();
    const questions = getQuestionsBySubject(subjectId);
    const nextCards: Record<string, SM2CardState> = { ...sm2Cards };
    let added = 0;
    for (const q of questions) {
      if (!nextCards[q.id] && added < 5) {
        nextCards[q.id] = createInitialCard(q.id, now);
        added += 1;
      }
    }
    if (added === 0) {
      for (const q of questions.slice(0, 5)) {
        const existing = nextCards[q.id] ?? createInitialCard(q.id, now);
        nextCards[q.id] = { ...existing, nextReviewAt: now.toISOString() };
      }
    }
    setSm2Cards(nextCards);
    saveSM2Cards(nextCards);
  };

  const handleResetProgress = () => {
    const cleared = resetAllProgress();
    setAttempts(cleared.attempts);
    setSm2Cards(cleared.sm2Cards);
  };

  const openStandaloneFormulas = (subjectId: SubjectId, unitNumber: number | 'all') => {
    setFormulaContext({ subjectId, unitNumber });
    setStandaloneFormulas(true);
    const url = `?view=formulas&subject=${subjectId}${unitNumber !== 'all' ? `&unit=${unitNumber}` : ''}`;
    window.history.pushState({}, '', url);
  };

  const exitStandaloneFormulas = () => {
    setStandaloneFormulas(false);
    setActiveTab('formulas');
    window.history.pushState({}, '', window.location.pathname);
  };

  const navigateTo = (tab: AppTab) => {
    setActiveSession(null);
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (standaloneFormulas) {
    return (
      <>
        <OfflineBanner />
        <FormulaSheetView
          standalone
          initialSubjectId={formulaContext.subjectId}
          initialUnitNumber={formulaContext.unitNumber}
          theme={theme}
          onToggleTheme={toggleTheme}
          onExitStandalone={exitStandaloneFormulas}
        />
      </>
    );
  }

  const navItems: { id: AppTab; label: string; count?: number }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'practice', label: 'Practice' },
    { id: 'spaced-review', label: 'Spaced Review', count: dueCount },
    { id: 'formulas', label: 'Formulas' },
    { id: 'analytics', label: 'Analytics' },
  ];

  const activeSessionQuestions = activeSession
    ? getQuestionsByUnit(activeSession.subjectId, activeSession.unitNumber)
    : [];

  return (
    <div className="min-h-screen bg-[#F4F6F4] dark:bg-[#0B110F] text-[#14201A] dark:text-[#ECF2EE] flex flex-col">
      {showPreloader && <PreloaderScreen onComplete={handlePreloaderComplete} />}
      <OfflineBanner />

      {/* Editorial 3-Zone Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 h-14 lg:h-16 border-b border-[#DCE3DD] dark:border-[#1D2A25] bg-[#FFFFFF]/92 dark:bg-[#0F1714]/92 backdrop-blur-md">
        <div className="h-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line Brand Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#3A4D43] dark:text-[#A3B8AC] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BrandLogo size={30} className="shrink-0" />
              <span className="font-display text-lg font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE]">
                Sem3 ExamPrep
              </span>
            </button>
          </div>

          {/* Zone 2: Clean Typography Nav Links (Desktop) */}
          <nav
            className="hidden lg:flex items-center gap-7 h-full"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isCurrent = !activeSession && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`relative h-full inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#0F5132] dark:text-emerald-300'
                      : 'text-[#52655B] dark:text-[#96ABA0] hover:text-[#14201A] dark:hover:text-[#ECF2EE]'
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.count === 'number' && item.count > 0 && (
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#0F5132] dark:text-emerald-400">
                      ({item.count})
                    </span>
                  )}
                  {isCurrent && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0F5132] dark:bg-emerald-400"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Install + Theme Toggle + Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton pwa={pwa} onOpenGuide={() => setInstallModalOpen(true)} />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-lg border border-[#DCE3DD] dark:border-[#1D2A25] text-[#3A4D43] dark:text-[#A3B8AC] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('practice')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F5132] text-white hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Practice
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#0B110F]/65 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[82vw] bg-white dark:bg-[#0F1714] h-full border-r border-[#DCE3DD] dark:border-[#1D2A25] flex flex-col">
            <div className="h-14 px-4 border-b border-[#DCE3DD] dark:border-[#1D2A25] flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                <BrandLogo size={26} className="shrink-0" />
                <span className="font-display font-semibold text-base text-[#14201A] dark:text-[#ECF2EE]">
                  Sem3 ExamPrep
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-[#52655B] dark:text-[#96ABA0] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isCurrent = !activeSession && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                      isCurrent
                        ? 'bg-[#E6F1EB] text-[#0F5132] dark:bg-emerald-950/70 dark:text-emerald-300'
                        : 'text-[#3A4D43] dark:text-[#A3B8AC] hover:bg-[#F4F6F4] dark:hover:bg-[#17231E]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {typeof item.count === 'number' && item.count > 0 && (
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#0F5132] dark:text-emerald-400">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {!pwa.isInstalled && (
              <div className="p-3 border-t border-[#DCE3DD] dark:border-[#1D2A25]">
                <PWAInstallButton
                  pwa={pwa}
                  variant="drawer"
                  onOpenGuide={() => {
                    setMobileMenuOpen(false);
                    setInstallModalOpen(true);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      <InstallAppModal
        open={installModalOpen}
        pwa={pwa}
        onClose={() => setInstallModalOpen(false)}
      />

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        {activeSession?.mode === 'quiz' ? (
          <QuizSessionView
            subjectId={activeSession.subjectId}
            unitNumber={activeSession.unitNumber}
            questions={activeSessionQuestions}
            onComplete={handleCompleteAttempt}
            onExit={() => {
              setActiveSession(null);
              setActiveTab('practice');
            }}
            onGoAnalytics={() => navigateTo('analytics')}
            onGoSpacedReview={() => navigateTo('spaced-review')}
          />
        ) : activeSession?.mode === 'test' ? (
          <TestSessionView
            subjectId={activeSession.subjectId}
            unitNumber={activeSession.unitNumber}
            questions={activeSessionQuestions}
            onComplete={handleCompleteAttempt}
            onExit={() => {
              setActiveSession(null);
              setActiveTab('practice');
            }}
            onGoAnalytics={() => navigateTo('analytics')}
          />
        ) : activeTab === 'dashboard' ? (
          <DashboardView
            attempts={attempts}
            sm2Cards={sm2Cards}
            theme={theme}
            onSelectSubject={(subj) => {
              setPracticeSubject(subj);
              navigateTo('practice');
            }}
            onGoSpacedReview={() => navigateTo('spaced-review')}
            onGoAnalytics={() => navigateTo('analytics')}
            onGoFormulas={() => navigateTo('formulas')}
            onResetProgress={handleResetProgress}
          />
        ) : activeTab === 'practice' ? (
          <PracticeHubView
            unitStats={unitStats}
            initialSubjectId={practiceSubject}
            onStartQuiz={(subjectId, unitNumber) => {
              setPracticeSubject(subjectId);
              setActiveSession({ mode: 'quiz', subjectId, unitNumber });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartTest={(subjectId, unitNumber) => {
              setPracticeSubject(subjectId);
              setActiveSession({ mode: 'test', subjectId, unitNumber });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenFormulas={(subjectId, unitNumber) => {
              setFormulaContext({ subjectId, unitNumber });
              setActiveTab('formulas');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeTab === 'spaced-review' ? (
          <SpacedReviewView
            sm2Cards={sm2Cards}
            onRateCard={handleRateSM2Card}
            onEnrollSubjectCards={handleEnrollSubjectCards}
          />
        ) : activeTab === 'formulas' ? (
          <FormulaSheetView
            key={`${formulaContext.subjectId}-${formulaContext.unitNumber}`}
            initialSubjectId={formulaContext.subjectId}
            initialUnitNumber={formulaContext.unitNumber}
            theme={theme}
            onOpenStandalone={openStandaloneFormulas}
          />
        ) : (
          <AnalyticsView
            attempts={attempts}
            theme={theme}
            onStartUnitQuiz={(subjectId, unitNumber) => {
              setPracticeSubject(subjectId);
              setActiveSession({ mode: 'quiz', subjectId, unitNumber });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-[#DCE3DD] dark:border-[#1D2A25] mt-8">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5E7267] dark:text-[#849B8F]">
          <p className="font-display font-medium text-[#14201A] dark:text-[#ECF2EE]">
            Sem3 ExamPrep Studio
          </p>
          <p>
            BCS301 · BCS302 · BOE310 · BCS303 · BCC302 · Offline-Ready Study Workspace
          </p>
        </div>
      </footer>
    </div>
  );
}
