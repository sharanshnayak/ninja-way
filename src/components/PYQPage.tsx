import React, { useState, useMemo } from 'react';
import {
  Question,
  Subject,
  QuestionAttempt,
  AnalyticsFilter,
} from '../types';
import {
  ALL_SUBJECTS,
  getChaptersForSubject,
} from '../data/questionBanks';
import { getTopicsForChapter } from '../data/questionGenerator';
import { importQuestionsJSON, loadQuestionsForChapter } from '../utils/storage';
import { classifyQuestionForLab } from '../utils/labIntelligence';
import { evaluateNumericalAnswer } from '../utils/numericalAnswer';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  TrendingUp,
  BarChart3,
  Clock,
  Filter,
  Upload,
  AlertCircle,
  X,
  Sparkles,
  Search,
  ChevronLeft,
  Headphones,
  Layers,
  FlaskConical,
  Bot,
  ClipboardList,
} from 'lucide-react';

interface PYQPageProps {
  questions: Question[];
  attempts: QuestionAttempt[];
  onRecordAttempt: (attempt: QuestionAttempt) => void;
  onRefreshQuestions: () => void;
  onOpenRevision?: (subject: Subject, chapter: string) => void;
  onOpenInVirtualLab?: (question: Question) => void;
  onAskSensei?: (question: Question) => void;
  onOpenDpp?: () => void;
}

export const PYQPage: React.FC<PYQPageProps> = ({
  questions,
  attempts,
  onRecordAttempt,
  onRefreshQuestions,
  onOpenRevision,
  onOpenInVirtualLab,
  onAskSensei,
  onOpenDpp,
}) => {
  // Navigation inside PYQ: 'dashboard' -> 'chapters' -> 'question_detail'
  const [currentView, setCurrentView] = useState<'dashboard' | 'chapters' | 'question_detail'>('dashboard');
  const [selectedSubject, setSelectedSubject] = useState<Subject>('Physics');
  const [selectedChapter, setSelectedChapter] = useState<string>('Gravitation');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  // Topic split filter ('All' or specific topic/section)
  const [selectedTopic, setSelectedTopic] = useState<string>('All');

  // Pagination for 250 questions
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const questionsPerPage = 25;
  const [jumpInput, setJumpInput] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Question practice state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [numericalInput, setNumericalInput] = useState<string>('');
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [markedQuestionIds, setMarkedQuestionIds] = useState<Record<string | number, boolean>>({});

  // Analytics filters
  const [timeFilter, setTimeFilter] = useState<'day' | 'week' | 'month' | 'year'>('month');
  const [analyticsSubject, setAnalyticsSubject] = useState<'All' | Subject>('All');

  // JSON Import modal
  const [showImportModal, setShowImportModal] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [importReport, setImportReport] = useState<string | null>(null);

  // Load all 250+ questions for the selected chapter
  const chapterQuestions = useMemo(() => {
    return loadQuestionsForChapter(selectedSubject, selectedChapter);
  }, [selectedSubject, selectedChapter, questions]);

  // Map of attempted question IDs for progress tracking per topic
  const attemptedQuestionIds = useMemo(() => {
    return new Set(attempts.map((a) => String(a.questionId)));
  }, [attempts]);

  // Topic breakdown summary preserving canonical NTA-updated chapter topic order
  const topicsSummary = useMemo(() => {
    const canonicalTopics = getTopicsForChapter(selectedChapter);
    const canonicalSet = new Set(canonicalTopics);
    const counts = new Map<string, { total: number; solved: number }>();

    canonicalTopics.forEach((t) => counts.set(t, { total: 0, solved: 0 }));

    chapterQuestions.forEach((q) => {
      const topic = q.section || 'Core Practice';
      const existing = counts.get(topic) || { total: 0, solved: 0 };
      existing.total += 1;
      if (attemptedQuestionIds.has(String(q.id))) {
        existing.solved += 1;
      }
      counts.set(topic, existing);
    });

    return Array.from(counts.entries())
      .filter(([name, stats]) => canonicalSet.has(name) || stats.total > 0)
      .map(([name, stats]) => ({
        name,
        total: stats.total,
        solved: stats.solved,
      }));
  }, [chapterQuestions, selectedChapter, attemptedQuestionIds]);

  // Sort/filter questions cleanly by topic
  const topicOrderedQuestions = useMemo(() => {
    if (selectedTopic !== 'All') {
      return chapterQuestions.filter((q) => (q.section || 'Core Practice') === selectedTopic);
    }
    const orderMap = new Map<string, number>();
    topicsSummary.forEach((t, idx) => orderMap.set(t.name, idx));
    return [...chapterQuestions].sort((a, b) => {
      const orderA = orderMap.get(a.section || 'Core Practice') ?? 999;
      const orderB = orderMap.get(b.section || 'Core Practice') ?? 999;
      return orderA - orderB;
    });
  }, [chapterQuestions, selectedTopic, topicsSummary]);

  // Filtered by search query if any
  const filteredChapterQuestions = useMemo(() => {
    if (!searchQuery.trim()) return topicOrderedQuestions;
    const q = searchQuery.toLowerCase();
    return topicOrderedQuestions.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        (item.section && item.section.toLowerCase().includes(q)) ||
        (item.year && item.year.toLowerCase().includes(q)) ||
        (item.shift && item.shift.toLowerCase().includes(q)) ||
        String(item.sourceNumber).includes(q)
    );
  }, [topicOrderedQuestions, searchQuery]);

  // Active question currently being solved (scoped to active topic/filter)
  const activeQuestion = filteredChapterQuestions[currentQuestionIndex] || chapterQuestions[0];

  const activeLabStatus = useMemo(() => {
    if (!activeQuestion || (activeQuestion.subject !== 'Physics' && activeQuestion.subject !== 'Chemistry')) {
      return null;
    }
    const status = classifyQuestionForLab(activeQuestion).status;
    return status === 'NOT SUITABLE FOR LAB' ? null : status;
  }, [activeQuestion]);

  // Pagination slice
  const totalPages = Math.ceil(filteredChapterQuestions.length / questionsPerPage) || 1;
  const paginatedQuestions = useMemo(() => {
    const start = (currentPageNum - 1) * questionsPerPage;
    return filteredChapterQuestions.slice(start, start + questionsPerPage);
  }, [filteredChapterQuestions, currentPageNum]);

  // Helper to calculate analytics
  const filteredAttempts = attempts.filter((att) => {
    if (analyticsSubject !== 'All' && att.subject !== analyticsSubject) return false;
    const now = Date.now();
    const timeDelta = now - att.timestamp;
    if (timeFilter === 'day' && timeDelta > 86400000) return false;
    if (timeFilter === 'week' && timeDelta > 86400000 * 7) return false;
    if (timeFilter === 'month' && timeDelta > 86400000 * 30) return false;
    if (timeFilter === 'year' && timeDelta > 86400000 * 365) return false;
    return true;
  });

  const totalAttempted = filteredAttempts.length;
  const correctCount = filteredAttempts.filter((a) => a.isCorrect).length;
  const incorrectCount = totalAttempted - correctCount;
  const accuracy = totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;
  const totalSeconds = filteredAttempts.reduce((acc, a) => acc + (a.timeTakenSeconds || 45), 0);
  const avgSeconds = totalAttempted > 0 ? Math.round(totalSeconds / totalAttempted) : 0;

  // Handlers
  const handleSelectChapter = (ch: string) => {
    setSelectedChapter(ch);
    setSelectedTopic('All');
    setCurrentQuestionIndex(0);
    setCurrentPageNum(1);
    setSelectedOption(null);
    setNumericalInput('');
    setIsChecked(false);
    setSearchQuery('');
    setCurrentView('chapters');
  };

  const handleSelectTopic = (topicName: string) => {
    setSelectedTopic(topicName);
    setCurrentPageNum(1);
    setCurrentQuestionIndex(0);
  };

  const handleOpenQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
    setSelectedOption(null);
    setNumericalInput('');
    setIsChecked(false);
    setCurrentView('question_detail');
  };

  const handleJumpToNumber = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!isNaN(num) && num >= 1 && num <= filteredChapterQuestions.length) {
      handleOpenQuestion(num - 1);
      setJumpInput('');
    }
  };

  const handleCheckAnswer = () => {
    if (!activeQuestion) return;
    setIsChecked(true);

    const isNumerical = activeQuestion.questionType === 'numerical';
    const isCorrect = activeQuestion.isUngraded
      ? true
      : isNumerical
      ? evaluateNumericalAnswer(numericalInput, activeQuestion.numericalAnswer)
      : activeQuestion.correctAnswer !== null && selectedOption === activeQuestion.correctAnswer;

    onRecordAttempt({
      questionId: activeQuestion.id,
      selectedOption: isNumerical ? null : selectedOption,
      isCorrect,
      timestamp: Date.now(),
      timeTakenSeconds: 45,
      subject: activeQuestion.subject,
      chapter: activeQuestion.chapter,
      isMarked: !!markedQuestionIds[activeQuestion.id],
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < filteredChapterQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setNumericalInput('');
      setIsChecked(false);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      setSelectedOption(null);
      setNumericalInput('');
      setIsChecked(false);
    }
  };

  const handleToggleMark = () => {
    if (!activeQuestion) return;
    setMarkedQuestionIds((prev) => ({
      ...prev,
      [activeQuestion.id]: !prev[activeQuestion.id],
    }));
  };

  const handleExecuteImport = () => {
    if (!importJsonText.trim()) return;
    const res = importQuestionsJSON(importJsonText.trim());
    if (res.success) {
      setImportReport(
        `Successfully imported ${res.report.addedCount} new questions. (${res.report.duplicateCount} duplicates ignored)`
      );
      onRefreshQuestions();
      setImportJsonText('');
    } else {
      setImportReport(
        `Import incomplete: ${res.report.errors.join('; ')}`
      );
    }
  };

  const renderImportModal = () =>
    showImportModal ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-[#12141F] border border-slate-700 rounded-2xl w-full max-w-xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Upload className="w-5 h-5 text-orange-500" />
              <h3 className="font-ninja text-lg font-bold text-white">Import Questions via JSON</h3>
            </div>
            <button
              onClick={() => {
                setShowImportModal(false);
                setImportReport(null);
              }}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Paste standard NINJA WAY JSON questions (Section 12 schema). Idempotent import prevents duplicates using stable seed IDs.
          </p>

          <textarea
            rows={8}
            value={importJsonText}
            onChange={(e) => setImportJsonText(e.target.value)}
            placeholder={`[
  {
    "seedId": "phy_kin_custom_001",
    "subject": "Physics",
    "chapter": "Kinematics",
    "section": "Projectile Motion",
    "question": "A particle moves with uniform acceleration...",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "solution": "Use v = u + at formulation."
  }
]`}
            className="w-full p-3 bg-[#0B0C12] border border-slate-700 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-orange-500"
          />

          {importReport && (
            <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs text-orange-300">
              {importReport}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => {
                setShowImportModal(false);
                setImportReport(null);
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Close
            </button>
            <button
              onClick={handleExecuteImport}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 shadow-md shadow-orange-600/30"
            >
              Execute Import
            </button>
          </div>
        </div>
      </div>
    ) : null;

  // -------------------------------------------------------------
  // VIEW 3: FULL QUESTION SCREEN (Section 11)
  // -------------------------------------------------------------
  if (currentView === 'question_detail' && activeQuestion) {
    const isMarked = !!markedQuestionIds[activeQuestion.id];

    return (
      <div className="space-y-6 pb-20 md:pb-8 max-w-4xl mx-auto px-4 pt-4 md:pt-6 font-sans">
        {/* Navigation Breadcrumb & Quick Question Jump */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setCurrentView('chapters')}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors py-1.5 px-3 rounded-lg hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              Back to {selectedTopic === 'All' ? selectedChapter : selectedTopic} ({filteredChapterQuestions.length} Qs)
            </span>
          </button>

          <div className="flex items-center gap-2">
            {/* Quick jump to question number */}
            <form onSubmit={handleJumpToNumber} className="flex items-center gap-1">
              <input
                type="number"
                min={1}
                max={filteredChapterQuestions.length}
                placeholder="Jump #..."
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                className="w-20 px-2.5 py-1 text-xs rounded-lg bg-[#0B0C12] border border-slate-700 text-white font-mono-num focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
              >
                Go
              </button>
            </form>

            <button
              onClick={handleToggleMark}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors ${
                isMarked
                  ? 'bg-purple-950/80 text-purple-300 border-purple-700 underline decoration-purple-500 decoration-2'
                  : 'bg-[#12141F] text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isMarked ? 'Marked for Revision' : 'Mark Question'}</span>
            </button>
          </div>
        </div>

        {/* Question Container Card */}
        <div
          className={`p-5 md:p-7 bg-[#10121A] border rounded-2xl space-y-6 transition-all ${
            isMarked ? 'border-purple-600/60 shadow-lg shadow-purple-900/20' : 'border-slate-800'
          }`}
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-800/80 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-orange-400">{activeQuestion.subject}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-300">{activeQuestion.chapter}</span>
              {activeQuestion.section && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="px-2 py-0.5 rounded-md bg-orange-950/50 border border-orange-800/50 text-orange-300 font-semibold text-[11px]">
                    {activeQuestion.section}
                  </span>
                </>
              )}
              {(activeQuestion.year || activeQuestion.shift) && (
                <span className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700 text-slate-300 font-mono-num text-[11px]">
                  JEE Main {activeQuestion.year}{activeQuestion.shift ? ` · ${activeQuestion.shift}` : ''}
                </span>
              )}
              {activeQuestion.questionType === 'numerical' && (
                <span className="px-2 py-0.5 rounded-md bg-sky-950/60 border border-sky-700/60 text-sky-300 font-bold text-[10px] tracking-wider uppercase">
                  Numerical
                </span>
              )}
            </div>
            <span className="font-mono-num font-bold text-orange-400">
              {activeQuestion.sourceNumber ? `Q${activeQuestion.sourceNumber} · ` : ''}
              {currentQuestionIndex + 1} of {filteredChapterQuestions.length}
            </span>
          </div>

          {/* Question text */}
          <div className="text-sm md:text-base font-semibold text-slate-100 leading-relaxed whitespace-pre-line">
            {activeQuestion.question}
          </div>

          {/* Optional diagram */}
          {activeQuestion.image && (
            <div className="p-4 bg-white rounded-xl border border-slate-700 max-w-lg">
              <img
                src={activeQuestion.image}
                alt={activeQuestion.imageName || 'Question Diagram'}
                referrerPolicy="no-referrer"
                className="w-full max-h-56 object-contain rounded"
              />
            </div>
          )}

          {/* Answer Input Area: Numerical Box or 4 MCQ Options */}
          {activeQuestion.questionType === 'numerical' ? (
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Enter Numerical Answer
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <input
                  type="text"
                  inputMode="decimal"
                  disabled={isChecked}
                  value={numericalInput}
                  onChange={(e) => setNumericalInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isChecked && numericalInput.trim().length > 0) {
                      e.preventDefault();
                      handleCheckAnswer();
                    }
                  }}
                  placeholder="Type your numerical value (e.g. 5, 13, 1680)..."
                  className={`w-full sm:max-w-xs px-4 py-3 rounded-xl border text-sm font-mono-num font-bold focus:outline-none transition-all ${
                    isChecked
                      ? evaluateNumericalAnswer(numericalInput, activeQuestion.numericalAnswer)
                        ? 'border-emerald-500 bg-emerald-950/25 text-emerald-300'
                        : 'border-red-500 bg-red-950/25 text-red-300'
                      : 'border-slate-700 bg-[#131522] text-white focus:border-orange-500'
                  }`}
                />

                {isChecked && (
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    {evaluateNumericalAnswer(numericalInput, activeQuestion.numericalAnswer) ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct! Official Key: {activeQuestion.numericalAnswer}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-red-400">
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect · Official Key: {activeQuestion.numericalAnswer}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3 pt-2">
              {activeQuestion.options.map((opt, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isCorrectAnswer = activeQuestion.correctAnswer === optIdx;

                let underlineClass = '';
                let badgeColor = 'bg-slate-800 text-slate-400';
                let containerBorder = 'border-slate-800 bg-[#131522] text-slate-300';

                if (isChecked) {
                  if (activeQuestion.isUngraded && isSelected) {
                    underlineClass = 'underline decoration-emerald-500 decoration-3 underline-offset-4';
                    containerBorder = 'border-emerald-500/80 bg-emerald-950/20 text-emerald-200';
                    badgeColor = 'bg-emerald-500 text-white';
                  } else if (isCorrectAnswer) {
                    // Green underline for correct option
                    underlineClass = 'underline decoration-emerald-500 decoration-3 underline-offset-4';
                    containerBorder = 'border-emerald-500/80 bg-emerald-950/20 text-emerald-200';
                    badgeColor = 'bg-emerald-500 text-white';
                  } else if (isSelected && !isCorrectAnswer) {
                    // Red underline for incorrect selected option
                    underlineClass = 'underline decoration-red-500 decoration-3 underline-offset-4';
                    containerBorder = 'border-red-500/80 bg-red-950/20 text-red-200';
                    badgeColor = 'bg-red-500 text-white';
                  }
                } else if (isSelected) {
                  containerBorder = 'border-orange-500 bg-orange-950/20 text-white';
                  badgeColor = 'bg-orange-500 text-white';
                }

                if (isMarked && !isChecked) {
                  underlineClass = 'underline decoration-purple-500 decoration-2 underline-offset-4';
                }

                return (
                  <button
                    key={optIdx}
                    disabled={isChecked}
                    onClick={() => setSelectedOption(optIdx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3.5 min-h-[48px] ${containerBorder} ${underlineClass} ${
                      !isChecked ? 'hover:border-slate-700 cursor-pointer' : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono-num shrink-0 ${badgeColor}`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <span className="text-xs md:text-sm font-medium leading-relaxed">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Action Row: Check Answer, Prev, Next (Section 11) */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevQuestion}
                disabled={currentQuestionIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 flex items-center gap-1 min-h-[40px]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex >= filteredChapterQuestions.length - 1}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 flex items-center gap-1 min-h-[40px]"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenInVirtualLab && activeLabStatus && (
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-[11px] font-bold tracking-wider uppercase whitespace-nowrap ${
                      activeLabStatus === 'LAB AVAILABLE'
                        ? 'text-emerald-400'
                        : 'text-cyan-400'
                    }`}
                  >
                    {activeLabStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenInVirtualLab(activeQuestion)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#141624] hover:bg-cyan-950/50 text-cyan-300 border border-cyan-600/50 hover:border-cyan-400 transition-all flex items-center gap-1.5 min-h-[44px] whitespace-nowrap shrink-0"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>
                      {activeLabStatus === 'LAB AVAILABLE' ? 'CHECK IN LAB' : 'CONCEPT VISUAL'}
                    </span>
                  </button>
                </div>
              )}

              {onAskSensei && (
                <button
                  type="button"
                  onClick={() => onAskSensei(activeQuestion)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#141624] hover:bg-purple-950/50 text-purple-300 border border-purple-500/50 hover:border-purple-400 transition-all flex items-center gap-1.5 min-h-[44px] whitespace-nowrap shrink-0"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Ask Sensei</span>
                </button>
              )}

              {!isChecked ? (
                <button
                  onClick={handleCheckAnswer}
                  disabled={
                    activeQuestion.questionType === 'numerical'
                      ? numericalInput.trim().length === 0
                      : selectedOption === null
                  }
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all min-h-[44px]"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  disabled={currentQuestionIndex >= filteredChapterQuestions.length - 1}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all min-h-[44px]"
                >
                  Next Question →
                </button>
              )}
            </div>
          </div>

          {/* Solution & Explanation Area */}
          {isChecked && (
            <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Answer Key & Details
                </span>
                <span className="text-xs font-mono-num font-bold text-emerald-400">
                  {activeQuestion.isUngraded
                    ? 'Official Key: Bonus / Dropped'
                    : activeQuestion.questionType === 'numerical'
                    ? `Correct Answer: ${activeQuestion.numericalAnswer}`
                    : `Correct Answer: Option ${String.fromCharCode(65 + Number(activeQuestion.correctAnswer))}`}
                </span>
              </div>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                {activeQuestion.solution || 'Newtonian formulation and standard JEE theorems apply.'}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 2: CHAPTER QUESTION LIST (Section 11) WITH PAGINATION (250 questions)
  // -------------------------------------------------------------
  if (currentView === 'chapters') {
    return (
      <div className="space-y-6 pb-20 md:pb-8 max-w-4xl mx-auto px-4 pt-4 md:pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setCurrentView('dashboard')}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Subject Analytics</span>
          </button>

          <div className="text-xs font-mono-num text-orange-400 font-bold">
            {chapterQuestions.length} Questions in {selectedChapter}
          </div>
        </div>

        {/* Chapter Header Card with Search & Quick Jump */}
        <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-400">
              <span>{selectedSubject}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">{topicsSummary.length} Topics</span>
            </div>
            <h2 className="text-xl font-black font-ninja text-white">{selectedChapter}</h2>
            <div className="text-xs text-slate-400 mt-0.5">
              Showing {filteredChapterQuestions.length > 0 ? (currentPageNum - 1) * questionsPerPage + 1 : 0} to{' '}
              {Math.min(currentPageNum * questionsPerPage, filteredChapterQuestions.length)} of{' '}
              {filteredChapterQuestions.length} questions
              {selectedTopic !== 'All' && (
                <span className="text-orange-400 font-semibold"> · Topic: {selectedTopic}</span>
              )}
            </div>
            {onOpenRevision && (
              <button
                onClick={() => onOpenRevision(selectedSubject, selectedChapter)}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600/20 hover:bg-orange-600/30 border border-orange-500/40 text-orange-300 text-xs font-bold transition-all shadow-sm"
              >
                <Headphones className="w-3.5 h-3.5 text-orange-400" />
                <span>Listen {selectedChapter} Audio Revision</span>
              </button>
            )}
          </div>

          {/* Search bar & Start */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search topic / text..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPageNum(1);
                }}
                className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-[#0B0C12] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 w-44"
              />
            </div>

            <button
              onClick={() => handleOpenQuestion(0)}
              disabled={filteredChapterQuestions.length === 0}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 disabled:opacity-40 shadow-md shadow-orange-600/30 whitespace-nowrap"
            >
              {selectedTopic === 'All' ? 'Start #1' : 'Start Topic #1'}
            </button>
          </div>
        </div>

        {/* Topic Split Selector Grid */}
        <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Layers className="w-4 h-4 text-orange-500" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Topics in {selectedChapter}
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-950/50 border border-emerald-500/30 text-emerald-300">
                {selectedSubject === 'Hindi' || selectedSubject === 'English'
                  ? 'CBSE Board Syllabus'
                  : 'NTA Updated Syllabus'}
              </span>
            </div>
            {selectedTopic !== 'All' && (
              <button
                onClick={() => handleSelectTopic('All')}
                className="text-[11px] font-semibold text-orange-400 hover:text-orange-300"
              >
                Show All Topics ({chapterQuestions.length})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {/* All Topics Card */}
            <button
              onClick={() => handleSelectTopic('All')}
              className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                selectedTopic === 'All'
                  ? 'border-orange-500 bg-orange-950/25 text-white ring-1 ring-orange-500/60 shadow-sm'
                  : 'border-slate-800 bg-[#131522] text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">All Topics (Grouped)</div>
                <div className="text-[11px] text-slate-400 font-mono-num">
                  {chapterQuestions.length} Total Questions
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono-num font-bold bg-black/40 text-orange-300 shrink-0">
                {topicsSummary.length} Topics
              </span>
            </button>

            {/* Individual Topic Cards */}
            {topicsSummary.map((topic) => {
              const isSelected = selectedTopic === topic.name;
              return (
                <button
                  key={topic.name}
                  onClick={() => handleSelectTopic(topic.name)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-950/25 text-white ring-1 ring-orange-500/60 shadow-sm'
                      : 'border-slate-800 bg-[#131522] text-slate-300 hover:border-orange-500/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{topic.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono-num">
                      {topic.solved > 0 ? `${topic.solved}/${topic.total} solved` : `${topic.total} Questions`}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-mono-num font-bold shrink-0 ${
                      isSelected ? 'bg-orange-600 text-white' : 'bg-black/40 text-orange-300'
                    }`}
                  >
                    {topic.total} Qs
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Cards Grouped by Topic */}
        <div className="space-y-3">
          {chapterQuestions.length === 0 ? (
            <div className="p-10 bg-[#10121A] border border-dashed border-slate-800 rounded-2xl text-center space-y-3">
              <BookOpen className="w-9 h-9 text-slate-600 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-200 font-ninja">
                  No Questions in {selectedChapter}
                </h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  All built-in questions have been removed from the PYQ section. Import your own JSON batch to add questions under any topic above.
                </p>
              </div>
              <button
                onClick={() => setShowImportModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 shadow-md shadow-orange-600/30"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Import JSON Batch</span>
              </button>
            </div>
          ) : paginatedQuestions.length === 0 ? (
            <div className="p-8 bg-[#10121A] border border-dashed border-slate-800 rounded-2xl text-center space-y-2">
              <p className="text-sm text-slate-400">
                {searchQuery.trim()
                  ? `No matching questions found for "${searchQuery}".`
                  : `No questions found in topic "${selectedTopic}".`}
              </p>
              {searchQuery.trim() ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-white"
                >
                  Clear Search Filter
                </button>
              ) : (
                <button
                  onClick={() => handleSelectTopic('All')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-white"
                >
                  Show All Topics
                </button>
              )}
            </div>
          ) : (
            paginatedQuestions.map((q, pageItemIdx) => {
              const listIndex = (currentPageNum - 1) * questionsPerPage + pageItemIdx;
              const qTopic = q.section || 'Core Practice';
              const prevTopic =
                pageItemIdx > 0 ? paginatedQuestions[pageItemIdx - 1].section || 'Core Practice' : null;
              const showTopicHeader = selectedTopic === 'All' && (pageItemIdx === 0 || qTopic !== prevTopic);
              const topicMeta = topicsSummary.find((t) => t.name === qTopic);
              const isSolved = attemptedQuestionIds.has(String(q.id));

              return (
                <React.Fragment key={q.id}>
                  {showTopicHeader && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 mt-2 bg-gradient-to-r from-[#191528] to-[#121420] border border-orange-500/30 rounded-xl">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500" />
                        <span className="text-xs font-bold text-orange-300 font-ninja tracking-wide">
                          {qTopic}
                        </span>
                        {topicMeta && (
                          <span className="text-[10px] font-mono-num text-slate-400">
                            ({topicMeta.total} Questions)
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => handleSelectTopic(qTopic)}
                        className="text-[11px] font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1"
                      >
                        <span>Filter Topic</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div
                    onClick={() => handleOpenQuestion(listIndex)}
                    className="p-4 bg-[#12141F] border border-slate-800/90 hover:border-orange-500/50 rounded-xl cursor-pointer transition-all flex items-center justify-between gap-4 group"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-num">
                        <span className="text-orange-400 font-semibold">
                          Q{q.sourceNumber || listIndex + 1}
                        </span>
                        {q.section && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-300">{q.section}</span>
                          </>
                        )}
                        {q.year && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-400">
                              {q.year}{q.shift ? ` (${q.shift})` : ''}
                            </span>
                          </>
                        )}
                        {q.questionType === 'numerical' && (
                          <span className="px-1.5 py-0.5 rounded bg-sky-950/60 border border-sky-700/50 text-sky-300 text-[10px] font-bold uppercase">
                            Numerical
                          </span>
                        )}
                        {q.image && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-950/60 border border-amber-700/50 text-amber-300 text-[10px] font-bold uppercase">
                            Diagram
                          </span>
                        )}
                        {isSolved && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Attempted</span>
                          </span>
                        )}
                      </div>
                      {/* Two-line preview */}
                      <p className="text-xs md:text-sm text-slate-200 font-medium line-clamp-2">
                        {q.question}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-2 text-slate-400 group-hover:text-orange-400 transition-colors">
                      <span className="text-xs font-semibold hidden sm:inline">Solve</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </React.Fragment>
              );
            })
          )}
        </div>

        {/* Pagination Bar (Page 1 to 10 for 250 questions) */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl">
            <button
              onClick={() => setCurrentPageNum((p) => Math.max(1, p - 1))}
              disabled={currentPageNum === 1}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev 25</span>
            </button>

            <div className="flex flex-wrap items-center gap-1">
              {Array.from({ length: totalPages }).map((_, pIdx) => {
                const pageNumber = pIdx + 1;
                const isCurrent = currentPageNum === pageNumber;
                return (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPageNum(pageNumber)}
                    className={`w-8 h-8 rounded-lg text-xs font-mono-num font-semibold transition-all ${
                      isCurrent
                        ? 'bg-orange-600 text-white font-bold shadow-md shadow-orange-600/30'
                        : 'bg-[#141624] text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPageNum((p) => Math.min(totalPages, p + 1))}
              disabled={currentPageNum === totalPages}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-700 flex items-center gap-1"
            >
              <span>Next 25</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {renderImportModal()}
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEW 1: PYQ LANDING PAGE & ANALYTICS DASHBOARD (Section 10)
  // -------------------------------------------------------------
  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-5xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* 1. Header with Import Trigger */}
      <div
        data-tour="pyq-vault-header"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[#10121A] border border-slate-800 rounded-2xl"
      >
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-orange-500" />
            <h1 className="text-xl md:text-2xl font-black font-ninja text-white">
              PYQ & Question Vault
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Organized by NTA-updated syllabus chapters and topics across Physics, Chemistry, Mathematics, and Class 12 boards. Import your own JSON batch anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {onOpenDpp && (
            <button
              type="button"
              onClick={onOpenDpp}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95 transition-all min-h-[44px] whitespace-nowrap"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Open Daily DPP</span>
            </button>
          )}
          <button
            onClick={() => setShowImportModal(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#161826] border border-slate-700 text-slate-200 hover:border-orange-500 hover:text-orange-400 transition-colors min-h-[44px] whitespace-nowrap"
          >
            <Upload className="w-4 h-4" />
            <span>Import JSON Batch</span>
          </button>
        </div>
      </div>

      {/* 2. ANALYTICS DASHBOARD (Section 10) */}
      <div className="p-5 md:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-orange-500" />
            <h2 className="text-base md:text-lg font-bold font-ninja text-slate-100">
              Practice Analytics Dashboard
            </h2>
          </div>

          {/* Timeframe & Subject Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Subject Filter */}
            <select
              value={analyticsSubject}
              onChange={(e) => setAnalyticsSubject(e.target.value as 'All' | Subject)}
              className="px-3 py-1.5 rounded-lg bg-[#0B0C12] border border-slate-700 text-xs text-slate-300 focus:outline-none focus:border-orange-500"
            >
              <option value="All">All Subjects</option>
              {ALL_SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {/* Timeframe Filter */}
            <div className="flex items-center gap-1 p-0.5 bg-[#0B0C12] rounded-lg border border-slate-800 text-xs">
              {(['day', 'week', 'month', 'year'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeFilter(t)}
                  className={`px-2.5 py-1 rounded capitalize transition-colors ${
                    timeFilter === t
                      ? 'bg-orange-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dashboard Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl space-y-1">
            <div className="text-xs text-slate-400">Total Solved</div>
            <div className="text-2xl font-black font-mono-num text-white">
              {totalAttempted}
            </div>
            <div className="text-[11px] text-slate-400">Questions attempted</div>
          </div>

          <div className="p-4 bg-[#141624] border border-emerald-900/30 rounded-xl space-y-1">
            <div className="text-xs text-emerald-400">Accuracy</div>
            <div className="text-2xl font-black font-mono-num text-emerald-400">
              {accuracy}%
            </div>
            <div className="text-[11px] text-slate-400">
              {correctCount} Correct · {incorrectCount} Incorrect
            </div>
          </div>

          <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl space-y-1">
            <div className="text-xs text-slate-400">Avg Speed</div>
            <div className="text-2xl font-black font-mono-num text-orange-400">
              {avgSeconds || 45}s
            </div>
            <div className="text-[11px] text-slate-400">Per question</div>
          </div>

          <div className="p-4 bg-[#141624] border border-purple-900/30 rounded-xl space-y-1">
            <div className="text-xs text-purple-400">Master Vault</div>
            <div className="text-2xl font-black font-mono-num text-purple-300">
              {questions.length}
            </div>
            <div className="text-[11px] text-slate-400">
              Questions across {ALL_SUBJECTS.reduce((acc, s) => acc + getChaptersForSubject(s).length, 0)} Chapters
            </div>
          </div>
        </div>
      </div>

      {/* 3. SUBJECT & CHAPTER EXPLORATION */}
      <div className="space-y-4">
        <h2 className="text-base md:text-lg font-bold font-ninja text-slate-100">
          Select Subject & Chapter
        </h2>

        {/* Subject Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {ALL_SUBJECTS.map((sub) => {
            const isSelected = selectedSubject === sub;
            const chCount = getChaptersForSubject(sub).length;
            const subQCount = questions.filter((q) => q.subject === sub).length;
            return (
              <button
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                className={`p-3 rounded-xl border text-left transition-all min-h-[56px] ${
                  isSelected
                    ? 'border-orange-500 bg-orange-950/20 text-white ring-1 ring-orange-500 shadow-md shadow-orange-600/20'
                    : 'border-slate-800 bg-[#12141F] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold">{sub}</div>
                <div className="text-[11px] text-slate-400 font-mono-num mt-0.5">
                  {subQCount} Questions ({chCount} Ch)
                </div>
              </button>
            );
          })}
        </div>

        {/* Chapter Grid for the chosen Subject */}
        <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-200 uppercase tracking-wider">
              {selectedSubject} Chapters
            </span>
            <span className="font-mono-num">
              {getChaptersForSubject(selectedSubject).length} Chapters
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {getChaptersForSubject(selectedSubject).map((ch) => {
              const topicCount = getTopicsForChapter(ch).length;
              const chQCount = questions.filter(
                (q) => q.subject === selectedSubject && q.chapter === ch
              ).length;
              return (
                <div
                  key={ch}
                  onClick={() => handleSelectChapter(ch)}
                  className="p-3.5 rounded-xl border border-slate-800 bg-[#131522] hover:border-orange-500/60 hover:bg-[#161828] cursor-pointer transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-slate-200 group-hover:text-orange-400 transition-colors line-clamp-1">
                      {ch}
                    </div>
                    <div className="text-[11px] text-orange-400/80 font-mono-num">
                      {topicCount} Topics · {chQCount} Questions
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-orange-400 shrink-0" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* JSON Import Modal (Section 12 & 16) */}
      {renderImportModal()}
    </div>
  );
};
