import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Question, QuestionAttempt, Subject } from '../types';
import { getChaptersForSubject } from '../data/questionBanks';
import { getFullChapterQuestionBank, getTopicsForChapter } from '../data/questionGenerator';
import { classifyQuestionForLab } from '../utils/labIntelligence';
import { evaluateNumericalAnswer as evaluateNumerical } from '../utils/numericalAnswer';
import {
  ClipboardList,
  Sparkles,
  CheckCircle2,
  XCircle,
  FlaskConical,
  Bot,
  RefreshCw,
  ArrowRight,
  Target,
  Flame,
} from 'lucide-react';

const DPP_STORAGE_KEY = 'ninja_way_dpp_v2';
const PCM_SUBJECTS: Subject[] = ['Physics', 'Chemistry', 'Mathematics'];

export type DppSubjectFilter = 'All' | 'Physics' | 'Chemistry' | 'Mathematics';

interface StoredDppState {
  dateKey: string;
  subjectFilter: DppSubjectFilter;
  chapterFilter: string;
  topicFilter: string;
  targetCount: number;
  seedOffset: number;
  questionIds: string[];
  selectedOptions: Record<string, number | null>;
  numericalInputs: Record<string, string>;
  checkedIds: Record<string, boolean>;
  xpAwardedIds: Record<string, boolean>;
}

interface DPPPageProps {
  allQuestions: Question[];
  attempts: QuestionAttempt[];
  onRecordAttempt: (attempt: QuestionAttempt, meta?: { skipXp?: boolean; topic?: string }) => void;
  onEarnXP: (amount: number, reason: string, activityKey?: string) => void;
  onOpenInVirtualLab: (question: Question) => void;
  onAskSensei: (question: Question) => void;
}

export function resolveQuestionTopic(q: Pick<Question, 'section' | 'chapter'>): string {
  if (q.section && q.section.trim()) return q.section.trim();
  const topics = getTopicsForChapter(q.chapter);
  return topics[0] || 'Core Practice';
}

function getTodayDateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let state = hashSeed(seedStr) || 1337;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function prioritizeFresh(pool: Question[], previousIds: Set<string>): Question[] {
  if (previousIds.size === 0) return pool;
  const unseen = pool.filter((q) => !previousIds.has(String(q.id)));
  const seen = pool.filter((q) => previousIds.has(String(q.id)));
  return [...unseen, ...seen];
}

export function buildDppDeck(
  allQuestions: Question[],
  subjectFilter: DppSubjectFilter,
  chapterFilter: string,
  topicFilter: string,
  targetCount: number,
  seedOffset: number,
  dateKey: string,
  previousIds: Set<string> = new Set()
): Question[] {
  const seedStr = `${dateKey}_set_${seedOffset}`;

  if (subjectFilter !== 'All' && chapterFilter !== 'All') {
    const seeded = allQuestions.filter(
      (q) => q.subject === subjectFilter && q.chapter === chapterFilter
    );
    const generated = getFullChapterQuestionBank(
      subjectFilter,
      chapterFilter,
      Math.max(targetCount * 3, 45)
    );
    const mergedMap = new Map<string, Question>();
    [...seeded, ...generated].forEach((q) => {
      const k = String(q.seedId || q.id);
      if (!mergedMap.has(k)) mergedMap.set(k, q);
    });

    let pool = Array.from(mergedMap.values());
    if (topicFilter !== 'All') {
      const topicFiltered = pool.filter((q) => resolveQuestionTopic(q) === topicFilter);
      if (topicFiltered.length > 0) pool = topicFiltered;
    }

    const shuffled = deterministicShuffle(pool, `${seedStr}_${subjectFilter}_${chapterFilter}_${topicFilter}`);
    return prioritizeFresh(shuffled, previousIds).slice(0, targetCount);
  }

  if (subjectFilter !== 'All') {
    const seeded = allQuestions.filter((q) => q.subject === subjectFilter);
    const chapters = getChaptersForSubject(subjectFilter);
    const supplemental: Question[] = [];
    const startIdx = chapters.length > 0 ? (seedOffset * 4) % chapters.length : 0;
    const chapterSampleCount = Math.min(chapters.length, Math.max(6, targetCount));

    for (let i = 0; i < chapterSampleCount; i++) {
      const ch = chapters[(startIdx + i) % chapters.length];
      if (!ch) continue;
      const bank = deterministicShuffle(
        getFullChapterQuestionBank(subjectFilter, ch, 12),
        `${seedStr}_ch_${ch}`
      );
      supplemental.push(...bank.slice(0, 3));
    }

    const mergedMap = new Map<string, Question>();
    [...seeded, ...supplemental].forEach((q) => {
      const k = String(q.seedId || q.id);
      if (!mergedMap.has(k)) mergedMap.set(k, q);
    });

    const shuffled = deterministicShuffle(
      Array.from(mergedMap.values()),
      `${seedStr}_${subjectFilter}`
    );
    return prioritizeFresh(shuffled, previousIds).slice(0, targetCount);
  }

  // Mixed PCM: rotate across ALL chapters of Physics, Chemistry, and Mathematics
  const perSubject = Math.ceil(targetCount / PCM_SUBJECTS.length);
  const combined: Question[] = [];

  PCM_SUBJECTS.forEach((sub, subIdx) => {
    const seeded = allQuestions.filter((q) => q.subject === sub);
    const chapters = getChaptersForSubject(sub);
    const chapterPool: Question[] = [];

    if (chapters.length > 0) {
      const rotStart = (seedOffset * 3 + subIdx * 2) % chapters.length;
      const numChapters = Math.min(chapters.length, Math.max(perSubject + 2, 6));
      for (let i = 0; i < numChapters; i++) {
        const ch = chapters[(rotStart + i) % chapters.length];
        const gen = deterministicShuffle(
          getFullChapterQuestionBank(sub, ch, 10),
          `${seedStr}_pcm_ch_${sub}_${ch}`
        );
        chapterPool.push(...gen.slice(0, 2));
      }
    }

    const mergedMap = new Map<string, Question>();
    [...seeded, ...chapterPool].forEach((q) => {
      const k = String(q.seedId || q.id);
      if (!mergedMap.has(k)) mergedMap.set(k, q);
    });

    const shuffledSub = deterministicShuffle(
      Array.from(mergedMap.values()),
      `${seedStr}_pcm_${sub}`
    );
    const orderedSub = prioritizeFresh(shuffledSub, previousIds);
    combined.push(...orderedSub.slice(0, perSubject));
  });

  // Interleave Physics -> Chemistry -> Mathematics cleanly
  const interleaved: Question[] = [];
  for (let i = 0; i < perSubject; i++) {
    for (let s = 0; s < PCM_SUBJECTS.length; s++) {
      const subItems = combined.filter((q) => q.subject === PCM_SUBJECTS[s]);
      if (subItems[i]) interleaved.push(subItems[i]);
    }
  }
  return interleaved.slice(0, targetCount);
}

export const DPPPage: React.FC<DPPPageProps> = ({
  allQuestions,
  attempts,
  onRecordAttempt,
  onEarnXP,
  onOpenInVirtualLab,
  onAskSensei,
}) => {
  const todayKey = getTodayDateKey();

  const [subjectFilter, setSubjectFilter] = useState<DppSubjectFilter>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.subjectFilter) return parsed.subjectFilter;
      }
    } catch (_) {}
    return 'All';
  });

  const [chapterFilter, setChapterFilter] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.chapterFilter) return parsed.chapterFilter;
      }
    } catch (_) {}
    return 'All';
  });

  const [topicFilter, setTopicFilter] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.topicFilter) return parsed.topicFilter;
      }
    } catch (_) {}
    return 'All';
  });

  const [targetCount, setTargetCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.targetCount) return parsed.targetCount;
      }
    } catch (_) {}
    return 10;
  });

  const [seedOffset, setSeedOffset] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && typeof parsed.seedOffset === 'number') {
          return parsed.seedOffset;
        }
      }
    } catch (_) {}
    return 0;
  });

  const [selectedOptions, setSelectedOptions] = useState<Record<string, number | null>>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.selectedOptions) return parsed.selectedOptions;
      }
    } catch (_) {}
    return {};
  });

  const [numericalInputs, setNumericalInputs] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.numericalInputs) return parsed.numericalInputs;
      }
    } catch (_) {}
    return {};
  });

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.checkedIds) return parsed.checkedIds;
      }
    } catch (_) {}
    return {};
  });

  const [xpAwardedIds, setXpAwardedIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(DPP_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDppState;
        if (parsed.dateKey === todayKey && parsed.xpAwardedIds) return parsed.xpAwardedIds;
      }
    } catch (_) {}
    return {};
  });

  const previousDeckIdsRef = useRef<Set<string>>(new Set());

  const availableChapters = useMemo(() => {
    if (subjectFilter === 'All') return [];
    return getChaptersForSubject(subjectFilter);
  }, [subjectFilter]);

  const availableTopics = useMemo(() => {
    if (subjectFilter === 'All' || chapterFilter === 'All') return [];
    return getTopicsForChapter(chapterFilter);
  }, [subjectFilter, chapterFilter]);

  const deck = useMemo(() => {
    return buildDppDeck(
      allQuestions,
      subjectFilter,
      chapterFilter,
      topicFilter,
      targetCount,
      seedOffset,
      todayKey,
      previousDeckIdsRef.current
    );
  }, [allQuestions, subjectFilter, chapterFilter, topicFilter, targetCount, seedOffset, todayKey]);

  const deckTopicSummary = useMemo(() => {
    const uniqueTopics = Array.from(new Set(deck.map((q) => resolveQuestionTopic(q))));
    if (uniqueTopics.length === 0) return 'No topics loaded';
    if (uniqueTopics.length <= 2) return uniqueTopics.join(' · ');
    return `${uniqueTopics.slice(0, 2).join(' · ')} + ${uniqueTopics.length - 2} more topics`;
  }, [deck]);

  // Persist DPP progress
  useEffect(() => {
    const state: StoredDppState = {
      dateKey: todayKey,
      subjectFilter,
      chapterFilter,
      topicFilter,
      targetCount,
      seedOffset,
      questionIds: deck.map((q) => String(q.id)),
      selectedOptions,
      numericalInputs,
      checkedIds,
      xpAwardedIds,
    };
    try {
      localStorage.setItem(DPP_STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }, [
    todayKey,
    subjectFilter,
    chapterFilter,
    topicFilter,
    targetCount,
    seedOffset,
    deck,
    selectedOptions,
    numericalInputs,
    checkedIds,
    xpAwardedIds,
  ]);

  const solvedInDeckCount = useMemo(
    () => deck.filter((q) => checkedIds[String(q.id)]).length,
    [deck, checkedIds]
  );

  const correctInDeckCount = useMemo(() => {
    return deck.filter((q) => {
      const key = String(q.id);
      if (!checkedIds[key]) return false;
      if (q.isUngraded) return true;
      if (q.questionType === 'numerical') {
        return evaluateNumerical(numericalInputs[key] || '', q.numericalAnswer);
      }
      return q.correctAnswer !== null && selectedOptions[key] === q.correctAnswer;
    }).length;
  }, [deck, checkedIds, numericalInputs, selectedOptions]);

  const todayAttemptCount = useMemo(() => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    return attempts.filter((a) => a.timestamp >= startOfDay.getTime()).length;
  }, [attempts]);

  const handleApplyPreset = (
    sub: DppSubjectFilter,
    ch: string = 'All',
    count: number = 10,
    bumpSeed = true
  ) => {
    previousDeckIdsRef.current = new Set(deck.map((q) => String(q.id)));
    setSubjectFilter(sub);
    setChapterFilter(ch);
    setTopicFilter('All');
    setTargetCount(count);
    if (bumpSeed) {
      setSeedOffset((prev) => prev + 1);
    }
    setCheckedIds({});
    setSelectedOptions({});
    setNumericalInputs({});
  };

  const handleGenerateFreshDpp = () => {
    previousDeckIdsRef.current = new Set(deck.map((q) => String(q.id)));
    setSeedOffset((prev) => prev + 1);
    setCheckedIds({});
    setSelectedOptions({});
    setNumericalInputs({});
  };

  const handleCheckDppQuestion = (q: Question) => {
    const key = String(q.id);
    if (checkedIds[key]) return;

    const isNumerical = q.questionType === 'numerical';
    const isCorrect = q.isUngraded
      ? true
      : isNumerical
      ? evaluateNumerical(numericalInputs[key] || '', q.numericalAnswer)
      : q.correctAnswer !== null && selectedOptions[key] === q.correctAnswer;

    setCheckedIds((prev) => ({ ...prev, [key]: true }));

    onRecordAttempt(
      {
        questionId: q.id,
        selectedOption: isNumerical ? null : selectedOptions[key] ?? null,
        isCorrect,
        timestamp: Date.now(),
        timeTakenSeconds: 50,
        subject: q.subject,
        chapter: q.chapter,
      },
      { skipXp: true, topic: resolveQuestionTopic(q) }
    );

    if (isCorrect && !xpAwardedIds[key]) {
      setXpAwardedIds((prev) => ({ ...prev, [key]: true }));
      onEarnXP(25, `Daily DPP Solved: ${q.chapter}`, `dpp:${todayKey}:${key}`);
    }
  };

  const deckAccuracy =
    solvedInDeckCount > 0 ? Math.round((correctInDeckCount / solvedInDeckCount) * 100) : 0;

  return (
    <div className="space-y-6 pb-24 md:pb-10 max-w-5xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* 1. Header Banner */}
      <div
        data-tour="dpp-sheet-header"
        className="p-5 md:p-6 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-orange-400 font-semibold">
            <ClipboardList className="w-4 h-4 text-orange-500" />
            <span>Daily Practice Problems (DPP)</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono-num text-slate-300">{todayKey}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-emerald-400">NTA Rationalized Syllabus</span>
          </div>
          <h1 className="text-xl md:text-2xl font-black font-ninja text-white mt-1">
            Shinobi Daily Problem Sheet
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Target daily PCM speed &amp; accuracy. Verify Physics or Chemistry questions directly in the Virtual Lab or ask Kakashi Sensei step-by-step.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="p-3 rounded-xl bg-[#141624] border border-slate-800 text-right">
            <div className="text-[11px] text-slate-400">Sheet Progress</div>
            <div className="text-lg font-black font-mono-num text-white">
              {solvedInDeckCount}/{deck.length}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#141624] border border-emerald-900/40 text-right">
            <div className="text-[11px] text-emerald-400">Accuracy</div>
            <div className="text-lg font-black font-mono-num text-emerald-400">
              {deckAccuracy}%
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#141624] border border-orange-900/40 text-right hidden sm:block">
            <div className="text-[11px] text-orange-400">Solved Today</div>
            <div className="text-lg font-black font-mono-num text-orange-400">
              {todayAttemptCount} Qs
            </div>
          </div>
        </div>
      </div>

      {/* 2. Quick Presets & Custom NTA Generator */}
      <div className="p-4 md:p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
            <Target className="w-4 h-4 text-orange-500" />
            <span>Configure Today&apos;s DPP Sheet</span>
            <span className="font-mono-num text-cyan-400">· Set #{seedOffset + 1}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleApplyPreset('All', 'All', 10, true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap ${
                subjectFilter === 'All'
                  ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                  : 'bg-[#141624] border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              Mixed PCM Sprint
            </button>
            <button
              type="button"
              onClick={() => handleApplyPreset('Physics', 'Units and Dimensions', 10, true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap ${
                subjectFilter === 'Physics' && chapterFilter === 'Units and Dimensions'
                  ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                  : 'bg-[#141624] border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              Units &amp; Dimensions Drill (120 PYQs)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          {/* Subject Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Subject Scope
            </label>
            <select
              value={subjectFilter}
              onChange={(e) => {
                const nextSub = e.target.value as DppSubjectFilter;
                setSubjectFilter(nextSub);
                setChapterFilter('All');
                setTopicFilter('All');
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-orange-500"
            >
              <option value="All">All PCM (Physics + Chem + Math)</option>
              <option value="Physics">Physics (20 NTA Units)</option>
              <option value="Chemistry">Chemistry (21 NTA Units)</option>
              <option value="Mathematics">Mathematics (17 NTA Units)</option>
            </select>
          </div>

          {/* NTA Chapter Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              NTA Chapter Focus
            </label>
            <select
              value={chapterFilter}
              disabled={subjectFilter === 'All'}
              onChange={(e) => {
                setChapterFilter(e.target.value);
                setTopicFilter('All');
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-orange-500 disabled:opacity-50"
            >
              <option value="All">
                {subjectFilter === 'All' ? 'Balanced Across All Chapters' : `All ${subjectFilter} Chapters`}
              </option>
              {availableChapters.map((ch) => (
                <option key={ch} value={ch}>
                  {ch}
                </option>
              ))}
            </select>
          </div>

          {/* Topic Focus Filter */}
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Topic Focus
            </label>
            <select
              value={topicFilter}
              disabled={chapterFilter === 'All' || availableTopics.length === 0}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-orange-500 disabled:opacity-50"
            >
              <option value="All">
                {chapterFilter === 'All' ? 'Rotating Chapter Topics' : `All Topics (${availableTopics.length})`}
              </option>
              {availableTopics.map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
          </div>

          {/* Target Question Count */}
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Problem Count
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0B0C12] border border-slate-700 rounded-xl">
              {[5, 10, 15].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setTargetCount(cnt)}
                  className={`py-1.5 rounded-lg text-xs font-mono-num font-bold transition-all ${
                    targetCount === cnt
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cnt} Qs
                </button>
              ))}
            </div>
          </div>

          {/* Generate Fresh Set Button */}
          <button
            type="button"
            onClick={handleGenerateFreshDpp}
            className="w-full px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95 transition-all flex items-center justify-center gap-2 min-h-[42px] whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Generate New DPP Set</span>
          </button>
        </div>

        {/* Active Subject / Chapter / Topic Summary */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 pt-2 border-t border-slate-800/70">
          <span className="font-bold text-orange-400">Active Sheet Scope:</span>
          <span>{subjectFilter === 'All' ? 'Mixed PCM (Physics, Chemistry, Mathematics)' : subjectFilter}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>{chapterFilter === 'All' ? 'All NTA Chapters' : chapterFilter}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-cyan-300 font-semibold">
            Topics: {topicFilter !== 'All' ? topicFilter : deckTopicSummary}
          </span>
        </div>
      </div>

      {/* 3. Interactive DPP Question Cards */}
      <div className="space-y-5">
        {deck.map((q, index) => {
          const key = String(q.id);
          const isChecked = !!checkedIds[key];
          const selectedOpt = selectedOptions[key] ?? null;
          const numInput = numericalInputs[key] ?? '';
          const isNumerical = q.questionType === 'numerical';
          const isCorrect = isChecked
            ? q.isUngraded
              ? true
              : isNumerical
              ? evaluateNumerical(numInput, q.numericalAnswer)
              : q.correctAnswer !== null && selectedOpt === q.correctAnswer
            : false;

          const topicLabel = resolveQuestionTopic(q);
          const showLabCheck = q.subject === 'Physics' || q.subject === 'Chemistry';
          const labVerdict = showLabCheck ? classifyQuestionForLab(q).status : 'NOT SUITABLE FOR LAB';
          const canShowLabButton = labVerdict !== 'NOT SUITABLE FOR LAB';

          return (
            <div
              key={`${key}_${seedOffset}`}
              className={`p-5 md:p-6 bg-[#10121A] border rounded-2xl space-y-4 transition-all ${
                isChecked
                  ? isCorrect
                    ? 'border-emerald-600/50'
                    : 'border-red-600/50'
                  : 'border-slate-800'
              }`}
            >
              {/* Card Metadata Header: Subject · Chapter · Topic */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-800/80 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-num font-bold text-orange-400">
                    DPP #{index + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-slate-200">{q.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">{q.chapter}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-orange-300">Topic: {topicLabel}</span>
                  {(q.year || q.shift) && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num text-slate-400">
                        JEE Main {q.year}
                        {q.shift ? ` (${q.shift})` : ''}
                      </span>
                    </>
                  )}
                </div>

                {isChecked && (
                  <span
                    className={`inline-flex items-center gap-1 font-bold text-xs ${
                      isCorrect ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Correct (+25 XP)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Review Solution</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {/* Problem Prompt */}
              <div className="text-sm md:text-base font-semibold text-slate-100 leading-relaxed whitespace-pre-line">
                {q.question}
              </div>

              {/* Optional diagram */}
              {q.image && (
                <div className="p-4 bg-white rounded-xl border border-slate-700 max-w-lg">
                  <img
                    src={q.image}
                    alt={q.imageName || 'Question Diagram'}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-56 object-contain rounded"
                  />
                </div>
              )}

              {/* Options or Numerical Box */}
              {isNumerical ? (
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <input
                    type="text"
                    inputMode="decimal"
                    disabled={isChecked}
                    value={numInput}
                    onChange={(e) =>
                      setNumericalInputs((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isChecked && numInput.trim().length > 0) {
                        e.preventDefault();
                        handleCheckDppQuestion(q);
                      }
                    }}
                    placeholder="Enter numerical answer..."
                    className="w-full sm:max-w-xs px-4 py-2.5 rounded-xl border border-slate-700 bg-[#131522] text-sm font-mono-num font-bold text-white focus:outline-none focus:border-orange-500 disabled:opacity-75"
                  />
                  {isChecked && (
                    <span className="text-xs font-mono-num font-bold text-emerald-400">
                      Official Answer: {q.numericalAnswer}
                    </span>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    const isAnswer = q.correctAnswer === optIdx;

                    let cardStyle = 'border-slate-800 bg-[#131522] text-slate-300';
                    let badgeStyle = 'bg-slate-800 text-slate-400';

                    if (isChecked) {
                      if (q.isUngraded && isSelected) {
                        cardStyle = 'border-emerald-500/80 bg-emerald-950/20 text-emerald-200';
                        badgeStyle = 'bg-emerald-500 text-white';
                      } else if (isAnswer) {
                        cardStyle = 'border-emerald-500/80 bg-emerald-950/20 text-emerald-200';
                        badgeStyle = 'bg-emerald-500 text-white';
                      } else if (isSelected && !isAnswer) {
                        cardStyle = 'border-red-500/80 bg-red-950/20 text-red-200';
                        badgeStyle = 'bg-red-500 text-white';
                      }
                    } else if (isSelected) {
                      cardStyle = 'border-orange-500 bg-orange-950/20 text-white';
                      badgeStyle = 'bg-orange-500 text-white';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isChecked}
                        onClick={() =>
                          setSelectedOptions((prev) => ({ ...prev, [key]: optIdx }))
                        }
                        className={`text-left p-3 rounded-xl border transition-all flex items-center gap-3 min-h-[46px] ${cardStyle} ${
                          !isChecked ? 'hover:border-slate-700 cursor-pointer' : ''
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold font-mono-num shrink-0 ${badgeStyle}`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="text-xs md:text-sm font-medium leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Bottom Action Bar: Smart Lab Button + Ask Sensei + Check Answer */}
              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  {canShowLabButton && (
                    <button
                      type="button"
                      onClick={() => onOpenInVirtualLab(q)}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#141624] hover:bg-cyan-950/50 text-cyan-300 border border-cyan-600/50 hover:border-cyan-400 transition-all flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <FlaskConical className="w-3.5 h-3.5" />
                      <span>
                        {labVerdict === 'LAB AVAILABLE' ? 'CHECK IN LAB' : 'CONCEPT VISUAL'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onAskSensei(q)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#141624] hover:bg-purple-950/50 text-purple-300 border border-purple-500/50 hover:border-purple-400 transition-all flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask Sensei</span>
                  </button>
                </div>

                {!isChecked && (
                  <button
                    type="button"
                    onClick={() => handleCheckDppQuestion(q)}
                    disabled={isNumerical ? numInput.trim().length === 0 : selectedOpt === null}
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/25 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap"
                  >
                    Check Answer
                  </button>
                )}
              </div>

              {/* Solution Breakdown */}
              {isChecked && (
                <div className="p-4 bg-[#141624] border border-slate-800 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider text-orange-400">
                      Official Answer &amp; Solution
                    </span>
                    <span className="font-mono-num font-bold text-emerald-400">
                      {isNumerical
                        ? `Key: ${q.numericalAnswer}`
                        : `Option ${String.fromCharCode(65 + Number(q.correctAnswer))}`}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                    {q.solution || 'Apply fundamental NTA concepts and dimensional verification.'}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Motivational Completion Strip */}
      {deck.length > 0 && solvedInDeckCount === deck.length && (
        <div className="p-5 bg-gradient-to-r from-emerald-950/35 to-[#10121A] border border-emerald-500/40 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold font-ninja text-white">
                DPP Sheet Completed ({correctInDeckCount}/{deck.length} Correct)
              </div>
              <p className="text-xs text-slate-400">
                Accuracy {deckAccuracy}%. Generate another mixed PCM sprint or focus on your next NTA chapter.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleGenerateFreshDpp}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition-colors flex items-center gap-1.5 whitespace-nowrap self-end sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next DPP Set</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

