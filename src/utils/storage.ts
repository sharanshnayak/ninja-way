import {
  UserProfile,
  TaskItem,
  DailyTaskUsage,
  Question,
  QuestionAttempt,
  TestResult,
  TestDefinition,
  Subject,
  TermsAcceptanceRecord,
  OnboardingState,
  FeedbackSubmissionRecord,
  StudyProgressState,
  CompletedTaskArchiveEntry,
  AIConversationSession,
  FormulaSheetRecord,
} from '../types';
import { INITIAL_QUESTION_BANK } from '../data/questionBanks';
import { LEGAL_METADATA } from '../data/legalDocuments';

export const DAILY_TASK_LIMIT = 8;
export const STUDY_PROGRESS_VERSION = 2;

export const STORAGE_KEYS = {
  PROFILE: 'ninja_way_profile_v10_2',
  TASKS: 'ninja_way_tasks_v10_2',
  DAILY_TASK_USAGE: 'ninja_way_daily_task_usage_v1',
  CUSTOM_QUESTIONS: 'ninja_way_custom_questions_v10_2',
  ATTEMPTS: 'ninja_way_attempts_v10_2',
  TEST_RESULTS: 'ninja_way_test_results_v10_2',
  TESTS: 'ninja_way_tests_v10_2',
  TERMS_ACCEPTANCE: 'ninja_way_terms_acceptance_v1',
  ONBOARDING: 'ninja_way_onboarding_v1',
  FEEDBACK_HISTORY: 'ninja_way_feedback_v1',
  STUDY_PROGRESS: 'ninja_way_study_progress_v1',
  BACKUP_V1: 'ninja_way_backup_v1',
  AI_CHAT_HISTORY: 'ninja_way_ai_chat_history_v1',
  FORMULA_SHEETS: 'ninja_way_formula_sheets_v1',
};

// ----------------------------------------------------------------------
// LOCAL TIMEZONE DATE UTILITIES (Never use UTC toISOString for day keys)
// ----------------------------------------------------------------------
export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDateKeyStrict(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

export function shiftLocalDateKey(dateKey: string, deltaDays: number): string {
  const parsed = parseLocalDateKeyStrict(dateKey) || new Date();
  const shifted = new Date(
    parsed.getFullYear(),
    parsed.getMonth(),
    parsed.getDate() + deltaDays
  );
  return getLocalDateKey(shifted);
}

export function getMsUntilLocalMidnight(now: Date = new Date()): number {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    250
  );
  return Math.max(1000, nextMidnight.getTime() - now.getTime());
}

function getDefaultProfile(): UserProfile {
  return {
    name: 'Uzumaki Scholar',
    avatarId: 'naruto',
    totalXP: 850,
    streak: 1,
    lastActiveDate: getLocalDateKey(),
    bestStreak: 1,
    themeId: 'ember',
  };
}

function getDefaultTasks(): TaskItem[] {
  const todayKey = getLocalDateKey();
  const nowIso = new Date().toISOString();
  return [
    {
      id: 'task-1',
      title: 'Solve 20 Gravitation Orbital Mechanics Questions',
      subject: 'Physics',
      chapter: 'Gravitation',
      description: 'Focus on escape velocity and Kepler third law variations',
      targetDate: todayKey,
      createdAt: nowIso,
      createdDateKey: todayKey,
      completed: true,
      completedAt: nowIso,
      xpAwarded: true,
    },
    {
      id: 'task-2',
      title: 'Review Parabola Normal & Tangent Properties',
      subject: 'Mathematics',
      chapter: 'Parabola, Ellipse and Hyperbola',
      description: 'Derive t2 = -t1 - 2/t1 relation and solve past advanced problems',
      targetDate: todayKey,
      createdAt: nowIso,
      createdDateKey: todayKey,
      completed: false,
      xpAwarded: false,
    },
    {
      id: 'task-3',
      title: 'Memorize Daniell Cell & Nernst Equation Formulas',
      subject: 'Chemistry',
      chapter: 'Redox Reactions and Electrochemistry',
      description: 'Calculate standard reduction potentials and EMF',
      targetDate: todayKey,
      createdAt: nowIso,
      createdDateKey: todayKey,
      completed: false,
      xpAwarded: false,
    },
  ];
}

// ----------------------------------------------------------------------
// LOCAL-TIMEZONE STREAK & REST DAY ENGINE
// - Never increments streak simply from opening the app.
// - Updates streak only from qualifying study dates (`activeStudyDates`).
// - Rest days bridge consecutive active periods without penalty and
//   never falsely inflate the streak count or erase XP/progress.
// ----------------------------------------------------------------------
export function calculateStudyStreak(
  activeStudyDates: string[],
  restDayDates: string[],
  referenceDateKey: string = getLocalDateKey()
): { currentStreak: number; longestHistoricalRun: number; lastQualifyingDate?: string } {
  const activeSet = new Set(activeStudyDates.filter(Boolean));
  const restSet = new Set(restDayDates.filter(Boolean));

  const sortedActive = Array.from(activeSet).sort();
  const lastQualifyingDate = sortedActive.length > 0 ? sortedActive[sortedActive.length - 1] : undefined;

  // Walk backwards from referenceDateKey (today) to compute current streak
  let currentStreak = 0;
  let cursorKey = referenceDateKey;

  if (activeSet.has(cursorKey)) {
    currentStreak += 1;
    cursorKey = shiftLocalDateKey(cursorKey, -1);
  } else {
    // Today has no qualifying study yet (or is a Rest Day). Start checking yesterday;
    // do not count today or break until yesterday is inspected.
    cursorKey = shiftLocalDateKey(cursorKey, -1);
  }

  // Cap walk length cleanly at 1500 days
  for (let steps = 0; steps < 1500; steps++) {
    if (activeSet.has(cursorKey)) {
      currentStreak += 1;
      cursorKey = shiftLocalDateKey(cursorKey, -1);
    } else if (restSet.has(cursorKey)) {
      // Rest Day preserves streak without inflating count or penalizing break
      cursorKey = shiftLocalDateKey(cursorKey, -1);
    } else {
      break;
    }
  }

  // Compute longest historical active streak (bridged across Rest Days)
  let longestHistoricalRun = currentStreak;
  if (sortedActive.length > 0) {
    const earliest = sortedActive[0];
    const latest = sortedActive[sortedActive.length - 1];
    let walk = earliest;
    let run = 0;
    for (let guard = 0; guard < 2000; guard++) {
      if (activeSet.has(walk)) {
        run += 1;
        if (run > longestHistoricalRun) longestHistoricalRun = run;
      } else if (!restSet.has(walk)) {
        run = 0;
      }
      if (walk >= latest) break;
      walk = shiftLocalDateKey(walk, 1);
    }
  }

  return { currentStreak, longestHistoricalRun, lastQualifyingDate };
}

// ----------------------------------------------------------------------
// NON-DESTRUCTIVE BACKUP & PROGRESS STATE MIGRATION
// ----------------------------------------------------------------------
function safeReadRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

export function createPreMigrationBackup(): void {
  try {
    if (safeReadRaw(STORAGE_KEYS.BACKUP_V1)) return;
    const snapshot = {
      backedUpAt: new Date().toISOString(),
      profile: safeReadRaw(STORAGE_KEYS.PROFILE),
      tasks: safeReadRaw(STORAGE_KEYS.TASKS),
      attempts: safeReadRaw(STORAGE_KEYS.ATTEMPTS),
      testResults: safeReadRaw(STORAGE_KEYS.TEST_RESULTS),
    };
    localStorage.setItem(STORAGE_KEYS.BACKUP_V1, JSON.stringify(snapshot));
  } catch (_) {
    // Ignore quota failures cleanly
  }
}

export function saveStudyProgress(progress: StudyProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEYS.STUDY_PROGRESS, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save study progress:', e);
  }
}

function buildMigratedProgressState(
  profile: UserProfile,
  tasks: TaskItem[],
  attempts: QuestionAttempt[],
  testResults: TestResult[],
  existingProgress?: Partial<StudyProgressState> | null
): StudyProgressState {
  const activeDatesSet = new Set<string>(
    Array.isArray(existingProgress?.activeStudyDates) ? existingProgress!.activeStudyDates : []
  );
  const restDatesSet = new Set<string>(
    Array.isArray(existingProgress?.restDayDates) ? existingProgress!.restDayDates : []
  );
  const awardedSet = new Set<string>(
    Array.isArray(existingProgress?.awardedActivityIds) ? existingProgress!.awardedActivityIds : []
  );
  const chaptersSet = new Set<string>(
    Array.isArray(existingProgress?.completedChapters) ? existingProgress!.completedChapters : []
  );
  const topicsSet = new Set<string>(
    Array.isArray(existingProgress?.completedTopics) ? existingProgress!.completedTopics : []
  );

  // Preserve historical task archive & merge any completed tasks still in active list
  const archiveMap = new Map<string, CompletedTaskArchiveEntry>();
  if (Array.isArray(existingProgress?.completedTaskHistory)) {
    existingProgress!.completedTaskHistory.forEach((entry) => {
      if (entry && entry.id) {
        archiveMap.set(entry.id, entry);
        if (entry.dateKey) activeDatesSet.add(entry.dateKey);
        if (entry.subject && entry.subject !== 'General' && entry.chapter) {
          chaptersSet.add(`${entry.subject}::${entry.chapter}`);
        }
      }
    });
  }

  tasks.forEach((t) => {
    if (t.completed) {
      const parsedDate = parseLocalDateKeyStrict(t.completedAt || t.targetDate) || new Date();
      const dateKey = getLocalDateKey(parsedDate);
      if (!archiveMap.has(t.id)) {
        archiveMap.set(t.id, {
          id: t.id,
          title: t.title,
          subject: t.subject,
          chapter: t.chapter,
          completedAt: t.completedAt || new Date().toISOString(),
          dateKey,
          xpAwarded: t.xpAwarded ? 200 : 0,
        });
      }
      if (t.xpAwarded) awardedSet.add(`task:${t.id}`);
      activeDatesSet.add(dateKey);
      if (t.subject && t.subject !== 'General' && t.chapter) {
        chaptersSet.add(`${t.subject}::${t.chapter}`);
      }
    } else if (t.xpAwarded) {
      // Never lose prior reward lock even if task was unchecked
      awardedSet.add(`task:${t.id}`);
    }
  });

  attempts.forEach((a) => {
    const dt = new Date(a.timestamp);
    if (!Number.isNaN(dt.getTime())) {
      activeDatesSet.add(getLocalDateKey(dt));
    }
    if (a.subject && a.chapter) {
      chaptersSet.add(`${a.subject}::${a.chapter}`);
    }
    if (a.isCorrect) {
      awardedSet.add(`pyq:${String(a.questionId)}`);
    }
  });

  testResults.forEach((r) => {
    const parsedDate = parseLocalDateKeyStrict(r.completedAt);
    if (parsedDate) {
      activeDatesSet.add(getLocalDateKey(parsedDate));
    }
    if (r.subject && r.chapter) {
      chaptersSet.add(`${r.subject}::${r.chapter}`);
    }
    awardedSet.add(`test:${r.id}`);
  });

  // Legacy upgrade preservation: if user had an active legacy streak before v2 progress existed,
  // stamp those historical earned streak dates ending at profile.lastActiveDate so nothing is lost.
  if (!existingProgress && (profile.streak || 0) > 0 && profile.lastActiveDate) {
    const legacyAnchor = parseLocalDateKeyStrict(profile.lastActiveDate);
    if (legacyAnchor) {
      const anchorKey = getLocalDateKey(legacyAnchor);
      const safeStreak = Math.min(365, Math.max(1, profile.streak));
      for (let i = 0; i < safeStreak; i++) {
        activeDatesSet.add(shiftLocalDateKey(anchorKey, -i));
      }
    }
  }

  const activeStudyDates = Array.from(activeDatesSet).sort();
  const restDayDates = Array.from(restDatesSet).filter((d) => !activeDatesSet.has(d)).sort();
  const streakInfo = calculateStudyStreak(activeStudyDates, restDayDates, getLocalDateKey());

  const bestStreak = Math.max(
    profile.bestStreak || 0,
    existingProgress?.bestStreak || 0,
    streakInfo.longestHistoricalRun,
    streakInfo.currentStreak
  );

  // Never reduce canonical lifetimeXP during migration
  const lifetimeXP = Math.max(
    0,
    Number.isFinite(profile.totalXP) ? profile.totalXP : 0,
    typeof existingProgress?.lifetimeXP === 'number' ? existingProgress.lifetimeXP : 0
  );

  const dailyXPByDate: Record<string, number> =
    existingProgress?.dailyXPByDate && typeof existingProgress.dailyXPByDate === 'object'
      ? { ...existingProgress.dailyXPByDate }
      : {};

  const completedTaskHistory = Array.from(archiveMap.values()).sort((a, b) =>
    b.completedAt.localeCompare(a.completedAt)
  );

  return {
    version: STUDY_PROGRESS_VERSION,
    lifetimeXP,
    dailyXPByDate,
    awardedActivityIds: Array.from(awardedSet),
    xpLedger: Array.isArray(existingProgress?.xpLedger)
      ? existingProgress!.xpLedger.slice(0, 300)
      : [],
    completedTaskHistory,
    completedChapters: Array.from(chaptersSet).sort(),
    completedTopics: Array.from(topicsSet).sort(),
    activeStudyDates,
    restDayDates,
    bestStreak,
    lastQualifyingDate: streakInfo.lastQualifyingDate,
    updatedAt: new Date().toISOString(),
  };
}

export function loadStudyProgress(
  profileOverride?: UserProfile,
  tasksOverride?: TaskItem[],
  attemptsOverride?: QuestionAttempt[],
  testResultsOverride?: TestResult[]
): StudyProgressState {
  createPreMigrationBackup();
  const profile = profileOverride || loadProfile();
  const tasks = tasksOverride || loadTasks();
  const attempts = attemptsOverride || loadAttempts();
  const testResults = testResultsOverride || loadTestResults();

  let existing: Partial<StudyProgressState> | null = null;
  try {
    const raw = safeReadRaw(STORAGE_KEYS.STUDY_PROGRESS);
    if (raw) {
      existing = JSON.parse(raw) as Partial<StudyProgressState>;
    }
  } catch (e) {
    console.error('Failed to load study progress:', e);
  }

  const migrated = buildMigratedProgressState(profile, tasks, attempts, testResults, existing);
  saveStudyProgress(migrated);
  return migrated;
}

/**
 * Reconciles streak on app load using local timezone & Rest Day protections.
 * NEVER increments streak simply for opening the app.
 */
export function reconcileStreakOnLoad(
  profile: UserProfile,
  progress: StudyProgressState,
  referenceDateKey: string = getLocalDateKey()
): { profile: UserProfile; progress: StudyProgressState } {
  const streakInfo = calculateStudyStreak(
    progress.activeStudyDates,
    progress.restDayDates,
    referenceDateKey
  );

  const nextBest = Math.max(
    profile.bestStreak || 0,
    progress.bestStreak || 0,
    streakInfo.currentStreak,
    streakInfo.longestHistoricalRun
  );

  const canonicalLifetimeXP = Math.max(profile.totalXP || 0, progress.lifetimeXP || 0);

  const nextProfile: UserProfile = {
    ...profile,
    totalXP: canonicalLifetimeXP,
    streak: streakInfo.currentStreak,
    bestStreak: nextBest,
    lastActiveDate: streakInfo.lastQualifyingDate || profile.lastActiveDate,
  };

  const nextProgress: StudyProgressState = {
    ...progress,
    lifetimeXP: canonicalLifetimeXP,
    bestStreak: nextBest,
    lastQualifyingDate: streakInfo.lastQualifyingDate,
    updatedAt: new Date().toISOString(),
  };

  saveProfile(nextProfile);
  saveStudyProgress(nextProgress);
  return { profile: nextProfile, progress: nextProgress };
}

/**
 * Records a qualifying study event + optional deduplicated XP award.
 * Persists immediately to localStorage.
 */
export function applyStudyProgressEvent(params: {
  profile: UserProfile;
  progress: StudyProgressState;
  activityKey: string;
  xpAmount: number;
  reason: string;
  markStudyActive?: boolean;
  subject?: Subject | 'General';
  chapter?: string;
  topic?: string;
  completedTaskEntry?: CompletedTaskArchiveEntry;
  dateKey?: string;
}): {
  profile: UserProfile;
  progress: StudyProgressState;
  xpAwardedNow: number;
} {
  const {
    profile,
    progress,
    activityKey,
    xpAmount,
    reason,
    markStudyActive = true,
    subject,
    chapter,
    topic,
    completedTaskEntry,
    dateKey = getLocalDateKey(),
  } = params;

  const awardedSet = new Set(progress.awardedActivityIds);
  const canAwardXP = xpAmount > 0 && !awardedSet.has(activityKey);
  const xpAwardedNow = canAwardXP ? xpAmount : 0;

  if (canAwardXP) {
    awardedSet.add(activityKey);
  }

  const activeSet = new Set(progress.activeStudyDates);
  const restSet = new Set(progress.restDayDates);
  if (markStudyActive) {
    activeSet.add(dateKey);
    // Studying on a day upgrades that date from Rest Day to an Active Study Day
    restSet.delete(dateKey);
  }

  const chaptersSet = new Set(progress.completedChapters);
  if (subject && subject !== 'General' && chapter) {
    chaptersSet.add(`${subject}::${chapter}`);
  }

  const topicsSet = new Set(progress.completedTopics);
  if (subject && subject !== 'General' && chapter && topic) {
    topicsSet.add(`${subject}::${chapter}::${topic}`);
  }

  let completedTaskHistory = progress.completedTaskHistory;
  if (completedTaskEntry) {
    const filtered = progress.completedTaskHistory.filter((t) => t.id !== completedTaskEntry.id);
    completedTaskHistory = [completedTaskEntry, ...filtered];
  }

  const dailyXPByDate = { ...progress.dailyXPByDate };
  if (xpAwardedNow > 0) {
    dailyXPByDate[dateKey] = (dailyXPByDate[dateKey] || 0) + xpAwardedNow;
  }

  const xpLedger =
    xpAwardedNow > 0
      ? [
          {
            id: `xp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            activityKey,
            amount: xpAwardedNow,
            reason,
            dateKey,
            timestamp: new Date().toISOString(),
          },
          ...progress.xpLedger,
        ].slice(0, 300)
      : progress.xpLedger;

  const nextLifetimeXP = Math.max(profile.totalXP || 0, progress.lifetimeXP || 0) + xpAwardedNow;
  const activeStudyDates = Array.from(activeSet).sort();
  const restDayDates = Array.from(restSet).sort();
  const streakInfo = calculateStudyStreak(activeStudyDates, restDayDates, getLocalDateKey());
  const nextBestStreak = Math.max(
    profile.bestStreak || 0,
    progress.bestStreak || 0,
    streakInfo.currentStreak,
    streakInfo.longestHistoricalRun
  );

  const nextProfile: UserProfile = {
    ...profile,
    totalXP: nextLifetimeXP,
    streak: streakInfo.currentStreak,
    bestStreak: nextBestStreak,
    lastActiveDate: streakInfo.lastQualifyingDate || profile.lastActiveDate,
  };

  const nextProgress: StudyProgressState = {
    ...progress,
    version: STUDY_PROGRESS_VERSION,
    lifetimeXP: nextLifetimeXP,
    dailyXPByDate,
    awardedActivityIds: Array.from(awardedSet),
    xpLedger,
    completedTaskHistory,
    completedChapters: Array.from(chaptersSet).sort(),
    completedTopics: Array.from(topicsSet).sort(),
    activeStudyDates,
    restDayDates,
    bestStreak: nextBestStreak,
    lastQualifyingDate: streakInfo.lastQualifyingDate,
    updatedAt: new Date().toISOString(),
  };

  saveProfile(nextProfile);
  saveStudyProgress(nextProgress);

  return { profile: nextProfile, progress: nextProgress, xpAwardedNow };
}

/**
 * Rest Day Protection: marks or unmarks a date as an intentional Rest Day.
 * NEVER resets total progress, completed chapters/tasks, or lifetime XP.
 */
export function toggleRestDayDate(
  profile: UserProfile,
  progress: StudyProgressState,
  dateKey: string = getLocalDateKey()
): {
  profile: UserProfile;
  progress: StudyProgressState;
  isRestDayNow: boolean;
  blockedReason?: string;
} {
  if (progress.activeStudyDates.includes(dateKey)) {
    return {
      profile,
      progress,
      isRestDayNow: false,
      blockedReason: 'Today already has completed study activity, so your streak is already secured!',
    };
  }

  const restSet = new Set(progress.restDayDates);
  let isRestDayNow: boolean;
  if (restSet.has(dateKey)) {
    restSet.delete(dateKey);
    isRestDayNow = false;
  } else {
    restSet.add(dateKey);
    isRestDayNow = true;
  }

  const restDayDates = Array.from(restSet).sort();
  const streakInfo = calculateStudyStreak(progress.activeStudyDates, restDayDates, getLocalDateKey());
  const nextBestStreak = Math.max(
    profile.bestStreak || 0,
    progress.bestStreak || 0,
    streakInfo.currentStreak,
    streakInfo.longestHistoricalRun
  );

  const canonicalXP = Math.max(profile.totalXP || 0, progress.lifetimeXP || 0);

  const nextProfile: UserProfile = {
    ...profile,
    totalXP: canonicalXP,
    streak: streakInfo.currentStreak,
    bestStreak: nextBestStreak,
  };

  const nextProgress: StudyProgressState = {
    ...progress,
    lifetimeXP: canonicalXP,
    restDayDates,
    bestStreak: nextBestStreak,
    updatedAt: new Date().toISOString(),
  };

  saveProfile(nextProfile);
  saveStudyProgress(nextProgress);
  return { profile: nextProfile, progress: nextProgress, isRestDayNow };
}

// Kept for backward compatibility if called anywhere directly
export function updateStreak(profile: UserProfile): UserProfile {
  const progress = loadStudyProgress(profile);
  return reconcileStreakOnLoad(profile, progress).profile;
}

// Profile API
export function loadProfile(): UserProfile {
  const fallback = getDefaultProfile();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...fallback,
        ...parsed,
        totalXP:
          typeof parsed.totalXP === 'number' && Number.isFinite(parsed.totalXP)
            ? Math.max(0, parsed.totalXP)
            : fallback.totalXP,
      };
    }
  } catch (e) {
    console.error('Failed to load profile from storage:', e);
  }
  return fallback;
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile to storage:', e);
  }
}

// Tasks API
export function loadTasks(): TaskItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load tasks from storage:', e);
  }
  return getDefaultTasks();
}

export function saveTasks(tasks: TaskItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to storage:', e);
  }
}

export function createEmptyDailyTaskUsage(dateKey: string = getLocalDateKey()): DailyTaskUsage {
  return {
    dateKey,
    createdCount: 0,
    createdTaskIds: [],
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function saveDailyTaskUsage(usage: DailyTaskUsage): void {
  try {
    localStorage.setItem(STORAGE_KEYS.DAILY_TASK_USAGE, JSON.stringify(usage));
  } catch (e) {
    console.error('Failed to save daily task usage to storage:', e);
  }
}

export function loadDailyTaskUsage(now: Date = new Date()): DailyTaskUsage {
  const todayKey = getLocalDateKey(now);
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DAILY_TASK_USAGE);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DailyTaskUsage>;
      if (parsed && parsed.dateKey === todayKey) {
        const ids = Array.isArray(parsed.createdTaskIds)
          ? Array.from(new Set(parsed.createdTaskIds.filter((id): id is string => typeof id === 'string')))
          : [];
        const rawCount =
          typeof parsed.createdCount === 'number' && Number.isFinite(parsed.createdCount)
            ? Math.max(0, Math.floor(parsed.createdCount))
            : 0;
        const createdCount = Math.max(rawCount, ids.length);
        return {
          dateKey: todayKey,
          createdCount,
          createdTaskIds: ids,
          lastUpdatedAt: typeof parsed.lastUpdatedAt === 'string' ? parsed.lastUpdatedAt : new Date().toISOString(),
        };
      }
    }
  } catch (e) {
    console.error('Failed to load daily task usage from storage:', e);
  }

  const fresh = createEmptyDailyTaskUsage(todayKey);
  saveDailyTaskUsage(fresh);
  return fresh;
}

export function recordDailyTaskCreated(
  taskId: string,
  now: Date = new Date()
): { allowed: boolean; usage: DailyTaskUsage } {
  const current = loadDailyTaskUsage(now);
  if (current.createdCount >= DAILY_TASK_LIMIT) {
    return { allowed: false, usage: current };
  }

  const updatedIds = current.createdTaskIds.includes(taskId)
    ? current.createdTaskIds
    : [...current.createdTaskIds, taskId];
  const updated: DailyTaskUsage = {
    dateKey: current.dateKey,
    createdCount: Math.max(current.createdCount + 1, updatedIds.length),
    createdTaskIds: updatedIds,
    lastUpdatedAt: now.toISOString(),
  };
  saveDailyTaskUsage(updated);
  return { allowed: true, usage: updated };
}

// Custom User-Imported Questions
export function loadCustomQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load custom questions:', e);
  }
  return [];
}

export function saveCustomQuestions(questions: Question[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
    chapterQuestionsCache.clear();
  } catch (e) {
    console.error('Failed to save custom questions:', e);
  }
}

const chapterQuestionsCache = new Map<string, Question[]>();

export function loadQuestionsForChapter(subject: Subject, chapter: string): Question[] {
  const cacheKey = `${subject}:${chapter}`;
  if (chapterQuestionsCache.has(cacheKey)) {
    return chapterQuestionsCache.get(cacheKey)!;
  }

  const builtIn = INITIAL_QUESTION_BANK.filter(
    (q) => q.subject === subject && q.chapter === chapter
  );
  const existingIds = new Set(builtIn.map((q) => q.seedId || String(q.id)));
  const uniqueCustom = loadCustomQuestions().filter(
    (q) => q.subject === subject && q.chapter === chapter && !existingIds.has(q.seedId || String(q.id))
  );

  const combined = [...builtIn, ...uniqueCustom];
  chapterQuestionsCache.set(cacheKey, combined);
  return combined;
}

export function loadQuestions(): Question[] {
  const custom = loadCustomQuestions();
  const existingIds = new Set(INITIAL_QUESTION_BANK.map((q) => q.seedId || String(q.id)));
  const uniqueCustom = custom.filter((q) => !existingIds.has(q.seedId || String(q.id)));
  return [...INITIAL_QUESTION_BANK, ...uniqueCustom];
}

export function saveQuestions(questions: Question[]): void {
  saveCustomQuestions(questions);
}

// Question Attempts (PYQ Practice)
export function loadAttempts(): QuestionAttempt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ATTEMPTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load attempts from storage:', e);
  }
  return [];
}

export function saveAttempts(attempts: QuestionAttempt[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts));
  } catch (e) {
    console.error('Failed to save attempts to storage:', e);
  }
}

export function buildAllChapterTests(): TestDefinition[] {
  return [];
}

// Tests & Test Results API
export function loadTests(): TestDefinition[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TESTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load tests:', e);
  }
  return [];
}

export function saveTests(tests: TestDefinition[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(tests));
  } catch (e) {
    console.error('Failed to save tests:', e);
  }
}

export function loadTestResults(): TestResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEST_RESULTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to load test results:', e);
  }
  return [];
}

export function saveTestResults(results: TestResult[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TEST_RESULTS, JSON.stringify(results));
  } catch (e) {
    console.error('Failed to save test results:', e);
  }
}

export interface ImportReport {
  addedCount: number;
  duplicateCount: number;
  invalidCount: number;
  errors: string[];
}

export function importQuestionsJSON(jsonString: string): { success: boolean; report: ImportReport } {
  const report: ImportReport = {
    addedCount: 0,
    duplicateCount: 0,
    invalidCount: 0,
    errors: [],
  };

  try {
    const parsed = JSON.parse(jsonString);
    const questionsArray = Array.isArray(parsed) ? parsed : [parsed];
    const currentCustom = loadCustomQuestions();
    const existingSeedIds = new Set(currentCustom.map((q) => q.seedId || String(q.id)));

    const newQuestionsToAdd: Question[] = [];

    questionsArray.forEach((item, idx) => {
      if (!item.question || !Array.isArray(item.options) || item.options.length !== 4) {
        report.invalidCount++;
        report.errors.push(`Item ${idx + 1}: Must contain 'question' text and exactly 4 options.`);
        return;
      }

      const seedId = item.seedId || `import_${Date.now()}_${idx}_${Math.random().toString(36).substring(2, 7)}`;
      if (existingSeedIds.has(seedId)) {
        report.duplicateCount++;
        return;
      }

      const safeQuestion: Question = {
        id: item.id || Date.now() + idx,
        seedId,
        sourceNumber: item.sourceNumber || idx + 1,
        sourceLabel: item.sourceLabel || 'Imported Practice Set',
        section: item.section || 'General Practice',
        subject: item.subject || 'Physics',
        chapter: item.chapter || 'Gravitation',
        question: item.question,
        options: [
          String(item.options[0]),
          String(item.options[1]),
          String(item.options[2]),
          String(item.options[3]),
        ],
        correctAnswer:
          typeof item.correctAnswer === 'number' && item.correctAnswer >= 0 && item.correctAnswer <= 3
            ? item.correctAnswer
            : null,
        questionType: item.questionType === 'numerical' ? 'numerical' : 'mcq',
        numericalAnswer: item.numericalAnswer !== undefined ? String(item.numericalAnswer) : undefined,
        answer:
          item.answer ||
          (item.correctAnswer !== null
            ? `Option ${String.fromCharCode(65 + Number(item.correctAnswer))}`
            : 'Ungraded'),
        solution: item.solution || 'No detailed solution provided.',
        image: item.image || '',
        imageName: item.imageName || '',
        year: item.year || '',
        shift: item.shift || '',
      };

      existingSeedIds.add(seedId);
      newQuestionsToAdd.push(safeQuestion);
      report.addedCount++;
    });

    if (newQuestionsToAdd.length > 0) {
      const merged = [...currentCustom, ...newQuestionsToAdd];
      saveCustomQuestions(merged);
      chapterQuestionsCache.clear();
    }

    return { success: report.addedCount > 0, report };
  } catch (err: any) {
    report.errors.push(`JSON Parse Error: ${err.message || 'Invalid JSON syntax'}`);
    return { success: false, report };
  }
}

export function loadTermsAcceptance(): TermsAcceptanceRecord {
  const fallback: TermsAcceptanceRecord = {
    accepted: false,
    termsVersion: LEGAL_METADATA.termsVersion,
    privacyVersion: LEGAL_METADATA.privacyVersion,
    updatedAt: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TERMS_ACCEPTANCE);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<TermsAcceptanceRecord>;
      return {
        accepted: Boolean(parsed.accepted),
        termsVersion: typeof parsed.termsVersion === 'string' ? parsed.termsVersion : LEGAL_METADATA.termsVersion,
        privacyVersion: typeof parsed.privacyVersion === 'string' ? parsed.privacyVersion : LEGAL_METADATA.privacyVersion,
        acceptedAt: typeof parsed.acceptedAt === 'string' ? parsed.acceptedAt : undefined,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
  } catch (e) {
    console.error('Failed to load terms acceptance record:', e);
  }
  return fallback;
}

export function saveTermsAcceptance(record: TermsAcceptanceRecord): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TERMS_ACCEPTANCE, JSON.stringify(record));
  } catch (e) {
    console.error('Failed to save terms acceptance record:', e);
  }
}

export function acceptTermsAndPrivacy(): TermsAcceptanceRecord {
  const nowIso = new Date().toISOString();
  const record: TermsAcceptanceRecord = {
    accepted: true,
    termsVersion: LEGAL_METADATA.termsVersion,
    privacyVersion: LEGAL_METADATA.privacyVersion,
    acceptedAt: nowIso,
    updatedAt: nowIso,
  };
  saveTermsAcceptance(record);
  return record;
}

export function loadOnboardingState(): OnboardingState {
  const fallback: OnboardingState = {
    completed: false,
    tutorialCompleted: false,
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ONBOARDING);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OnboardingState>;
      return {
        completed: Boolean(parsed.completed),
        tutorialCompleted: Boolean(parsed.tutorialCompleted),
        completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : undefined,
        tutorialLastViewedAt:
          typeof parsed.tutorialLastViewedAt === 'string'
            ? parsed.tutorialLastViewedAt
            : undefined,
        skippedTutorial: Boolean(parsed.skippedTutorial),
      };
    }
  } catch (e) {
    console.error('Failed to load onboarding state:', e);
  }
  return fallback;
}

export function saveOnboardingState(state: OnboardingState): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ONBOARDING, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save onboarding state:', e);
  }
}

export function completeOnboarding(options?: {
  tutorialCompleted?: boolean;
  skippedTutorial?: boolean;
}): OnboardingState {
  const existing = loadOnboardingState();
  const nowIso = new Date().toISOString();
  const updated: OnboardingState = {
    completed: true,
    tutorialCompleted: options?.tutorialCompleted ?? existing.tutorialCompleted,
    completedAt: existing.completedAt || nowIso,
    tutorialLastViewedAt: options?.tutorialCompleted ? nowIso : existing.tutorialLastViewedAt,
    skippedTutorial: options?.skippedTutorial ?? existing.skippedTutorial,
  };
  saveOnboardingState(updated);
  return updated;
}

export function markTutorialCompleted(skipped: boolean = false): OnboardingState {
  const existing = loadOnboardingState();
  const nowIso = new Date().toISOString();
  const updated: OnboardingState = {
    ...existing,
    completed: true,
    completedAt: existing.completedAt || nowIso,
    tutorialCompleted: true,
    tutorialLastViewedAt: nowIso,
    skippedTutorial: skipped,
  };
  saveOnboardingState(updated);
  return updated;
}

export function loadFeedbackHistory(): FeedbackSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FEEDBACK_HISTORY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load feedback history:', e);
  }
  return [];
}

export function saveFeedbackHistory(records: FeedbackSubmissionRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK_HISTORY, JSON.stringify(records.slice(0, 25)));
  } catch (e) {
    console.error('Failed to save feedback history:', e);
  }
}

export function appendFeedbackRecord(
  record: FeedbackSubmissionRecord
): FeedbackSubmissionRecord[] {
  const existing = loadFeedbackHistory();
  const updated = [record, ...existing].slice(0, 25);
  saveFeedbackHistory(updated);
  return updated;
}

// ----------------------------------------------------------------------
// AI CHAT HISTORY STORAGE (Persisted & Scoped per Account)
// ----------------------------------------------------------------------
export function normalizeAccountKey(accountId?: string): string {
  const cleaned = String(accountId || 'default').trim().toLowerCase();
  return cleaned || 'default';
}

export function loadAllAIChatSessionsRaw(): AIConversationSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AI_CHAT_HISTORY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load AI chat history:', e);
  }
  return [];
}

export function saveAllAIChatSessionsRaw(sessions: AIConversationSession[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.AI_CHAT_HISTORY, JSON.stringify(sessions.slice(0, 120)));
  } catch (e) {
    console.error('Failed to save AI chat history:', e);
  }
}

export function loadAIChatSessionsForAccount(accountId: string): AIConversationSession[] {
  const normalized = normalizeAccountKey(accountId);
  return loadAllAIChatSessionsRaw()
    .filter((s) => normalizeAccountKey(s.accountId) === normalized)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export function upsertAIChatSession(session: AIConversationSession): AIConversationSession[] {
  const normalized = normalizeAccountKey(session.accountId);
  const nextSession: AIConversationSession = {
    ...session,
    accountId: normalized,
    updatedAt: session.updatedAt || new Date().toISOString(),
  };
  const all = loadAllAIChatSessionsRaw().filter((s) => s.id !== session.id);
  const updatedAll = [nextSession, ...all];
  saveAllAIChatSessionsRaw(updatedAll);
  return updatedAll
    .filter((s) => normalizeAccountKey(s.accountId) === normalized)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export function renameAIChatSession(
  accountId: string,
  sessionId: string,
  newTitle: string
): AIConversationSession[] {
  const cleanTitle = newTitle.trim().slice(0, 100);
  const normalized = normalizeAccountKey(accountId);
  if (!cleanTitle) return loadAIChatSessionsForAccount(normalized);

  const updatedAll = loadAllAIChatSessionsRaw().map((s) =>
    s.id === sessionId && normalizeAccountKey(s.accountId) === normalized
      ? { ...s, title: cleanTitle, updatedAt: new Date().toISOString() }
      : s
  );
  saveAllAIChatSessionsRaw(updatedAll);
  return loadAIChatSessionsForAccount(normalized);
}

export function deleteAIChatSession(
  accountId: string,
  sessionId: string
): AIConversationSession[] {
  const normalized = normalizeAccountKey(accountId);
  const updatedAll = loadAllAIChatSessionsRaw().filter(
    (s) => !(s.id === sessionId && normalizeAccountKey(s.accountId) === normalized)
  );
  saveAllAIChatSessionsRaw(updatedAll);
  return loadAIChatSessionsForAccount(normalized);
}

export function clearAIChatHistoryForAccount(accountId: string): AIConversationSession[] {
  const normalized = normalizeAccountKey(accountId);
  const updatedAll = loadAllAIChatSessionsRaw().filter(
    (s) => normalizeAccountKey(s.accountId) !== normalized
  );
  saveAllAIChatSessionsRaw(updatedAll);
  return [];
}

// ----------------------------------------------------------------------
// JUJUTSU FORMULA SHEET SAVED LIBRARY STORAGE (Persisted per Account)
// ----------------------------------------------------------------------
export function loadAllFormulaSheetsRaw(): FormulaSheetRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FORMULA_SHEETS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load formula sheets:', e);
  }
  return [];
}

export function saveAllFormulaSheetsRaw(sheets: FormulaSheetRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.FORMULA_SHEETS, JSON.stringify(sheets.slice(0, 80)));
  } catch (e) {
    console.error('Failed to save formula sheets:', e);
  }
}

export function loadFormulaSheetsForAccount(accountId: string): FormulaSheetRecord[] {
  const normalized = normalizeAccountKey(accountId);
  return loadAllFormulaSheetsRaw()
    .filter((s) => normalizeAccountKey(s.accountId) === normalized)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export function saveFormulaSheetForAccount(
  sheet: FormulaSheetRecord
): FormulaSheetRecord[] {
  const normalized = normalizeAccountKey(sheet.accountId);
  const nextSheet: FormulaSheetRecord = {
    ...sheet,
    accountId: normalized,
    updatedAt: new Date().toISOString(),
  };
  const all = loadAllFormulaSheetsRaw().filter((s) => s.id !== sheet.id);
  const updatedAll = [nextSheet, ...all];
  saveAllFormulaSheetsRaw(updatedAll);
  return updatedAll
    .filter((s) => normalizeAccountKey(s.accountId) === normalized)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export function deleteFormulaSheetForAccount(
  accountId: string,
  sheetId: string
): FormulaSheetRecord[] {
  const normalized = normalizeAccountKey(accountId);
  const updatedAll = loadAllFormulaSheetsRaw().filter(
    (s) => !(s.id === sheetId && normalizeAccountKey(s.accountId) === normalized)
  );
  saveAllFormulaSheetsRaw(updatedAll);
  return loadFormulaSheetsForAccount(normalized);
}
