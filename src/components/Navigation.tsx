import React, { useState } from 'react';
import { PageId } from '../types';
import {
  Flame,
  CheckSquare,
  Swords,
  BookOpen,
  FlaskConical,
  Zap,
  Bot,
  User,
  Menu,
  X,
  ChevronRight,
  ClipboardList,
  ShieldCheck,
  MessageSquareHeart,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { GlobalFullscreenButton } from './GlobalFullscreenButton';
import { ShareAppButton } from './ShareAppButton';

interface NavigationProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
}

export const NAV_ITEMS: {
  id: PageId;
  label: string;
  mobileLabel?: string;
  subtitle: string;
  icon: React.ElementType;
}[] = [
  { id: 'home', label: 'Home', subtitle: 'Dashboard & Shinobi Scroll', icon: Flame },
  { id: 'task', label: 'Task', subtitle: 'Daily Study Missions', icon: CheckSquare },
  { id: 'test', label: 'Test', subtitle: 'NTA CBT & Custom Arena', icon: Swords },
  { id: 'pyq', label: 'PYQ', subtitle: 'Chapter Question Vault', icon: BookOpen },
  { id: 'dpp', label: 'DPP', subtitle: 'Daily Practice Problems', icon: ClipboardList },
  { id: 'lab', label: 'Lab', subtitle: 'Physics & Chemistry Virtual Lab', icon: FlaskConical },
  { id: 'chakra', label: 'Chakra', subtitle: 'Output Meter & Leaderboard', icon: Zap },
  { id: 'ai', label: 'AI Sensei', mobileLabel: 'AI', subtitle: 'Voice Revision & Solver', icon: Bot },
  { id: 'profile', label: 'Profile', subtitle: 'Rank, Identity & Colour', icon: User },
];

export const Navigation: React.FC<NavigationProps> = ({
  currentPage,
  onSelectPage,
}) => {
  const [isVerticalMenuOpen, setIsVerticalMenuOpen] = useState(false);

  const handleChoosePage = (page: PageId) => {
    onSelectPage(page);
    setIsVerticalMenuOpen(false);
  };

  return (
    <>
      {/* Unified Top Header (3-line vertical menu button positioned above NINJA WAY title) */}
      <header className="flex items-center justify-between px-4 md:px-6 py-2.5 bg-[#0D0E15]/95 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-40">
        <div className="flex flex-col items-start gap-1">
          {/* 3-Line Menu Trigger Above NINJA WAY Title */}
          <button
            type="button"
            onClick={() => setIsVerticalMenuOpen((prev) => !prev)}
            aria-label="Toggle vertical page menu"
            aria-expanded={isVerticalMenuOpen}
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#141622] border border-slate-700/80 hover:border-orange-500/70 text-slate-200 hover:text-orange-400 transition-colors"
          >
            {isVerticalMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span className="text-[10px] font-bold uppercase tracking-wider">Pages</span>
          </button>

          {/* Horizontal App Logo below 3-line Menu Trigger */}
          <button
            type="button"
            onClick={() => handleChoosePage('home')}
            className="flex items-center rounded-xl overflow-hidden border border-orange-500/35 bg-[#0C0908] shadow-md shadow-orange-600/20 hover:border-orange-400/70 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/60"
            title="NINJA WAY — Go to Home"
          >
            <img
              src="/assets/aistudio/ninja-way-logo-3-horizontal_f821ca76.png"
              alt="NINJA WAY — JEE Prep Arena"
              className="h-10 sm:h-11 w-auto object-contain block"
            />
          </button>
        </div>

        {/* Right-side Global Fullscreen + Install Button + Wide Desktop Quick Links */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 lg:hidden">
            <ShareAppButton compact />
            <GlobalFullscreenButton compact />
            <PWAInstallButton compact />
          </div>

          <nav className="hidden lg:flex items-center gap-1.5 p-1 bg-[#141622] rounded-xl border border-slate-800/80">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  data-tour={`nav-${item.id}`}
                  onClick={() => handleChoosePage(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all min-h-[40px] ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <ShareAppButton compact />
            <GlobalFullscreenButton compact />
            <PWAInstallButton compact />
          </div>
        </div>
      </header>

      {/* Vertical Page Selection Drawer (Triggered by 3-line Menu above NINJA WAY) */}
      {isVerticalMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setIsVerticalMenuOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <aside
            aria-label="Vertical Page Navigation"
            className="relative z-10 w-72 max-w-[85vw] h-full bg-[#0D0E15] border-r border-slate-800 p-4 flex flex-col gap-4 overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/ninja-way-logo-3_41df0c00.png"
                  alt="NINJA WAY Logo"
                  className="w-9 h-9 rounded-xl object-cover border border-orange-500/40 shadow-sm shadow-orange-600/20"
                />
                <div>
                  <div className="font-ninja text-sm font-bold text-white tracking-wider">
                    NINJA WAY
                  </div>
                  <div className="text-[10px] text-orange-400 font-semibold uppercase tracking-wider">
                    Vertical Page Navigation
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsVerticalMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-1.5 flex-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChoosePage(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-600/25 to-red-600/15 border-orange-500/70 text-white'
                        : 'bg-[#12141F]/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-orange-600 text-white'
                            : 'bg-[#181B29] text-slate-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{item.label}</div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-orange-400' : 'text-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-slate-800 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1">
                Legal &amp; Safety
              </div>
              <button
                type="button"
                onClick={() => handleChoosePage('terms')}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-all ${
                  currentPage === 'terms'
                    ? 'bg-gradient-to-r from-orange-600/25 to-red-600/15 border-orange-500/70 text-white'
                    : 'bg-[#12141F]/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      currentPage === 'terms'
                        ? 'bg-orange-600 text-white'
                        : 'bg-[#181B29] text-slate-400'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">Terms &amp; Privacy</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      Policies, Data &amp; Permissions
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    currentPage === 'terms' ? 'text-orange-400' : 'text-slate-600'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => handleChoosePage('feedback')}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-all ${
                  currentPage === 'feedback'
                    ? 'bg-gradient-to-r from-orange-600/25 to-red-600/15 border-orange-500/70 text-white'
                    : 'bg-[#12141F]/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      currentPage === 'feedback'
                        ? 'bg-orange-600 text-white'
                        : 'bg-[#181B29] text-slate-400'
                    }`}
                  >
                    <MessageSquareHeart className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">Send Feedback</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      Bug Reports &amp; Suggestions
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    currentPage === 'feedback' ? 'text-orange-400' : 'text-slate-600'
                  }`}
                />
              </button>

              <div className="pt-2 space-y-2">
                <ShareAppButton fullWidth showLabelAlways />
                <GlobalFullscreenButton fullWidth showLabelAlways />
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0C12]/95 backdrop-blur-xl border-t border-slate-800/90 px-1 py-1.5">
        <div className="grid grid-cols-9 items-center h-14 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                data-tour={`nav-${item.id}`}
                onClick={() => handleChoosePage(item.id)}
                className="flex flex-col items-center justify-center min-h-[48px] min-w-0 relative transition-transform active:scale-95"
                aria-label={item.label}
              >
                <div
                  className={`p-1.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/40'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[9.5px] font-medium tracking-tight mt-0.5 truncate max-w-full ${
                    isActive ? 'text-orange-400 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {item.mobileLabel || item.label}
                </span>
                {isActive && (
                  <span className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-orange-500 shadow-sm shadow-orange-500" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
