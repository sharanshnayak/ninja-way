import React, { useMemo, useState } from 'react';
import { UserProfile, TaskItem, QuestionAttempt, TestResult, StudyProgressState } from '../types';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Flame, Shield } from 'lucide-react';

interface ShinobiScrollCalendarProps {
  profile: UserProfile;
  tasks: TaskItem[];
  attempts: QuestionAttempt[];
  testResults: TestResult[];
  studyProgress?: StudyProgressState;
}

type DayNinjaSymbol = 'hokage' | 'katana' | 'kunai' | 'scroll' | 'shuriken' | 'rest' | 'none';

interface DayActivity {
  dateKey: string;
  tasksDone: number;
  pyqsSolved: number;
  testsDone: number;
  isStreakDay: boolean;
  isRestDay: boolean;
  isToday: boolean;
  symbol: DayNinjaSymbol;
  symbolTitle: string;
}

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseLocalDateKey(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

const NinjaDayIcon: React.FC<{ symbol: DayNinjaSymbol; active: boolean }> = ({
  symbol,
  active,
}) => {
  if (!active || symbol === 'none') return null;

  if (symbol === 'hokage') {
    // 6-point Chakra Flame Emblem for milestone/high-intensity streak days
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-300 drop-shadow" fill="none">
        <path
          d="M12 2L14.5 8.5L21 9L16 13.5L17.5 20L12 16.5L6.5 20L8 13.5L3 9L9.5 8.5L12 2Z"
          fill="currentColor"
          fillOpacity="0.92"
        />
        <circle cx="12" cy="12" r="2.2" fill="#08090D" />
      </svg>
    );
  }

  if (symbol === 'katana') {
    // Crossed Swords / Duel Emblem for Mock Test active days
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <path d="M4 20L19 5M15 4h5v5" />
        <path d="M20 20L5 5M9 4H4v5" />
      </svg>
    );
  }

  if (symbol === 'kunai') {
    // Crimson Kunai Blade for completed Task days
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald-400" fill="none">
        <path d="M19 5L10.5 9.5L14.5 13.5L19 5Z" fill="currentColor" />
        <path d="M12.5 11.5L7.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (symbol === 'scroll') {
    // Rolled Study Scroll for PYQ practice days
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="4" width="12" height="16" rx="2" fill="currentColor" fillOpacity="0.18" />
        <path d="M4 6h16M4 18h16M9.5 10h5M9.5 14h3" />
      </svg>
    );
  }

  if (symbol === 'rest') {
    return (
      <Shield className="w-3.5 h-3.5 text-teal-400 fill-teal-500/20" />
    );
  }

  // Classic 4-point Ninja Shuriken for unbroken streak days
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-orange-400" fill="none">
      <path
        d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="2.2" fill="#08090D" />
    </svg>
  );
};

export const ShinobiScrollCalendar: React.FC<ShinobiScrollCalendarProps> = ({
  profile,
  tasks,
  attempts,
  testResults,
  studyProgress,
}) => {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const todayKey = useMemo(() => toDateKey(today), [today]);

  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);

  // Aggregate real user activity + persistent archive + Rest Days
  const activityByDate = useMemo(() => {
    const map = new Map<string, Omit<DayActivity, 'symbol' | 'symbolTitle'>>();

    const ensureDay = (key: string) => {
      if (!map.has(key)) {
        map.set(key, {
          dateKey: key,
          tasksDone: 0,
          pyqsSolved: 0,
          testsDone: 0,
          isStreakDay: false,
          isRestDay: false,
          isToday: key === todayKey,
        });
      }
      return map.get(key)!;
    };

    // Completed tasks (deduplicate between active tasks and permanent completed archive)
    const seenTaskIds = new Set<string>();
    (studyProgress?.completedTaskHistory || []).forEach((entry) => {
      seenTaskIds.add(entry.id);
      const d = parseLocalDateKey(entry.dateKey || entry.completedAt);
      if (d) {
        ensureDay(toDateKey(d)).tasksDone += 1;
      }
    });
    tasks.forEach((t) => {
      if (!t.completed || seenTaskIds.has(t.id)) return;
      const d = parseLocalDateKey(t.completedAt || t.targetDate);
      if (d) {
        ensureDay(toDateKey(d)).tasksDone += 1;
      }
    });

    // PYQ attempts
    attempts.forEach((a) => {
      const d = new Date(a.timestamp);
      if (!Number.isNaN(d.getTime())) {
        ensureDay(toDateKey(d)).pyqsSolved += 1;
      }
    });

    // Completed tests
    testResults.forEach((r) => {
      const d = parseLocalDateKey(r.completedAt);
      if (d) {
        ensureDay(toDateKey(d)).testsDone += 1;
      }
    });

    // Active study dates & Rest Day dates from persistent engine
    (studyProgress?.activeStudyDates || []).forEach((dateKey) => {
      ensureDay(dateKey).isStreakDay = true;
    });
    (studyProgress?.restDayDates || []).forEach((dateKey) => {
      ensureDay(dateKey).isRestDay = true;
    });

    const result = new Map<string, DayActivity>();
    map.forEach((entry, key) => {
      const totalActions = entry.tasksDone + entry.pyqsSolved + entry.testsDone;
      let symbol: DayNinjaSymbol = 'none';
      let symbolTitle = 'Inactive Day';

      if (entry.isRestDay && totalActions === 0) {
        symbol = 'rest';
        symbolTitle = 'Rest Day · Streak & Progress Protected';
      } else if (entry.isStreakDay || totalActions > 0) {
        if (entry.testsDone > 0 && (entry.tasksDone > 0 || entry.pyqsSolved > 0)) {
          symbol = 'hokage';
          symbolTitle = 'Kage Surge · Multi-Discipline Mastery';
        } else if (entry.testsDone > 0) {
          symbol = 'katana';
          symbolTitle = 'Arena Battle · Mock Test Completed';
        } else if (entry.pyqsSolved > 0 && entry.tasksDone === 0) {
          symbol = 'scroll';
          symbolTitle = 'Scroll Mastery · PYQ Practice';
        } else if (entry.tasksDone > 0) {
          symbol = 'kunai';
          symbolTitle = 'Mission Cleared · Shinobi Tasks';
        } else {
          symbol = 'shuriken';
          symbolTitle = 'Active Study Flame Maintained';
        }
      }

      result.set(key, {
        ...entry,
        symbol,
        symbolTitle,
      });
    });

    return result;
  }, [
    tasks,
    attempts,
    testResults,
    studyProgress?.completedTaskHistory,
    studyProgress?.activeStudyDates,
    studyProgress?.restDayDates,
    todayKey,
  ]);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const monthLabel = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarCells = useMemo(() => {
    const cells: Array<{ dayNum: number; dateKey: string; activity: DayActivity } | null> = [];
    for (let i = 0; i < firstDayOffset; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const dateKey = toDateKey(d);
      const activity: DayActivity = activityByDate.get(dateKey) || {
        dateKey,
        tasksDone: 0,
        pyqsSolved: 0,
        testsDone: 0,
        isStreakDay: false,
        isRestDay: false,
        isToday: dateKey === todayKey,
        symbol: 'none',
        symbolTitle: 'No recorded activity yet',
      };
      cells.push({ dayNum: day, dateKey, activity });
    }
    return cells;
  }, [firstDayOffset, daysInMonth, year, month, activityByDate, todayKey]);

  const activeDaysInViewMonth = useMemo(() => {
    let count = 0;
    calendarCells.forEach((c) => {
      if (c && c.activity.symbol !== 'none' && c.activity.symbol !== 'rest') count += 1;
    });
    return count;
  }, [calendarCells]);

  const selectedDayInfo = activityByDate.get(selectedDateKey) || {
    dateKey: selectedDateKey,
    tasksDone: 0,
    pyqsSolved: 0,
    testsDone: 0,
    isStreakDay: false,
    isRestDay: false,
    isToday: selectedDateKey === todayKey,
    symbol: 'none' as DayNinjaSymbol,
    symbolTitle: 'No recorded activity on this date',
  };

  const formattedSelectedDate = useMemo(() => {
    const parsed = parseLocalDateKey(selectedDateKey);
    if (!parsed) return selectedDateKey;
    return parsed.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, [selectedDateKey]);

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <section
      aria-label="Shinobi Scroll Streak Calendar"
      className="relative flex items-stretch rounded-2xl overflow-hidden border border-orange-500/35 bg-[#10121A] shadow-xl"
    >
      {/* Left Wooden Scroll Roller Cap */}
      <div className="hidden sm:flex w-4 shrink-0 flex-col justify-between py-2 bg-gradient-to-r from-[#2A1810] via-[#4A2C1D] to-[#1D120D] border-r border-amber-600/30">
        <div className="w-full h-3 bg-gradient-to-b from-amber-500/70 to-amber-800/80 border-b border-amber-300/30" />
        <div className="w-1.5 h-16 mx-auto rounded-full bg-amber-500/20" />
        <div className="w-full h-3 bg-gradient-to-t from-amber-500/70 to-amber-800/80 border-t border-amber-300/30" />
      </div>

      {/* Main Unrolled Scroll Parchment Workspace */}
      <div className="flex-1 p-4 sm:p-5 bg-gradient-to-b from-[#131118] via-[#0E1017] to-[#0B0C12] space-y-4">
        {/* Scroll Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-orange-500/20 pb-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-950/60 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-ninja text-base sm:text-lg font-bold tracking-wide text-slate-100">
                  SHINOBI SCROLL · STREAK CHRONICLE
                </h2>
              </div>
              <p className="text-[11px] text-slate-400">
                Active training days stamped with Shinobi seals across your preparation scroll
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-950/50 border border-orange-500/40 text-orange-300 text-xs font-mono-num font-bold">
              <Flame className="w-4 h-4 text-orange-400 fill-orange-500" />
              <span>{profile.streak} Day Streak</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[#151722] border border-slate-800 text-xs font-mono-num text-slate-300">
              Best: <span className="text-amber-400 font-bold">{profile.bestStreak || profile.streak}d</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[#151722] border border-slate-800 text-xs font-mono-num text-slate-300">
              This Month: <span className="text-emerald-400 font-bold">{activeDaysInViewMonth}d</span>
            </div>
          </div>
        </div>

        {/* Month Navigation Bar & Ninja Seal Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMonth(new Date(year, month - 1, 1))}
              className="p-2 rounded-lg bg-[#141624] border border-slate-800 hover:border-orange-500/60 text-slate-300 hover:text-white transition-colors"
              aria-label="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="min-w-[140px] text-center font-ninja text-sm font-bold text-slate-100 px-2">
              {monthLabel}
            </div>
            <button
              type="button"
              onClick={() => setViewMonth(new Date(year, month + 1, 1))}
              className="p-2 rounded-lg bg-[#141624] border border-slate-800 hover:border-orange-500/60 text-slate-300 hover:text-white transition-colors"
              aria-label="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                setSelectedDateKey(todayKey);
              }}
              className="ml-1 px-2.5 py-1.5 rounded-lg bg-[#141624] border border-slate-800 hover:border-orange-500/60 text-[11px] font-semibold text-orange-400 transition-colors"
            >
              Today
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <NinjaDayIcon symbol="shuriken" active />
              <span>Study</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <NinjaDayIcon symbol="kunai" active />
              <span>Task</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <NinjaDayIcon symbol="scroll" active />
              <span>PYQ</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <NinjaDayIcon symbol="katana" active />
              <span>Test</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <NinjaDayIcon symbol="hokage" active />
              <span>Multi</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <NinjaDayIcon symbol="rest" active />
              <span>Rest Day</span>
            </span>
          </div>
        </div>

        {/* 7-Column Calendar Grid */}
        <div className="space-y-1.5">
          <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {weekdays.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="h-12 sm:h-14 rounded-xl bg-[#0A0B10]/40" />;
              }

              const isActive = cell.activity.symbol !== 'none';
              const isRest = cell.activity.symbol === 'rest';
              const isSelected = selectedDateKey === cell.dateKey;
              const isToday = cell.activity.isToday;

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  onClick={() => setSelectedDateKey(cell.dateKey)}
                  title={`${cell.dateKey} · ${cell.activity.symbolTitle}`}
                  className={`h-12 sm:h-14 rounded-xl border p-1.5 flex flex-col items-center justify-between transition-all relative ${
                    isSelected
                      ? 'border-orange-400 bg-orange-950/45 ring-1 ring-orange-400/70 shadow-md shadow-orange-600/20'
                      : isRest
                      ? 'border-teal-500/40 bg-teal-950/20 hover:border-teal-400/70'
                      : isActive
                      ? 'border-orange-500/40 bg-gradient-to-b from-[#1A1416] to-[#12141E] hover:border-orange-400/70'
                      : isToday
                      ? 'border-slate-600 bg-[#141622]'
                      : 'border-slate-800/70 bg-[#0D0F16]/80 hover:border-slate-700'
                  }`}
                >
                  <div className="w-full flex items-center justify-between px-0.5">
                    <span
                      className={`text-[10px] font-mono-num leading-none ${
                        isToday
                          ? 'text-orange-300 font-extrabold'
                          : isRest
                          ? 'text-teal-300 font-bold'
                          : isActive
                          ? 'text-slate-200 font-bold'
                          : 'text-slate-500'
                      }`}
                    >
                      {cell.dayNum}
                    </span>
                    {isToday && (
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    )}
                  </div>

                  <div className="flex-1 flex items-center justify-center">
                    {isActive ? (
                      <NinjaDayIcon symbol={cell.activity.symbol} active />
                    ) : (
                      <span className="w-1 h-1 rounded-full bg-slate-800" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Activity Inspector Strip */}
        <div className="p-3 rounded-xl bg-[#0A0B10] border border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#141624] border border-slate-800 flex items-center justify-center shrink-0">
              {selectedDayInfo.symbol !== 'none' ? (
                <NinjaDayIcon symbol={selectedDayInfo.symbol} active />
              ) : (
                <CalendarIcon className="w-3.5 h-3.5 text-slate-500" />
              )}
            </div>
            <div>
              <div className="font-semibold text-slate-200">{formattedSelectedDate}</div>
              <div className={`text-[11px] ${selectedDayInfo.isRestDay ? 'text-teal-400' : 'text-orange-400'}`}>
                {selectedDayInfo.symbolTitle}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono-num text-[11px] text-slate-300">
            <span>
              Tasks: <strong className="text-emerald-400">{selectedDayInfo.tasksDone}</strong>
            </span>
            <span>
              PYQs: <strong className="text-cyan-400">{selectedDayInfo.pyqsSolved}</strong>
            </span>
            <span>
              Tests: <strong className="text-rose-400">{selectedDayInfo.testsDone}</strong>
            </span>
            <span>
              Status:{' '}
              <strong
                className={
                  selectedDayInfo.isRestDay
                    ? 'text-teal-400'
                    : selectedDayInfo.isStreakDay
                    ? 'text-orange-400'
                    : 'text-slate-500'
                }
              >
                {selectedDayInfo.isRestDay
                  ? 'Rest Day'
                  : selectedDayInfo.isStreakDay
                  ? 'Active'
                  : '—'}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Right Wooden Scroll Roller Cap */}
      <div className="hidden sm:flex w-4 shrink-0 flex-col justify-between py-2 bg-gradient-to-l from-[#2A1810] via-[#4A2C1D] to-[#1D120D] border-l border-amber-600/30">
        <div className="w-full h-3 bg-gradient-to-b from-amber-500/70 to-amber-800/80 border-b border-amber-300/30" />
        <div className="w-1.5 h-16 mx-auto rounded-full bg-amber-500/20" />
        <div className="w-full h-3 bg-gradient-to-t from-amber-500/70 to-amber-800/80 border-t border-amber-300/30" />
      </div>
    </section>
  );
};
