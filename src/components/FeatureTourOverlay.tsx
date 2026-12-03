import React, { useEffect, useState, useCallback } from 'react';
import { PageId } from '../types';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  CheckSquare,
  BookOpen,
  ClipboardList,
  Swords,
  FlaskConical,
  Sparkles,
  User,
  X,
} from 'lucide-react';

interface TourStepDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  page: PageId;
  targetSelector: string;
  fallbackSelector?: string;
  icon: React.ElementType;
}

export const APPLICATION_TOUR_STEPS: TourStepDefinition[] = [
  {
    id: 'home',
    title: 'Home Dashboard',
    subtitle: 'Dashboard, XP, Rank & Progress',
    description:
      'Your command center shows your Ninja Rank, total XP progression, daily streak, recent test score, and quick access to today’s study tasks.',
    page: 'home',
    targetSelector: '[data-tour="home-rank-card"]',
    fallbackSelector: '[data-tour="nav-home"]',
    icon: Flame,
  },
  {
    id: 'tasks',
    title: 'Daily Tasks',
    subtitle: 'Daily Task Management',
    description:
      'Plan focused study missions (up to 8 tasks per day) across Physics, Chemistry, and Maths. Completing each task awards +200 XP toward your rank.',
    page: 'task',
    targetSelector: '[data-tour="task-board-header"]',
    fallbackSelector: '[data-tour="nav-task"]',
    icon: CheckSquare,
  },
  {
    id: 'question-bank',
    title: 'Question Bank (PYQ Vault)',
    subtitle: 'Physics, Chemistry & Mathematics Questions',
    description:
      'Practice chapter-wise JEE Main PYQs arranged by the official NTA syllabus with step-by-step solutions, filters, and custom JSON imports.',
    page: 'pyq',
    targetSelector: '[data-tour="pyq-vault-header"]',
    fallbackSelector: '[data-tour="nav-pyq"]',
    icon: BookOpen,
  },
  {
    id: 'dpp',
    title: 'Daily Practice Problems (DPP)',
    subtitle: 'Daily Timed & Topic Sprints',
    description:
      'Generate fresh mixed PCM or chapter-targeted Daily Practice Problem sheets with instant verification, accuracy tracking, and XP rewards.',
    page: 'dpp',
    targetSelector: '[data-tour="dpp-sheet-header"]',
    fallbackSelector: '[data-tour="nav-dpp"]',
    icon: ClipboardList,
  },
  {
    id: 'test-arena',
    title: 'Test Arena',
    subtitle: 'JEE Practice Tests & NTA CBT Simulator',
    description:
      'Attempt full or custom JEE mock tests inside an authentic NTA Computer-Based Test interface with strict +4/-1 scoring and review analytics.',
    page: 'test',
    targetSelector: '[data-tour="test-arena-header"]',
    fallbackSelector: '[data-tour="nav-test"]',
    icon: Swords,
  },
  {
    id: 'virtual-lab',
    title: 'Virtual Lab',
    subtitle: 'Interactive Physics & Chemistry Experiments',
    description:
      'Explore live interactive simulations across Mechanics, Waves, Optics, Circuits, Titration, Equilibrium, and 3D Molecules.',
    page: 'lab',
    targetSelector: '[data-tour="lab-header"]',
    fallbackSelector: '[data-tour="nav-lab"]',
    icon: FlaskConical,
  },
  {
    id: 'question-to-lab',
    title: 'Question-to-Lab',
    subtitle: 'Convert Suitable Questions into Experiments',
    description:
      'Click "Question-to-Lab" here—or tap "Check in Virtual Lab" on any supported PYQ/DPP question—to auto-configure a live simulation from the problem.',
    page: 'lab',
    targetSelector: '[data-tour="lab-question-to-lab"]',
    fallbackSelector: '[data-tour="lab-header"]',
    icon: Sparkles,
  },
  {
    id: 'profile',
    title: 'Profile & Settings',
    subtitle: 'Personal Info, Achievements & Preferences',
    description:
      'Update your name, avatar, interface theme, Ninja Ranks, Terms & Privacy, and reopen this Application Tutorial anytime from Profile.',
    page: 'profile',
    targetSelector: '[data-tour="profile-header"]',
    fallbackSelector: '[data-tour="nav-profile"]',
    icon: User,
  },
];

interface FeatureTourOverlayProps {
  isOpen: boolean;
  onNavigatePage: (page: PageId) => void;
  onComplete: (skipped: boolean) => void;
}

interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function findVisibleElement(selector: string): HTMLElement | null {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(selector));
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return el;
    }
  }
  return null;
}

export const FeatureTourOverlay: React.FC<FeatureTourOverlayProps> = ({
  isOpen,
  onNavigatePage,
  onComplete,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [highlightRect, setHighlightRect] = useState<HighlightRect | null>(null);
  const [viewport, setViewport] = useState({ width: 1024, height: 768 });

  const currentStep = APPLICATION_TOUR_STEPS[stepIndex];

  // Reset to step 0 whenever reopened
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen]);

  const measureTarget = useCallback(
    (shouldScroll: boolean) => {
      if (!isOpen || !currentStep) return;
      setViewport({ width: window.innerWidth, height: window.innerHeight });

      const el =
        findVisibleElement(currentStep.targetSelector) ||
        (currentStep.fallbackSelector ? findVisibleElement(currentStep.fallbackSelector) : null);

      if (!el) {
        setHighlightRect(null);
        return;
      }

      if (shouldScroll) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      const rect = el.getBoundingClientRect();
      const pad = 6;
      setHighlightRect({
        top: Math.max(4, rect.top - pad),
        left: Math.max(4, rect.left - pad),
        width: Math.min(window.innerWidth - 8, rect.width + pad * 2),
        height: rect.height + pad * 2,
      });
    },
    [isOpen, currentStep]
  );

  // Navigate to step's page and measure its target DOM element
  useEffect(() => {
    if (!isOpen || !currentStep) return;
    onNavigatePage(currentStep.page);

    const t1 = window.setTimeout(() => measureTarget(true), 60);
    const t2 = window.setTimeout(() => measureTarget(false), 320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isOpen, stepIndex, currentStep, onNavigatePage, measureTarget]);

  // Keep spotlight aligned on scroll / resize
  useEffect(() => {
    if (!isOpen) return;
    const handleSync = () => measureTarget(false);
    window.addEventListener('resize', handleSync);
    window.addEventListener('scroll', handleSync, true);
    return () => {
      window.removeEventListener('resize', handleSync);
      window.removeEventListener('scroll', handleSync, true);
    };
  }, [isOpen, measureTarget]);

  if (!isOpen || !currentStep) return null;

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === APPLICATION_TOUR_STEPS.length - 1;
  const Icon = currentStep.icon;

  // Compute safe popup card placement near highlighted element without leaving viewport
  const cardWidth = Math.min(390, viewport.width - 24);
  let cardStyle: React.CSSProperties = {
    width: `${cardWidth}px`,
    left: `${Math.max(12, Math.round((viewport.width - cardWidth) / 2))}px`,
    bottom: '20px',
  };

  if (highlightRect) {
    const spaceBelow = viewport.height - (highlightRect.top + highlightRect.height);
    const spaceAbove = highlightRect.top;
    const desiredLeft = Math.min(
      Math.max(12, highlightRect.left),
      viewport.width - cardWidth - 12
    );

    if (spaceBelow >= 235) {
      cardStyle = {
        width: `${cardWidth}px`,
        left: `${desiredLeft}px`,
        top: `${Math.min(viewport.height - 230, highlightRect.top + highlightRect.height + 12)}px`,
      };
    } else if (spaceAbove >= 235) {
      cardStyle = {
        width: `${cardWidth}px`,
        left: `${desiredLeft}px`,
        bottom: `${Math.max(12, viewport.height - highlightRect.top + 12)}px`,
      };
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70]"
      role="dialog"
      aria-modal="true"
      aria-label={`Application Tour: ${currentStep.title}`}
    >
      {/* Dimming scrim fallback if target is off-viewport */}
      {!highlightRect && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-[1px]" aria-hidden="true" />
      )}

      {/* True spotlight cutout frame around the actual UI element */}
      {highlightRect && (
        <div
          aria-hidden="true"
          className="fixed rounded-2xl border-2 border-orange-400 ring-4 ring-orange-500/30 pointer-events-none transition-all duration-300"
          style={{
            top: `${highlightRect.top}px`,
            left: `${highlightRect.left}px`,
            width: `${highlightRect.width}px`,
            height: `${highlightRect.height}px`,
            boxShadow: '0 0 0 9999px rgba(4, 6, 12, 0.78)',
          }}
        />
      )}

      {/* Click-blocker outside popup */}
      <div className="fixed inset-0" aria-hidden="true" />

      {/* Explanatory Popup Card */}
      <div
        style={cardStyle}
        className="fixed z-10 bg-[#12141F] border border-orange-500/50 rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/80 space-y-3.5 transition-all duration-300"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-600 to-red-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-600/30">
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono-num font-bold uppercase tracking-wider text-orange-400">
                Feature Tour · Step {stepIndex + 1} of {APPLICATION_TOUR_STEPS.length}
              </div>
              <h3 className="text-sm sm:text-base font-black font-ninja text-white leading-tight">
                {currentStep.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onComplete(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            title="Skip Tutorial"
            aria-label="Skip Tutorial"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1">
          <div className="text-[11px] font-semibold text-cyan-400">
            {currentStep.subtitle}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentStep.description}
          </p>
        </div>

        {/* Step Progress Dots */}
        <div className="flex items-center gap-1 pt-0.5">
          {APPLICATION_TOUR_STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              aria-label={`Go to ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === stepIndex
                  ? 'w-5 bg-orange-500'
                  : idx < stepIndex
                  ? 'w-2 bg-emerald-500/70'
                  : 'w-2 bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Controls: Skip, Previous, Next / Finish */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => onComplete(true)}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200 px-2 py-1.5 rounded-lg"
          >
            Skip Tutorial
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                isFirst
                  ? 'border-slate-800 bg-[#0D0F18] text-slate-600 cursor-not-allowed'
                  : 'border-slate-700 bg-[#161826] text-slate-200 hover:border-slate-500'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {isLast ? (
              <button
                type="button"
                onClick={() => onComplete(false)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/30 hover:opacity-95"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Finish Tutorial</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setStepIndex((i) => Math.min(APPLICATION_TOUR_STEPS.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
