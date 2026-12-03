import type { InterfaceThemeId } from './utils/themes';

export type PageId = 'home' | 'task' | 'test' | 'pyq' | 'dpp' | 'lab' | 'chakra' | 'ai' | 'profile' | 'terms' | 'feedback';

export interface AIChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  modelUsed?: string;
  groundingChunks?: Array<{ web?: { uri: string; title: string } }>;
}

export interface AIConversationSession {
  id: string;
  accountId: string;
  title: string;
  subject?: Subject | 'General';
  chapter?: string;
  createdAt: string;
  updatedAt: string;
  messages: AIChatMessage[];
}

export interface FormulaEntry {
  name: string;
  formula: string;
  explanation: string;
  variables: string[];
  siUnits?: string;
  relationship?: string;
  specialCases?: string[];
  isKeyFormula?: boolean;
}

export interface FormulaSheetSection {
  sectionTitle: string;
  summary?: string;
  formulas: FormulaEntry[];
}

export interface FormulaSheetRecord {
  id: string;
  accountId: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  chapterName: string;
  isCustomChapter: boolean;
  overview: string;
  sections: FormulaSheetSection[];
  shortcutsAndTricks: string[];
  jeeConcepts: string[];
  commonMistakes: string[];
  createdAt: string;
  updatedAt: string;
  modelUsed?: string;
}

export type Subject = 'Physics' | 'Chemistry' | 'Mathematics' | 'Hindi' | 'English';

export interface NinjaRank {
  name: string;
  minXP: number;
  badge: string;
  kanji: string;
  title: string;
  color: string;
  glowColor: string;
  description: string;
}

export interface UserProfile {
  name: string;
  avatarId: string;
  customAvatarUrl?: string;
  totalXP: number; // Canonical Lifetime XP
  streak: number;
  lastActiveDate: string; // Local YYYY-MM-DD
  bestStreak: number;
  themeId?: InterfaceThemeId;
}

export interface CompletedTaskArchiveEntry {
  id: string;
  title: string;
  subject?: Subject | 'General';
  chapter?: string;
  completedAt: string;
  dateKey: string; // Local YYYY-MM-DD
  xpAwarded: number;
}

export interface XPLedgerEntry {
  id: string;
  activityKey: string;
  amount: number;
  reason: string;
  dateKey: string; // Local YYYY-MM-DD
  timestamp: string;
}

export interface StudyProgressState {
  version: number;
  lifetimeXP: number;
  dailyXPByDate: Record<string, number>;
  awardedActivityIds: string[];
  xpLedger: XPLedgerEntry[];
  completedTaskHistory: CompletedTaskArchiveEntry[];
  completedChapters: string[]; // "Subject::Chapter"
  completedTopics: string[]; // "Subject::Chapter::Topic"
  activeStudyDates: string[]; // Sorted unique local YYYY-MM-DD
  restDayDates: string[]; // Sorted unique local YYYY-MM-DD
  bestStreak: number;
  lastQualifyingDate?: string;
  updatedAt: string;
}

export interface TaskItem {
  id: string;
  title: string;
  subject?: Subject | 'General';
  chapter?: string;
  description?: string;
  targetDate?: string;
  createdAt?: string;
  createdDateKey?: string; // Local timezone YYYY-MM-DD
  completed: boolean;
  completedAt?: string;
  xpAwarded: boolean;
}

export interface DailyTaskUsage {
  dateKey: string; // Local timezone YYYY-MM-DD
  createdCount: number; // Monotonic count for dateKey; never decremented when tasks are deleted
  createdTaskIds: string[];
  lastUpdatedAt: string;
}

export interface Question {
  id: number | string;
  seedId: string;
  sourceNumber?: number;
  sourceLabel?: string;
  section?: string;
  subject: Subject;
  chapter: string;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number | null; // 0=A, 1=B, 2=C, 3=D, null=ungraded/numerical
  questionType?: 'mcq' | 'numerical';
  numericalAnswer?: string;
  answer?: string;
  solution?: string;
  image?: string;
  imageName?: string;
  year?: string;
  shift?: string;
  isUngraded?: boolean;
}

export interface QuestionAttempt {
  questionId: number | string;
  selectedOption: number | null;
  isCorrect: boolean;
  timestamp: number;
  timeTakenSeconds: number;
  subject: Subject;
  chapter: string;
  isMarked?: boolean;
}

export interface TestSourceConfig {
  mode: 'auto' | 'manual' | 'custom';
  subjects?: Subject[];
  chapters?: string[];
  sections?: string[];
  questionType?: 'all' | 'mcq' | 'numerical';
  year?: string;
  targetCount?: number;
}

export interface TestDefinition {
  id: string;
  title: string;
  subject: Subject;
  subjects?: Subject[];
  chapter: string;
  chapters?: string[];
  difficulty: string;
  questionsCount: number;
  maxMarks: number;
  durationMinutes: number;
  marksCorrect?: number;
  marksIncorrect?: number;
  negativeNumerical?: boolean;
  isCustom?: boolean;
  createdAt?: string;
  sourceConfig?: TestSourceConfig;
  questions: Question[];
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  subject: Subject;
  chapter: string;
  score: number;
  maxScore: number;
  percentage: number;
  totalQuestions: number;
  attemptedQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unattemptedQuestions: number;
  timeTakenSeconds: number;
  completedAt: string;
  responses: {
    questionId: number | string;
    selectedOption: number | null;
    numericalResponse?: string;
    questionType?: 'mcq' | 'numerical';
    isCorrect: boolean;
    marksAwarded: number;
  }[];
}

export interface AnalyticsFilter {
  subject: 'All' | Subject;
  timeRange: 'day' | 'week' | 'month' | 'year';
}

export interface TermsAcceptanceRecord {
  accepted: boolean;
  termsVersion: string;
  privacyVersion: string;
  acceptedAt?: string;
  updatedAt: string;
}

export type PermissionChoice = 'prompt' | 'granted' | 'denied' | 'declined';

export interface PermissionPreferences {
  camera: PermissionChoice;
  microphone: PermissionChoice;
  notifications: PermissionChoice;
  updatedAt: string;
}

export interface OnboardingState {
  completed: boolean;
  tutorialCompleted: boolean;
  completedAt?: string;
  tutorialLastViewedAt?: string;
  skippedTutorial?: boolean;
}

export type FeedbackCategory =
  | 'Bug Report'
  | 'Feature Suggestion'
  | 'Question / Content Issue'
  | 'Virtual Lab Issue'
  | 'General Feedback';

export interface FeedbackSubmissionRecord {
  id: string;
  category: FeedbackCategory;
  subject: string;
  message: string;
  rating?: number;
  senderName: string;
  replyEmail?: string;
  createdAt: string;
  deliveryStatus: 'emailed' | 'saved_on_server';
}
