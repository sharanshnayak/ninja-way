import React, { useMemo, useState } from 'react';
import {
  PageId,
  QuestionAttempt,
  Subject,
  TaskItem,
  TestResult,
  UserProfile,
  StudyProgressState,
} from '../types';
import { ALL_SUBJECTS } from '../data/questionBanks';
import { Leaderboard } from './Leaderboard';
import {
  Zap,
  Flame,
  Wind,
  Mountain,
  Droplets,
  Calendar,
  CalendarDays,
  CalendarRange,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Swords,
  ArrowRight,
  Target,
  Activity,
} from 'lucide-react';

export type ChakraTimeframe = 'day' | 'week' | 'month' | 'year';

interface ChakraPageProps {
  profile: UserProfile;
  tasks: TaskItem[];
  attempts: QuestionAttempt[];
  testResults: TestResult[];
  studyProgress?: StudyProgressState;
  onNavigate: (page: PageId) => void;
}

interface TimeframeMetrics {
  timeframe: ChakraTimeframe;
  label: string;
  shortLabel: string;
  chakraPercent: number;
  chakraPoints: number;
  tasksCompleted: number;
  tasksTotal: number;
  pyqAttempted: number;
  pyqCorrect: number;
  pyqAccuracy: number;
  testsCompleted: number;
  avgTestPercent: number;
  activeDays: number;
  subjectsCovered: number;
  elements: {
    fire: number;      // Task discipline
    lightning: number; // PYQ precision
    wind: number;      // Test mastery
    earth: number;     // Endurance & active days
    water: number;     // Subject balance
  };
  tier: {
    name: string;
    kanji: string;
    color: string;
    glow: string;
    badge: string;
    description: string;
  };
  timeline: { label: string; value: number; detail: string }[];
  subjectBreakdown: {
    subject: Subject;
    tasks: number;
    pyqs: number;
    tests: number;
    score: number;
  }[];
}

const TIMEFRAME_TARGETS: Record<
  ChakraTimeframe,
  { tasks: number; pyqs: number; tests: number; activeDays: number; label: string; shortLabel: string }
> = {
  day: {
    tasks: 3,
    pyqs: 25,
    tests: 1,
    activeDays: 1,
    label: 'Today (Day)',
    shortLabel: 'Day',
  },
  week: {
    tasks: 14,
    pyqs: 100,
    tests: 3,
    activeDays: 7,
    label: 'This Week (7 Days)',
    shortLabel: 'Week',
  },
  month: {
    tasks: 45,
    pyqs: 350,
    tests: 10,
    activeDays: 24,
    label: 'This Month (30 Days)',
    shortLabel: 'Month',
  },
  year: {
    tasks: 300,
    pyqs: 2000,
    tests: 50,
    activeDays: 240,
    label: 'This Year (365 Days)',
    shortLabel: 'Year',
  },
};

function getChakraTier(percent: number) {
  if (percent <= 0) {
    return {
      name: 'Dormant Chakra',
      kanji: '眠',
      color: '#64748B',
      glow: 'rgba(100, 116, 139, 0.35)',
      badge: '0% Flow',
      description: 'No study activity logged in this window yet. Complete a task, solve PYQs, or take a test to ignite your Chakra.',
    };
  }
  if (percent < 25) {
    return {
      name: 'Academy Spark',
      kanji: '芽',
      color: '#38BDF8',
      glow: 'rgba(56, 189, 248, 0.45)',
      badge: 'Awakening',
      description: 'Your Chakra coils are beginning to spin. Maintain steady daily tasks and accuracy to amplify your output.',
    };
  }
  if (percent < 50) {
    return {
      name: 'Genin Flow',
      kanji: '流',
      color: '#22D3EE',
      glow: 'rgba(34, 211, 238, 0.45)',
      badge: 'Steady Stream',
      description: 'Reliable Chakra circulation across core study sessions. Push into timed mock tests and multi-subject balance.',
    };
  }
  if (percent < 75) {
    return {
      name: 'Chunin Surge',
      kanji: '迅',
      color: '#10B981',
      glow: 'rgba(16, 185, 129, 0.45)',
      badge: 'High Output',
      description: 'Tactical control over speed and precision. Your Chakra reserves hold strong through demanding JEE concepts.',
    };
  }
  if (percent < 90) {
    return {
      name: 'Sage Mode (Senjutsu)',
      kanji: '仙',
      color: '#F97316',
      glow: 'rgba(249, 115, 22, 0.55)',
      badge: 'Natural Energy',
      description: 'Balanced natural energy and pinpoint focus. Your study discipline is operating at peak Sage efficiency.',
    };
  }
  return {
    name: 'Six Paths Kurama Aura',
    kanji: '陽',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.65)',
    badge: 'Supreme Chakra',
    description: 'Overwhelming golden Chakra resonance across tasks, PYQ mastery, and exam performance.',
  };
}

function getStartTimestamp(timeframe: ChakraTimeframe, now: number): number {
  const d = new Date(now);
  if (timeframe === 'day') {
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }
  if (timeframe === 'week') {
    return now - 7 * 86400000;
  }
  if (timeframe === 'month') {
    return now - 30 * 86400000;
  }
  return now - 365 * 86400000;
}

function getTaskTimestamp(task: TaskItem): number | null {
  if (task.completedAt) {
    const parsed = Date.parse(task.completedAt);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (task.targetDate) {
    const parsed = Date.parse(`${task.targetDate}T12:00:00`);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return null;
}

function computeTimeframeMetrics(
  timeframe: ChakraTimeframe,
  profile: UserProfile,
  tasks: TaskItem[],
  attempts: QuestionAttempt[],
  testResults: TestResult[],
  now: number,
  studyProgress?: StudyProgressState
): TimeframeMetrics {
  const startMs = getStartTimestamp(timeframe, now);
  const targets = TIMEFRAME_TARGETS[timeframe];

  // Merge active completed tasks with permanent archive so historical progress never disappears
  const completedMap = new Map<string, TaskItem>();
  (studyProgress?.completedTaskHistory || []).forEach((entry) => {
    completedMap.set(entry.id, {
      id: entry.id,
      title: entry.title,
      subject: entry.subject,
      chapter: entry.chapter,
      targetDate: entry.dateKey,
      completed: true,
      completedAt: entry.completedAt,
      xpAwarded: entry.xpAwarded > 0,
    });
  });
  tasks.forEach((t) => {
    if (t.completed) {
      completedMap.set(t.id, t);
    }
  });
  const allCompletedTasks = Array.from(completedMap.values());

  // Filter completed tasks in timeframe
  const completedTasksInWindow = allCompletedTasks.filter((t) => {
    const ts = getTaskTimestamp(t);
    return ts !== null && ts >= startMs && ts <= now + 86400000;
  });

  // Filter tasks scheduled/completed for timeframe total context
  const tasksInWindow = tasks.filter((t) => {
    const ts = getTaskTimestamp(t);
    if (ts === null) return timeframe === 'day';
    return ts >= startMs && ts <= now + 86400000;
  });

  const attemptsInWindow = attempts.filter((a) => a.timestamp >= startMs && a.timestamp <= now + 60000);
  const testsInWindow = testResults.filter((r) => {
    const ts = Date.parse(r.completedAt);
    return !Number.isNaN(ts) && ts >= startMs && ts <= now + 60000;
  });

  const tasksCompleted = completedTasksInWindow.length;
  const pyqAttempted = attemptsInWindow.length;
  const pyqCorrect = attemptsInWindow.filter((a) => a.isCorrect).length;
  const pyqAccuracy = pyqAttempted > 0 ? Math.round((pyqCorrect / pyqAttempted) * 100) : 0;
  const testsCompleted = testsInWindow.length;
  const avgTestPercent =
    testsCompleted > 0
      ? Math.round(testsInWindow.reduce((sum, r) => sum + (r.percentage || 0), 0) / testsCompleted)
      : 0;

  // Compute unique active days within window
  const activeDayKeys = new Set<string>();
  const addDayKey = (ms: number) => {
    const dt = new Date(ms);
    activeDayKeys.add(`${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`);
  };
  completedTasksInWindow.forEach((t) => {
    const ts = getTaskTimestamp(t);
    if (ts !== null) addDayKey(ts);
  });
  attemptsInWindow.forEach((a) => addDayKey(a.timestamp));
  testsInWindow.forEach((r) => {
    const ts = Date.parse(r.completedAt);
    if (!Number.isNaN(ts)) addDayKey(ts);
  });

  const activeDays = activeDayKeys.size;

  // Subjects covered in window
  const coveredSubjects = new Set<Subject>();
  completedTasksInWindow.forEach((t) => {
    if (t.subject && t.subject !== 'General') coveredSubjects.add(t.subject);
  });
  attemptsInWindow.forEach((a) => coveredSubjects.add(a.subject));
  testsInWindow.forEach((r) => coveredSubjects.add(r.subject));
  const subjectsCovered = coveredSubjects.size;

  // 5-Element Chakra scores (0 to 100)
  const fire = Math.min(100, Math.round((tasksCompleted / targets.tasks) * 100));

  const pyqVolumeRatio = Math.min(1, pyqAttempted / targets.pyqs);
  const lightning =
    pyqAttempted > 0
      ? Math.min(100, Math.round(pyqVolumeRatio * 60 + (pyqAccuracy / 100) * 40))
      : 0;

  const testVolumeRatio = Math.min(1, testsCompleted / targets.tests);
  const wind =
    testsCompleted > 0
      ? Math.min(100, Math.round(testVolumeRatio * 50 + (avgTestPercent / 100) * 50))
      : 0;

  const hasAnyActivity = tasksCompleted > 0 || pyqAttempted > 0 || testsCompleted > 0;
  const streakBonus = hasAnyActivity ? Math.min(30, profile.streak * 5) : 0;
  const earth = Math.min(
    100,
    Math.round((Math.min(1, activeDays / targets.activeDays) * 70) + streakBonus)
  );

  const water = Math.min(100, Math.round((subjectsCovered / 3) * 100));

  // Weighted overall Chakra %
  // Emphasize active outputs (tasks, PYQs, tests) + endurance + balance
  const rawChakra =
    fire * 0.30 +
    lightning * 0.25 +
    wind * 0.25 +
    earth * 0.12 +
    water * 0.08;

  const chakraPercent = hasAnyActivity ? Math.min(100, Math.max(1, Math.round(rawChakra))) : 0;

  // Chakra Points (CP) earned in this period
  const chakraPoints =
    tasksCompleted * 200 +
    pyqCorrect * 50 +
    (pyqAttempted - pyqCorrect) * 10 +
    testsInWindow.reduce((sum, r) => sum + Math.max(50, r.score * 15), 0);

  // Timeline buckets for selected timeframe
  const timeline: { label: string; value: number; detail: string }[] = [];
  if (timeframe === 'day') {
    const slots = [
      { label: 'Morning', startH: 0, endH: 12 },
      { label: 'Afternoon', startH: 12, endH: 17 },
      { label: 'Evening', startH: 17, endH: 21 },
      { label: 'Night', startH: 21, endH: 24 },
    ];
    slots.forEach((slot) => {
      const inSlot = (ms: number) => {
        const h = new Date(ms).getHours();
        return h >= slot.startH && h < slot.endH;
      };
      const tCount = completedTasksInWindow.filter((t) => {
        const ts = getTaskTimestamp(t);
        return ts !== null && inSlot(ts);
      }).length;
      const qCount = attemptsInWindow.filter((a) => inSlot(a.timestamp)).length;
      const mCount = testsInWindow.filter((r) => inSlot(Date.parse(r.completedAt))).length;
      const val = Math.min(100, tCount * 30 + qCount * 6 + mCount * 45);
      timeline.push({
        label: slot.label,
        value: val,
        detail: `${tCount} tasks · ${qCount} PYQs · ${mCount} tests`,
      });
    });
  } else if (timeframe === 'week') {
    for (let offset = 6; offset >= 0; offset--) {
      const dayDate = new Date(now - offset * 86400000);
      dayDate.setHours(0, 0, 0, 0);
      const dayStart = dayDate.getTime();
      const dayEnd = dayStart + 86400000;
      const label =
        offset === 0
          ? 'Today'
          : dayDate.toLocaleDateString('en-US', { weekday: 'short' });

      const tCount = completedTasksInWindow.filter((t) => {
        const ts = getTaskTimestamp(t);
        return ts !== null && ts >= dayStart && ts < dayEnd;
      }).length;
      const qCount = attemptsInWindow.filter((a) => a.timestamp >= dayStart && a.timestamp < dayEnd).length;
      const mCount = testsInWindow.filter((r) => {
        const ts = Date.parse(r.completedAt);
        return ts >= dayStart && ts < dayEnd;
      }).length;
      const val = Math.min(100, tCount * 25 + qCount * 4 + mCount * 40);
      timeline.push({
        label,
        value: val,
        detail: `${tCount} tasks · ${qCount} PYQs · ${mCount} tests`,
      });
    }
  } else if (timeframe === 'month') {
    for (let w = 3; w >= 0; w--) {
      const wEnd = now - w * 7 * 86400000;
      const wStart = wEnd - 7 * 86400000;
      const label = w === 0 ? 'This Wk' : `Wk -${w}`;
      const tCount = completedTasksInWindow.filter((t) => {
        const ts = getTaskTimestamp(t);
        return ts !== null && ts >= wStart && ts <= wEnd;
      }).length;
      const qCount = attemptsInWindow.filter((a) => a.timestamp >= wStart && a.timestamp <= wEnd).length;
      const mCount = testsInWindow.filter((r) => {
        const ts = Date.parse(r.completedAt);
        return ts >= wStart && ts <= wEnd;
      }).length;
      const val = Math.min(100, tCount * 8 + qCount * 1.5 + mCount * 20);
      timeline.push({
        label,
        value: Math.round(val),
        detail: `${tCount} tasks · ${qCount} PYQs · ${mCount} tests`,
      });
    }
  } else {
    const currentDate = new Date(now);
    for (let mOffset = 11; mOffset >= 0; mOffset--) {
      const targetMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - mOffset, 1);
      const mStart = targetMonth.getTime();
      const nextMonth = new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, 1);
      const mEnd = nextMonth.getTime();
      const label = targetMonth.toLocaleDateString('en-US', { month: 'short' });

      const tCount = completedTasksInWindow.filter((t) => {
        const ts = getTaskTimestamp(t);
        return ts !== null && ts >= mStart && ts < mEnd;
      }).length;
      const qCount = attemptsInWindow.filter((a) => a.timestamp >= mStart && a.timestamp < mEnd).length;
      const mCount = testsInWindow.filter((r) => {
        const ts = Date.parse(r.completedAt);
        return ts >= mStart && ts < mEnd;
      }).length;
      const val = Math.min(100, tCount * 4 + qCount * 0.6 + mCount * 12);
      timeline.push({
        label,
        value: Math.round(val),
        detail: `${tCount} tasks · ${qCount} PYQs · ${mCount} tests`,
      });
    }
  }

  // Subject breakdown
  const subjectBreakdown = ALL_SUBJECTS.map((sub) => {
    const sTasks = completedTasksInWindow.filter((t) => t.subject === sub).length;
    const sPyqs = attemptsInWindow.filter((a) => a.subject === sub).length;
    const sTests = testsInWindow.filter((r) => r.subject === sub).length;
    const score = Math.min(100, sTasks * 25 + sPyqs * 5 + sTests * 35);
    return {
      subject: sub,
      tasks: sTasks,
      pyqs: sPyqs,
      tests: sTests,
      score,
    };
  });

  return {
    timeframe,
    label: targets.label,
    shortLabel: targets.shortLabel,
    chakraPercent,
    chakraPoints,
    tasksCompleted,
    tasksTotal: tasksInWindow.length,
    pyqAttempted,
    pyqCorrect,
    pyqAccuracy,
    testsCompleted,
    avgTestPercent,
    activeDays,
    subjectsCovered,
    elements: { fire, lightning, wind, earth, water },
    tier: getChakraTier(chakraPercent),
    timeline,
    subjectBreakdown,
  };
}

export const ChakraPage: React.FC<ChakraPageProps> = ({
  profile,
  tasks,
  attempts,
  testResults,
  studyProgress,
  onNavigate,
}) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<ChakraTimeframe>('day');
  const now = useMemo(() => Date.now(), [tasks, attempts, testResults, studyProgress?.completedTaskHistory]);

  const allMetrics = useMemo(() => {
    return {
      day: computeTimeframeMetrics('day', profile, tasks, attempts, testResults, now, studyProgress),
      week: computeTimeframeMetrics('week', profile, tasks, attempts, testResults, now, studyProgress),
      month: computeTimeframeMetrics('month', profile, tasks, attempts, testResults, now, studyProgress),
      year: computeTimeframeMetrics('year', profile, tasks, attempts, testResults, now, studyProgress),
    };
  }, [profile, tasks, attempts, testResults, now, studyProgress]);

  const active = allMetrics[selectedTimeframe];

  // SVG Ring Geometry
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (active.chakraPercent / 100) * circumference;

  const timeframeTabs: { id: ChakraTimeframe; label: string; icon: React.ElementType }[] = [
    { id: 'day', label: 'Today (Day)', icon: Flame },
    { id: 'week', label: 'Week', icon: CalendarDays },
    { id: 'month', label: 'Month', icon: Calendar },
    { id: 'year', label: 'Year', icon: CalendarRange },
  ];

  const elementCards = [
    {
      name: 'Fire Style · Task Discipline',
      value: active.elements.fire,
      icon: Flame,
      color: 'from-orange-500 to-red-600',
      textColor: 'text-orange-400',
      metric: `${active.tasksCompleted} tasks completed`,
    },
    {
      name: 'Lightning Style · PYQ Precision',
      value: active.elements.lightning,
      icon: Zap,
      color: 'from-sky-400 to-indigo-500',
      textColor: 'text-sky-400',
      metric:
        active.pyqAttempted > 0
          ? `${active.pyqAttempted} solved · ${active.pyqAccuracy}% acc`
          : '0 PYQs attempted',
    },
    {
      name: 'Wind Style · Test Mastery',
      value: active.elements.wind,
      icon: Wind,
      color: 'from-emerald-400 to-teal-600',
      textColor: 'text-emerald-400',
      metric:
        active.testsCompleted > 0
          ? `${active.testsCompleted} tests · ${active.avgTestPercent}% avg`
          : '0 tests completed',
    },
    {
      name: 'Earth Style · Endurance',
      value: active.elements.earth,
      icon: Mountain,
      color: 'from-amber-500 to-yellow-600',
      textColor: 'text-amber-400',
      metric: `${active.activeDays} active day(s) · ${profile.streak}d streak`,
    },
    {
      name: 'Water Style · Subject Balance',
      value: active.elements.water,
      icon: Droplets,
      color: 'from-cyan-400 to-blue-600',
      textColor: 'text-cyan-400',
      metric: `${active.subjectsCovered} / 5 subjects touched`,
    },
  ];

  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-5xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* 1. Header Banner */}
      <div className="p-6 md:p-7 bg-gradient-to-r from-[#0F1624] via-[#131426] to-[#1A1019] border border-cyan-500/30 rounded-2xl relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Shinobi Energy Resonance · Performance Meter
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black font-ninja text-white tracking-wide">
              CHAKRA CORE & PERFORMANCE
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Your Chakra level dynamically reflects your real study execution across today, this week, this month, and this year—combining completed tasks, PYQ accuracy, test scores, and streak endurance.
            </p>
          </div>

          <div className="px-4 py-3 rounded-2xl bg-[#0B0D16]/90 border border-cyan-500/30 text-right shrink-0">
            <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
              {active.shortLabel} Chakra Points
            </div>
            <div className="text-2xl font-black font-mono-num text-cyan-300">
              {active.chakraPoints.toLocaleString()} <span className="text-xs text-cyan-500">CP</span>
            </div>
          </div>
        </div>

        <div className="absolute right-6 -bottom-6 text-8xl font-ninja font-black text-cyan-950/25 select-none pointer-events-none">
          気
        </div>
      </div>

      {/* 2. Quick 4-Timeframe Comparison Cards (Day, Week, Month, Year) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {timeframeTabs.map((tab) => {
          const m = allMetrics[tab.id];
          const isSelected = selectedTimeframe === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTimeframe(tab.id)}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                isSelected
                  ? 'border-cyan-400 bg-[#12192B] ring-1 ring-cyan-400/50 shadow-lg shadow-cyan-500/15'
                  : 'border-slate-800 bg-[#10121A] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Icon
                    className="w-3.5 h-3.5"
                    style={{ color: m.tier.color }}
                  />
                  {tab.label}
                </span>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full font-mono-num"
                  style={{
                    backgroundColor: `${m.tier.color}20`,
                    color: m.tier.color,
                  }}
                >
                  {m.tier.kanji}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <div className="text-2xl font-black font-mono-num text-white">
                  {m.chakraPercent}%
                </div>
                <div className="text-[11px] font-mono-num text-slate-400">
                  {m.chakraPoints.toLocaleString()} CP
                </div>
              </div>

              {/* Mini bar */}
              <div className="w-full h-1.5 bg-[#08090D] rounded-full overflow-hidden mt-2.5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${m.chakraPercent}%`,
                    backgroundColor: m.tier.color,
                  }}
                />
              </div>

              <div className="text-[10px] text-slate-400 mt-2 truncate">
                {m.tasksCompleted} tasks · {m.pyqAttempted} PYQs · {m.testsCompleted} tests
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Main Chakra Core & 5-Element Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Animated Circular Chakra Orb / Gauge */}
        <div className="lg:col-span-5 p-6 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col items-center justify-between text-center space-y-5 relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-300">
              {active.label}
            </span>
            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-bold"
              style={{
                backgroundColor: `${active.tier.color}20`,
                color: active.tier.color,
              }}
            >
              {active.tier.badge}
            </span>
          </div>

          {/* SVG Rasengan / Chakra Core Ring */}
          <div className="relative flex items-center justify-center my-2">
            <div
              className="absolute w-40 h-40 rounded-full blur-2xl opacity-35 transition-all duration-700"
              style={{ backgroundColor: active.tier.color }}
            />
            <svg className="w-48 h-48 -rotate-90 relative z-10" viewBox="0 0 180 180">
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke="#1A1E2E"
                strokeWidth="12"
              />
              <circle
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke={active.tier.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{
                  transition: 'stroke-dashoffset 0.7s ease, stroke 0.4s ease',
                  filter: `drop-shadow(0 0 10px ${active.tier.glow})`,
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
              <span
                className="text-xl font-ninja font-black leading-none mb-1"
                style={{ color: active.tier.color }}
              >
                {active.tier.kanji}
              </span>
              <span className="text-4xl font-black font-mono-num text-white">
                {active.chakraPercent}%
              </span>
              <span className="text-[11px] text-slate-400 font-semibold mt-0.5">
                Chakra Output
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h2
              className="text-lg font-black font-ninja"
              style={{ color: active.tier.color }}
            >
              {active.tier.name}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
              {active.tier.description}
            </p>
          </div>

          {/* Mini 4-stat summary row */}
          <div className="w-full grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/80 text-center">
            <div className="p-2 rounded-xl bg-[#141624]">
              <div className="text-base font-black font-mono-num text-orange-400">
                {active.tasksCompleted}
              </div>
              <div className="text-[10px] text-slate-400">Tasks Done</div>
            </div>
            <div className="p-2 rounded-xl bg-[#141624]">
              <div className="text-base font-black font-mono-num text-sky-400">
                {active.pyqAttempted}
              </div>
              <div className="text-[10px] text-slate-400">PYQs Solved</div>
            </div>
            <div className="p-2 rounded-xl bg-[#141624]">
              <div className="text-base font-black font-mono-num text-emerald-400">
                {active.testsCompleted}
              </div>
              <div className="text-[10px] text-slate-400">Tests Done</div>
            </div>
          </div>
        </div>

        {/* Right: 5-Element Chakra Nature Breakdown */}
        <div className="lg:col-span-7 p-6 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              <h2 className="text-base md:text-lg font-bold font-ninja text-white">
                Five-Element Chakra Nature ({active.shortLabel})
              </h2>
            </div>
            <span className="text-[11px] text-slate-400 font-mono-num">
              Real-time metrics
            </span>
          </div>

          <div className="space-y-4">
            {elementCards.map((el) => {
              const Icon = el.icon;
              return (
                <div key={el.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200 flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${el.textColor}`} />
                      {el.name}
                    </span>
                    <div className="flex items-center gap-2 font-mono-num">
                      <span className="text-[11px] text-slate-400">{el.metric}</span>
                      <span className={`font-bold ${el.textColor}`}>{el.value}%</span>
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-[#0B0C12] border border-slate-800 rounded-full overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${el.color} transition-all duration-700`}
                      style={{ width: `${el.value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Boost Chakra Quick Actions */}
          <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-400">Boost your {active.shortLabel.toLowerCase()} Chakra:</span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => onNavigate('task')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#151828] hover:bg-orange-600/20 border border-slate-700 hover:border-orange-500/50 text-orange-300 flex items-center gap-1 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Tasks</span>
              </button>
              <button
                onClick={() => onNavigate('pyq')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#151828] hover:bg-sky-600/20 border border-slate-700 hover:border-sky-500/50 text-sky-300 flex items-center gap-1 transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>PYQs</span>
              </button>
              <button
                onClick={() => onNavigate('test')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#151828] hover:bg-red-600/20 border border-slate-700 hover:border-red-500/50 text-red-300 flex items-center gap-1 transition-all"
              >
                <Swords className="w-3.5 h-3.5" />
                <span>Test Arena</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Timeline Chart for Selected Period */}
      <div className="p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base md:text-lg font-bold font-ninja text-white">
              Chakra Flow Timeline — {active.label}
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-mono-num">
            Peak & consistency breakdown
          </span>
        </div>

        <div
          className={`grid gap-2.5 items-end min-h-[170px] pt-2 ${
            active.timeline.length === 4
              ? 'grid-cols-4'
              : active.timeline.length === 7
                ? 'grid-cols-7'
                : 'grid-cols-6 sm:grid-cols-12'
          }`}
        >
          {active.timeline.map((bucket) => (
            <div
              key={bucket.label}
              className="flex flex-col items-center justify-end gap-2 h-full group"
              title={`${bucket.label}: ${bucket.value}% (${bucket.detail})`}
            >
              <div className="text-[10px] font-mono-num text-slate-400 group-hover:text-cyan-300 transition-colors">
                {bucket.value}%
              </div>
              <div className="w-full max-w-[38px] h-28 bg-[#0B0C12] border border-slate-800 rounded-xl flex items-end overflow-hidden p-0.5">
                <div
                  className="w-full rounded-lg transition-all duration-700"
                  style={{
                    height: `${Math.max(bucket.value > 0 ? 8 : 0, bucket.value)}%`,
                    background: `linear-gradient(180deg, ${active.tier.color}, #0EA5E9)`,
                  }}
                />
              </div>
              <div className="text-[10px] font-semibold text-slate-400 truncate max-w-full">
                {bucket.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Subject-Wise Chakra Affinity */}
      <div className="p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-400" />
            <h2 className="text-base md:text-lg font-bold font-ninja text-white">
              Subject Chakra Affinity ({active.shortLabel})
            </h2>
          </div>
          <button
            onClick={() => onNavigate('task')}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            <span>Log Study Task</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {active.subjectBreakdown.map((sub) => (
            <div
              key={sub.subject}
              className="p-3.5 rounded-xl bg-[#141624] border border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">{sub.subject}</span>
                <span className="text-xs font-mono-num font-bold text-cyan-400">
                  {sub.score}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#0A0C12] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-orange-500 transition-all duration-500"
                  style={{ width: `${sub.score}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-400 font-mono-num">
                {sub.tasks}T · {sub.pyqs}Q · {sub.tests}M
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Competitive Ninja XP Leaderboard */}
      <Leaderboard profile={profile} />
    </div>
  );
};
