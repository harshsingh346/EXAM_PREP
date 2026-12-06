import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface PreloaderScreenProps {
  onComplete: () => void;
}

const TOTAL_DURATION_MS = 4000;
const EXIT_START_MS = 3100;

/**
 * Full-screen 4-second editorial preloader with smooth compositor-only
 * zoom-in entrance, gentle continuous scale push, hairline progress sweep,
 * and zoom-in fade-out transition into the workspace.
 */
export function PreloaderScreen({ onComplete }: PreloaderScreenProps) {
  const [phase, setPhase] = useState<'active' | 'exiting'>('active');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 300 : EXIT_START_MS;
    const totalDelay = prefersReduced ? 600 : TOTAL_DURATION_MS;

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, exitDelay);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, totalDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Sem3 ExamPrep Studio"
      data-preloader-phase={phase}
      initial={{ opacity: 1 }}
      animate={phase === 'exiting' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F4F6F4] dark:bg-[#0B110F] select-none ${
        phase === 'exiting' ? 'pointer-events-none' : ''
      }`}
    >
      {/* Subtle architectural botanical radial backdrop */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={
          phase === 'exiting'
            ? { opacity: 0, scale: 1.35 }
            : { opacity: 1, scale: 1.12 }
        }
        transition={{
          duration: phase === 'exiting' ? 0.9 : 3.1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] rounded-full border border-[#0F5132]/10 dark:border-emerald-400/10"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={
          phase === 'exiting'
            ? { opacity: 0, scale: 1.28 }
            : { opacity: 1, scale: 1.06 }
        }
        transition={{
          duration: phase === 'exiting' ? 0.9 : 3.1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] rounded-full border border-[#0F5132]/14 dark:border-emerald-400/14"
      />

      {/* Primary Zoom-In & Fade-Out Brand Lockup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={
          phase === 'exiting'
            ? { opacity: 0, scale: 1.24 }
            : { opacity: 1, scale: 1.07 }
        }
        transition={
          phase === 'exiting'
            ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
            : {
                opacity: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 3.1, ease: [0.16, 1, 0.3, 1] },
              }
        }
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <div className="mb-6 rounded-[22px] shadow-[0_18px_42px_-16px_rgba(15,81,50,0.38)] dark:shadow-[0_20px_50px_-14px_rgba(16,185,129,0.28)]">
          <BrandLogo size={92} />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE]">
          Sem3 ExamPrep
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 font-mono text-xs tracking-wide text-[#52655B] dark:text-[#8FA69A]"
        >
          B.Tech Semester III · 5 Subjects · 25 Units
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
