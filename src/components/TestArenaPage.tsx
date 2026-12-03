import React, { useState, useMemo } from 'react';
import { TestDefinition, Subject, TestResult, Question } from '../types';
import { loadQuestionsForChapter } from '../utils/storage';
import { CustomTestBuilderModal } from './CustomTestBuilderModal';
import {
  Swords,
  Clock,
  Play,
  Target,
  Search,
  Shuffle,
  Headphones,
  Plus,
  Edit3,
  Trash2,
  Zap,
  Layers,
} from 'lucide-react';

interface TestArenaPageProps {
  tests: TestDefinition[];
  testResults: TestResult[];
  allQuestions: Question[];
  onStartTest: (test: TestDefinition) => void;
  onSaveCustomTest: (test: TestDefinition) => void;
  onDeleteCustomTest: (testId: string) => void;
  onRefreshQuestions: () => void;
  onOpenRevision?: (subject: Subject, chapter: string) => void;
}

export const TestArenaPage: React.FC<TestArenaPageProps> = ({
  tests,
  testResults,
  allQuestions,
  onStartTest,
  onSaveCustomTest,
  onDeleteCustomTest,
  onRefreshQuestions,
  onOpenRevision,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<'All' | Subject>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isBuilderOpen, setIsBuilderOpen] = useState<boolean>(false);
  const [editingTest, setEditingTest] = useState<TestDefinition | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const subjects: Subject[] = ['Physics', 'Chemistry', 'Mathematics', 'Hindi', 'English'];

  // Filter tests for selected subject and optional search query
  const filteredTests = useMemo(() => {
    return tests
      .filter((t) => {
        if (selectedSubject === 'All') return true;
        if (t.subjects && t.subjects.length > 0) {
          return t.subjects.includes(selectedSubject) || t.subject === selectedSubject;
        }
        return t.subject === selectedSubject;
      })
      .filter((t) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          t.chapter.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.difficulty.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q)
        );
      });
  }, [tests, selectedSubject, searchQuery]);

  // Helper to find latest result for a test
  const getLatestResult = (testId: string) => {
    const matches = testResults.filter((r) => r.testId === testId);
    return matches.length > 0 ? matches[0] : null;
  };

  // Re-roll questions using test.sourceConfig or chapter bank
  const handleStartShuffledTest = (test: TestDefinition) => {
    let pool: Question[] = [];
    const cfg = test.sourceConfig;

    if (cfg && cfg.mode === 'auto') {
      pool = allQuestions.filter((q) => {
        if (cfg.subjects && cfg.subjects.length > 0 && !cfg.subjects.includes(q.subject)) {
          return false;
        }
        if (cfg.chapters && cfg.chapters.length > 0 && !cfg.chapters.includes(q.chapter)) {
          return false;
        }
        if (cfg.sections && cfg.sections.length > 0 && !cfg.sections.includes(q.section || '')) {
          return false;
        }
        if (cfg.questionType === 'mcq' && q.questionType === 'numerical') return false;
        if (cfg.questionType === 'numerical' && q.questionType !== 'numerical') return false;
        if (cfg.year && cfg.year !== 'All' && String(q.year || '') !== cfg.year) return false;
        return true;
      });
    } else {
      pool = loadQuestionsForChapter(test.subject, test.chapter);
      if (pool.length === 0 && test.questions.length > 0) {
        pool = test.questions;
      }
    }

    const desiredCount = test.questionsCount || 25;
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, desiredCount);
    const mc = test.marksCorrect ?? 4;

    const shuffledTest: TestDefinition = {
      ...test,
      questions: shuffled.length > 0 ? shuffled : test.questions,
      questionsCount: shuffled.length > 0 ? shuffled.length : test.questions.length,
      maxMarks: (shuffled.length > 0 ? shuffled.length : test.questions.length) * mc,
    };
    onStartTest(shuffledTest);
  };

  // Instant 1-click 25-Q mixed NTA mock from the live question bank
  const handleQuickInstantMock = () => {
    if (allQuestions.length === 0) return;
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random()).slice(0, 25);
    const uniqueSubjects = Array.from(new Set(shuffled.map((q) => q.subject)));
    const uniqueChapters = Array.from(new Set(shuffled.map((q) => q.chapter)));

    const quickTest: TestDefinition = {
      id: `quick-nta-${Date.now()}`,
      title: `Quick ${shuffled.length}Q NTA PYQ Sprint`,
      subject: uniqueSubjects[0] || 'Mathematics',
      subjects: uniqueSubjects,
      chapter:
        uniqueChapters.length === 1
          ? uniqueChapters[0]
          : `${uniqueChapters[0]} + ${uniqueChapters.length - 1} more`,
      chapters: uniqueChapters,
      difficulty: 'JEE Main',
      questionsCount: shuffled.length,
      maxMarks: shuffled.length * 4,
      durationMinutes: 60,
      marksCorrect: 4,
      marksIncorrect: 1,
      negativeNumerical: true,
      isCustom: true,
      questions: shuffled,
    };

    onStartTest(quickTest);
  };

  // Mixed PCM Mode: balanced Physics + Chemistry + Mathematics NTA CBT Sprint
  const handleMixedPcmMock = () => {
    const pcmSubjects: Subject[] = ['Physics', 'Chemistry', 'Mathematics'];
    const picked: Question[] = [];
    pcmSubjects.forEach((sub) => {
      const pool = allQuestions.filter((q) => q.subject === sub);
      const sampled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 10);
      picked.push(...sampled);
    });
    if (picked.length === 0) return;

    const mixedSubs = Array.from(new Set(picked.map((q) => q.subject)));
    const mixedChapters = Array.from(new Set(picked.map((q) => q.chapter)));

    const mixedTest: TestDefinition = {
      id: `mixed-pcm-${Date.now()}`,
      title: `Mixed PCM Mode (${picked.length}Q NTA CBT)`,
      subject: mixedSubs[0] || 'Physics',
      subjects: mixedSubs,
      chapter:
        mixedChapters.length > 2
          ? `Balanced ${mixedSubs.join(' · ')}`
          : mixedChapters.join(' · '),
      chapters: mixedChapters,
      difficulty: 'JEE Main',
      questionsCount: picked.length,
      maxMarks: picked.length * 4,
      durationMinutes: Math.max(20, picked.length * 2),
      marksCorrect: 4,
      marksIncorrect: 1,
      negativeNumerical: true,
      isCustom: true,
      questions: picked,
    };

    onStartTest(mixedTest);
  };

  const handleOpenCreateModal = () => {
    setEditingTest(null);
    setIsBuilderOpen(true);
  };

  const handleOpenEditModal = (test: TestDefinition) => {
    setEditingTest(test);
    setIsBuilderOpen(true);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-5xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* 1. Arena Header with Custom Test Studio CTA */}
      <div
        data-tour="test-arena-header"
        className="p-6 md:p-8 bg-gradient-to-r from-[#170E10] via-[#12141F] to-[#0E101A] border border-red-500/30 rounded-2xl relative overflow-hidden shadow-2xl"
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500" />
              <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">
                Battleground of Minds · NTA CBT Simulator
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black font-ninja text-white tracking-wide">
              NINJA WAY – TEST ARENA
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Build your own custom tests from {allQuestions.length} PYQs or write your own questions, then attempt them inside the authentic NTA JEE Main Computer-Based Test interface.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {allQuestions.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={handleMixedPcmMock}
                  className="px-4 py-3 rounded-xl font-bold text-xs bg-[#151724] hover:bg-slate-800 text-cyan-200 border border-cyan-600/50 hover:border-cyan-400 transition-all flex items-center gap-2 whitespace-nowrap min-h-[44px]"
                >
                  <Shuffle className="w-4 h-4 text-cyan-400" />
                  <span>Mixed PCM Mode</span>
                </button>
                <button
                  type="button"
                  onClick={handleQuickInstantMock}
                  className="px-4 py-3 rounded-xl font-bold text-xs bg-[#151724] hover:bg-slate-800 text-slate-100 border border-slate-700 hover:border-orange-500/60 transition-all flex items-center gap-2 whitespace-nowrap min-h-[44px]"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Quick 25-Q NTA Mock</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleOpenCreateModal}
              className="px-5 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all flex items-center gap-2 whitespace-nowrap min-h-[44px]"
            >
              <Plus className="w-4 h-4" />
              <span>Create Custom Test</span>
            </button>
          </div>
        </div>

        {/* Subtle background kanji symbol */}
        <div className="absolute right-6 -bottom-6 text-8xl font-ninja font-black text-red-950/20 select-none pointer-events-none">
          闘
        </div>
      </div>

      {/* 2. Subject Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 p-1.5 bg-[#10121A] border border-slate-800 rounded-2xl">
        <button
          onClick={() => {
            setSelectedSubject('All');
            setSearchQuery('');
          }}
          className={`px-4 py-2.5 rounded-xl font-ninja text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 min-h-[44px] ${
            selectedSubject === 'All'
              ? 'bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-600/30 ring-1 ring-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>All Tests</span>
          <span className="text-[10px] font-mono-num px-1.5 py-0.5 rounded bg-black/40 text-slate-300">
            {tests.length}
          </span>
        </button>

        {subjects.map((sub) => {
          const isActive = selectedSubject === sub;
          const count = tests.filter(
            (t) => t.subject === sub || (t.subjects && t.subjects.includes(sub))
          ).length;
          return (
            <button
              key={sub}
              onClick={() => {
                setSelectedSubject(sub);
                setSearchQuery('');
              }}
              className={`px-4 py-2.5 rounded-xl font-ninja text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 min-h-[44px] ${
                isActive
                  ? 'bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white shadow-lg shadow-orange-600/30 ring-1 ring-orange-400'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Swords className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{sub}</span>
              <span className="text-[10px] font-mono-num px-1.5 py-0.5 rounded bg-black/40 text-slate-300">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Search Bar & Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl">
        <div className="text-xs text-slate-400 font-mono-num">
          Showing <span className="text-orange-400 font-bold">{filteredTests.length}</span>{' '}
          {filteredTests.length === 1 ? 'Test' : 'Tests'}
          {selectedSubject !== 'All' ? ` in ${selectedSubject}` : ''}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search custom tests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-[#0B0C12] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 w-full sm:w-64"
          />
        </div>
      </div>

      {/* 4. Test Cards List */}
      <div className="space-y-4">
        {tests.length === 0 ? (
          <div className="p-10 bg-[#10121A] border border-dashed border-slate-800 rounded-2xl text-center space-y-4">
            <Target className="w-10 h-10 text-orange-400 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-100 font-ninja">
                No Custom Tests Yet
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Create your own NTA mock test by picking chapters from the {allQuestions.length}-question PYQ vault, hand-picking questions, or writing your own.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleOpenCreateModal}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Build My Own Test</span>
              </button>
              {allQuestions.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={handleMixedPcmMock}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs bg-[#151724] hover:bg-slate-800 text-cyan-200 border border-cyan-600/50 flex items-center gap-2"
                  >
                    <Shuffle className="w-4 h-4 text-cyan-400" />
                    <span>Mixed PCM Mode</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQuickInstantMock}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs bg-[#151724] hover:bg-slate-800 text-slate-200 border border-slate-700 flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Instant 25-Q NTA Test</span>
                  </button>
                </>
              )}
            </div>
          </div>
        ) : filteredTests.length === 0 ? (
          <div className="p-8 bg-[#10121A] border border-dashed border-slate-800 rounded-2xl text-center space-y-3">
            <Target className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">
              No matching tests found
            </h3>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('All');
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-white"
            >
              Show All Tests
            </button>
          </div>
        ) : (
          filteredTests.map((test) => {
            const previousResult = getLatestResult(test.id);
            const mc = test.marksCorrect ?? 4;
            const mi = test.marksIncorrect ?? 1;
            const qCount = test.questionsCount || test.questions.length;

            return (
              <div
                key={test.id}
                className="p-5 md:p-6 bg-[#11131E] border border-slate-800/90 hover:border-orange-500/50 rounded-2xl transition-all shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-orange-400">
                      {test.subjects && test.subjects.length > 1
                        ? test.subjects.join(' · ')
                        : test.subject}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-slate-200 font-medium truncate max-w-xs sm:max-w-md">
                      {test.chapter}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-purple-300 font-medium">{test.difficulty}</span>
                  </div>

                  <h3 className="text-lg md:text-xl font-black font-ninja text-white group-hover:text-orange-400 transition-colors">
                    {test.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono-num">
                    <span className="text-orange-300 font-semibold">{qCount} Questions</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Max {test.maxMarks} Marks (+{mc} / {mi > 0 ? `-${mi}` : '0'})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-orange-400" />
                      {test.durationMinutes} min
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-slate-800 shrink-0">
                  {previousResult ? (
                    <div className="text-left md:text-right">
                      <div className="text-xs text-slate-400">Previous Score</div>
                      <div className="text-base font-bold font-mono-num text-white">
                        <span className="text-emerald-400">{previousResult.score}</span> /{' '}
                        {previousResult.maxScore} ({previousResult.percentage}%)
                      </div>
                    </div>
                  ) : (
                    <div className="text-left md:text-right">
                      <div className="text-xs text-slate-400">Status</div>
                      <div className="text-xs font-semibold text-amber-400">Ready for NTA CBT</div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {onOpenRevision && (
                      <button
                        type="button"
                        onClick={() => onOpenRevision(test.subject, test.chapter)}
                        className="p-2.5 rounded-xl bg-[#151724] hover:bg-orange-600/20 text-orange-400 border border-slate-700 hover:border-orange-500/60 transition-all min-h-[44px]"
                        title="Voice Revision before test"
                      >
                        <Headphones className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleStartShuffledTest(test)}
                      className="p-2.5 rounded-xl text-slate-400 hover:text-white bg-[#151724] border border-slate-700 hover:border-orange-500 transition-all min-h-[44px]"
                      title="Shuffle fresh questions with same settings and launch NTA test"
                    >
                      <Shuffle className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(test)}
                      className="p-2.5 rounded-xl text-slate-400 hover:text-white bg-[#151724] border border-slate-700 hover:border-orange-500 transition-all min-h-[44px]"
                      title="Edit test"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {confirmDeleteId === test.id ? (
                      <div className="flex items-center gap-1.5 bg-red-950/60 border border-red-700 rounded-xl px-2.5 py-1.5 min-h-[44px]">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteCustomTest(test.id);
                            setConfirmDeleteId(null);
                          }}
                          className="text-xs font-bold text-red-300 hover:text-white px-1.5"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-xs text-slate-400 hover:text-white px-1"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(test.id)}
                        className="p-2.5 rounded-xl text-slate-400 hover:text-red-400 bg-[#151724] border border-slate-700 hover:border-red-500/60 transition-all min-h-[44px]"
                        title="Delete test"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onStartTest(test)}
                      className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all flex items-center gap-2 min-h-[44px] whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Start NTA Test</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Custom Test Builder Modal */}
      {isBuilderOpen && (
        <CustomTestBuilderModal
          isOpen={isBuilderOpen}
          allQuestions={allQuestions}
          initialTest={editingTest}
          onClose={() => {
            setIsBuilderOpen(false);
            setEditingTest(null);
          }}
          onSaveTest={(savedTest, startNow) => {
            onSaveCustomTest(savedTest);
            setIsBuilderOpen(false);
            setEditingTest(null);
            if (startNow) {
              onStartTest(savedTest);
            }
          }}
          onRefreshQuestions={onRefreshQuestions}
        />
      )}
    </div>
  );
};
