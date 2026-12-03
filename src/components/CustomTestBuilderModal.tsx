import React, { useState, useMemo } from 'react';
import {
  Question,
  Subject,
  TestDefinition,
} from '../types';
import { ALL_SUBJECTS, getChaptersForSubject } from '../data/questionBanks';
import { getTopicsForChapter } from '../data/questionGenerator';
import { loadCustomQuestions, saveCustomQuestions } from '../utils/storage';
import {
  X,
  Wand2,
  ListChecks,
  PlusCircle,
  Search,
  Shuffle,
  Check,
  Clock,
  Sliders,
  Trash2,
  ArrowUp,
  ArrowDown,
  Play,
  Save,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface CustomTestBuilderModalProps {
  isOpen: boolean;
  allQuestions: Question[];
  initialTest?: TestDefinition | null;
  onClose: () => void;
  onSaveTest: (test: TestDefinition, startImmediately?: boolean) => void;
  onRefreshQuestions: () => void;
}

type BuilderMode = 'auto' | 'manual' | 'compose';

export const CustomTestBuilderModal: React.FC<CustomTestBuilderModalProps> = ({
  isOpen,
  allQuestions,
  initialTest,
  onClose,
  onSaveTest,
  onRefreshQuestions,
}) => {
  const isEditing = Boolean(initialTest && initialTest.id);

  // Test metadata
  const [title, setTitle] = useState<string>(initialTest?.title || '');
  const [durationMinutes, setDurationMinutes] = useState<number>(
    initialTest?.durationMinutes || 60
  );
  const [difficulty, setDifficulty] = useState<string>(
    initialTest?.difficulty || 'JEE Main'
  );
  const [marksCorrect, setMarksCorrect] = useState<number>(
    initialTest?.marksCorrect ?? 4
  );
  const [marksIncorrect, setMarksIncorrect] = useState<number>(
    initialTest?.marksIncorrect ?? 1
  );
  const [negativeNumerical, setNegativeNumerical] = useState<boolean>(
    initialTest?.negativeNumerical ?? true
  );

  // Builder assembly mode
  const [builderMode, setBuilderMode] = useState<BuilderMode>(
    initialTest?.sourceConfig?.mode === 'manual'
      ? 'manual'
      : initialTest?.sourceConfig?.mode === 'custom'
      ? 'compose'
      : 'auto'
  );

  // Subjects that actually have questions in the vault (default Mathematics first if available)
  const availableQuestionCounts = useMemo(() => {
    const bySubject: Record<string, number> = {};
    const byChapter: Record<string, number> = {};
    allQuestions.forEach((q) => {
      bySubject[q.subject] = (bySubject[q.subject] || 0) + 1;
      byChapter[`${q.subject}::${q.chapter}`] =
        (byChapter[`${q.subject}::${q.chapter}`] || 0) + 1;
    });
    return { bySubject, byChapter };
  }, [allQuestions]);

  const defaultSubject: Subject = useMemo(() => {
    if (initialTest?.subject) return initialTest.subject;
    if ((availableQuestionCounts.bySubject['Mathematics'] || 0) > 0) return 'Mathematics';
    const firstWithQs = ALL_SUBJECTS.find((s) => (availableQuestionCounts.bySubject[s] || 0) > 0);
    return firstWithQs || 'Mathematics';
  }, [initialTest, availableQuestionCounts]);

  // Auto-Generator filters
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>(
    initialTest?.subjects && initialTest.subjects.length > 0
      ? initialTest.subjects
      : [defaultSubject]
  );
  const [selectedChapters, setSelectedChapters] = useState<string[]>(() => {
    if (initialTest?.chapters && initialTest.chapters.length > 0) {
      return initialTest.chapters;
    }
    return [];
  });
  const [selectedSection, setSelectedSection] = useState<string>(
    initialTest?.sourceConfig?.sections?.[0] || 'All'
  );
  const [questionTypeFilter, setQuestionTypeFilter] = useState<'all' | 'mcq' | 'numerical'>(
    initialTest?.sourceConfig?.questionType || 'all'
  );
  const [yearFilter, setYearFilter] = useState<string>(
    initialTest?.sourceConfig?.year || 'All'
  );
  const [targetCount, setTargetCount] = useState<number>(
    initialTest?.questionsCount || 25
  );
  const [autoShuffleSeed, setAutoShuffleSeed] = useState<number>(0);

  // Manual Picker & Selected Questions state
  const [manualQuestions, setManualQuestions] = useState<Question[]>(
    initialTest?.questions || []
  );
  const [pickerSearch, setPickerSearch] = useState<string>('');
  const [pickerSubject, setPickerSubject] = useState<'All' | Subject>(defaultSubject);
  const [pickerChapter, setPickerChapter] = useState<string>('All');
  const [pickerType, setPickerType] = useState<'all' | 'mcq' | 'numerical'>('all');

  // Write Own Question Composer state
  const [composeSubject, setComposeSubject] = useState<Subject>(defaultSubject);
  const [composeChapter, setComposeChapter] = useState<string>(
    getChaptersForSubject(defaultSubject)[0] || 'General'
  );
  const [composeType, setComposeType] = useState<'mcq' | 'numerical'>('mcq');
  const [composePrompt, setComposePrompt] = useState<string>('');
  const [composeOptions, setComposeOptions] = useState<[string, string, string, string]>([
    '',
    '',
    '',
    '',
  ]);
  const [composeCorrectOption, setComposeCorrectOption] = useState<number>(0);
  const [composeNumericalAnswer, setComposeNumericalAnswer] = useState<string>('');
  const [composeSolution, setComposeSolution] = useState<string>('');
  const [saveToVault, setSaveToVault] = useState<boolean>(true);
  const [composerFeedback, setComposerFeedback] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Available chapters for selected subjects
  const chaptersForSelectedSubjects = useMemo(() => {
    const list: { subject: Subject; chapter: string; count: number }[] = [];
    selectedSubjects.forEach((sub) => {
      const staticChapters = getChaptersForSubject(sub);
      const dynamicChapters = Array.from(
        new Set(allQuestions.filter((q) => q.subject === sub).map((q) => q.chapter))
      );
      const merged = Array.from(new Set([...staticChapters, ...dynamicChapters]));
      merged.forEach((ch) => {
        const count = availableQuestionCounts.byChapter[`${sub}::${ch}`] || 0;
        if (count > 0) {
          list.push({ subject: sub, chapter: ch, count });
        }
      });
    });
    return list;
  }, [selectedSubjects, allQuestions, availableQuestionCounts]);

  // Available topics/sections across selected chapters
  const availableSections = useMemo(() => {
    const secSet = new Set<string>();
    if (selectedChapters.length === 1) {
      getTopicsForChapter(selectedChapters[0]).forEach((t) => secSet.add(t));
    }
    allQuestions.forEach((q) => {
      if (!selectedSubjects.includes(q.subject)) return;
      if (selectedChapters.length > 0 && !selectedChapters.includes(q.chapter)) return;
      if (q.section) secSet.add(q.section);
    });
    return Array.from(secSet);
  }, [allQuestions, selectedSubjects, selectedChapters]);

  // Available years in filtered pool
  const availableYears = useMemo(() => {
    const yrs = new Set<string>();
    allQuestions.forEach((q) => {
      if (q.year) yrs.add(String(q.year));
    });
    return Array.from(yrs).sort((a, b) => Number(b) - Number(a));
  }, [allQuestions]);

  // Filtered pool for Auto-Generator
  const autoMatchingPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (selectedSubjects.length > 0 && !selectedSubjects.includes(q.subject)) return false;
      if (selectedChapters.length > 0 && !selectedChapters.includes(q.chapter)) return false;
      if (selectedSection !== 'All' && q.section !== selectedSection) return false;
      if (questionTypeFilter === 'mcq' && q.questionType === 'numerical') return false;
      if (questionTypeFilter === 'numerical' && q.questionType !== 'numerical') return false;
      if (yearFilter !== 'All' && String(q.year || '') !== yearFilter) return false;
      return true;
    });
  }, [
    allQuestions,
    selectedSubjects,
    selectedChapters,
    selectedSection,
    questionTypeFilter,
    yearFilter,
  ]);

  // Sampled auto-pick questions (deterministic per shuffleSeed)
  const autoSampledQuestions = useMemo(() => {
    if (autoMatchingPool.length === 0) return [];
    const copy = [...autoMatchingPool];
    // Fisher-Yates shuffle seeded loosely by autoShuffleSeed + length
    let seed = autoShuffleSeed + 1337 + copy.length;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const count = Math.min(Math.max(1, targetCount), copy.length);
    return copy.slice(0, count);
  }, [autoMatchingPool, targetCount, autoShuffleSeed]);

  // Filtered pool for Manual Picker
  const pickerChapters = useMemo(() => {
    const chSet = new Set<string>();
    allQuestions.forEach((q) => {
      if (pickerSubject === 'All' || q.subject === pickerSubject) {
        chSet.add(q.chapter);
      }
    });
    return Array.from(chSet);
  }, [allQuestions, pickerSubject]);

  const pickerFilteredQuestions = useMemo(() => {
    const qLower = pickerSearch.trim().toLowerCase();
    return allQuestions
      .filter((q) => {
        if (pickerSubject !== 'All' && q.subject !== pickerSubject) return false;
        if (pickerChapter !== 'All' && q.chapter !== pickerChapter) return false;
        if (pickerType === 'mcq' && q.questionType === 'numerical') return false;
        if (pickerType === 'numerical' && q.questionType !== 'numerical') return false;
        if (!qLower) return true;
        return (
          q.question.toLowerCase().includes(qLower) ||
          q.chapter.toLowerCase().includes(qLower) ||
          (q.section || '').toLowerCase().includes(qLower) ||
          (q.year || '').toLowerCase().includes(qLower) ||
          (q.sourceLabel || '').toLowerCase().includes(qLower)
        );
      })
      .slice(0, 120);
  }, [allQuestions, pickerSubject, pickerChapter, pickerType, pickerSearch]);

  const manualSelectedIds = useMemo(
    () => new Set(manualQuestions.map((q) => String(q.seedId || q.id))),
    [manualQuestions]
  );

  if (!isOpen) return null;

  const toggleSubject = (sub: Subject) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(sub)) {
        if (prev.length === 1) return prev;
        return prev.filter((s) => s !== sub);
      }
      return [...prev, sub];
    });
    setSelectedChapters([]);
    setSelectedSection('All');
  };

  const toggleChapter = (chapter: string) => {
    setSelectedChapters((prev) =>
      prev.includes(chapter) ? prev.filter((c) => c !== chapter) : [...prev, chapter]
    );
    setSelectedSection('All');
  };

  const toggleManualQuestion = (q: Question) => {
    const key = String(q.seedId || q.id);
    setManualQuestions((prev) => {
      if (prev.some((item) => String(item.seedId || item.id) === key)) {
        return prev.filter((item) => String(item.seedId || item.id) !== key);
      }
      return [...prev, q];
    });
  };

  const moveManualQuestion = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= manualQuestions.length) return;
    setManualQuestions((prev) => {
      const next = [...prev];
      [next[index], next[targetIdx]] = [next[targetIdx], next[index]];
      return next;
    });
  };

  const handleAddAllPickerFiltered = () => {
    setManualQuestions((prev) => {
      const existing = new Set(prev.map((item) => String(item.seedId || item.id)));
      const additions = pickerFilteredQuestions
        .filter((q) => !existing.has(String(q.seedId || q.id)))
        .slice(0, 50);
      return [...prev, ...additions];
    });
  };

  const handleAddComposedQuestion = () => {
    setComposerFeedback(null);
    setValidationError(null);
    const trimmedPrompt = composePrompt.trim();
    if (!trimmedPrompt) {
      setValidationError('Please enter a question statement before adding.');
      return;
    }

    if (composeType === 'mcq') {
      if (composeOptions.some((opt) => !opt.trim())) {
        setValidationError('Please fill in all 4 MCQ options (A, B, C, D).');
        return;
      }
    } else if (!composeNumericalAnswer.trim()) {
      setValidationError('Please enter the correct numerical answer.');
      return;
    }

    const uid = `custom_q_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newQuestion: Question = {
      id: uid,
      seedId: uid,
      sourceLabel: 'Self-Authored Question',
      section: 'Custom Question',
      subject: composeSubject,
      chapter: composeChapter,
      question: trimmedPrompt,
      options:
        composeType === 'mcq'
          ? [
              composeOptions[0].trim(),
              composeOptions[1].trim(),
              composeOptions[2].trim(),
              composeOptions[3].trim(),
            ]
          : ['Numerical Value Type', '—', '—', '—'],
      correctAnswer: composeType === 'mcq' ? composeCorrectOption : null,
      questionType: composeType,
      numericalAnswer: composeType === 'numerical' ? composeNumericalAnswer.trim() : undefined,
      answer:
        composeType === 'mcq'
          ? `Option ${String.fromCharCode(65 + composeCorrectOption)}`
          : composeNumericalAnswer.trim(),
      solution: composeSolution.trim() || 'Self-authored question.',
    };

    if (saveToVault) {
      const existingCustom = loadCustomQuestions();
      saveCustomQuestions([...existingCustom, newQuestion]);
      onRefreshQuestions();
    }

    setManualQuestions((prev) => [...prev, newQuestion]);
    setComposePrompt('');
    setComposeOptions(['', '', '', '']);
    setComposeNumericalAnswer('');
    setComposeSolution('');
    setComposerFeedback(
      `Added question #${manualQuestions.length + 1} to your custom test${
        saveToVault ? ' and saved to Vault' : ''
      }.`
    );
  };

  const activeQuestions =
    builderMode === 'auto' ? autoSampledQuestions : manualQuestions;

  const computedMaxMarks = activeQuestions.length * Math.max(1, marksCorrect);

  const buildTestObject = (): TestDefinition | null => {
    setValidationError(null);
    if (activeQuestions.length === 0) {
      setValidationError(
        builderMode === 'auto'
          ? 'No questions match your current filters. Adjust subject, chapter, or type filters.'
          : 'Please pick or write at least 1 question for your test.'
      );
      return null;
    }

    const primarySubject =
      builderMode === 'auto'
        ? selectedSubjects[0] || activeQuestions[0].subject
        : activeQuestions[0].subject;

    const uniqueSubjects = Array.from(new Set(activeQuestions.map((q) => q.subject)));
    const uniqueChapters = Array.from(new Set(activeQuestions.map((q) => q.chapter)));

    const chapterSummary =
      uniqueChapters.length === 1
        ? uniqueChapters[0]
        : `${uniqueChapters[0]} + ${uniqueChapters.length - 1} more`;

    const autoTitle =
      title.trim() ||
      (uniqueChapters.length === 1
        ? `${uniqueChapters[0]} (${activeQuestions.length}Q NTA Mock)`
        : `${uniqueSubjects.join(' & ')} Custom Test (${activeQuestions.length}Q)`);

    return {
      id: initialTest?.id || `custom-test-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: autoTitle,
      subject: primarySubject,
      subjects: uniqueSubjects,
      chapter: chapterSummary,
      chapters: uniqueChapters,
      difficulty,
      questionsCount: activeQuestions.length,
      maxMarks: computedMaxMarks,
      durationMinutes: Math.max(5, Math.min(300, durationMinutes || 60)),
      marksCorrect: Math.max(1, marksCorrect),
      marksIncorrect: Math.max(0, marksIncorrect),
      negativeNumerical,
      isCustom: true,
      createdAt: initialTest?.createdAt || new Date().toISOString(),
      sourceConfig:
        builderMode === 'auto'
          ? {
              mode: 'auto',
              subjects: selectedSubjects,
              chapters: selectedChapters,
              sections: selectedSection === 'All' ? [] : [selectedSection],
              questionType: questionTypeFilter,
              year: yearFilter,
              targetCount,
            }
          : {
              mode: builderMode === 'compose' ? 'custom' : 'manual',
              subjects: uniqueSubjects,
              chapters: uniqueChapters,
            },
      questions: activeQuestions,
    };
  };

  const handleSave = (startNow: boolean) => {
    const built = buildTestObject();
    if (!built) return;
    onSaveTest(built, startNow);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0F111A] border border-slate-700/90 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-5 py-4 bg-[#141624] border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-orange-400">
              Custom NTA Mock Studio
            </div>
            <h2 className="text-lg sm:text-xl font-black font-ninja text-white">
              {isEditing ? 'Edit Custom Test' : 'Create Your Own NTA Test'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close test builder"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Section 1: Test Configuration */}
          <div className="p-4 sm:p-5 bg-[#12141F] border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Sliders className="w-4 h-4 text-orange-400" />
              <span>1. Test Parameters & Marking Scheme</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-5 space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Test Name</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Conic Sections + Trig Drill (30Q)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0C12] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="md:col-span-4 space-y-1.5">
                <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                  <span>Duration (Minutes)</span>
                  <span className="text-[11px] font-mono-num text-orange-400">
                    {durationMinutes} min
                  </span>
                </label>
                <div className="flex items-center gap-1.5">
                  {[20, 30, 60, 180].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDurationMinutes(preset)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-mono-num font-semibold border transition-colors whitespace-nowrap ${
                        durationMinutes === preset
                          ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                          : 'bg-[#0A0C12] border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {preset}m
                    </button>
                  ))}
                  <input
                    type="number"
                    min={5}
                    max={300}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Math.max(5, Number(e.target.value) || 5))}
                    className="w-16 px-2.5 py-2 rounded-lg bg-[#0A0C12] border border-slate-700 text-xs font-mono-num text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="md:col-span-3 space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Difficulty Tag</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                >
                  <option value="Easy">Easy Drill</option>
                  <option value="Medium">Medium Practice</option>
                  <option value="JEE Main">JEE Main NTA Pattern</option>
                  <option value="Hard">Hard / Rank Booster</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 mr-1">Marking:</span>
                <button
                  type="button"
                  onClick={() => {
                    setMarksCorrect(4);
                    setMarksIncorrect(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-num font-semibold border transition-colors ${
                    marksCorrect === 4 && marksIncorrect === 1
                      ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                      : 'bg-[#0A0C12] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  +4 / -1 (NTA JEE)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMarksCorrect(4);
                    setMarksIncorrect(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono-num font-semibold border transition-colors ${
                    marksCorrect === 4 && marksIncorrect === 0
                      ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                      : 'bg-[#0A0C12] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  +4 / 0 (Practice)
                </button>
                <div className="flex items-center gap-1.5 text-xs font-mono-num text-slate-300 ml-1">
                  <span>+</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={marksCorrect}
                    onChange={(e) => setMarksCorrect(Math.max(1, Number(e.target.value) || 1))}
                    className="w-12 px-2 py-1 rounded bg-[#0A0C12] border border-slate-700 text-emerald-400 text-center"
                  />
                  <span>/ -</span>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={marksIncorrect}
                    onChange={(e) => setMarksIncorrect(Math.max(0, Number(e.target.value) || 0))}
                    className="w-12 px-2 py-1 rounded bg-[#0A0C12] border border-slate-700 text-red-400 text-center"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={negativeNumerical}
                  onChange={(e) => setNegativeNumerical(e.target.checked)}
                  className="rounded border-slate-600 bg-[#0A0C12] text-orange-500 focus:ring-orange-500"
                />
                <span>Apply negative marking to Numerical Value questions</span>
              </label>
            </div>
          </div>

          {/* Section 2: Question Selection Mode Switcher */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-[#12141F] border border-slate-800 rounded-2xl">
              <button
                type="button"
                onClick={() => setBuilderMode('auto')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                  builderMode === 'auto'
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Wand2 className="w-4 h-4 shrink-0" />
                <span>Auto-Pick from PYQ Vault</span>
              </button>

              <button
                type="button"
                onClick={() => setBuilderMode('manual')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                  builderMode === 'manual'
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <ListChecks className="w-4 h-4 shrink-0" />
                <span>Hand-Pick Questions ({manualQuestions.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setBuilderMode('compose')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                  builderMode === 'compose'
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span>Write Own Questions</span>
              </button>
            </div>

            {/* MODE 1: AUTO-PICK */}
            {builderMode === 'auto' && (
              <div className="p-4 sm:p-5 bg-[#12141F] border border-slate-800 rounded-2xl space-y-5">
                {/* Subject Selection */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-300">Subjects</div>
                  <div className="flex flex-wrap gap-2">
                    {ALL_SUBJECTS.map((sub) => {
                      const count = availableQuestionCounts.bySubject[sub] || 0;
                      const active = selectedSubjects.includes(sub);
                      return (
                        <button
                          key={sub}
                          type="button"
                          disabled={count === 0}
                          onClick={() => toggleSubject(sub)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2 ${
                            count === 0
                              ? 'bg-[#0A0C12] border-slate-800/60 text-slate-600 cursor-not-allowed'
                              : active
                              ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                              : 'bg-[#0A0C12] border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span>{sub}</span>
                          <span className="text-[11px] font-mono-num text-slate-400">
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Chapter Multi-Select */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">
                      Chapters ({selectedChapters.length === 0 ? 'All available' : `${selectedChapters.length} selected`})
                    </span>
                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedChapters(chaptersForSelectedSubjects.map((c) => c.chapter))
                        }
                        className="text-orange-400 hover:text-orange-300 font-medium"
                      >
                        Select All
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedChapters([])}
                        className="text-slate-400 hover:text-slate-200"
                      >
                        Reset (All)
                      </button>
                    </div>
                  </div>

                  {chaptersForSelectedSubjects.length === 0 ? (
                    <div className="p-4 rounded-xl bg-[#0A0C12] border border-slate-800 text-xs text-slate-400">
                      No questions found for the selected subject(s). Switch to Mathematics or write/import your own questions.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {chaptersForSelectedSubjects.map((item) => {
                        const isSelected = selectedChapters.includes(item.chapter);
                        return (
                          <button
                            key={`${item.subject}-${item.chapter}`}
                            type="button"
                            onClick={() => toggleChapter(item.chapter)}
                            className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                              isSelected
                                ? 'bg-orange-950/30 border-orange-500 text-white'
                                : 'bg-[#0A0C12] border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span className="text-xs font-medium truncate">{item.chapter}</span>
                            <span className="text-[11px] font-mono-num text-orange-400 shrink-0">
                              {item.count} Qs
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Fine Filters + Question Count */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-800/80">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Topic / Section</label>
                    <select
                      value={selectedSection}
                      onChange={(e) => setSelectedSection(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="All">All Topics</option>
                      {availableSections.map((sec) => (
                        <option key={sec} value={sec}>
                          {sec}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Question Format</label>
                    <select
                      value={questionTypeFilter}
                      onChange={(e) =>
                        setQuestionTypeFilter(e.target.value as 'all' | 'mcq' | 'numerical')
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="all">Mixed (MCQ + Numerical)</option>
                      <option value="mcq">MCQ Only (Single Choice)</option>
                      <option value="numerical">Numerical Value Only</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Exam Year</label>
                    <select
                      value={yearFilter}
                      onChange={(e) => setYearFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="All">All Years (2020–2026)</option>
                      {availableYears.map((y) => (
                        <option key={y} value={y}>
                          JEE Main {y}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 flex items-center justify-between">
                      <span>No. of Questions</span>
                      <span className="font-mono-num text-emerald-400">
                        {autoMatchingPool.length} available
                      </span>
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={1}
                        max={Math.max(1, autoMatchingPool.length)}
                        value={targetCount}
                        onChange={(e) =>
                          setTargetCount(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs font-mono-num text-white focus:outline-none focus:border-orange-500"
                      />
                      <button
                        type="button"
                        onClick={() => setAutoShuffleSeed((s) => s + 1)}
                        className="p-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-slate-300 hover:text-orange-400 hover:border-orange-500 transition-colors"
                        title="Re-shuffle picked questions"
                      >
                        <Shuffle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick Presets & Pool Preview */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0A0C12] border border-slate-800">
                  <div className="text-xs text-slate-300 font-mono-num">
                    Ready to assemble{' '}
                    <span className="text-orange-400 font-bold">
                      {autoSampledQuestions.length} Questions
                    </span>{' '}
                    ({autoSampledQuestions.filter((q) => q.questionType !== 'numerical').length} MCQ ·{' '}
                    {autoSampledQuestions.filter((q) => q.questionType === 'numerical').length} Numerical)
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[10, 25, 30, 50].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setTargetCount(cnt)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-semibold border transition-colors ${
                          targetCount === cnt
                            ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                            : 'bg-[#12141F] border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {cnt}Q
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setManualQuestions(autoSampledQuestions);
                        setBuilderMode('manual');
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 ml-1"
                    >
                      Customize Picked List →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* MODE 2: HAND-PICK QUESTIONS */}
            {builderMode === 'manual' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Left: Browse Vault */}
                <div className="lg:col-span-7 p-4 bg-[#12141F] border border-slate-800 rounded-2xl space-y-3 flex flex-col max-h-[420px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[160px]">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={pickerSearch}
                        onChange={(e) => setPickerSearch(e.target.value)}
                        placeholder="Search PYQ text, topic, or year..."
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <select
                      value={pickerSubject}
                      onChange={(e) => {
                        setPickerSubject(e.target.value as 'All' | Subject);
                        setPickerChapter('All');
                      }}
                      className="px-2.5 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white"
                    >
                      <option value="All">All Subjects</option>
                      {ALL_SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <select
                      value={pickerChapter}
                      onChange={(e) => setPickerChapter(e.target.value)}
                      className="px-2.5 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white max-w-[160px]"
                    >
                      <option value="All">All Chapters</option>
                      {pickerChapters.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <select
                      value={pickerType}
                      onChange={(e) =>
                        setPickerType(e.target.value as 'all' | 'mcq' | 'numerical')
                      }
                      className="px-2.5 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white"
                    >
                      <option value="all">All Types</option>
                      <option value="mcq">MCQ</option>
                      <option value="numerical">Numerical</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Showing {pickerFilteredQuestions.length} matching questions</span>
                    {pickerFilteredQuestions.length > 0 && (
                      <button
                        type="button"
                        onClick={handleAddAllPickerFiltered}
                        className="text-orange-400 hover:text-orange-300 font-semibold"
                      >
                        + Add Filtered
                      </button>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                    {pickerFilteredQuestions.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        No questions match these filters.
                      </div>
                    ) : (
                      pickerFilteredQuestions.map((q) => {
                        const key = String(q.seedId || q.id);
                        const isPicked = manualSelectedIds.has(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleManualQuestion(q)}
                            className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                              isPicked
                                ? 'bg-orange-950/30 border-orange-500'
                                : 'bg-[#0A0C12] border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                                isPicked
                                  ? 'bg-orange-500 border-orange-400 text-white'
                                  : 'border-slate-600 bg-slate-900'
                              }`}
                            >
                              {isPicked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="text-[11px] text-slate-400 font-mono-num flex flex-wrap items-center gap-1.5">
                                <span className="text-orange-400 font-semibold">
                                  {q.questionType === 'numerical' ? 'NUMERICAL' : 'MCQ'}
                                </span>
                                <span>·</span>
                                <span>{q.chapter}</span>
                                {q.year && (
                                  <>
                                    <span>·</span>
                                    <span>{q.year}</span>
                                  </>
                                )}
                              </div>
                              <p className="text-xs text-slate-200 line-clamp-2">{q.question}</p>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Right: Selected Questions Queue */}
                <div className="lg:col-span-5 p-4 bg-[#12141F] border border-slate-800 rounded-2xl space-y-3 flex flex-col max-h-[420px]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">
                      Selected Questions ({manualQuestions.length})
                    </span>
                    {manualQuestions.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setManualQuestions([])}
                        className="text-[11px] text-red-400 hover:text-red-300"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                    {manualQuestions.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                        Click questions on the left or write your own questions to build your custom paper.
                      </div>
                    ) : (
                      manualQuestions.map((q, idx) => (
                        <div
                          key={`${q.seedId || q.id}-${idx}`}
                          className="p-2.5 rounded-xl bg-[#0A0C12] border border-slate-800 flex items-center gap-2"
                        >
                          <span className="text-xs font-mono-num font-bold text-orange-400 w-6 shrink-0">
                            {idx + 1}.
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] text-slate-400 font-mono-num">
                              {q.questionType === 'numerical' ? 'Numerical' : 'MCQ'} · {q.chapter}
                            </div>
                            <div className="text-xs text-slate-200 truncate">{q.question}</div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => moveManualQuestion(idx, -1)}
                              disabled={idx === 0}
                              className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
                              title="Move up"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveManualQuestion(idx, 1)}
                              disabled={idx === manualQuestions.length - 1}
                              className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
                              title="Move down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleManualQuestion(q)}
                              className="p-1 text-slate-400 hover:text-red-400"
                              title="Remove question"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* MODE 3: WRITE OWN QUESTIONS */}
            {builderMode === 'compose' && (
              <div className="p-4 sm:p-5 bg-[#12141F] border border-slate-800 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-semibold text-slate-200">
                    Compose Custom Question (Added to Selected List: {manualQuestions.length})
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setComposeType('mcq')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        composeType === 'mcq'
                          ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                          : 'bg-[#0A0C12] border-slate-800 text-slate-400'
                      }`}
                    >
                      Single Choice MCQ
                    </button>
                    <button
                      type="button"
                      onClick={() => setComposeType('numerical')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        composeType === 'numerical'
                          ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                          : 'bg-[#0A0C12] border-slate-800 text-slate-400'
                      }`}
                    >
                      Numerical Value
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs text-slate-400">Subject</label>
                    <select
                      value={composeSubject}
                      onChange={(e) => {
                        const sub = e.target.value as Subject;
                        setComposeSubject(sub);
                        setComposeChapter(getChaptersForSubject(sub)[0] || 'General');
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white"
                    >
                      {ALL_SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400">Chapter</label>
                    <select
                      value={composeChapter}
                      onChange={(e) => setComposeChapter(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white"
                    >
                      {getChaptersForSubject(composeSubject).map((ch) => (
                        <option key={ch} value={ch}>
                          {ch}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400">Question Statement</label>
                  <textarea
                    rows={3}
                    value={composePrompt}
                    onChange={(e) => setComposePrompt(e.target.value)}
                    placeholder="Type or paste the question text here..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>

                {composeType === 'mcq' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {composeOptions.map((opt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setComposeCorrectOption(idx)}
                          className={`w-8 h-9 rounded-lg text-xs font-bold font-mono-num border shrink-0 transition-colors ${
                            composeCorrectOption === idx
                              ? 'bg-emerald-600 border-emerald-400 text-white'
                              : 'bg-[#0A0C12] border-slate-700 text-slate-400 hover:text-white'
                          }`}
                          title="Mark as correct option"
                        >
                          {String.fromCharCode(65 + idx)}
                        </button>
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            const next: [string, string, string, string] = [...composeOptions] as [
                              string,
                              string,
                              string,
                              string,
                            ];
                            next[idx] = e.target.value;
                            setComposeOptions(next);
                          }}
                          placeholder={`Option ${String.fromCharCode(65 + idx)}${
                            composeCorrectOption === idx ? ' (Correct Answer)' : ''
                          }`}
                          className="w-full px-3 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-1 max-w-xs">
                    <label className="text-xs text-slate-400">Correct Numerical Answer</label>
                    <input
                      type="text"
                      value={composeNumericalAnswer}
                      onChange={(e) => setComposeNumericalAnswer(e.target.value)}
                      placeholder="e.g., 42 or 3.14"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs font-mono-num text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs text-slate-400">Solution / Explanation (Optional)</label>
                  <textarea
                    rows={2}
                    value={composeSolution}
                    onChange={(e) => setComposeSolution(e.target.value)}
                    placeholder="Step-by-step explanation shown after submitting the NTA test..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0A0C12] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveToVault}
                      onChange={(e) => setSaveToVault(e.target.checked)}
                      className="rounded border-slate-600 bg-[#0A0C12] text-orange-500"
                    />
                    <span>Also save this question to my PYQ Practice Vault</span>
                  </label>

                  <button
                    type="button"
                    onClick={handleAddComposedQuestion}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-orange-600 text-white border border-slate-700 hover:border-orange-500 transition-colors flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Add Question to Test</span>
                  </button>
                </div>

                {composerFeedback && (
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-700/50 text-xs text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{composerFeedback}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {validationError && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-950/50 border border-red-700/60 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="px-5 py-4 bg-[#141624] border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-num text-slate-300">
            <span className="font-bold text-orange-400">
              {activeQuestions.length} Questions
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Max {computedMaxMarks} Marks</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              {durationMinutes} min
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 flex items-center gap-1.5 whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Update Test' : 'Save to Arena'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSave(true)}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 flex items-center gap-1.5 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Save & Start in NTA CBT</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
