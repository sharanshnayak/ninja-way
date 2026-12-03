/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  PageId,
  UserProfile,
  TaskItem,
  DailyTaskUsage,
  Question,
  QuestionAttempt,
  TestDefinition,
  TestResult,
  Subject,
  TermsAcceptanceRecord,
  OnboardingState,
  StudyProgressState,
} from './types';
import {
  DAILY_TASK_LIMIT,
  loadProfile,
  saveProfile,
  loadTasks,
  saveTasks,
  loadDailyTaskUsage,
  recordDailyTaskCreated,
  getMsUntilLocalMidnight,
  getLocalDateKey,
  loadQuestions,
  saveQuestions,
  loadAttempts,
  saveAttempts,
  loadTests,
  saveTests,
  loadTestResults,
  saveTestResults,
  loadTermsAcceptance,
  acceptTermsAndPrivacy,
  loadOnboardingState,
  completeOnboarding,
  markTutorialCompleted,
  loadStudyProgress,
  reconcileStreakOnLoad,
  applyStudyProgressEvent,
  toggleRestDayDate,
  loadQuestionsForChapter,
} from './utils/storage';
import { applyInterfaceTheme } from './utils/themes';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { TaskPage } from './components/TaskPage';
import { TestArenaPage } from './components/TestArenaPage';
import { TestAttemptScreen } from './components/TestAttemptScreen';
import { PYQPage } from './components/PYQPage';
import { DPPPage } from './components/DPPPage';
import { LabPage } from './components/LabPage';
import { ChakraPage } from './components/ChakraPage';
import { AIPage } from './components/AIPage';
import { ProfilePage } from './components/ProfilePage';
import { LegalPage, LegalTabId } from './components/LegalPage';
import { FeedbackPage } from './components/FeedbackPage';
import { OnboardingFlow } from './components/OnboardingFlow';
import { FeatureTourOverlay } from './components/FeatureTourOverlay';
import { OfflineIndicator } from './components/OfflineIndicator';
import { Sparkles } from 'lucide-react';

const PAST_PAGES_KEY = 'ninja_way_past_pages_v1';
const DEFAULT_PAST_PAGES: PageId[] = ['pyq', 'test', 'lab', 'task'];

function loadPastPages(): PageId[] {
  try {
    const raw = localStorage.getItem(PAST_PAGES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return DEFAULT_PAST_PAGES;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [pastPages, setPastPages] = useState<PageId[]>(loadPastPages);
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [tasks, setTasks] = useState<TaskItem[]>(loadTasks);
  const [dailyTaskUsage, setDailyTaskUsage] = useState<DailyTaskUsage>(() => loadDailyTaskUsage());
  const [questions, setQuestions] = useState<Question[]>(loadQuestions);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>(loadAttempts);
  const [tests, setTests] = useState<TestDefinition[]>(loadTests);
  const [testResults, setTestResults] = useState<TestResult[]>(loadTestResults);
  const [studyProgress, setStudyProgress] = useState<StudyProgressState>(() =>
    loadStudyProgress(profile, tasks, attempts, testResults)
  );
  const [termsAcceptance, setTermsAcceptance] = useState<TermsAcceptanceRecord>(() =>
    loadTermsAcceptance()
  );
  const [onboardingState, setOnboardingState] = useState<OnboardingState>(() =>
    loadOnboardingState()
  );
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [legalInitialTab, setLegalInitialTab] = useState<LegalTabId>('terms');

  // Transactional refs so sequential state updates in the same tick never read stale XP or progress
  const profileRef = React.useRef<UserProfile>(profile);
  const studyProgressRef = React.useRef<StudyProgressState>(studyProgress);
  profileRef.current = profile;
  studyProgressRef.current = studyProgress;

  // Audio Revision Navigation state
  const [revisionTarget, setRevisionTarget] = useState<{ subject: Subject; chapter: string } | null>(null);

  // Question-to-Lab Navigation state
  const [labQuestionTarget, setLabQuestionTarget] = useState<Question | null>(null);

  // Question-to-Sensei AI Navigation state
  const [senseiTarget, setSenseiTarget] = useState<{ nonce: number; question: Question } | null>(null);

  const navigateToPage = useCallback((nextPage: PageId) => {
    setCurrentPage((prevPage) => {
      if (prevPage !== nextPage && prevPage !== 'home') {
        setPastPages((prevList) => {
          const updated = [prevPage, ...prevList.filter((p) => p !== prevPage)].slice(0, 6);
          try {
            localStorage.setItem(PAST_PAGES_KEY, JSON.stringify(updated));
          } catch (_) {}
          return updated;
        });
      }
      return nextPage;
    });
  }, []);

  const handleOpenRevision = (subject: Subject, chapter: string) => {
    setSenseiTarget(null);
    setRevisionTarget({ subject, chapter });
    navigateToPage('ai');
  };

  const handleAskSensei = (question: Question) => {
    setActiveTest(null);
    setRevisionTarget(null);
    setSenseiTarget({ nonce: Date.now(), question });
    navigateToPage('ai');
  };

  const handleOpenInVirtualLab = (question: Question) => {
    setActiveTest(null);
    setLabQuestionTarget({ ...question });
    navigateToPage('lab');
  };

  const handleOpenLegal = (tab: LegalTabId = 'terms') => {
    setLegalInitialTab(tab);
    navigateToPage('terms');
  };

  const handleAcceptTerms = () => {
    const record = acceptTermsAndPrivacy();
    setTermsAcceptance(record);
  };

  const handleFinishSetupStartTour = () => {
    const updatedOnboarding = completeOnboarding({ tutorialCompleted: false });
    setOnboardingState(updatedOnboarding);
    setCurrentPage('home');
    setIsTourOpen(true);
  };

  const handleCompleteTour = useCallback(
    (skipped: boolean) => {
      const updated = markTutorialCompleted(skipped);
      setOnboardingState(updated);
      setIsTourOpen(false);
      navigateToPage('home');
    },
    [navigateToPage]
  );

  // Active Test Attempt state
  const [activeTest, setActiveTest] = useState<TestDefinition | null>(null);

  // Notification toast for XP & Rest Day awards
  const [xpToast, setXpToast] = useState<{ message: string; amount: number } | null>(null);
  const xpToastTimerRef = React.useRef<number | null>(null);

  // Reconcile streak & historical progress on mount without ever incrementing on app open
  useEffect(() => {
    const reconciled = reconcileStreakOnLoad(profileRef.current, studyProgressRef.current);
    profileRef.current = reconciled.profile;
    studyProgressRef.current = reconciled.progress;
    setProfile(reconciled.profile);
    setStudyProgress(reconciled.progress);
  }, []);

  // Apply selected interface color theme across app
  useEffect(() => {
    applyInterfaceTheme(profile.themeId);
  }, [profile.themeId]);

  // Automatically reset daily task limit at local midnight & sync across focus/visibility
  useEffect(() => {
    const syncDailyUsage = () => {
      const latest = loadDailyTaskUsage();
      setDailyTaskUsage((prev) =>
        prev.dateKey !== latest.dateKey || prev.createdCount !== latest.createdCount
          ? latest
          : prev
      );
    };

    let timerId: number;
    const scheduleMidnightReset = () => {
      const ms = getMsUntilLocalMidnight();
      timerId = window.setTimeout(() => {
        syncDailyUsage();
        scheduleMidnightReset();
      }, ms);
    };

    scheduleMidnightReset();
    const intervalId = window.setInterval(syncDailyUsage, 30000);
    window.addEventListener('focus', syncDailyUsage);
    document.addEventListener('visibilitychange', syncDailyUsage);

    return () => {
      window.clearTimeout(timerId);
      window.clearInterval(intervalId);
      window.removeEventListener('focus', syncDailyUsage);
      document.removeEventListener('visibilitychange', syncDailyUsage);
    };
  }, []);

  const triggerXpToast = (message: string, amount: number) => {
    if (xpToastTimerRef.current) {
      window.clearTimeout(xpToastTimerRef.current);
    }
    setXpToast({ message, amount });
    xpToastTimerRef.current = window.setTimeout(() => {
      setXpToast(null);
      xpToastTimerRef.current = null;
    }, 3000);
  };

  // Deduplicated XP helper backed by persistent ledger & local qualifying study date
  const addXP = (amount: number, reason: string, activityKey?: string) => {
    const effectiveKey =
      activityKey || `misc:${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const res = applyStudyProgressEvent({
      profile: profileRef.current,
      progress: studyProgressRef.current,
      activityKey: effectiveKey,
      xpAmount: Math.max(0, amount),
      reason,
      markStudyActive: true,
    });
    profileRef.current = res.profile;
    studyProgressRef.current = res.progress;
    setProfile(res.profile);
    setStudyProgress(res.progress);
    if (res.xpAwardedNow > 0) {
      triggerXpToast(reason, res.xpAwardedNow);
    }
  };

  // -------------------------------------------------------------
  // TASK ACTIONS (+200 XP once, permanent history archive, Rest Day)
  // -------------------------------------------------------------
  const handleToggleTask = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;

    const isNowCompleted = !target.completed;
    const nowIso = new Date().toISOString();
    const updatedTasks = tasks.map((t) =>
      t.id === taskId
        ? {
            ...t,
            completed: isNowCompleted,
            completedAt: isNowCompleted ? nowIso : undefined,
            xpAwarded: t.xpAwarded || isNowCompleted,
          }
        : t
    );

    setTasks(updatedTasks);
    saveTasks(updatedTasks);

    if (isNowCompleted) {
      const dateKey = getLocalDateKey();
      const res = applyStudyProgressEvent({
        profile: profileRef.current,
        progress: studyProgressRef.current,
        activityKey: `task:${target.id}`,
        xpAmount: target.xpAwarded ? 0 : 200,
        reason: `Task Completed: ${target.title}`,
        markStudyActive: true,
        subject: target.subject,
        chapter: target.chapter,
        completedTaskEntry: {
          id: target.id,
          title: target.title,
          subject: target.subject,
          chapter: target.chapter,
          completedAt: nowIso,
          dateKey,
          xpAwarded: 200,
        },
        dateKey,
      });
      profileRef.current = res.profile;
      studyProgressRef.current = res.progress;
      setProfile(res.profile);
      setStudyProgress(res.progress);
      if (res.xpAwardedNow > 0) {
        triggerXpToast(`Task Completed: ${target.title}`, res.xpAwardedNow);
      }
    }
  };

  const handleToggleRestDay = () => {
    const res = toggleRestDayDate(profileRef.current, studyProgressRef.current);
    if (res.blockedReason) {
      triggerXpToast(res.blockedReason, 0);
      return;
    }
    profileRef.current = res.profile;
    studyProgressRef.current = res.progress;
    setProfile(res.profile);
    setStudyProgress(res.progress);
    triggerXpToast(
      res.isRestDayNow
        ? 'Rest Day Shield activated — streak, lifetime XP & progress protected'
        : 'Rest Day Shield removed for today',
      0
    );
  };

  const handleResetDailyBoard = () => {
    setTasks([]);
    saveTasks([]);
    triggerXpToast('Today’s task board cleared — lifetime XP & progress archive kept safe', 0);
  };

  const handleAddTask = (
    taskData: Omit<TaskItem, 'id' | 'completed' | 'xpAwarded' | 'createdAt' | 'createdDateKey'>
  ): { ok: boolean; error?: string } => {
    const newTaskId = `task-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const now = new Date();
    const limitCheck = recordDailyTaskCreated(newTaskId, now);
    setDailyTaskUsage(limitCheck.usage);

    if (!limitCheck.allowed) {
      return {
        ok: false,
        error: 'Daily task limit reached. You can add new tasks tomorrow.',
      };
    }

    const newTask: TaskItem = {
      ...taskData,
      id: newTaskId,
      createdAt: now.toISOString(),
      createdDateKey: limitCheck.usage.dateKey,
      completed: false,
      xpAwarded: false,
    };
    setTasks((prev) => {
      const updated = [newTask, ...prev];
      saveTasks(updated);
      return updated;
    });
    return { ok: true };
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => {
      const updated = prev.filter((t) => t.id !== taskId);
      saveTasks(updated);
      return updated;
    });
  };

  // -------------------------------------------------------------
  // TEST ARENA ACTIONS (Section 8 & 9)
  // -------------------------------------------------------------
  const handleStartTest = (testDef: TestDefinition) => {
    let testToRun = testDef;
    if (!testToRun.questions || testToRun.questions.length === 0) {
      const qs = loadQuestionsForChapter(testDef.subject, testDef.chapter).slice(0, 25);
      testToRun = {
        ...testDef,
        questions: qs,
        questionsCount: qs.length,
        maxMarks: qs.length * 4,
      };
    }
    setActiveTest(testToRun);
  };

  const handleFinishTest = (result: TestResult) => {
    setTestResults((prev) => {
      const updated = [result, ...prev];
      saveTestResults(updated);
      return updated;
    });

    const earnedXP = Math.max(100, result.score * 25);
    const res = applyStudyProgressEvent({
      profile: profileRef.current,
      progress: studyProgressRef.current,
      activityKey: `test:${result.id}`,
      xpAmount: earnedXP,
      reason: `Arena Test Completed: ${result.testTitle}`,
      markStudyActive: true,
      subject: result.subject,
      chapter: result.chapter,
    });
    profileRef.current = res.profile;
    studyProgressRef.current = res.progress;
    setProfile(res.profile);
    setStudyProgress(res.progress);
    if (res.xpAwardedNow > 0) {
      triggerXpToast(`Arena Test Completed: ${result.testTitle}`, res.xpAwardedNow);
    }
  };

  const handleSaveCustomTest = (testDef: TestDefinition) => {
    setTests((prev) => {
      const exists = prev.some((t) => t.id === testDef.id);
      const updated = exists
        ? prev.map((t) => (t.id === testDef.id ? testDef : t))
        : [testDef, ...prev];
      saveTests(updated);
      return updated;
    });
  };

  const handleDeleteCustomTest = (testId: string) => {
    setTests((prev) => {
      const updated = prev.filter((t) => t.id !== testId);
      saveTests(updated);
      return updated;
    });
  };

  const handleExitTest = () => {
    setActiveTest(null);
  };

  // -------------------------------------------------------------
  // PYQ PRACTICE ACTIONS (Deduplicated XP + Study History)
  // -------------------------------------------------------------
  const handleRecordAttempt = (
    attempt: QuestionAttempt,
    meta?: { skipXp?: boolean; topic?: string }
  ) => {
    setAttempts((prev) => {
      const updated = [attempt, ...prev];
      saveAttempts(updated);
      return updated;
    });

    const xpToAward = !meta?.skipXp && attempt.isCorrect ? 50 : 0;
    const res = applyStudyProgressEvent({
      profile: profileRef.current,
      progress: studyProgressRef.current,
      activityKey: `pyq:${String(attempt.questionId)}`,
      xpAmount: xpToAward,
      reason: 'Correct PYQ Practice Solution',
      markStudyActive: true,
      subject: attempt.subject,
      chapter: attempt.chapter,
      topic: meta?.topic,
    });
    profileRef.current = res.profile;
    studyProgressRef.current = res.progress;
    setProfile(res.profile);
    setStudyProgress(res.progress);
    if (res.xpAwardedNow > 0) {
      triggerXpToast('Correct PYQ Practice Solution', res.xpAwardedNow);
    }
  };

  const handleRefreshQuestions = () => {
    setQuestions(loadQuestions());
  };

  // -------------------------------------------------------------
  // PROFILE ACTIONS (Identity-safe merge preserves Lifetime XP & Streak)
  // -------------------------------------------------------------
  const handleUpdateProfile = (patch: Partial<UserProfile> | UserProfile) => {
    setProfile((prev) => {
      const updated: UserProfile = {
        ...prev,
        ...patch,
      };
      profileRef.current = updated;
      saveProfile(updated);
      return updated;
    });
  };

  const handleResetData = () => {
    localStorage.clear();
    const freshProfile = loadProfile();
    const freshTasks = loadTasks();
    const freshProgress = loadStudyProgress(freshProfile, freshTasks, [], []);
    profileRef.current = freshProfile;
    studyProgressRef.current = freshProgress;
    setProfile(freshProfile);
    setTasks(freshTasks);
    setDailyTaskUsage(loadDailyTaskUsage());
    setTermsAcceptance(loadTermsAcceptance());
    setOnboardingState(loadOnboardingState());
    setIsTourOpen(false);
    setQuestions(loadQuestions());
    setTests(loadTests());
    setAttempts([]);
    setTestResults([]);
    setStudyProgress(freshProgress);
    setCurrentPage('home');
  };

  // Get most recent test for Home dashboard
  const mostRecentTest = testResults.length > 0 ? testResults[0] : null;

  // First-time user onboarding gate (Welcome -> Profile Setup -> Terms -> Tour -> Home)
  if (!onboardingState.completed) {
    return (
      <OnboardingFlow
        profile={profile}
        termsAcceptance={termsAcceptance}
        onUpdateProfile={handleUpdateProfile}
        onAcceptTerms={handleAcceptTerms}
        onFinishSetupStartTour={handleFinishSetupStartTour}
      />
    );
  }

  // If a test is active, render landscape NTA CBT TestAttemptScreen exclusively
  if (activeTest) {
    return (
      <TestAttemptScreen
        test={activeTest}
        candidateName={profile.name}
        onFinishTest={handleFinishTest}
        onExitTest={handleExitTest}
        onOpenInVirtualLab={handleOpenInVirtualLab}
      />
    );
  }

  return (
    <div
      data-app-shell
      className="min-h-[100dvh] bg-[#08090D] text-slate-100 flex flex-col font-sans selection:bg-orange-600/30 selection:text-orange-200 transition-colors duration-200"
    >
      {/* Top Header / Mobile Bottom Navigation */}
      <Navigation
        currentPage={currentPage}
        onSelectPage={navigateToPage}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <HomePage
            profile={profile}
            tasks={tasks}
            dailyTaskUsage={dailyTaskUsage}
            dailyTaskLimit={DAILY_TASK_LIMIT}
            attempts={attempts}
            testResults={testResults}
            recentTest={mostRecentTest}
            pastPages={pastPages}
            studyProgress={studyProgress}
            onToggleRestDay={handleToggleRestDay}
            onToggleTask={handleToggleTask}
            onNavigate={navigateToPage}
          />
        )}

        {currentPage === 'task' && (
          <TaskPage
            tasks={tasks}
            dailyTaskUsage={dailyTaskUsage}
            dailyTaskLimit={DAILY_TASK_LIMIT}
            studyProgress={studyProgress}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onToggleRestDay={handleToggleRestDay}
            onResetDailyBoard={handleResetDailyBoard}
          />
        )}

        {currentPage === 'test' && (
          <TestArenaPage
            tests={tests}
            testResults={testResults}
            allQuestions={questions}
            onStartTest={handleStartTest}
            onSaveCustomTest={handleSaveCustomTest}
            onDeleteCustomTest={handleDeleteCustomTest}
            onRefreshQuestions={handleRefreshQuestions}
            onOpenRevision={handleOpenRevision}
          />
        )}

        {currentPage === 'pyq' && (
          <PYQPage
            questions={questions}
            attempts={attempts}
            onRecordAttempt={handleRecordAttempt}
            onRefreshQuestions={handleRefreshQuestions}
            onOpenRevision={handleOpenRevision}
            onOpenInVirtualLab={handleOpenInVirtualLab}
            onAskSensei={handleAskSensei}
            onOpenDpp={() => navigateToPage('dpp')}
          />
        )}

        {currentPage === 'dpp' && (
          <DPPPage
            allQuestions={questions}
            attempts={attempts}
            onRecordAttempt={handleRecordAttempt}
            onEarnXP={addXP}
            onOpenInVirtualLab={handleOpenInVirtualLab}
            onAskSensei={handleAskSensei}
          />
        )}

        {currentPage === 'lab' && (
          <LabPage onEarnXP={addXP} initialQuestion={labQuestionTarget} />
        )}

        {currentPage === 'chakra' && (
          <ChakraPage
            profile={profile}
            tasks={tasks}
            attempts={attempts}
            testResults={testResults}
            studyProgress={studyProgress}
            onNavigate={navigateToPage}
          />
        )}

        {currentPage === 'ai' && (
          <AIPage
            accountId={profile.name}
            initialSubject={revisionTarget?.subject}
            initialChapter={revisionTarget?.chapter}
            initialTab={senseiTarget ? 'chat' : 'revision'}
            senseiRequest={senseiTarget}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            profile={profile}
            tasks={tasks}
            questions={questions}
            testResults={testResults}
            studyProgress={studyProgress}
            termsAcceptance={termsAcceptance}
            onUpdateProfile={handleUpdateProfile}
            onToggleRestDay={handleToggleRestDay}
            onOpenLegal={handleOpenLegal}
            onAcceptTerms={handleAcceptTerms}
            onReopenTutorial={() => setIsTourOpen(true)}
            onOpenFeedback={() => navigateToPage('feedback')}
            onResetData={handleResetData}
          />
        )}

        {currentPage === 'terms' && (
          <LegalPage
            initialTab={legalInitialTab}
            termsAcceptance={termsAcceptance}
            onAcceptTerms={handleAcceptTerms}
            onNavigate={navigateToPage}
          />
        )}

        {currentPage === 'feedback' && (
          <FeedbackPage
            profile={profile}
            onNavigate={navigateToPage}
          />
        )}
      </main>

      {/* XP Floating Toast */}
      {xpToast && (
        <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 animate-in slide-in-from-bottom-4 duration-300 pointer-events-none">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#141624]/95 border border-orange-500/80 text-white shadow-2xl shadow-orange-600/40 backdrop-blur-md">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center font-bold text-xs text-white shrink-0">
              {xpToast.amount > 0 ? `+${xpToast.amount}` : <Sparkles className="w-4 h-4" />}
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-orange-400 font-ninja">
                Shinobi Progression
              </div>
              <div className="text-xs text-slate-200">{xpToast.message}</div>
            </div>
          </div>
        </div>
      )}
      {/* Guided Interactive Feature Tour Overlay */}
      <FeatureTourOverlay
        isOpen={isTourOpen}
        onNavigatePage={navigateToPage}
        onComplete={handleCompleteTour}
      />

      {/* Offline PWA Status Indicator */}
      <OfflineIndicator />
    </div>
  );
}
