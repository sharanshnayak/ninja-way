import React, { useState } from 'react';
import {
  UserProfile,
  TaskItem,
  DailyTaskUsage,
  TestResult,
  QuestionAttempt,
  PageId,
  StudyProgressState,
} from '../types';
import { DAILY_TASK_LIMIT, getLocalDateKey } from '../utils/storage';
import { calculateNinjaRank, MADARA_QUOTES } from '../utils/ranks';
import { AvatarBadge } from './AvatarBadge';
import { ShinobiScrollCalendar } from './ShinobiScrollCalendar';
import { NAV_ITEMS } from './Navigation';
import {
  Flame,
  CheckCircle2,
  Circle,
  ArrowRight,
  BookOpen,
  Sparkles,
  Quote,
  Swords,
  Clock,
  Headphones,
  Zap,
  History,
  ClipboardList,
  Shield,
} from 'lucide-react';

interface HomePageProps {
  profile: UserProfile;
  tasks: TaskItem[];
  dailyTaskUsage?: DailyTaskUsage;
  dailyTaskLimit?: number;
  attempts: QuestionAttempt[];
  testResults: TestResult[];
  recentTest: TestResult | null;
  pastPages: PageId[];
  studyProgress?: StudyProgressState;
  onToggleRestDay?: () => void;
  onToggleTask: (taskId: string) => void;
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  profile,
  tasks,
  dailyTaskUsage,
  dailyTaskLimit = DAILY_TASK_LIMIT,
  attempts,
  testResults,
  recentTest,
  pastPages,
  studyProgress,
  onToggleRestDay,
  onToggleTask,
  onNavigate,
}) => {
  const rankInfo = calculateNinjaRank(profile.totalXP);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const todayKey = getLocalDateKey();
  const isTodayStudied = Boolean(studyProgress?.activeStudyDates.includes(todayKey));
  const isTodayRestDay = Boolean(studyProgress?.restDayDates.includes(todayKey));
  const todayEarnedXP = studyProgress?.dailyXPByDate?.[todayKey] || 0;
  const lifetimeTasksCount = Math.max(
    tasks.filter((t) => t.completed).length,
    studyProgress?.completedTaskHistory.length || 0
  );
  const chaptersTrackedCount = studyProgress?.completedChapters.length || 0;

  const completedTasks = tasks.filter((t) => t.completed);

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % MADARA_QUOTES.length);
  };

  const pastPageMeta = NAV_ITEMS.filter(
    (item) => pastPages.includes(item.id) && item.id !== 'home'
  ).sort((a, b) => pastPages.indexOf(a.id) - pastPages.indexOf(b.id));

  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-5xl mx-auto px-4 pt-4 md:pt-6">
      {/* 1. Header Layout (Section 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Top-left: App Name, User Profile Info, Circular Profile Picture */}
        <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800/90 rounded-2xl flex items-center justify-between gap-4 relative overflow-hidden shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('profile')}
              className="group focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-full"
              title="View & Edit Profile"
            >
              <AvatarBadge
                avatarId={profile.avatarId}
                customUrl={profile.customAvatarUrl}
                size="lg"
                glow
              />
            </button>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/aistudio/ninja-way-logo-3_41df0c00.png"
                  alt="NINJA WAY Logo"
                  className="w-6 h-6 rounded-md object-cover border border-orange-500/40 shrink-0"
                />
                <span className="font-ninja text-lg md:text-xl font-bold tracking-wide text-slate-100">
                  NINJA WAY
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-200">
                {profile.name}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="text-orange-400 font-medium">{rankInfo.currentRank.name}</span>
                <span aria-hidden="true">·</span>
                <span>{rankInfo.currentRank.title}</span>
              </div>
            </div>
          </div>

          {/* Quick Streak & Rest Day Protection Badge */}
          <div className="flex flex-col items-end gap-1.5 shrink-0 z-10">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-950/40 border border-orange-600/30 text-orange-400">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
              <span className="font-mono-num font-bold text-sm">{profile.streak} Days</span>
            </div>
            <span className="text-[10px] text-slate-400">
              Best: <strong className="text-amber-400 font-mono-num">{profile.bestStreak || profile.streak}d</strong>
              {' · '}
              {isTodayStudied ? 'Studied Today' : isTodayRestDay ? 'Rest Protected' : 'Study Streak'}
            </span>
            {onToggleRestDay && !isTodayStudied && (
              <button
                type="button"
                onClick={onToggleRestDay}
                title="Mark Rest Day — protects your streak & lifetime XP without penalty"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                  isTodayRestDay
                    ? 'bg-teal-950/60 border-teal-500/60 text-teal-300 hover:bg-teal-900/60'
                    : 'bg-[#141624] border-slate-700 text-slate-300 hover:border-teal-500/60 hover:text-teal-300'
                }`}
              >
                <Shield className="w-3 h-3" />
                <span>{isTodayRestDay ? 'Rest Day Active' : 'Take Rest Day'}</span>
              </button>
            )}
          </div>

          {/* Subtle ninja background kanji watermark */}
          <div className="absolute right-4 -bottom-4 text-7xl font-ninja font-black text-slate-800/20 select-none pointer-events-none">
            {rankInfo.currentRank.kanji}
          </div>
        </div>

        {/* Top-right: Motivational text inspired by Madara Uchiha */}
        <div
          onClick={handleNextQuote}
          className="lg:col-span-5 p-5 bg-gradient-to-br from-[#131016] to-[#10121A] border border-purple-900/30 rounded-2xl flex flex-col justify-between cursor-pointer hover:border-purple-600/50 transition-colors relative group"
          title="Click to cycle Madara quotes"
        >
          <div className="flex items-center justify-between text-xs text-purple-400 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <Quote className="w-3.5 h-3.5 text-purple-400" />
              Madara Uchiha’s Decree
            </span>
            <span className="text-[10px] text-slate-400 group-hover:text-purple-300">
              Cycle quote ↻
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-300 italic leading-relaxed">
            "{MADARA_QUOTES[quoteIndex]}"
          </p>
          <div className="text-[11px] text-right text-purple-400/80 mt-2 font-medium">
            — Uchiha Clan Patriarch
          </div>
        </div>
      </div>

      {/* Past Page Selection Quick Return Strip */}
      <div className="p-4 sm:p-5 bg-[#10121A] border border-slate-800/90 rounded-2xl space-y-3">
        <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
          <span className="flex items-center gap-1.5 font-semibold text-orange-400">
            <History className="w-3.5 h-3.5 text-orange-400" />
            <span>Past Page Selection</span>
          </span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">
            Recently Visited
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(pastPageMeta.length > 0
            ? pastPageMeta.slice(0, 4)
            : NAV_ITEMS.filter((i) => i.id !== 'home').slice(0, 4)
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="p-2.5 rounded-xl bg-[#141624] border border-slate-800 hover:border-orange-500/60 text-left transition-all flex items-center gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-600/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-slate-100 truncate">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Sanctuary & Daily DPP Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div
          onClick={() => onNavigate('dpp')}
          className="p-4 bg-gradient-to-r from-orange-950/35 via-[#181422] to-[#111322] border border-orange-500/40 hover:border-orange-500/80 rounded-2xl cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/40 flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span>Daily Practice Problems (DPP)</span>
                <span className="text-[10px] font-mono-num text-orange-300 font-bold">
                  NTA Syllabus
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Solve today’s mixed PCM or chapter-targeted JEE Main sprint with Virtual Lab &amp; Ask Sensei support.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('dpp');
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95 whitespace-nowrap self-end sm:self-auto flex items-center gap-1.5"
          >
            <span>Open DPP</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div
          onClick={() => onNavigate('ai')}
          className="p-4 bg-gradient-to-r from-red-950/40 via-[#181224] to-[#111322] border border-red-500/40 hover:border-red-500/80 rounded-2xl cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-red-400 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span>AI Shinobi Sanctuary Active</span>
                <span className="text-[10px] font-mono-num text-red-300 font-bold">
                  Voice &amp; Reasoning
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Live Voice Sensei, STEM Solver Chatbot, Search Grounding, and Chapter Audio Revisions.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('ai');
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-red-600 to-purple-600 text-white shadow-md shadow-red-600/30 hover:opacity-95 whitespace-nowrap self-end sm:self-auto flex items-center gap-1.5"
          >
            <span>Open AI Sensei</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. XP AND RANK PROGRESSION (Section 4 & 5) */}
      <div
        data-tour="home-rank-card"
        className="p-5 md:p-6 bg-[#10121A] border border-slate-800 rounded-2xl relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold font-ninja text-white border border-white/20 shadow-lg"
              style={{
                backgroundColor: rankInfo.currentRank.color,
                boxShadow: `0 0 20px -3px ${rankInfo.currentRank.glowColor}`,
              }}
            >
              {rankInfo.currentRank.kanji}
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Current Ninja Rank
              </div>
              <div className="text-xl md:text-2xl font-black font-ninja text-white flex items-center gap-2">
                <span>{rankInfo.currentRank.name}</span>
                <span
                  className="text-xs font-sans px-2 py-0.5 rounded font-bold"
                  style={{
                    backgroundColor: `${rankInfo.currentRank.color}20`,
                    color: rankInfo.currentRank.color,
                  }}
                >
                  {rankInfo.currentRank.badge}
                </span>
              </div>
            </div>
          </div>

          {/* XP Statistics */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-right">
            <div>
              <div className="text-xs text-slate-400">Lifetime XP</div>
              <div className="text-xl md:text-2xl font-black font-mono-num text-orange-400">
                {profile.totalXP.toLocaleString()} <span className="text-xs text-slate-400">XP</span>
              </div>
              <div className="text-[10px] font-mono-num text-emerald-400">
                +{todayEarnedXP.toLocaleString()} XP Today
              </div>
            </div>
            <div className="border-l border-slate-800 pl-4 md:pl-5 hidden sm:block">
              <div className="text-xs text-slate-400">Saved Mastery</div>
              <div className="text-sm font-bold font-mono-num text-cyan-300">
                {lifetimeTasksCount} Tasks
              </div>
              <div className="text-[10px] font-mono-num text-slate-400">
                {chaptersTrackedCount} Chapters
              </div>
            </div>
            {rankInfo.nextRank ? (
              <div className="border-l border-slate-800 pl-4 md:pl-6">
                <div className="text-xs text-slate-400">Next Rank ({rankInfo.nextRank.name})</div>
                <div className="text-lg md:text-xl font-bold font-mono-num text-slate-200">
                  {rankInfo.remainingXP.toLocaleString()} <span className="text-xs text-slate-400">XP left</span>
                </div>
              </div>
            ) : (
              <div className="border-l border-slate-800 pl-4 md:pl-6">
                <div className="text-xs text-amber-400 font-semibold">Supreme Master</div>
                <div className="text-sm font-bold text-slate-200">Max Rank Attained</div>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar towards next rank */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-mono-num text-slate-400">
            <span>Progress in {rankInfo.currentRank.name}</span>
            <span className="font-bold text-slate-200">{rankInfo.progressPercent}%</span>
          </div>
          <div className="w-full h-3 bg-[#0B0C12] rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${Math.max(5, rankInfo.progressPercent)}%`,
                background: `linear-gradient(90deg, ${rankInfo.currentRank.color}, #EA580C)`,
                boxShadow: '0 0 12px rgba(234, 88, 12, 0.4)',
              }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>{rankInfo.currentRank.minXP.toLocaleString()} XP</span>
            <span>
              {rankInfo.nextRank
                ? `${rankInfo.nextRank.minXP.toLocaleString()} XP`
                : 'Highest Legend'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. RECENT TEST PERFORMANCE (Section 4: Above the task section) */}
      <div className="p-5 md:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Swords className="w-5 h-5 text-orange-500" />
            <h2 className="text-base md:text-lg font-bold font-ninja text-slate-100">
              Recent Test Performance
            </h2>
          </div>
          <button
            onClick={() => onNavigate('test')}
            className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 transition-colors"
          >
            <span>Enter Test Arena</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentTest ? (
          <div className="p-4 bg-[#151722] border border-slate-800/90 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-orange-400 uppercase tracking-wider">
                {recentTest.subject} · {recentTest.chapter}
              </div>
              <div className="text-base font-bold text-white font-ninja">
                {recentTest.testTitle}
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {Math.round(recentTest.timeTakenSeconds / 60)} min spent
                </span>
                <span aria-hidden="true">·</span>
                <span>{new Date(recentTest.completedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-xs text-slate-400">Score Achieved</div>
                <div className="text-xl font-bold font-mono-num text-white">
                  <span className="text-emerald-400">{recentTest.score}</span> / {recentTest.maxScore}
                </div>
              </div>
              <div className="text-right pl-4 border-l border-slate-800">
                <div className="text-xs text-slate-400">Percentage</div>
                <div className="text-xl font-bold font-mono-num text-orange-400">
                  {recentTest.percentage}%
                </div>
              </div>
              <button
                onClick={() => onNavigate('test')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600/20 text-orange-400 border border-orange-500/30 hover:bg-orange-600/30 transition-colors"
              >
                Re-Attempt
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 bg-[#141620] border border-dashed border-slate-800 rounded-xl text-center space-y-2">
            <p className="text-sm text-slate-400">
              No test attempts recorded yet. Step into the arena to test your skills under timed exam conditions.
            </p>
            <button
              onClick={() => onNavigate('test')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 transition-colors"
            >
              Start First Mock Test
            </button>
          </div>
        )}
      </div>

      {/* 4. TODAY'S TASKS (Section 4 & 7) */}
      <div className="p-5 md:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <h2 className="text-base md:text-lg font-bold font-ninja text-slate-100">
              Today's Shinobi Tasks
            </h2>
            <span className="text-xs font-mono-num px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">
              {completedTasks.length}/{tasks.length} Done
            </span>
            <span
              className={`text-xs font-mono-num px-2 py-0.5 rounded-md border ${
                (dailyTaskUsage?.createdCount || 0) >= dailyTaskLimit
                  ? 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                  : 'bg-orange-950/50 text-orange-300 border-orange-500/30'
              }`}
              title={`Resets at midnight (${dailyTaskUsage?.dateKey || getLocalDateKey()})`}
            >
              {dailyTaskUsage?.createdCount ?? 0}/{dailyTaskLimit} tasks created
            </span>
          </div>
          <button
            onClick={() => onNavigate('task')}
            className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 transition-colors"
          >
            <span>Manage Tasks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {tasks.length === 0 ? (
          <div className="p-6 bg-[#141620] border border-dashed border-slate-800 rounded-xl text-center space-y-2">
            <p className="text-sm text-slate-400">No study tasks assigned for today.</p>
            <button
              onClick={() => onNavigate('task')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500"
            >
              + Add Shinobi Task
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {tasks.slice(0, 5).map((task) => (
              <div
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  task.completed
                    ? 'bg-[#12141F]/60 border-slate-800/60 opacity-75'
                    : 'bg-[#151724] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTask(task.id);
                    }}
                    className="focus:outline-none text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500" />
                    )}
                  </button>
                  <div className="space-y-0.5">
                    <div
                      className={`text-sm font-medium ${
                        task.completed ? 'line-through text-slate-400' : 'text-slate-100'
                      }`}
                    >
                      {task.title}
                    </div>
                    {task.subject && (
                      <div className="text-xs text-slate-400">
                        <span className="text-orange-400/90">{task.subject}</span>
                        {task.chapter && <span> · {task.chapter}</span>}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {task.completed ? (
                    <span className="text-xs font-semibold text-emerald-400 font-mono-num">
                      +200 XP Awarded
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400 group-hover:text-orange-400 font-mono-num">
                      +200 XP on Done
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Quick Practice Portal & Philosophy (DISCIPLINE -> PRACTICE -> PROGRESS -> MASTERY) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigate('chakra')}
          className="p-5 bg-gradient-to-br from-[#0F1726] to-[#13192B] border border-cyan-500/30 rounded-2xl cursor-pointer hover:border-cyan-400/60 transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-ninja text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
              Chakra Core Meter
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Track your Shinobi Chakra output across today, this week, this month, and this year based on your study performance.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold pt-1">
            <span>Inspect Chakra</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('pyq')}
          className="p-5 bg-gradient-to-br from-[#12141F] to-[#161828] border border-orange-500/20 rounded-2xl cursor-pointer hover:border-orange-500/50 transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-ninja text-base font-bold text-white group-hover:text-orange-400 transition-colors">
              PYQ & Question Vault
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Browse chapters and NTA-updated syllabus topics across Physics, Chemistry, Mathematics, and Class 12 boards, or import your own JSON question batches.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-orange-400 font-semibold pt-1">
            <span>Explore Practice Vault</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('test')}
          className="p-5 bg-gradient-to-br from-[#12141F] to-[#1F1420] border border-red-500/20 rounded-2xl cursor-pointer hover:border-red-500/50 transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center">
            <Swords className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-ninja text-base font-bold text-white group-hover:text-red-400 transition-colors">
              NTA Test Arena
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Attempt mock tests with authentic computer-based testing interface, landscape mode, and strict JEE (+4/-1) scoring.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-red-400 font-semibold pt-1">
            <span>Enter Arena</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('ai')}
          className="p-5 bg-gradient-to-br from-[#141224] to-[#1E1428] border border-amber-500/30 rounded-2xl cursor-pointer hover:border-amber-500/60 transition-all space-y-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/40 flex items-center justify-center">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-ninja text-base font-bold text-white group-hover:text-amber-400 transition-colors">
              Chapter Audio Revisions
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Listen to 3-minute rapid audio revisions across all NTA &amp; board chapters voiced by Kakashi Sensei, formulas, exam traps, and instant AI Q&amp;A.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold pt-1">
            <span>Listen & Revise</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* 6. Shinobi Scroll Streak Calendar */}
      <ShinobiScrollCalendar
        profile={profile}
        tasks={tasks}
        attempts={attempts}
        testResults={testResults}
        studyProgress={studyProgress}
      />
    </div>
  );
};
