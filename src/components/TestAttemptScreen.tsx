import React, { useState, useEffect, useMemo, useRef } from 'react';
import { TestDefinition, TestResult, Question } from '../types';
import { classifyQuestionForLab } from '../utils/labIntelligence';
import { GlobalFullscreenButton } from './GlobalFullscreenButton';
import { evaluateNumericalAnswer } from '../utils/numericalAnswer';
import {
  Clock,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  X,
  FileText,
  HelpCircle,
  Check,
  Delete,
  RotateCcw,
  User,
  CheckCircle2,
  XCircle,
  MinusCircle,
  FlaskConical,
  Lightbulb,
} from 'lucide-react';

interface TestAttemptScreenProps {
  test: TestDefinition;
  candidateName?: string;
  onFinishTest: (result: TestResult) => void;
  onExitTest: () => void;
  onOpenInVirtualLab?: (question: Question) => void;
}

type ExamPhase = 'instructions' | 'exam' | 'result';
type QuestionStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked'
  | 'answered_marked';

export const TestAttemptScreen: React.FC<TestAttemptScreenProps> = ({
  test,
  candidateName = 'Candidate',
  onFinishTest,
  onExitTest,
  onOpenInVirtualLab,
}) => {
  const questions = test.questions;
  const marksCorrect = test.marksCorrect ?? 4;
  const marksIncorrect = test.marksIncorrect ?? 1;
  const negativeOnNumerical = test.negativeNumerical ?? true;

  const [phase, setPhase] = useState<ExamPhase>('instructions');
  const [declarationChecked, setDeclarationChecked] = useState(false);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number | null>>({});
  const [numericalAnswers, setNumericalAnswers] = useState<Record<number, string>>({});
  const [markedQuestions, setMarkedQuestions] = useState<Record<number, boolean>>({});
  const [visitedQuestions, setVisitedQuestions] = useState<Record<number, boolean>>({ 0: true });

  const [sectionFilter, setSectionFilter] = useState<string>('ALL');
  const [secondsRemaining, setSecondsRemaining] = useState(test.durationMinutes * 60);

  // Modals (never use window.confirm / window.alert)
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isPaperModalOpen, setIsPaperModalOpen] = useState(false);
  const [isInstructionsModalOpen, setIsInstructionsModalOpen] = useState(false);

  // Result & Review state
  const [finalResult, setFinalResult] = useState<TestResult | null>(null);
  const [isReviewOpen, setIsReviewOpen] = useState(true);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unattempted'>('all');
  const [showConceptHint, setShowConceptHint] = useState(false);

  const submittedRef = useRef(false);

  const currentQuestion: Question | undefined = questions[currentQuestionIndex];
  const isCurrentNumerical = currentQuestion?.questionType === 'numerical';

  // Sections for NTA section bar
  const sectionTabs = useMemo(() => {
    const hasMcq = questions.some((q) => q.questionType !== 'numerical');
    const hasNum = questions.some((q) => q.questionType === 'numerical');
    const uniqueSubjects = Array.from(new Set(questions.map((q) => q.subject)));

    const tabs: { id: string; label: string; indices: number[] }[] = [
      { id: 'ALL', label: `All (${questions.length})`, indices: questions.map((_, i) => i) },
    ];

    if (uniqueSubjects.length > 1) {
      uniqueSubjects.forEach((sub) => {
        const indices = questions
          .map((q, idx) => (q.subject === sub ? idx : -1))
          .filter((idx) => idx !== -1);
        tabs.push({ id: `SUB:${sub}`, label: `${sub} (${indices.length})`, indices });
      });
    } else if (hasMcq && hasNum) {
      const mcqIndices = questions
        .map((q, idx) => (q.questionType !== 'numerical' ? idx : -1))
        .filter((idx) => idx !== -1);
      const numIndices = questions
        .map((q, idx) => (q.questionType === 'numerical' ? idx : -1))
        .filter((idx) => idx !== -1);
      tabs.push({ id: 'SEC:MCQ', label: `Section A: MCQ (${mcqIndices.length})`, indices: mcqIndices });
      tabs.push({ id: 'SEC:NUM', label: `Section B: Numerical (${numIndices.length})`, indices: numIndices });
    }

    return tabs;
  }, [questions]);

  const visibleQuestionIndices = useMemo(() => {
    const tab = sectionTabs.find((t) => t.id === sectionFilter);
    return tab ? tab.indices : questions.map((_, i) => i);
  }, [sectionTabs, sectionFilter, questions]);

  // Helper: check if question index has a non-empty answer
  const hasResponse = (idx: number): boolean => {
    const q = questions[idx];
    if (!q) return false;
    if (q.questionType === 'numerical') {
      return Boolean((numericalAnswers[idx] || '').trim());
    }
    return selectedAnswers[idx] !== undefined && selectedAnswers[idx] !== null;
  };

  // Determine NTA 5-state status
  const getStatus = (idx: number): QuestionStatus => {
    const answered = hasResponse(idx);
    const marked = !!markedQuestions[idx];
    const visited = !!visitedQuestions[idx];

    if (answered && marked) return 'answered_marked';
    if (marked) return 'marked';
    if (answered) return 'answered';
    if (visited) return 'not_answered';
    return 'not_visited';
  };

  // Live palette counts
  const paletteCounts = useMemo(() => {
    const counts = {
      not_visited: 0,
      not_answered: 0,
      answered: 0,
      marked: 0,
      answered_marked: 0,
    };
    for (let i = 0; i < questions.length; i++) {
      counts[getStatus(i)] += 1;
    }
    return counts;
  }, [questions, selectedAnswers, numericalAnswers, markedQuestions, visitedQuestions]);

  // Timer countdown (runs only during active exam)
  useEffect(() => {
    if (phase !== 'exam') return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (!submittedRef.current) {
            handleSubmitTest();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  // Format HH:MM:SS like authentic NTA timer
  const formatTimeHMS = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const remainingSecs = secs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const navigateToQuestion = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentQuestionIndex(idx);
    setVisitedQuestions((prev) => ({ ...prev, [idx]: true }));
  };

  const getNextVisibleOrLinearIndex = (fromIdx: number): number => {
    const posInVisible = visibleQuestionIndices.indexOf(fromIdx);
    if (posInVisible !== -1 && posInVisible < visibleQuestionIndices.length - 1) {
      return visibleQuestionIndices[posInVisible + 1];
    }
    if (fromIdx < questions.length - 1) {
      return fromIdx + 1;
    }
    return fromIdx;
  };

  const getPrevVisibleOrLinearIndex = (fromIdx: number): number => {
    const posInVisible = visibleQuestionIndices.indexOf(fromIdx);
    if (posInVisible > 0) {
      return visibleQuestionIndices[posInVisible - 1];
    }
    if (fromIdx > 0) {
      return fromIdx - 1;
    }
    return fromIdx;
  };

  // Option / Numerical handlers
  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleNumericalChange = (value: string) => {
    // Allow numbers, optional leading -, optional single .
    const sanitized = value.replace(/[^0-9.-]/g, '');
    setNumericalAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: sanitized,
    }));
  };

  const handleVirtualKeypadPress = (key: string) => {
    const current = numericalAnswers[currentQuestionIndex] || '';
    if (key === 'CLEAR') {
      handleNumericalChange('');
      return;
    }
    if (key === 'BACKSPACE') {
      handleNumericalChange(current.slice(0, -1));
      return;
    }
    if (key === '.') {
      if (current.includes('.')) return;
      handleNumericalChange(current === '' || current === '-' ? `${current}0.` : `${current}.`);
      return;
    }
    if (key === '-') {
      if (current.startsWith('-')) {
        handleNumericalChange(current.slice(1));
      } else {
        handleNumericalChange(`-${current}`);
      }
      return;
    }
    if (current.length >= 12) return;
    handleNumericalChange(`${current}${key}`);
  };

  // NTA Bottom Actions
  const handleSaveAndNext = () => {
    setMarkedQuestions((prev) => {
      const next = { ...prev };
      delete next[currentQuestionIndex];
      return next;
    });
    const nextIdx = getNextVisibleOrLinearIndex(currentQuestionIndex);
    if (nextIdx !== currentQuestionIndex) {
      navigateToQuestion(nextIdx);
    }
  };

  const handleSaveAndMarkForReview = () => {
    setMarkedQuestions((prev) => ({
      ...prev,
      [currentQuestionIndex]: true,
    }));
    const nextIdx = getNextVisibleOrLinearIndex(currentQuestionIndex);
    if (nextIdx !== currentQuestionIndex) {
      navigateToQuestion(nextIdx);
    }
  };

  const handleMarkForReviewAndNext = () => {
    setMarkedQuestions((prev) => ({
      ...prev,
      [currentQuestionIndex]: true,
    }));
    const nextIdx = getNextVisibleOrLinearIndex(currentQuestionIndex);
    if (nextIdx !== currentQuestionIndex) {
      navigateToQuestion(nextIdx);
    }
  };

  const handleClearResponse = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestionIndex];
      return next;
    });
    setNumericalAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestionIndex];
      return next;
    });
    setMarkedQuestions((prev) => {
      const next = { ...prev };
      delete next[currentQuestionIndex];
      return next;
    });
  };

  // Submit and grade both MCQ & Numerical responses
  const handleSubmitTest = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;
    let totalScore = 0;

    const responses = questions.map((q, idx) => {
      const isNum = q.questionType === 'numerical';
      const selected = isNum ? null : selectedAnswers[idx] ?? null;
      const numResp = isNum ? (numericalAnswers[idx] || '').trim() : undefined;
      const isAttempted = isNum ? Boolean(numResp) : selected !== null;

      let isCorrect = false;
      let marksAwarded = 0;

      if (q.isUngraded) {
        isCorrect = true;
        correctCount++;
        marksAwarded = marksCorrect;
      } else if (!isAttempted) {
        unattemptedCount++;
        marksAwarded = 0;
      } else if (isNum) {
        if (evaluateNumericalAnswer(numResp || '', q.numericalAnswer)) {
          isCorrect = true;
          correctCount++;
          marksAwarded = marksCorrect;
        } else {
          isCorrect = false;
          incorrectCount++;
          marksAwarded = negativeOnNumerical ? -marksIncorrect : 0;
        }
      } else {
        if (q.correctAnswer !== null && selected === q.correctAnswer) {
          isCorrect = true;
          correctCount++;
          marksAwarded = marksCorrect;
        } else {
          isCorrect = false;
          incorrectCount++;
          marksAwarded = -marksIncorrect;
        }
      }

      totalScore += marksAwarded;

      return {
        questionId: q.id,
        selectedOption: selected,
        numericalResponse: numResp,
        questionType: isNum ? ('numerical' as const) : ('mcq' as const),
        isCorrect,
        marksAwarded,
      };
    });

    const maxScore = questions.length * marksCorrect;
    const percentage = maxScore > 0 ? Math.max(0, Math.round((totalScore / maxScore) * 100)) : 0;
    const timeTaken = Math.max(1, test.durationMinutes * 60 - secondsRemaining);

    const result: TestResult = {
      id: `res-${Date.now()}`,
      testId: test.id,
      testTitle: test.title,
      subject: test.subject,
      chapter: test.chapter,
      score: totalScore,
      maxScore,
      percentage,
      totalQuestions: questions.length,
      attemptedQuestions: correctCount + incorrectCount,
      correctAnswers: correctCount,
      incorrectAnswers: incorrectCount,
      unattemptedQuestions: unattemptedCount,
      timeTakenSeconds: timeTaken,
      completedAt: new Date().toISOString(),
      responses,
    };

    setFinalResult(result);
    setPhase('result');
    setIsSubmitModalOpen(false);
    onFinishTest(result);
  };

  const handleRetakeTest = () => {
    submittedRef.current = false;
    setSelectedAnswers({});
    setNumericalAnswers({});
    setMarkedQuestions({});
    setVisitedQuestions({ 0: true });
    setCurrentQuestionIndex(0);
    setSectionFilter('ALL');
    setSecondsRemaining(test.durationMinutes * 60);
    setFinalResult(null);
    setPhase('exam');
  };

  // Authentic NTA Palette button styling helper
  const renderPaletteBadgeClass = (status: QuestionStatus) => {
    switch (status) {
      case 'answered':
        return 'bg-emerald-600 text-white border-emerald-700 rounded-t-xl rounded-b-sm';
      case 'not_answered':
        return 'bg-red-600 text-white border-red-700 rounded-b-xl rounded-t-sm';
      case 'marked':
        return 'bg-purple-700 text-white border-purple-800 rounded-full';
      case 'answered_marked':
        return 'bg-purple-700 text-white border-purple-800 rounded-full relative';
      case 'not_visited':
      default:
        return 'bg-slate-200 text-slate-700 border-slate-300 rounded-md';
    }
  };

  // ===========================================================================
  // PHASE 1: NTA GENERAL INSTRUCTIONS SCREEN
  // ===========================================================================
  if (phase === 'instructions') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-100 text-slate-900 flex flex-col overflow-hidden font-sans">
        {/* Authentic NTA Navy Header */}
        <header className="h-14 px-4 sm:px-6 bg-[#0F2942] text-white flex items-center justify-between gap-4 shrink-0 shadow">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded bg-white/10 border border-white/20 flex items-center justify-center font-bold text-xs tracking-wider shrink-0">
              NTA
            </div>
            <div className="min-w-0">
              <div className="text-xs text-sky-200 font-semibold uppercase tracking-wider">
                National Testing Agency · CBT Examination Interface
              </div>
              <div className="text-sm font-bold truncate">{test.title}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-200">
              <User className="w-4 h-4 text-sky-300" />
              <span className="font-semibold">{candidateName}</span>
            </div>
            <GlobalFullscreenButton compact />
            <button
              onClick={onExitTest}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
            >
              Back to Arena
            </button>
          </div>
        </header>

        {/* Instructions Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-4xl mx-auto bg-white border border-slate-300 rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-lg font-bold text-slate-900">
                General Instructions — JEE Main CBT Mode
              </h1>
              <div className="text-xs font-mono-num text-slate-600 flex flex-wrap items-center gap-3">
                <span>
                  Questions: <strong className="text-slate-900">{questions.length}</strong>
                </span>
                <span>·</span>
                <span>
                  Duration: <strong className="text-slate-900">{test.durationMinutes} min</strong>
                </span>
                <span>·</span>
                <span>
                  Max Marks: <strong className="text-slate-900">{questions.length * marksCorrect}</strong>
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6 text-sm text-slate-700 leading-relaxed">
              <div className="space-y-2">
                <h2 className="font-bold text-slate-900">1. Test Pattern & Marking Scheme</h2>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                  <li>
                    Total duration of this examination is{' '}
                    <strong>{test.durationMinutes} minutes</strong>. The countdown clock at the
                    top right displays remaining time.
                  </li>
                  <li>
                    <strong>Single Choice MCQ:</strong>{' '}
                    <span className="text-emerald-700 font-semibold">+{marksCorrect} marks</span> for
                    each correct response and{' '}
                    <span className="text-red-700 font-semibold">
                      {marksIncorrect > 0 ? `-${marksIncorrect} mark(s)` : '0 marks'}
                    </span>{' '}
                    for an incorrect response.
                  </li>
                  <li>
                    <strong>Numerical Value Questions:</strong>{' '}
                    <span className="text-emerald-700 font-semibold">+{marksCorrect} marks</span> for
                    correct value and{' '}
                    <span className="text-red-700 font-semibold">
                      {negativeOnNumerical && marksIncorrect > 0
                        ? `-${marksIncorrect} mark(s)`
                        : 'No negative marking'}
                    </span>{' '}
                    for incorrect value. Use your keyboard or the on-screen NTA numeric keypad.
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="font-bold text-slate-900">2. Question Palette Symbols</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-3 p-2.5 rounded border border-slate-200 bg-slate-50">
                    <span className="w-8 h-8 flex items-center justify-center font-bold border bg-slate-200 text-slate-700 border-slate-300 rounded-md shrink-0">
                      1
                    </span>
                    <span>You have not visited the question yet.</span>
                  </div>
                  <div className="flex items-center gap-3 p-2.5 rounded border border-slate-200 bg-slate-50">
                    <span className="w-8 h-8 flex items-center justify-center font-bold border bg-red-600 text-white border-red-700 rounded-b-xl rounded-t-sm shrink-0">
                      2
                    </span>
                    <span>You have not answered the question.</span>
                  </div>
                  <div className="flex items-center gap-3 p-2.5 rounded border border-slate-200 bg-slate-50">
                    <span className="w-8 h-8 flex items-center justify-center font-bold border bg-emerald-600 text-white border-emerald-700 rounded-t-xl rounded-b-sm shrink-0">
                      3
                    </span>
                    <span>You have answered the question.</span>
                  </div>
                  <div className="flex items-center gap-3 p-2.5 rounded border border-slate-200 bg-slate-50">
                    <span className="w-8 h-8 flex items-center justify-center font-bold border bg-purple-700 text-white border-purple-800 rounded-full shrink-0">
                      4
                    </span>
                    <span>You have NOT answered, but marked the question for review.</span>
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-3 p-2.5 rounded border border-slate-200 bg-slate-50">
                    <span className="w-8 h-8 flex items-center justify-center font-bold border bg-purple-700 text-white border-purple-800 rounded-full relative shrink-0">
                      5
                      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border border-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                      </span>
                    </span>
                    <span>
                      You have answered the question and marked it for review.{' '}
                      <strong>This WILL be considered for evaluation.</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-4">
                <label className="flex items-start gap-3 cursor-pointer select-none p-3 rounded border border-slate-200 bg-sky-50/60">
                  <input
                    type="checkbox"
                    checked={declarationChecked}
                    onChange={(e) => setDeclarationChecked(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-400 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                  />
                  <span className="text-xs sm:text-sm text-slate-800">
                    I have read and understood all the NTA Computer-Based Test instructions. All
                    computer hardware allotted to me is in proper working condition and I am ready
                    to begin the examination.
                  </span>
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setPhase('exam')}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline underline-offset-2"
                  >
                    Skip & Start Immediately
                  </button>

                  <button
                    type="button"
                    disabled={!declarationChecked}
                    onClick={() => setPhase('exam')}
                    className="px-7 py-2.5 rounded bg-[#1D4ED8] hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-bold text-sm shadow transition-colors"
                  >
                    I am ready to begin
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // PHASE 3: NTA SCORE REPORT & SOLUTION REVIEW
  // ===========================================================================
  if (phase === 'result' && finalResult) {
    const accuracy =
      finalResult.attemptedQuestions > 0
        ? Math.round((finalResult.correctAnswers / finalResult.attemptedQuestions) * 100)
        : 0;

    const filteredReviewIndices = questions
      .map((q, idx) => ({ q, idx, resp: finalResult.responses[idx] }))
      .filter(({ resp }) => {
        if (reviewFilter === 'correct') return resp?.isCorrect;
        if (reviewFilter === 'incorrect') {
          const attempted =
            resp?.questionType === 'numerical'
              ? Boolean(resp?.numericalResponse)
              : resp?.selectedOption !== null;
          return attempted && !resp?.isCorrect;
        }
        if (reviewFilter === 'unattempted') {
          return resp?.questionType === 'numerical'
            ? !resp?.numericalResponse
            : resp?.selectedOption === null;
        }
        return true;
      });

    return (
      <div className="fixed inset-0 z-50 bg-[#07080C] text-slate-100 overflow-y-auto p-4 md:p-8 font-sans">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="p-6 md:p-8 bg-[#10121A] border border-orange-500/40 rounded-2xl space-y-6 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span className="text-xs font-semibold text-orange-400 uppercase tracking-widest">
                  NTA CBT Arena · Official Scorecard
                </span>
                <h1 className="text-2xl md:text-3xl font-black font-ninja text-white mt-1">
                  {test.title}
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Candidate: {candidateName} · Marking: +{marksCorrect} /{' '}
                  {marksIncorrect > 0 ? `-${marksIncorrect}` : '0'} · Duration:{' '}
                  {test.durationMinutes} min
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:text-right">
                <GlobalFullscreenButton compact />
                <div>
                  <div className="text-xs text-slate-400">Total NTA Score</div>
                  <div className="text-3xl md:text-4xl font-black font-mono-num text-orange-400">
                    {finalResult.score}{' '}
                    <span className="text-lg text-slate-400">/ {finalResult.maxScore}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl">
                <div className="text-xs text-slate-400">Percentage</div>
                <div className="text-2xl font-bold font-mono-num text-white mt-1">
                  {finalResult.percentage}%
                </div>
              </div>

              <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl">
                <div className="text-xs text-slate-400">Accuracy</div>
                <div className="text-2xl font-bold font-mono-num text-sky-400 mt-1">
                  {accuracy}%
                </div>
              </div>

              <div className="p-4 bg-[#141624] border border-emerald-900/40 rounded-xl">
                <div className="text-xs text-emerald-400">Correct (+{marksCorrect})</div>
                <div className="text-2xl font-bold font-mono-num text-emerald-400 mt-1">
                  {finalResult.correctAnswers}
                </div>
              </div>

              <div className="p-4 bg-[#141624] border border-red-900/40 rounded-xl">
                <div className="text-xs text-red-400">Incorrect (-{marksIncorrect})</div>
                <div className="text-2xl font-bold font-mono-num text-red-400 mt-1">
                  {finalResult.incorrectAnswers}
                </div>
              </div>

              <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl col-span-2 sm:col-span-1">
                <div className="text-xs text-slate-400">Time Taken</div>
                <div className="text-2xl font-bold font-mono-num text-slate-200 mt-1">
                  {Math.floor(finalResult.timeTakenSeconds / 60)}m{' '}
                  {finalResult.timeTakenSeconds % 60}s
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setIsReviewOpen(!isReviewOpen)}
                  className="px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                >
                  {isReviewOpen ? 'Hide Solutions' : 'Show Solutions'}
                </button>
                <button
                  onClick={handleRetakeTest}
                  className="px-4 py-2.5 rounded-xl font-bold text-xs bg-[#141624] hover:bg-slate-800 text-orange-300 border border-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake in NTA CBT</span>
                </button>
              </div>

              <button
                onClick={onExitTest}
                className="px-6 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all"
              >
                Return to Test Arena
              </button>
            </div>

            {/* Detailed Question-Wise Solution Review */}
            {isReviewOpen && (
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-ninja text-lg font-bold text-slate-200">
                    Question-Wise Solution Review
                  </h3>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {(
                      [
                        { id: 'all', label: `All (${questions.length})` },
                        { id: 'correct', label: `Correct (${finalResult.correctAnswers})` },
                        { id: 'incorrect', label: `Incorrect (${finalResult.incorrectAnswers})` },
                        { id: 'unattempted', label: `Skipped (${finalResult.unattemptedQuestions})` },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setReviewFilter(f.id)}
                        className={`px-3 py-1.5 rounded-lg font-semibold border transition-colors ${
                          reviewFilter === f.id
                            ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                            : 'bg-[#141624] border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredReviewIndices.map(({ q, idx, resp }) => {
                  const isNum = q.questionType === 'numerical';
                  const isAttempted = isNum
                    ? Boolean(resp?.numericalResponse)
                    : resp?.selectedOption !== null;
                  const marksAwarded = resp?.marksAwarded ?? 0;

                  return (
                    <div
                      key={`${q.id}-${idx}`}
                      className="p-4 sm:p-5 bg-[#141624] border border-slate-800 rounded-xl space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 font-mono-num">
                          <span className="font-bold text-orange-400">
                            Q{idx + 1} of {questions.length}
                          </span>
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-400">
                            {isNum ? 'Numerical Value' : 'Single Choice MCQ'}
                          </span>
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-400">{q.chapter}</span>
                        </div>

                        <span
                          className={`font-mono-num font-bold px-2.5 py-0.5 rounded flex items-center gap-1 ${
                            resp?.isCorrect
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'
                              : !isAttempted
                              ? 'bg-slate-800 text-slate-400'
                              : 'bg-red-950 text-red-400 border border-red-800/40'
                          }`}
                        >
                          {resp?.isCorrect ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : !isAttempted ? (
                            <MinusCircle className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {marksAwarded > 0
                              ? `+${marksAwarded} Marks`
                              : marksAwarded < 0
                              ? `${marksAwarded} Mark`
                              : isAttempted
                              ? '0 Marks (Incorrect)'
                              : '0 Marks (Skipped)'}
                          </span>
                        </span>
                      </div>

                      <p className="text-sm font-medium text-slate-100 whitespace-pre-line">
                        {q.question}
                      </p>

                      {q.image && (
                        <div className="p-3 bg-white rounded-xl border border-slate-700 max-w-md">
                          <img
                            src={q.image}
                            alt={q.imageName || 'Question Diagram'}
                            referrerPolicy="no-referrer"
                            className="w-full max-h-48 object-contain rounded"
                          />
                        </div>
                      )}

                      {isNum ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono-num">
                          <div
                            className={`p-3 rounded-lg border ${
                              !isAttempted
                                ? 'bg-[#0B0C12] border-slate-800 text-slate-400'
                                : resp?.isCorrect
                                ? 'bg-emerald-950/30 border-emerald-600 text-emerald-300'
                                : 'bg-red-950/30 border-red-600 text-red-300'
                            }`}
                          >
                            <div className="text-[11px] opacity-75">Your Entered Value</div>
                            <div className="text-base font-bold mt-0.5">
                              {resp?.numericalResponse || 'Not Attempted'}
                            </div>
                          </div>
                          <div className="p-3 rounded-lg border bg-emerald-950/20 border-emerald-700/60 text-emerald-300">
                            <div className="text-[11px] opacity-75">Official NTA Answer Key</div>
                            <div className="text-base font-bold mt-0.5">
                              {q.numericalAnswer || q.answer || '—'}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                          {q.options.map((opt, optIdx) => {
                            const isUserChoice = resp?.selectedOption === optIdx;
                            const isCorrectOpt = q.correctAnswer === optIdx;
                            let borderClass = 'border-slate-800 bg-[#0B0C12] text-slate-300';
                            if (q.isUngraded && isUserChoice) {
                              borderClass =
                                'border-emerald-500 bg-emerald-950/30 text-emerald-300 font-semibold';
                            } else if (isCorrectOpt) {
                              borderClass =
                                'border-emerald-500 bg-emerald-950/30 text-emerald-300 font-semibold';
                            } else if (isUserChoice && !isCorrectOpt) {
                              borderClass =
                                'border-red-500 bg-red-950/30 text-red-300 line-through';
                            }

                            return (
                              <div key={optIdx} className={`p-2.5 rounded-lg border ${borderClass}`}>
                                <span className="font-bold mr-1.5">
                                  ({String.fromCharCode(65 + optIdx)})
                                </span>
                                <span>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="p-3 bg-[#0B0C12] rounded-lg border border-slate-800 text-xs text-slate-300 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="font-bold text-orange-400">Verified Solution:</div>
                          {(() => {
                            if (!onOpenInVirtualLab || (q.subject !== 'Physics' && q.subject !== 'Chemistry')) {
                              return null;
                            }
                            const labStatus = classifyQuestionForLab(q).status;
                            if (labStatus === 'NOT SUITABLE FOR LAB') return null;
                            return (
                              <button
                                type="button"
                                onClick={() => onOpenInVirtualLab(q)}
                                className="px-3 py-1.5 rounded-lg bg-[#141624] hover:bg-cyan-950/50 border border-cyan-600/50 text-cyan-300 font-bold text-[11px] flex items-center gap-1.5 transition-colors"
                              >
                                <FlaskConical className="w-3.5 h-3.5" />
                                <span>
                                  {labStatus === 'LAB AVAILABLE' ? 'CHECK IN LAB' : 'CONCEPT VISUAL'}
                                </span>
                              </button>
                            );
                          })()}
                        </div>
                        <p className="leading-relaxed text-slate-300 whitespace-pre-line">
                          {q.solution || 'Standard JEE Main methodology applies.'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // PHASE 2: AUTHENTIC NTA JEE MAIN CBT EXAM INTERFACE
  // ===========================================================================
  if (!currentQuestion) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-100 text-slate-900 flex items-center justify-center p-6">
        <div className="bg-white border border-slate-300 rounded-xl p-6 max-w-md text-center space-y-4">
          <p className="text-sm font-semibold">This test contains no questions.</p>
          <button
            onClick={onExitTest}
            className="px-4 py-2 rounded bg-[#0F2942] text-white text-xs font-bold"
          >
            Return to Arena
          </button>
        </div>
      </div>
    );
  }

  const currentMarkDeduction = isCurrentNumerical
    ? negativeOnNumerical
      ? marksIncorrect
      : 0
    : marksIncorrect;

  return (
    <div className="fixed inset-0 z-50 bg-white text-slate-900 flex flex-col overflow-hidden font-sans">
      {/* 1. AUTHENTIC NTA TOP BAR */}
      <header className="h-14 px-3 sm:px-5 bg-[#0F2942] text-white flex items-center justify-between gap-3 shrink-0 shadow-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsExitModalOpen(true)}
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
            title="Exit Exam"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="hidden sm:flex w-7 h-7 rounded bg-white/15 items-center justify-center text-[11px] font-bold tracking-wider shrink-0">
            NTA
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold truncate">{test.title}</div>
            <div className="text-[11px] text-sky-200 truncate">
              {currentQuestion.subject} · {currentQuestion.chapter}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsPaperModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Question Paper</span>
          </button>

          <button
            type="button"
            onClick={() => setIsInstructionsModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Instructions</span>
          </button>

          <GlobalFullscreenButton compact />

          {/* Countdown Clock */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-mono-num font-bold text-xs sm:text-sm border ${
              secondsRemaining < 300
                ? 'bg-red-600 border-red-400 text-white animate-pulse'
                : 'bg-[#173B5E] border-sky-400/30 text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>Time Left: {formatTimeHMS(secondsRemaining)}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsSubmitModalOpen(true)}
            className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-sm"
          >
            Submit
          </button>
        </div>
      </header>

      {/* 2. NTA SECTION TABS BAR */}
      <div className="px-3 sm:px-5 py-1.5 bg-[#E2E8F0] border-b border-slate-300 flex items-center justify-between gap-2 overflow-x-auto shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mr-1 hidden sm:inline">
            Sections:
          </span>
          {sectionTabs.map((tab) => {
            const active = sectionFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSectionFilter(tab.id);
                  if (tab.indices.length > 0 && !tab.indices.includes(currentQuestionIndex)) {
                    navigateToQuestion(tab.indices[0]);
                  }
                }}
                className={`px-3 py-1 rounded text-xs font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 md:hidden shrink-0">
          <button
            type="button"
            onClick={() => setIsPaperModalOpen(true)}
            className="px-2.5 py-1 rounded bg-white border border-slate-300 text-[11px] font-semibold text-slate-700"
          >
            Paper
          </button>
          <button
            type="button"
            onClick={() => setIsInstructionsModalOpen(true)}
            className="px-2.5 py-1 rounded bg-white border border-slate-300 text-[11px] font-semibold text-slate-700"
          >
            Info
          </button>
        </div>
      </div>

      {/* 3. MAIN SPLIT WORKSPACE (QUESTION PANE LEFT + NTA PALETTE RIGHT) */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT: QUESTION DISPLAY & ACTION CONTROLS */}
        <main className="flex-1 flex flex-col overflow-hidden bg-white">
          {/* Question Sub-header */}
          <div className="px-4 sm:px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900 font-mono-num">
              <span>Question No. {currentQuestionIndex + 1}</span>
              <span className="text-slate-400 font-normal">|</span>
              <span className="text-xs font-sans font-semibold text-[#1D4ED8]">
                {isCurrentNumerical ? 'Numerical Value Type' : 'Single Choice MCQ'}
              </span>
              {currentQuestion.year && (
                <>
                  <span className="text-slate-400 font-normal">·</span>
                  <span className="text-xs font-sans font-normal text-slate-500">
                    JEE Main {currentQuestion.year}
                    {currentQuestion.shift ? ` (${currentQuestion.shift})` : ''}
                  </span>
                </>
              )}
            </div>

            <div className="text-xs font-mono-num flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowConceptHint((prev) => !prev)}
                className={`px-2.5 py-1 rounded border text-[11px] font-sans font-semibold flex items-center gap-1 transition-colors ${
                  showConceptHint
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Lightbulb className="w-3 h-3" />
                <span>{showConceptHint ? 'Hide Concept' : 'Concept Explanation'}</span>
              </button>
              <span className="text-emerald-700 font-bold">+{marksCorrect}</span>
              <span className="text-slate-400">/</span>
              <span className="text-red-700 font-bold">
                {currentMarkDeduction > 0 ? `-${currentMarkDeduction}` : '0'}
              </span>
            </div>
          </div>

          {/* Scrollable Question Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-3xl space-y-5">
              <div className="text-[15px] sm:text-base font-medium text-slate-900 leading-relaxed whitespace-pre-line select-text">
                {currentQuestion.question}
              </div>

              {currentQuestion.image && (
                <div className="p-3 bg-white rounded-lg border border-slate-300 max-w-lg">
                  <img
                    src={currentQuestion.image}
                    alt={currentQuestion.imageName || 'Question Diagram'}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-60 object-contain"
                  />
                </div>
              )}

              {/* MCQ Options OR NTA Numerical Virtual Keypad */}
              {isCurrentNumerical ? (
                <div className="pt-2 space-y-4 max-w-sm">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Enter Numerical Value
                    </label>
                    <input
                      type="text"
                      value={numericalAnswers[currentQuestionIndex] || ''}
                      onChange={(e) => handleNumericalChange(e.target.value)}
                      placeholder="Type answer or use keypad below"
                      className="w-full px-4 py-2.5 rounded border-2 border-[#1D4ED8] bg-sky-50/40 text-lg font-mono-num font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* NTA Virtual Numeric Keypad */}
                  <div className="p-3 rounded-lg bg-slate-100 border border-slate-300 space-y-2 select-none">
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleVirtualKeypadPress('BACKSPACE')}
                        className="py-2 px-3 rounded bg-white hover:bg-slate-50 active:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800 flex items-center justify-center gap-1"
                      >
                        <Delete className="w-3.5 h-3.5" />
                        <span>Backspace</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleVirtualKeypadPress('CLEAR')}
                        className="py-2 px-3 rounded bg-white hover:bg-red-50 active:bg-red-100 border border-slate-300 text-xs font-bold text-red-700"
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 font-mono-num">
                      {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-'].map(
                        (keyLabel) => (
                          <button
                            key={keyLabel}
                            type="button"
                            onClick={() => handleVirtualKeypadPress(keyLabel)}
                            className="py-2.5 rounded bg-white hover:bg-blue-50 active:bg-blue-100 border border-slate-300 text-sm font-bold text-slate-900 shadow-2xs"
                          >
                            {keyLabel}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 pt-2">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(optIdx)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-all flex items-center gap-3.5 ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-blue-50 text-slate-950 ring-1 ring-[#1D4ED8]'
                            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#1D4ED8]' : 'border-slate-400'
                          }`}
                        >
                          {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" />}
                        </div>
                        <span className="text-xs font-bold font-mono-num text-slate-500 shrink-0">
                          ({String.fromCharCode(65 + optIdx)})
                        </span>
                        <span className="text-sm font-medium select-text">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {showConceptHint && (
                <div className="p-3.5 rounded-lg border border-amber-300 bg-amber-50/70 text-xs text-slate-800 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-amber-900 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-700" />
                      <span>Concept &amp; Solution Check (Optional Practice Mode)</span>
                    </span>
                    {onOpenInVirtualLab &&
                      (currentQuestion.subject === 'Physics' || currentQuestion.subject === 'Chemistry') && (
                        <button
                          type="button"
                          onClick={() => onOpenInVirtualLab(currentQuestion)}
                          className="px-2.5 py-1 rounded bg-[#0F2942] hover:bg-slate-800 text-white font-semibold text-[11px] flex items-center gap-1"
                        >
                          <FlaskConical className="w-3 h-3" />
                          <span>Open in Virtual Lab</span>
                        </button>
                      )}
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">
                    {currentQuestion.solution || 'Apply fundamental JEE principles and conservation equations.'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* NTA Bottom Action Strip */}
          <div className="px-3 sm:px-5 py-3 bg-slate-100 border-t border-slate-300 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveAndNext}
                className="px-3.5 py-2 rounded text-xs font-bold bg-[#15803D] hover:bg-emerald-800 text-white shadow-xs transition-colors whitespace-nowrap"
              >
                Save &amp; Next
              </button>

              <button
                type="button"
                onClick={handleClearResponse}
                className="px-3.5 py-2 rounded text-xs font-semibold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition-colors whitespace-nowrap"
              >
                Clear Response
              </button>

              <button
                type="button"
                onClick={handleSaveAndMarkForReview}
                className="px-3.5 py-2 rounded text-xs font-bold bg-[#D97706] hover:bg-amber-700 text-white shadow-xs transition-colors whitespace-nowrap"
              >
                Save &amp; Mark for Review
              </button>

              <button
                type="button"
                onClick={handleMarkForReviewAndNext}
                className="px-3.5 py-2 rounded text-xs font-bold bg-[#1D4ED8] hover:bg-blue-800 text-white shadow-xs transition-colors whitespace-nowrap"
              >
                Mark for Review &amp; Next
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentQuestionIndex === 0}
                onClick={() => navigateToQuestion(getPrevVisibleOrLinearIndex(currentQuestionIndex))}
                className="px-3 py-2 rounded text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              <button
                type="button"
                disabled={currentQuestionIndex === questions.length - 1}
                onClick={() => navigateToQuestion(getNextVisibleOrLinearIndex(currentQuestionIndex))}
                className="px-3 py-2 rounded text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </main>

        {/* RIGHT: CANDIDATE INFO + 5-STATE NTA QUESTION PALETTE */}
        <aside className="w-full lg:w-80 bg-[#F1F5F9] border-t lg:border-t-0 lg:border-l border-slate-300 flex flex-col shrink-0 max-h-[34vh] lg:max-h-full">
          {/* Candidate Banner */}
          <div className="px-4 py-2.5 bg-white border-b border-slate-300 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#0F2942] text-white flex items-center justify-center font-bold text-xs shrink-0">
              {candidateName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">{candidateName}</div>
              <div className="text-[11px] text-slate-500">NTA CBT Candidate</div>
            </div>
          </div>

          {/* 5-State NTA Legend */}
          <div className="p-3 bg-white border-b border-slate-300 grid grid-cols-2 gap-2 text-[11px] text-slate-700 shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center font-mono-num font-bold bg-slate-200 text-slate-700 border border-slate-300 rounded-md shrink-0">
                {paletteCounts.not_visited}
              </span>
              <span className="leading-tight">Not Visited</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center font-mono-num font-bold bg-red-600 text-white border border-red-700 rounded-b-lg rounded-t-xs shrink-0">
                {paletteCounts.not_answered}
              </span>
              <span className="leading-tight">Not Answered</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center font-mono-num font-bold bg-emerald-600 text-white border border-emerald-700 rounded-t-lg rounded-b-xs shrink-0">
                {paletteCounts.answered}
              </span>
              <span className="leading-tight">Answered</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center font-mono-num font-bold bg-purple-700 text-white border border-purple-800 rounded-full shrink-0">
                {paletteCounts.marked}
              </span>
              <span className="leading-tight">Marked for Review</span>
            </div>

            <div className="col-span-2 flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center font-mono-num font-bold bg-purple-700 text-white border border-purple-800 rounded-full relative shrink-0">
                {paletteCounts.answered_marked}
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border border-white flex items-center justify-center">
                  <Check className="w-2 h-2 text-white stroke-[3]" />
                </span>
              </span>
              <span className="leading-tight">
                Answered &amp; Marked for Review (Evaluated)
              </span>
            </div>
          </div>

          {/* Palette Grid Header */}
          <div className="px-3 py-2 bg-[#DBEAFE] border-b border-blue-200 text-xs font-bold text-[#1E3A8A] shrink-0">
            Question Palette ({visibleQuestionIndices.length})
          </div>

          {/* Scrollable Numbered Buttons */}
          <div className="flex-1 overflow-y-auto p-3">
            <div className="grid grid-cols-6 lg:grid-cols-5 gap-2">
              {visibleQuestionIndices.map((idx) => {
                const status = getStatus(idx);
                const isCurrent = idx === currentQuestionIndex;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => navigateToQuestion(idx)}
                    className={`h-9 border font-mono-num text-xs font-bold flex items-center justify-center transition-transform ${renderPaletteBadgeClass(
                      status
                    )} ${isCurrent ? 'ring-2 ring-offset-1 ring-blue-600 scale-105' : 'hover:opacity-90'}`}
                  >
                    {idx + 1}
                    {status === 'answered_marked' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border border-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Submit CTA */}
          <div className="p-3 bg-white border-t border-slate-300 shrink-0">
            <button
              type="button"
              onClick={() => setIsSubmitModalOpen(true)}
              className="w-full py-2.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              Submit Test
            </button>
          </div>
        </aside>
      </div>

      {/* QUESTION PAPER OVERVIEW MODAL */}
      {isPaperModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white border border-slate-300 rounded-xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 bg-[#0F2942] text-white flex items-center justify-between">
              <div className="font-bold text-sm">Question Paper Overview ({questions.length} Questions)</div>
              <button
                onClick={() => setIsPaperModalOpen(false)}
                className="p-1 rounded hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {questions.map((q, idx) => (
                <div
                  key={`${q.id}-${idx}`}
                  className="p-3.5 rounded-lg bg-white border border-slate-200 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold font-mono-num text-[#1D4ED8]">
                      Q.{idx + 1} · {q.questionType === 'numerical' ? 'Numerical' : 'MCQ'} ·{' '}
                      {q.chapter}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigateToQuestion(idx);
                        setIsPaperModalOpen(false);
                      }}
                      className="px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-[#1D4ED8] font-bold"
                    >
                      Go to Q.{idx + 1}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line">
                    {q.question}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* INSTRUCTIONS MODAL MID-EXAM */}
      {isInstructionsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white border border-slate-300 rounded-xl w-full max-w-lg p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-bold text-slate-900">NTA Examination Instructions</h3>
              <button
                onClick={() => setIsInstructionsModalOpen(false)}
                className="p-1 rounded hover:bg-slate-100 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <p>
                • <strong>Marking Scheme:</strong> +{marksCorrect} for correct,{' '}
                {marksIncorrect > 0 ? `-${marksIncorrect}` : '0'} for wrong MCQ. Numerical questions:{' '}
                {negativeOnNumerical && marksIncorrect > 0
                  ? `-${marksIncorrect} for wrong.`
                  : 'No negative marking.'}
              </p>
              <p>
                • <strong>Save &amp; Next:</strong> Saves your current answer and moves to the next
                question.
              </p>
              <p>
                • <strong>Save &amp; Mark for Review:</strong> Saves your answer and marks the
                question for review. Answered &amp; Marked questions ARE evaluated.
              </p>
              <p>
                • <strong>Mark for Review &amp; Next:</strong> Flags the question for later review
                and moves forward.
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsInstructionsModalOpen(false)}
                className="px-4 py-2 rounded bg-[#0F2942] text-white text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXIT CONFIRM MODAL (NO window.confirm) */}
      {isExitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white border border-slate-300 rounded-xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Exit Examination?</h3>
                <p className="text-xs text-slate-600">
                  Your current responses will not be scored if you exit without submitting.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsExitModalOpen(false)}
                className="px-4 py-2 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Resume Test
              </button>
              <button
                type="button"
                onClick={onExitTest}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Exit Test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBMIT CONFIRM MODAL */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white border border-slate-300 rounded-xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Exam Summary &amp; Submission</h3>
                <p className="text-xs text-slate-600">
                  Are you sure you want to submit your test for final NTA grading?
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
              <table className="w-full text-left font-mono-num">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2 text-right">Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-3 py-2 text-emerald-700 font-semibold">Answered</td>
                    <td className="px-3 py-2 text-right font-bold">{paletteCounts.answered}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 text-purple-700 font-semibold">
                      Answered &amp; Marked for Review (Evaluated)
                    </td>
                    <td className="px-3 py-2 text-right font-bold">
                      {paletteCounts.answered_marked}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 text-amber-700 font-semibold">
                      Marked for Review (Unanswered)
                    </td>
                    <td className="px-3 py-2 text-right font-bold">{paletteCounts.marked}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 text-red-700 font-semibold">Not Answered</td>
                    <td className="px-3 py-2 text-right font-bold">{paletteCounts.not_answered}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 text-slate-600 font-semibold">Not Visited</td>
                    <td className="px-3 py-2 text-right font-bold">{paletteCounts.not_visited}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="px-4 py-2 rounded border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                No, Back to Exam
              </button>
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-5 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
              >
                Yes, Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
