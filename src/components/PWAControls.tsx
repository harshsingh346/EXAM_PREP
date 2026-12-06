import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import type { PWAInstallState } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { BrandLogo } from './BrandLogo';

interface PWAInstallButtonProps {
  pwa: PWAInstallState;
  variant?: 'header' | 'drawer';
  onOpenGuide: () => void;
}

export function PWAInstallButton({
  pwa,
  variant = 'header',
  onOpenGuide,
}: PWAInstallButtonProps) {
  if (pwa.isInstalled) return null;

  const handleClick = async () => {
    if (pwa.canInstall) {
      const result = await pwa.promptInstall();
      if (result === 'accepted') return;
    }
    onOpenGuide();
  };

  if (variant === 'drawer') {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-semibold rounded-lg border border-[#0F5132]/30 bg-[#E6F1EB] text-[#0F5132] hover:bg-[#D5E9DE] dark:border-emerald-400/30 dark:bg-emerald-950/70 dark:text-emerald-300 dark:hover:bg-emerald-900/60 transition-colors whitespace-nowrap cursor-pointer"
      >
        <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Install Mobile App</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Install Mobile App"
      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#0F5132]/30 bg-[#E6F1EB] text-[#0F5132] hover:bg-[#D5E9DE] dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span className="sm:hidden">Install</span>
      <span className="hidden sm:inline">Install App</span>
    </button>
  );
}

interface InstallAppModalProps {
  open: boolean;
  pwa: PWAInstallState;
  onClose: () => void;
}

export function InstallAppModal({ open, pwa, onClose }: InstallAppModalProps) {
  const [platformTab, setPlatformTab] = useState<'android' | 'ios'>(() =>
    pwa.isIOS ? 'ios' : 'android'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopyLink = async () => {
    if (!appUrl) return;
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = appUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDirectInstall = async () => {
    const outcome = await pwa.promptInstall();
    if (outcome === 'accepted') {
      onClose();
    }
  };

  const androidSteps = [
    {
      num: '01',
      title: 'Open in Google Chrome',
      detail: 'Open this app link in Google Chrome on your Android phone.',
      icon: Smartphone,
    },
    {
      num: '02',
      title: 'Open browser menu',
      detail: 'Tap the three-dot menu icon in the top-right corner of Chrome.',
      icon: MoreVertical,
    },
    {
      num: '03',
      title: 'Install to Home screen',
      detail: 'Tap "Install app" or "Add to Home screen", then tap Install.',
      icon: Download,
    },
  ];

  const iosSteps = [
    {
      num: '01',
      title: 'Open in Safari',
      detail: 'Open this app link in Safari on your iPhone or iPad.',
      icon: Smartphone,
    },
    {
      num: '02',
      title: 'Tap the Share button',
      detail: 'Tap the Share icon (square with upward arrow) in the bottom toolbar.',
      icon: Share,
    },
    {
      num: '03',
      title: 'Add to Home Screen',
      detail: 'Scroll down, tap "Add to Home Screen", then tap Add in the top right.',
      icon: PlusSquare,
    },
  ];

  const steps = platformTab === 'android' ? androidSteps : iosSteps;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0B110F]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-xl bg-white dark:bg-[#121B18] border border-[#DCE3DD] dark:border-[#1D2A25] shadow-2xl p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size={40} className="shrink-0" />
            <div>
              <h2
                id="install-app-modal-title"
                className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#14201A] dark:text-[#ECF2EE]"
              >
                Install Sem3 ExamPrep
              </h2>
              <p className="text-xs sm:text-sm text-[#52655B] dark:text-[#96ABA0]">
                Use as a full-screen mobile app with offline access.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install guide"
            className="p-2 -mr-1 -mt-1 rounded-lg text-[#52655B] dark:text-[#96ABA0] hover:bg-[#EBF0EC] dark:hover:bg-[#17231E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Native One-Tap Install if supported by browser */}
        {pwa.canInstall && (
          <div className="mt-5">
            <button
              type="button"
              onClick={handleDirectInstall}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F5132] text-white hover:bg-[#0B3D26] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Install App Now</span>
            </button>
          </div>
        )}

        {/* Copy App Link Box */}
        <div className="mt-5 rounded-lg border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4] dark:bg-[#0B110F] p-3">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-medium text-[#52655B] dark:text-[#96ABA0]">
              App Link for Mobile Browser
            </span>
            {pwa.isInIframe && (
              <span className="text-[11px] font-medium text-[#0F5132] dark:text-emerald-400">
                Open outside preview
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 min-w-0 font-mono text-xs text-[#14201A] dark:text-[#ECF2EE] bg-white dark:bg-[#121B18] border border-[#DCE3DD] dark:border-[#1D2A25] rounded-md px-2.5 py-2 truncate">
              {appUrl}
            </code>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-[#0F5132]/30 bg-[#E6F1EB] text-[#0F5132] hover:bg-[#D5E9DE] dark:border-emerald-400/30 dark:bg-emerald-950/70 dark:text-emerald-300 dark:hover:bg-emerald-900/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Platform Switcher */}
        <div
          className="mt-5 grid grid-cols-2 border-b border-[#DCE3DD] dark:border-[#1D2A25]"
          role="tablist"
          aria-label="Choose mobile platform"
        >
          <button
            type="button"
            role="tab"
            aria-selected={platformTab === 'android'}
            onClick={() => setPlatformTab('android')}
            className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              platformTab === 'android'
                ? 'border-[#0F5132] text-[#0F5132] dark:border-emerald-400 dark:text-emerald-300'
                : 'border-transparent text-[#52655B] dark:text-[#96ABA0] hover:text-[#14201A] dark:hover:text-[#ECF2EE]'
            }`}
          >
            Android (Chrome)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={platformTab === 'ios'}
            onClick={() => setPlatformTab('ios')}
            className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              platformTab === 'ios'
                ? 'border-[#0F5132] text-[#0F5132] dark:border-emerald-400 dark:text-emerald-300'
                : 'border-transparent text-[#52655B] dark:text-[#96ABA0] hover:text-[#14201A] dark:hover:text-[#ECF2EE]'
            }`}
          >
            iPhone / iPad (Safari)
          </button>
        </div>

        {/* Step-by-Step Guide */}
        <ol className="mt-4 space-y-3">
          {steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <li
                key={step.num}
                className="flex items-start gap-3 rounded-lg border border-[#DCE3DD] dark:border-[#1D2A25] bg-[#F4F6F4]/60 dark:bg-[#0B110F]/60 p-3"
              >
                <div className="w-8 h-8 rounded-md bg-[#E6F1EB] dark:bg-emerald-950/70 text-[#0F5132] dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <StepIcon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14201A] dark:text-[#ECF2EE]">
                    <span className="font-mono text-xs text-[#0F5132] dark:text-emerald-400 mr-1.5">
                      {step.num}
                    </span>
                    {step.title}
                  </p>
                  <p className="text-xs text-[#52655B] dark:text-[#96ABA0] mt-0.5 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Offline Capability Note */}
        <p className="mt-4 pt-3.5 border-t border-[#DCE3DD] dark:border-[#1D2A25] text-xs text-[#52655B] dark:text-[#96ABA0] leading-relaxed">
          Once installed, all 136 exam questions, timed unit tests, SM-2 spaced review, and formula
          sheets work offline on your phone.
        </p>
      </div>
    </div>
  );
}

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-amber-50 border-b border-amber-200/80 text-amber-950 dark:bg-amber-950/60 dark:border-amber-800/50 dark:text-amber-200"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>
        Offline Mode: Quizzes, Unit Tests, Formula Sheets, and Spaced Review work offline. AI
        Feedback requires an internet connection.
      </span>
    </div>
  );
}
