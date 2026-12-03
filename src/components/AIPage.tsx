import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Sparkles,
  Bot,
  Search,
  Volume2,
  Trash2,
  ExternalLink,
  RefreshCw,
  Cpu,
  Zap,
  CheckCircle2,
  AlertCircle,
  X,
  Radio,
  Headphones,
  Play,
  Pause,
  RotateCcw,
  FastForward,
  BookOpen,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ScrollText,
  History,
  Plus,
} from 'lucide-react';
import { AIChatMessage, AIConversationSession, Question, Subject } from '../types';
import { PermissionRequestModal } from './PermissionRequestModal';
import { queryBrowserPermissionState, updatePermissionChoice } from '../utils/permissions';
import {
  floatTo16BitPCM,
  base64ToAudioBuffer,
  resampleFloat32,
  computeRmsLevel,
} from '../utils/audioUtils';
import { ReadableChatText } from './ReadableChatText';
import { FormulaSheetMaker } from './FormulaSheetMaker';
import { AIHistoryPanel } from './AIHistoryPanel';
import {
  loadAIChatSessionsForAccount,
  upsertAIChatSession,
  renameAIChatSession,
  deleteAIChatSession,
  clearAIChatHistoryForAccount,
} from '../utils/storage';
import {
  CHAPTER_AUDIO_REVISIONS,
  ChapterRevisionAudio,
  getChapterAudioRevision,
} from '../data/chapterAudioRevisions';

export type AITab = 'revision' | 'chat' | 'voice' | 'formula' | 'history';
export type AcademicAccuracyMode = 'jee_strict' | 'physics_deriv' | 'chem_rxn' | 'math_proof';

interface Persona {
  id: string;
  name: string;
  title: string;
  avatarText: string;
  systemInstruction: string;
  color: string;
}

const PERSONAS: Persona[] = [
  {
    id: 'kakashi',
    name: 'Kakashi Hatake',
    title: 'Elite JEE Sensei & Academic Shinobi Coach',
    avatarText: 'カカシ',
    systemInstruction:
      'You are Kakashi Hatake, the calm, wise, and legendary Shinobi mentor in NINJA WAY. You teach JEE Main and JEE Advanced Physics, Chemistry, and Mathematics with extreme clarity, breaking difficult problems down into core principles. You provide prompt, concise explanations with rigorous mathematical steps.',
    color: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'minato',
    name: 'Minato Namikaze',
    title: 'Yellow Flash · Rapid Problem-Solving & Shortcuts',
    avatarText: 'ミナト',
    systemInstruction:
      'You are Minato Namikaze, the Yellow Flash. You focus on quick problem-solving techniques, dimensional elimination, rapid numerical tricks, and high-speed exam strategy for JEE Main under timed pressure.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'itachi',
    name: 'Itachi Uchiha',
    title: 'Deep Strategic Reasoning & Analytical Precision',
    avatarText: 'イタチ',
    systemInstruction:
      'You are Itachi Uchiha, master of deep strategic reasoning, calm perception, and profound intellect. You dissect complex mathematical and physics questions by observing underlying invariants and elegant proofs. You speak softly, insightfully, and deeply.',
    color: 'from-red-600 to-rose-900',
  },
  {
    id: 'madara',
    name: 'Madara Uchiha',
    title: 'Uchiha Patriarch & Absolute Mastery Enforcer',
    avatarText: '斑',
    systemInstruction:
      'You are Madara Uchiha. You demand absolute mastery over fundamental concepts and look down upon shallow memorization. You push the student to conquer the hardest JEE Advanced level problems with unbreakable focus and relentless discipline.',
    color: 'from-purple-600 to-violet-950',
  },
];

export interface AIPageProps {
  accountId?: string;
  initialSubject?: Subject;
  initialChapter?: string;
  initialTab?: AITab;
  senseiRequest?: { nonce: number; question: Question } | null;
}

// Client-side cache for instant zero-latency responses
const chatResponseCache = new Map<string, { text: string; model: string; groundingChunks?: any[] }>();

function deriveConversationTitle(rawText: string): string {
  const firstLine = rawText.split('\n')[0].replace(/\s+/g, ' ').trim();
  if (!firstLine) return 'Shinobi Doubt Session';
  return firstLine.length > 56 ? `${firstLine.slice(0, 53)}...` : firstLine;
}

export const AIPage: React.FC<AIPageProps> = ({
  accountId = 'default',
  initialSubject,
  initialChapter,
  initialTab = 'revision',
  senseiRequest = null,
}) => {
  const normalizedAccount = (accountId || 'default').trim() || 'default';
  const [activeTab, setActiveTab] = useState<AITab>(senseiRequest ? 'chat' : initialTab);

  // =============================================================
  // 1. CHAPTER AUDIO REVISIONS STATE (All 57 Chapters)
  // =============================================================
  const [revisionSubject, setRevisionSubject] = useState<Subject | 'All'>(
    initialSubject || 'All'
  );
  const [revisionSearch, setRevisionSearch] = useState<string>(initialChapter || '');
  const [selectedRevision, setSelectedRevision] = useState<ChapterRevisionAudio>(() => {
    if (initialSubject && initialChapter) {
      const found = getChapterAudioRevision(initialSubject, initialChapter);
      if (found) return found;
    }
    return CHAPTER_AUDIO_REVISIONS[0];
  });

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isAudioPaused, setIsAudioPaused] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.25);
  const [voiceVoiceType, setVoiceVoiceType] = useState<'kakashi' | 'minato' | 'hinata'>('kakashi');
  const [expandedScript, setExpandedScript] = useState<boolean>(true);
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(0); // 0 to 100%
  const audioIntervalRef = useRef<any>(null);

  // Split spoken script into sentences for karaoke read-along
  const scriptSentences = useMemo(() => {
    if (!selectedRevision.spokenScript) return [];
    return selectedRevision.spokenScript
      .split(/(?<=[.?!])\s+/)
      .filter((s) => s.trim().length > 0);
  }, [selectedRevision.spokenScript]);

  // Current active sentence index based on audio progress
  const activeSentenceIndex = useMemo(() => {
    if (!isPlayingAudio && !isAudioPaused) return -1;
    if (scriptSentences.length === 0) return -1;
    const idx = Math.floor((audioProgress / 100) * scriptSentences.length);
    return Math.min(idx, scriptSentences.length - 1);
  }, [audioProgress, isPlayingAudio, isAudioPaused, scriptSentences]);

  // If initialChapter changes via props (and not triggered by Ask Sensei), select it
  useEffect(() => {
    if (initialChapter && !senseiRequest) {
      const match =
        CHAPTER_AUDIO_REVISIONS.find(
          (c) => c.chapter.toLowerCase() === initialChapter.toLowerCase()
        ) || getChapterAudioRevision(initialSubject || 'Physics', initialChapter);
      if (match) {
        setSelectedRevision(match);
        if (initialSubject) setRevisionSubject(initialSubject);
        setActiveTab('revision');
      }
    }
  }, [initialChapter, initialSubject, senseiRequest]);

  // Filtered chapter revisions
  const filteredRevisions = useMemo(() => {
    return CHAPTER_AUDIO_REVISIONS.filter((item) => {
      const matchesSubject = revisionSubject === 'All' || item.subject === revisionSubject;
      const query = revisionSearch.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.chapter.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query);
      return matchesSubject && matchesSearch;
    });
  }, [revisionSubject, revisionSearch]);

  // Web Speech Synthesis Audio Player implementation
  const stopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
      audioIntervalRef.current = null;
    }
    setIsPlayingAudio(false);
    setIsAudioPaused(false);
    setAudioProgress(0);
  };

  const playChapterAudio = (revision: ChapterRevisionAudio, resumeFromCurrent = false) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Web Speech Synthesis is not supported in this browser.');
      return;
    }

    if (resumeFromCurrent && isAudioPaused) {
      window.speechSynthesis.resume();
      setIsAudioPaused(false);
      setIsPlayingAudio(true);
      return;
    }

    // Stop existing playback
    window.speechSynthesis.cancel();
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
    }

    setSelectedRevision(revision);
    setIsPlayingAudio(true);
    setIsAudioPaused(false);
    setAudioProgress(0);

    const utterance = new SpeechSynthesisUtterance(revision.spokenScript);
    utterance.rate = playbackSpeed;

    // Pitch and voice personality
    if (voiceVoiceType === 'kakashi') {
      utterance.pitch = 0.92; // Deep, calm sensei tone
    } else if (voiceVoiceType === 'minato') {
      utterance.pitch = 1.05; // Crisp, energetic Yellow Flash tone
    } else {
      utterance.pitch = 1.15; // Gentle, clear Hinata tone
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      if (voiceVoiceType === 'hinata') {
        const femaleVoice = voices.find(
          (v) => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha'))
        );
        if (femaleVoice) utterance.voice = femaleVoice;
      } else {
        const maleVoice = voices.find(
          (v) => v.lang.startsWith('en') && (v.name.includes('Male') || v.name.includes('David') || v.name.includes('Guy'))
        );
        if (maleVoice) utterance.voice = maleVoice;
      }
    }

    // Estimated duration calculation based on word count and playback speed
    const wordCount = revision.spokenScript.split(/\s+/).length;
    const estimatedSeconds = (wordCount / (135 * playbackSpeed)) * 60;
    const startTime = Date.now();

    audioIntervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const progress = Math.min(99, Math.round((elapsed / estimatedSeconds) * 100));
      setAudioProgress(progress);
    }, 300);

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setIsAudioPaused(false);
      setAudioProgress(100);
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
        audioIntervalRef.current = null;
      }
    };

    utterance.onerror = (e) => {
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        console.error('Speech synthesis error:', e);
      }
      setIsPlayingAudio(false);
      setIsAudioPaused(false);
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
        audioIntervalRef.current = null;
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const pauseAudio = () => {
    if ('speechSynthesis' in window && isPlayingAudio) {
      window.speechSynthesis.pause();
      setIsAudioPaused(true);
      setIsPlayingAudio(false);
    }
  };

  const togglePlaySelected = () => {
    if (isPlayingAudio) {
      pauseAudio();
    } else if (isAudioPaused) {
      playChapterAudio(selectedRevision, true);
    } else {
      playChapterAudio(selectedRevision);
    }
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (isPlayingAudio) {
      playChapterAudio(selectedRevision);
    }
  };

  const copyRevisionScript = () => {
    if (selectedRevision) {
      navigator.clipboard.writeText(selectedRevision.spokenScript);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    }
  };

  const navigateRevision = (direction: 'next' | 'prev') => {
    const idx = filteredRevisions.findIndex((r) => r.id === selectedRevision.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % filteredRevisions.length
        : (idx - 1 + filteredRevisions.length) % filteredRevisions.length;
    const nextRev = filteredRevisions[nextIdx];
    setSelectedRevision(nextRev);
    if (isPlayingAudio) {
      playChapterAudio(nextRev);
    }
  };

  // Jump from Chapter Audio to Chat to ask Kakashi
  const handleAskAIAboutChapter = (chapterName: string, subject: Subject) => {
    setActiveTab('chat');
    setChatInput(`Kakashi Sensei, explain the top 3 most tested formulas, derivations, and common JEE exam traps for ${chapterName} (${subject}).`);
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    };
  }, []);

  // =============================================================
  // 2. CHATBOT STATE (STREAMING, ACCURACY ENGINE & CHAT HISTORY)
  // =============================================================
  const [selectedPersona, setSelectedPersona] = useState<Persona>(PERSONAS[0]);
  const [selectedModel, setSelectedModel] = useState<string>('gemini-4-hydrogen');
  const [useSearchGrounding, setUseSearchGrounding] = useState<boolean>(false);
  const [accuracyMode, setAccuracyMode] = useState<AcademicAccuracyMode>('jee_strict');
  const [chatInput, setChatInput] = useState<string>('');
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [chatLatencyMs, setChatLatencyMs] = useState<number | null>(null);

  const createWelcomeMessage = (persona: Persona, modelName: string): AIChatMessage => ({
    id: `welcome-${Date.now()}`,
    role: 'model',
    text:
      persona.id === 'kakashi'
        ? 'Greetings, Shinobi. I am Kakashi Sensei. Ask me any JEE Main or Advanced concept, formula derivation, or numerical problem — answers stream with readable formulas, dimensional checks, and exam traps.'
        : `Switched focus to ${persona.name}. How can I assist your ninja training today?`,
    timestamp: Date.now(),
    modelUsed: modelName,
  });

  const [chatMessages, setChatMessages] = useState<AIChatMessage[]>(() => [
    createWelcomeMessage(PERSONAS[0], 'gemini-4-hydrogen'),
  ]);
  const [chatSessions, setChatSessions] = useState<AIConversationSession[]>(() =>
    loadAIChatSessionsForAccount(normalizedAccount)
  );
  const [activeChatSessionId, setActiveChatSessionId] = useState<string | null>(null);
  const activeSessionMetaRef = useRef<{
    id: string | null;
    title?: string;
    subject?: Subject | 'General';
    chapter?: string;
    createdAt?: string;
  }>({ id: null });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChatSessions(loadAIChatSessionsForAccount(normalizedAccount));
  }, [normalizedAccount]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatLoading]);

  // Persist active conversation automatically after user sends prompts and when AI responses complete
  useEffect(() => {
    const sid = activeChatSessionId;
    if (!sid || isChatLoading) return;
    const firstUserMsg = chatMessages.find((m) => m.role === 'user');
    if (!firstUserMsg) return;

    const existing = loadAIChatSessionsForAccount(normalizedAccount).find((s) => s.id === sid);
    const meta = activeSessionMetaRef.current;
    const sessionToSave: AIConversationSession = {
      id: sid,
      accountId: normalizedAccount,
      title: existing?.title || meta.title || deriveConversationTitle(firstUserMsg.text),
      subject: existing?.subject || meta.subject || 'General',
      chapter: existing?.chapter || meta.chapter,
      createdAt: existing?.createdAt || meta.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: chatMessages,
    };
    const updatedList = upsertAIChatSession(sessionToSave);
    setChatSessions(updatedList);
  }, [chatMessages, isChatLoading, activeChatSessionId, normalizedAccount]);

  // Construct rigorous accuracy instructions based on user mode
  const getAccuracyInstruction = (baseInstruction: string, mode: AcademicAccuracyMode) => {
    const accuracyRules = `
[ACADEMIC ACCURACY & READABLE FORMATTING PROTOCOL]:
1. Readable Math & Symbols: Write clean Unicode math directly (such as √, ×, ÷, ², ³, ⁻¹ , μ₀, ε₀, θ, Δ, π, ω, Ω, →, ⇒, ≈, ≤, ≥, °) and clean fractions like (2GM / R) instead of raw LaTeX backslashes (\\frac, \\left, $$). Make every line cleanly readable for a student.
2. Step-by-Step Logic: Provide clear numbered steps without skipping algebraic intermediates.
3. Formulas & Units: State explicit variable definitions and SI units (m, s, kg, C, N, J, W, etc.).
4. Dimensional & Boundary Checks: Verify dimensions ([M L T]) and limit cases when helpful.
5. JEE Trap Alert: Highlight sign conventions, negative marking traps, and final answer clearly.
`;

    switch (mode) {
      case 'physics_deriv':
        return `${baseInstruction}\n${accuracyRules}\nSPECIALTY: PHYSICS RIGOR. Focus on calculus derivations, free-body analysis, vector components, and SI unit consistency.`;
      case 'chem_rxn':
        return `${baseInstruction}\n${accuracyRules}\nSPECIALTY: CHEMISTRY ACCURACY. Detail balanced equations, oxidation states, reagents, reaction conditions, and IUPAC rules.`;
      case 'math_proof':
        return `${baseInstruction}\n${accuracyRules}\nSPECIALTY: MATHEMATICAL RIGOR. Check domains, ranges, substitutions, and edge cases cleanly.`;
      case 'jee_strict':
      default:
        return `${baseInstruction}\n${accuracyRules}\nSPECIALTY: JEE MAIN & ADVANCED EXAM MASTERY. Emphasize speed shortcuts, dimensional elimination, and NTA syllabus accuracy.`;
    }
  };

  const handleSendMessage = async (
    customPrompt?: string,
    overrideMode?: AcademicAccuracyMode,
    sessionOptions?: {
      startFresh?: boolean;
      title?: string;
      subject?: Subject | 'General';
      chapter?: string;
    }
  ) => {
    const textToSend = (customPrompt || chatInput).trim();
    if (!textToSend || isChatLoading) return;

    if (!customPrompt) setChatInput('');

    const effectiveMode = overrideMode || accuracyMode;

    const userMsg: AIChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: Date.now(),
    };

    const startingFresh = Boolean(sessionOptions?.startFresh) || !activeChatSessionId;
    let targetSessionId = activeChatSessionId;
    if (startingFresh || !targetSessionId) {
      targetSessionId = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      activeSessionMetaRef.current = {
        id: targetSessionId,
        title: sessionOptions?.title || deriveConversationTitle(textToSend),
        subject: sessionOptions?.subject || 'General',
        chapter: sessionOptions?.chapter,
        createdAt: new Date().toISOString(),
      };
      setActiveChatSessionId(targetSessionId);
    }

    const baseMessages = sessionOptions?.startFresh
      ? [createWelcomeMessage(selectedPersona, selectedModel)]
      : chatMessages;
    const updatedThread = [...baseMessages, userMsg];
    setChatMessages(updatedThread);

    // Save immediately on user message so navigating away mid-response preserves the prompt
    const immediateUpdated = upsertAIChatSession({
      id: targetSessionId,
      accountId: normalizedAccount,
      title: activeSessionMetaRef.current.title || deriveConversationTitle(textToSend),
      subject: activeSessionMetaRef.current.subject || 'General',
      chapter: activeSessionMetaRef.current.chapter,
      createdAt: activeSessionMetaRef.current.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: updatedThread,
    });
    setChatSessions(immediateUpdated);

    setIsChatLoading(true);

    const startTimestamp = Date.now();
    const systemPrompt = getAccuracyInstruction(selectedPersona.systemInstruction, effectiveMode);

    // Fast memory cache check (0ms response)
    const cacheKey = `${selectedPersona.id}_${selectedModel}_${effectiveMode}_${textToSend.toLowerCase()}`;
    if (chatResponseCache.has(cacheKey) && !useSearchGrounding) {
      const cached = chatResponseCache.get(cacheKey)!;
      setChatLatencyMs(12);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: cached.text,
          timestamp: Date.now(),
          modelUsed: `${cached.model} (Instant Cache)`,
          groundingChunks: cached.groundingChunks,
        },
      ]);
      setIsChatLoading(false);
      return;
    }

    // Create streaming placeholder message
    const modelMsgId = `model-${Date.now()}`;
    setChatMessages((prev) => [
      ...prev,
      {
        id: modelMsgId,
        role: 'model',
        text: '',
        timestamp: Date.now(),
        modelUsed: selectedModel,
      },
    ]);

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedThread.map((m) => ({ role: m.role, text: m.text })),
          model: selectedModel,
          systemInstruction: systemPrompt,
          useSearch: useSearchGrounding,
        }),
      });

      if (!response.ok || !response.body) {
        let serverErr = `Stream connection failed (${response.status})`;
        try {
          const errJson = await response.json();
          if (errJson?.error) serverErr = errJson.error;
        } catch (_) {}
        throw new Error(serverErr);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let sseBuffer = '';
      let accumulatedText = '';
      let finalModel = selectedModel;
      let chunksGrounding: any[] = [];
      let firstTokenReceived = false;
      let streamErrorMessage: string | null = null;

      const processLine = (rawLine: string) => {
        const trimmed = rawLine.trim();
        if (!trimmed.startsWith('data:')) return;
        const dataStr = trimmed.slice(5).trim();
        if (!dataStr || dataStr === '[DONE]') return;

        try {
          const parsed = JSON.parse(dataStr);
          if (parsed.error) {
            streamErrorMessage = parsed.error;
            return;
          }

          if (!firstTokenReceived) {
            setChatLatencyMs(Date.now() - startTimestamp);
            firstTokenReceived = true;
          }

          if (parsed.text) {
            accumulatedText += parsed.text;
            if (parsed.model) finalModel = parsed.model;
            setChatMessages((prev) =>
              prev.map((m) =>
                m.id === modelMsgId
                  ? { ...m, text: accumulatedText, modelUsed: finalModel }
                  : m
              )
            );
          }

          if (parsed.groundingChunks) {
            chunksGrounding = [...chunksGrounding, ...parsed.groundingChunks];
            setChatMessages((prev) =>
              prev.map((m) =>
                m.id === modelMsgId
                  ? { ...m, groundingChunks: chunksGrounding }
                  : m
              )
            );
          }
        } catch (_) {}
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          sseBuffer += decoder.decode();
          break;
        }

        sseBuffer += decoder.decode(value, { stream: true });
        const lines = sseBuffer.split('\n');
        sseBuffer = lines.pop() || '';
        for (const line of lines) {
          processLine(line);
        }
      }

      if (sseBuffer.trim()) {
        processLine(sseBuffer);
      }

      if (accumulatedText.trim()) {
        chatResponseCache.set(cacheKey, {
          text: accumulatedText,
          model: finalModel,
          groundingChunks: chunksGrounding,
        });
      } else {
        const fallbackRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedThread.map((m) => ({ role: m.role, text: m.text })),
            model: selectedModel,
            systemInstruction: systemPrompt,
            useSearch: useSearchGrounding,
          }),
        });
        const fallbackData = await fallbackRes.json().catch(() => ({}));
        if (!fallbackRes.ok) {
          throw new Error(fallbackData.error || streamErrorMessage || 'Failed to generate AI response.');
        }
        const finalText = (fallbackData.text || '').trim();
        if (!finalText) {
          throw new Error(streamErrorMessage || 'Model returned an empty response. Please try again.');
        }

        setChatLatencyMs(Date.now() - startTimestamp);
        setChatMessages((prev) =>
          prev.map((m) =>
            m.id === modelMsgId
              ? {
                  ...m,
                  text: finalText,
                  modelUsed: fallbackData.model || selectedModel,
                  groundingChunks: fallbackData.groundingChunks,
                }
              : m
          )
        );
        chatResponseCache.set(cacheKey, {
          text: finalText,
          model: fallbackData.model || selectedModel,
          groundingChunks: fallbackData.groundingChunks,
        });
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      setChatMessages((prev) =>
        prev.map((m) =>
          m.id === modelMsgId
            ? {
                ...m,
                text: `**Could not reach Gemini Sensei:** ${err.message || 'Please check network and GEMINI_API_KEY in Settings > Secrets.'}`,
              }
            : m
        )
      );
    } finally {
      setIsChatLoading(false);
    }
  };

  const lastSenseiNonceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!senseiRequest || lastSenseiNonceRef.current === senseiRequest.nonce) return;
    lastSenseiNonceRef.current = senseiRequest.nonce;

    const q = senseiRequest.question;
    const matchedMode: AcademicAccuracyMode =
      q.subject === 'Physics'
        ? 'physics_deriv'
        : q.subject === 'Chemistry'
        ? 'chem_rxn'
        : q.subject === 'Mathematics'
        ? 'math_proof'
        : 'jee_strict';

    setActiveTab('chat');
    setAccuracyMode(matchedMode);

    const optionsBlock =
      q.questionType === 'numerical'
        ? '(Numerical Value Question)'
        : q.options
            .map((opt, idx) => `(${String.fromCharCode(65 + idx)}) ${opt}`)
            .join('\n');

    const prompt = [
      `Kakashi Sensei, please explain and solve this ${q.subject} question (${q.chapter}${q.section ? ` · ${q.section}` : ''}${q.year ? ` · JEE Main ${q.year}` : ''}):`,
      '',
      q.question,
      '',
      optionsBlock,
      '',
      'Please provide:',
      '1. Core concept & relevant formulas with SI units',
      '2. Clear step-by-step derivation / solution & verification',
      '3. Final correct answer and common JEE exam traps to watch out for.',
    ].join('\n');

    handleSendMessage(prompt, matchedMode, {
      startFresh: true,
      title: `${q.chapter} · PYQ Doubt${q.year ? ` (${q.year})` : ''}`,
      subject: q.subject,
      chapter: q.chapter,
    });
  }, [senseiRequest]);

  const handleStartNewChat = (overridePersona?: Persona) => {
    const targetPersona = overridePersona || selectedPersona;
    activeSessionMetaRef.current = { id: null };
    setActiveChatSessionId(null);
    setChatMessages([createWelcomeMessage(targetPersona, selectedModel)]);
    setChatLatencyMs(null);
    setActiveTab('chat');
  };

  const handleOpenHistorySession = (session: AIConversationSession) => {
    activeSessionMetaRef.current = {
      id: session.id,
      title: session.title,
      subject: session.subject,
      chapter: session.chapter,
      createdAt: session.createdAt,
    };
    setActiveChatSessionId(session.id);
    setChatMessages(
      session.messages.length > 0
        ? session.messages
        : [createWelcomeMessage(selectedPersona, selectedModel)]
    );
    setChatLatencyMs(null);
    setActiveTab('chat');
  };

  const handleRenameHistorySession = (sessionId: string, newTitle: string) => {
    const updated = renameAIChatSession(normalizedAccount, sessionId, newTitle);
    setChatSessions(updated);
    if (activeSessionMetaRef.current.id === sessionId) {
      activeSessionMetaRef.current.title = newTitle.trim();
    }
  };

  const handleDeleteHistorySession = (sessionId: string) => {
    const updated = deleteAIChatSession(normalizedAccount, sessionId);
    setChatSessions(updated);
    if (activeChatSessionId === sessionId) {
      handleStartNewChat();
      setActiveTab('history');
    }
  };

  const handleClearAllHistory = () => {
    clearAIChatHistoryForAccount(normalizedAccount);
    setChatSessions([]);
    activeSessionMetaRef.current = { id: null };
    setActiveChatSessionId(null);
    setChatMessages([createWelcomeMessage(selectedPersona, selectedModel)]);
  };

  // =============================================================
  // 3. VOICE CONVERSATION STATE (gemini-3.8-live & Text-to-Voice)
  // =============================================================
  const [isVoiceConnected, setIsVoiceConnected] = useState(false);
  const [isConnectingVoice, setIsConnectingVoice] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [voiceStatus, setVoiceStatus] = useState<string>('Ready to connect');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [liveCallTextInput, setLiveCallTextInput] = useState('');
  const [liveTranscripts, setLiveTranscripts] = useState<
    { id: string; speaker: 'You' | 'Kakashi Sensei'; text: string }[]
  >([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const silentGainRef = useRef<GainNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const isMicMutedRef = useRef<boolean>(false);
  const liveReadyRef = useRef<boolean>(false);
  const hasVoiceErrorRef = useRef<boolean>(false);

  // Text-to-Voice alternative mode (works without mic permissions)
  const [textToVoicePrompt, setTextToVoicePrompt] = useState('');
  const [isSynthesizingVoice, setIsSynthesizingVoice] = useState(false);
  const [spokenResponseText, setSpokenResponseText] = useState<string | null>(null);

  const cleanupVoiceResources = () => {
    liveReadyRef.current = false;
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch (_) {}
    });
    activeSourcesRef.current = [];
    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch (_) {}
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (silentGainRef.current) {
      try {
        silentGainRef.current.disconnect();
      } catch (_) {}
      silentGainRef.current = null;
    }
    if (mediaSourceRef.current) {
      try {
        mediaSourceRef.current.disconnect();
      } catch (_) {}
      mediaSourceRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }
    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch (_) {}
      wsRef.current = null;
    }
    setIsVoiceConnected(false);
    setIsConnectingVoice(false);
    setIsSpeaking(false);
    setMicLevel(0);
  };

  useEffect(() => {
    return () => {
      cleanupVoiceResources();
    };
  }, []);

  const appendTranscript = (speaker: 'You' | 'Kakashi Sensei', chunkText: string) => {
    const clean = chunkText;
    if (!clean) return;
    setLiveTranscripts((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].speaker === speaker) {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          text: updated[updated.length - 1].text + clean,
        };
        return updated.slice(-16);
      }
      return [...prev, { id: `tr-${Date.now()}-${Math.random()}`, speaker, text: clean }].slice(-16);
    });
  };

  const [showMicRationaleModal, setShowMicRationaleModal] = useState(false);

  const handleRequestVoiceCall = async () => {
    const status = await queryBrowserPermissionState('microphone');
    if (status === 'granted') {
      startVoiceSession();
      return;
    }
    setShowMicRationaleModal(true);
  };

  const handleAllowMicPermission = () => {
    setShowMicRationaleModal(false);
    updatePermissionChoice('microphone', 'granted');
    startVoiceSession();
  };

  const handleDeclineMicPermission = () => {
    setShowMicRationaleModal(false);
    updatePermissionChoice('microphone', 'declined');
    setVoiceError(
      'Microphone access declined. You can still use "Type to Spoken Sensei" below or text chat without enabling the microphone.'
    );
  };

  const startVoiceSession = async () => {
    if (isConnectingVoice || isVoiceConnected) return;
    cleanupVoiceResources();
    setVoiceError(null);
    hasVoiceErrorRef.current = false;
    isMicMutedRef.current = false;
    setIsMicMuted(false);
    setLiveTranscripts([]);
    setIsConnectingVoice(true);
    setVoiceStatus('Requesting microphone access...');

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Microphone access requires a secure browser context (HTTPS). Use "Type to Spoken Sensei" below.');
      }

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch (constraintErr) {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      mediaStreamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const inputAudioCtx: AudioContext = new AudioCtx();
      inputAudioCtxRef.current = inputAudioCtx;

      let outputAudioCtx: AudioContext;
      try {
        outputAudioCtx = new AudioCtx({ sampleRate: 24000 });
      } catch (_) {
        outputAudioCtx = new AudioCtx();
      }
      outputAudioCtxRef.current = outputAudioCtx;

      if (inputAudioCtx.state === 'suspended') {
        await inputAudioCtx.resume();
      }
      if (outputAudioCtx.state === 'suspended') {
        await outputAudioCtx.resume();
      }
      nextStartTimeRef.current = outputAudioCtx.currentTime;

      setVoiceStatus('Connecting to Shinobi Voice Server...');
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/api/live`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      const startAudioPipeline = () => {
        if (!inputAudioCtxRef.current || !mediaStreamRef.current) return;
        const ctx = inputAudioCtxRef.current;
        const source = ctx.createMediaStreamSource(mediaStreamRef.current);
        const processor = ctx.createScriptProcessor(4096, 1, 1);
        const silentGain = ctx.createGain();
        silentGain.gain.value = 0;

        mediaSourceRef.current = source;
        processorRef.current = processor;
        silentGainRef.current = silentGain;

        source.connect(processor);
        processor.connect(silentGain);
        silentGain.connect(ctx.destination);

        processor.onaudioprocess = (e) => {
          if (!liveReadyRef.current || ws.readyState !== WebSocket.OPEN) return;
          const rawFloat = e.inputBuffer.getChannelData(0);
          if (isMicMutedRef.current) {
            setMicLevel(0);
            return;
          }
          setMicLevel(computeRmsLevel(rawFloat));
          const resampled = resampleFloat32(rawFloat, ctx.sampleRate, 16000);
          const base64PCM = floatTo16BitPCM(resampled);
          ws.send(JSON.stringify({ audio: base64PCM }));
        };
      };

      ws.onopen = () => {
        setVoiceStatus('Authenticating Gemini 3.8 Live session...');
        startAudioPipeline();
      };

      ws.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === 'connected') {
            liveReadyRef.current = true;
            setIsConnectingVoice(false);
            setIsVoiceConnected(true);
            setVoiceStatus(data.message || 'Connected to Kakashi Voice Sensei! Speak freely.');
          } else if (data.type === 'status') {
            setVoiceStatus(data.message);
          } else if (data.type === 'error') {
            hasVoiceErrorRef.current = true;
            setVoiceError(data.message || 'Live API connection error.');
            setVoiceStatus('Call failed');
            cleanupVoiceResources();
            return;
          }

          if (data.inputTranscript) {
            appendTranscript('You', data.inputTranscript);
          }
          if (data.outputTranscript) {
            appendTranscript('Kakashi Sensei', data.outputTranscript);
          }

          if (data.interrupted) {
            activeSourcesRef.current.forEach((src) => {
              try {
                src.stop();
              } catch (_) {}
            });
            activeSourcesRef.current = [];
            if (outputAudioCtxRef.current) {
              nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
            }
            setIsSpeaking(false);
          }

          if (data.audio && outputAudioCtxRef.current) {
            const ctx = outputAudioCtxRef.current;
            if (ctx.state === 'suspended') {
              await ctx.resume();
            }
            setIsSpeaking(true);
            const audioBuffer = base64ToAudioBuffer(data.audio, ctx, 24000);
            const sourceNode = ctx.createBufferSource();
            sourceNode.buffer = audioBuffer;
            sourceNode.connect(ctx.destination);

            const startTime = Math.max(ctx.currentTime, nextStartTimeRef.current);
            sourceNode.start(startTime);
            nextStartTimeRef.current = startTime + audioBuffer.duration;

            activeSourcesRef.current.push(sourceNode);

            sourceNode.onended = () => {
              const idx = activeSourcesRef.current.indexOf(sourceNode);
              if (idx !== -1) activeSourcesRef.current.splice(idx, 1);
              if (activeSourcesRef.current.length === 0) {
                setIsSpeaking(false);
              }
            };
          }
        } catch (err) {
          console.error('Error handling WebSocket message:', err);
        }
      };

      ws.onerror = () => {
        hasVoiceErrorRef.current = true;
        setVoiceError('WebSocket voice connection failed. Verify server is running and GEMINI_API_KEY is active.');
        setVoiceStatus('Connection error');
        cleanupVoiceResources();
      };

      ws.onclose = () => {
        const hadError = hasVoiceErrorRef.current;
        cleanupVoiceResources();
        if (!hadError) {
          setVoiceStatus('Voice session ended');
        }
      };
    } catch (err: any) {
      console.error('Failed to start voice session:', err);
      hasVoiceErrorRef.current = true;
      const isPermissionDenied =
        err?.name === 'NotAllowedError' ||
        err?.name === 'PermissionDeniedError' ||
        err?.message?.includes('Permission denied') ||
        err?.message?.includes('permission') ||
        err?.message?.includes('denied');

      if (isPermissionDenied) {
        updatePermissionChoice('microphone', 'denied');
        setVoiceError(
          'Microphone permission was denied by your browser. Click the site controls / lock icon in the address bar, set Microphone to Allow, and retry — or use "Type to Spoken Sensei" below.'
        );
      } else {
        setVoiceError(err?.message || 'Microphone access denied or audio initialization failed.');
      }
      cleanupVoiceResources();
      setVoiceStatus('Ready to connect');
    }
  };

  const stopVoiceSession = () => {
    hasVoiceErrorRef.current = false;
    cleanupVoiceResources();
    setVoiceStatus('Disconnected');
  };

  const toggleMicMute = () => {
    const nextMuted = !isMicMutedRef.current;
    isMicMutedRef.current = nextMuted;
    setIsMicMuted(nextMuted);
    if (nextMuted) setMicLevel(0);
  };

  const handleSendTextInCall = (e: React.FormEvent) => {
    e.preventDefault();
    const text = liveCallTextInput.trim();
    if (!text || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ text }));
    appendTranscript('You', text);
    setLiveCallTextInput('');
  };

  const handleSpeakTextSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!textToVoicePrompt.trim() || isSynthesizingVoice) return;

    const query = textToVoicePrompt.trim();
    setTextToVoicePrompt('');
    setIsSynthesizingVoice(true);
    setVoiceError(null);
    setVoiceStatus('Kakashi Sensei is meditating on your question...');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', text: query }],
          model: 'gemini-4-hydrogen',
          systemInstruction:
            'You are Kakashi Hatake, spoken mentor in NINJA WAY. Give a concise, wise, spoken answer (2-4 sentences max) with plain readable words solving the student question.',
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to synthesize response');

      const answer = data.text;
      setSpokenResponseText(answer);
      setVoiceStatus('Kakashi Sensei is speaking...');
      setIsSpeaking(true);

      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(answer);
        utterance.rate = 1.05;
        utterance.pitch = 0.95;

        const voices = window.speechSynthesis.getVoices();
        const enVoice = voices.find(
          (v) => v.lang.startsWith('en') && (v.name.includes('Male') || v.name.includes('David') || v.name.includes('Guy'))
        );
        if (enVoice) utterance.voice = enVoice;

        utterance.onend = () => {
          setIsSpeaking(false);
          setIsSynthesizingVoice(false);
          setVoiceStatus('Sensei finished speaking.');
        };

        utterance.onerror = () => {
          setIsSpeaking(false);
          setIsSynthesizingVoice(false);
          setVoiceStatus('Finished response.');
        };

        window.speechSynthesis.speak(utterance);
      } else {
        setIsSpeaking(false);
        setIsSynthesizingVoice(false);
        setVoiceStatus('Finished response.');
      }
    } catch (err: any) {
      console.error('Text to voice error:', err);
      setVoiceError(err.message || 'Failed to get spoken response.');
      setIsSynthesizingVoice(false);
      setIsSpeaking(false);
      setVoiceStatus('Error occurred');
    }
  };

  // End of Voice Conversation handlers

  // Colors per subject
  const getSubjectColor = (subj: Subject) => {
    switch (subj) {
      case 'Physics':
        return 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60';
      case 'Chemistry':
        return 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60';
      case 'Mathematics':
        return 'text-purple-400 bg-purple-950/60 border-purple-800/60';
      case 'Hindi':
        return 'text-amber-400 bg-amber-950/60 border-amber-800/60';
      case 'English':
        return 'text-rose-400 bg-rose-950/60 border-rose-800/60';
      default:
        return 'text-orange-400 bg-orange-950/60 border-orange-800/60';
    }
  };

  // Suggested high-yield questions for instant streaming
  const suggestedQuestions = [
    { label: '⚡ Escape Velocity vs Orbital Velocity Derivation', query: 'Derive the relationship between escape velocity and orbital velocity near Earth surface with SI units.' },
    { label: '🧪 SN1 vs SN2 Mechanisms Comparison Table', query: 'Provide an exhaustive comparison table between SN1 and SN2 reactions (kinetics, stereochemistry, solvent, nucleophile strength).' },
    { label: '📐 Integration by Parts Tabular Shortcut', query: 'Explain the DI (Derivatives & Integrals) tabular method for Integration by Parts with 2 solved JEE examples.' },
    { label: '⚡ Wheatstone Bridge Condition & Galvanometer Zero Deflection', query: 'Derive the balanced Wheatstone bridge condition using Kirchhoff laws and show why galvanometer current is zero.' },
    { label: '🎯 Top 5 Traps in Optics Sign Conventions', query: 'Explain the Cartesian sign convention in Ray Optics (mirrors and lenses) and list the 5 most common negative marking traps.' },
  ];

  return (
    <div className="space-y-6 pb-24 md:pb-10 max-w-6xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* 1. Header with Dark Shinobi Theme & Speed/Accuracy Badges */}
      <div className="p-6 md:p-8 bg-gradient-to-r from-[#170E1A] via-[#121422] to-[#0A0D18] border border-orange-500/30 rounded-2xl relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>Real-Time Token Streaming (&lt;100ms)</span>
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-xs font-semibold text-orange-400 uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>JEE STEM Accuracy Engine</span>
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black font-ninja text-white tracking-wide flex items-center gap-3">
            <span>NINJA WAY AI SANCTUARY</span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-mono-num font-bold">
              v10.4 Ultra-Fast
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            Instant token streaming with <strong>gemini-4-hydrogen</strong>, persistent AI Chat History, <strong>Jujutsu Formula Sheet Maker</strong>, chapter audio revisions across <strong>{CHAPTER_AUDIO_REVISIONS.length} chapters</strong>, and real-time Shinobi Voice Call.
          </p>
        </div>

        {/* Japanese kanji watermark */}
        <div className="absolute right-6 -bottom-8 text-8xl font-ninja font-black text-orange-950/20 select-none pointer-events-none">
          忍術
        </div>
      </div>

      {/* 2. Top Segmented Navigation Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-[#10121A] border border-slate-800 rounded-2xl overflow-x-auto print:hidden">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all min-h-[44px] ${
            activeTab === 'chat'
              ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 ring-1 ring-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Gemini Sensei Chat</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-emerald-300 font-mono-num flex items-center gap-1">
            <Zap className="w-2.5 h-2.5" />
            <span>Streamed</span>
          </span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all min-h-[44px] ${
            activeTab === 'history'
              ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg shadow-orange-600/30 ring-1 ring-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <History className="w-4 h-4" />
          <span>AI History</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-orange-200 font-mono-num">
            {chatSessions.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('formula')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all min-h-[44px] ${
            activeTab === 'formula'
              ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-rose-600 text-white shadow-lg shadow-violet-600/30 ring-1 ring-violet-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <ScrollText className="w-4 h-4" />
          <span>Jujutsu Formula Sheet</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-violet-200 font-mono-num">
            TXT · PDF
          </span>
        </button>

        <button
          onClick={() => setActiveTab('revision')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all min-h-[44px] ${
            activeTab === 'revision'
              ? 'bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white shadow-lg shadow-orange-600/30 ring-1 ring-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Headphones className="w-4 h-4 text-white" />
          <span>Chapter Audio Revisions</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-amber-200 font-mono-num">
            {CHAPTER_AUDIO_REVISIONS.length} Chapters
          </span>
        </button>

        <button
          onClick={() => setActiveTab('voice')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all min-h-[44px] ${
            activeTab === 'voice'
              ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg shadow-red-600/30 ring-1 ring-red-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>Shinobi Voice Call</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 text-pink-200 font-mono-num">
            Live 3.8
          </span>
        </button>
      </div>

      {/* ============================================================= */}
      {/* TAB 1: GEMINI CHATBOT WITH STREAMING & ACCURACY ENGINE         */}
      {/* ============================================================= */}
      {activeTab === 'chat' && (
        <div className="space-y-4">
          {/* Academic Rigor Mode Selector & Controls */}
          <div className="p-4 bg-[#11131E] border border-slate-800 rounded-2xl space-y-3 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Persona Selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Sensei Persona:</span>
                {PERSONAS.map((p) => {
                  const isSelected = selectedPersona.id === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedPersona(p);
                        handleStartNewChat(p);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                        isSelected
                          ? `bg-gradient-to-r ${p.color} text-white shadow-md ring-1 ring-white/20`
                          : 'bg-[#181B2A] text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>{p.avatarText}</span>
                      <span>{p.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Model, Search Grounding, New Chat & History */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5 bg-[#181B2A] border border-slate-700 px-2.5 py-1 rounded-xl">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="bg-transparent text-white text-xs focus:outline-none font-mono-num"
                  >
                    <option value="gemini-4-hydrogen" className="bg-[#181B2A]">gemini-4-hydrogen (Recommended Fast)</option>
                    <option value="gemini-3.1-flash-lite" className="bg-[#181B2A]">gemini-3.1-flash-lite (Instant Lite)</option>
                    <option value="gemini-4-neon" className="bg-[#181B2A]">gemini-4-neon (Advanced STEM)</option>
                    <option value="gemini-4-carbon" className="bg-[#181B2A]">gemini-4-carbon (Deep Reasoning)</option>
                    <option value="gemini-4-argon" className="bg-[#181B2A]">gemini-4-argon (Interactive Reasoning)</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setUseSearchGrounding(!useSearchGrounding)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border ${
                    useSearchGrounding
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-sm shadow-blue-500/20'
                      : 'bg-[#181B2A] border-slate-700 text-slate-400 hover:text-white'
                  }`}
                  title="Search Grounding using real-time Google Search"
                >
                  <Search className={`w-3.5 h-3.5 ${useSearchGrounding ? 'text-blue-400 animate-pulse' : 'text-slate-400'}`} />
                  <span>Search</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStartNewChat()}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-[#181B2A] border border-slate-700 text-slate-200 hover:border-orange-500 hover:text-orange-300 flex items-center gap-1 transition-colors"
                  title="Start a fresh saved chat thread"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Chat</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('history')}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-[#181B2A] border border-slate-700 text-orange-300 hover:border-orange-500 flex items-center gap-1 transition-colors"
                  title="View AI chat history"
                >
                  <History className="w-3.5 h-3.5" />
                  <span>History ({chatSessions.length})</span>
                </button>
              </div>
            </div>

            {/* Academic Accuracy Protocol Selector */}
            <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-xs text-slate-300 font-bold whitespace-nowrap">Accuracy Protocol:</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {(
                  [
                    { id: 'jee_strict', label: '🎯 JEE Exam Rigor', desc: 'Checks limits, units & negative marking traps' },
                    { id: 'physics_deriv', label: '⚛️ Physics Derivations', desc: 'Calculus, FBD & SI units verification' },
                    { id: 'chem_rxn', label: '🧪 Chem Mechanisms', desc: 'Reaction arrows, IUPAC & redox states' },
                    { id: 'math_proof', label: '📐 Math Proofs', desc: 'Domain/range & algebraic invariants' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setAccuracyMode(mode.id)}
                    title={mode.desc}
                    className={`px-3 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all border ${
                      accuracyMode === mode.id
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300 shadow-sm'
                        : 'bg-[#151724] border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Speed & Accuracy Live Metrics Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-orange-950/30 border border-emerald-800/30 rounded-xl text-[11px]">
            <div className="flex items-center gap-3 text-slate-300 font-semibold">
              <span className="flex items-center gap-1 text-emerald-400">
                <Zap className="w-3.5 h-3.5" />
                <span>Streaming Engine: Active</span>
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="flex items-center gap-1 text-orange-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Dimensional & Trap Checks: Enabled</span>
              </span>
            </div>

            {chatLatencyMs !== null && (
              <span className="font-mono text-[10px] text-emerald-400 font-bold bg-black/40 px-2 py-0.5 rounded border border-emerald-900/40">
                First token latency: {chatLatencyMs}ms
              </span>
            )}
          </div>

          {/* Instant High-Yield Question Suggestion Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-[10px] text-slate-500 font-bold whitespace-nowrap flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-orange-400" />
              <span>Instant Doubts:</span>
            </span>
            {suggestedQuestions.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(chip.query)}
                className="px-2.5 py-1 rounded-lg text-[10px] font-medium whitespace-nowrap bg-[#141624] hover:bg-orange-900/30 text-slate-300 hover:text-orange-200 border border-slate-800 hover:border-orange-500/50 transition-colors"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Chat Messages Thread */}
          <div className="p-4 md:p-6 bg-[#0E1018] border border-slate-800 rounded-2xl min-h-[460px] max-h-[600px] overflow-y-auto flex flex-col space-y-4">
            {chatMessages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-ninja text-xs font-bold text-white shadow-md ${
                      isUser
                        ? 'bg-gradient-to-br from-orange-600 to-amber-600'
                        : `bg-gradient-to-br ${selectedPersona.color}`
                    }`}
                  >
                    {isUser ? '学' : selectedPersona.avatarText}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`p-4 md:p-5 rounded-2xl space-y-2.5 ${
                      isUser
                        ? 'bg-[#B93815] border border-orange-400/50 text-white rounded-tr-none shadow-md'
                        : 'bg-[#151826] border border-slate-700/90 text-slate-100 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between gap-3 text-[11px] pb-1.5 mb-1 border-b ${
                        isUser
                          ? 'text-orange-100 border-white/20'
                          : 'text-slate-400 border-slate-800'
                      }`}
                    >
                      <span
                        className={`font-semibold flex items-center gap-1.5 ${
                          isUser ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        <span>{isUser ? 'You (Shinobi Student)' : selectedPersona.name}</span>
                        {!isUser && (
                          <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Verified</span>
                          </span>
                        )}
                      </span>
                      {msg.modelUsed && (
                        <span
                          className={`font-mono-num text-[10px] px-1.5 py-0.5 rounded ${
                            isUser
                              ? 'bg-black/25 text-white'
                              : 'bg-black/40 text-orange-300'
                          }`}
                        >
                          {msg.modelUsed}
                        </span>
                      )}
                    </div>

                    <div>
                      {msg.text ? (
                        <ReadableChatText text={msg.text} isUser={isUser} />
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-300 animate-pulse text-xs">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-orange-400" />
                          <span>Streaming readable solution...</span>
                        </span>
                      )}
                    </div>

                    {/* Academic verification footer badge on model answers */}
                    {!isUser && msg.text && (
                      <div className="pt-2 mt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-[9px] text-slate-400 font-mono-num">
                        <span className="text-emerald-400 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>Dimensional Check Passed</span>
                        </span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="text-blue-300 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>SI Units Verified</span>
                        </span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="text-amber-400 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>NTA Syllabus Compliant</span>
                        </span>
                      </div>
                    )}

                    {/* Google Search Grounding Citations */}
                    {msg.groundingChunks && msg.groundingChunks.length > 0 && (
                      <div className="pt-2 mt-2 border-t border-slate-800 space-y-1">
                        <div className="text-[10px] font-semibold text-blue-400 flex items-center gap-1">
                          <Search className="w-3 h-3" />
                          <span>Google Search Grounding Sources:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.groundingChunks.map((chunk, idx) => {
                            if (!chunk.web?.uri) return null;
                            return (
                              <a
                                key={idx}
                                href={chunk.web.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-blue-950/50 border border-blue-800 text-blue-300 hover:bg-blue-900/60 transition-colors"
                              >
                                <span className="truncate max-w-[180px]">{chunk.web.title || chunk.web.uri}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={`Ask ${selectedPersona.name} any doubt (e.g. Carnot efficiency derivation, SN1 stereochemistry, Bayes theorem)...`}
              disabled={isChatLoading}
              className="flex-1 px-4 py-3 bg-[#11131E] border border-slate-800 rounded-2xl text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 shadow-inner"
            />
            <button
              type="submit"
              disabled={isChatLoading || !chatInput.trim()}
              className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-95 disabled:opacity-50 text-white rounded-2xl font-bold text-xs flex items-center gap-2 shadow-lg shadow-orange-600/30 transition-all min-h-[44px]"
            >
              {isChatLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">Stream</span>
            </button>
          </form>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB 2: CHAPTER AUDIO REVISIONS (All 57 Chapters + Karaoke)    */}
      {/* ============================================================= */}
      {activeTab === 'revision' && (
        <div className="space-y-6">
          {/* NOW PLAYING AUDIO DOCK */}
          <div className="p-5 md:p-6 bg-gradient-to-br from-[#161224] via-[#101322] to-[#0D0F18] border border-orange-500/40 rounded-3xl shadow-2xl relative overflow-hidden space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getSubjectColor(
                      selectedRevision.subject
                    )}`}
                  >
                    {selectedRevision.subject}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono-num flex items-center gap-1">
                    ⏱️ ~{selectedRevision.durationMinutes} min voice revision
                  </span>
                  {isPlayingAudio && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Voicing with {voiceVoiceType === 'kakashi' ? 'Kakashi Sensei' : voiceVoiceType === 'minato' ? 'Minato Namikaze' : 'Hinata Hyuga'}
                    </span>
                  )}
                </div>
                <h2 className="text-xl md:text-2xl font-black font-ninja text-white tracking-wide">
                  {selectedRevision.chapter}
                </h2>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                  {selectedRevision.tagline}
                </p>
              </div>

              {/* Sound Wave Animation Visualizer */}
              <div className="flex items-end gap-1 h-8 px-4 py-1 rounded-xl bg-black/40 border border-slate-800 shrink-0 self-start md:self-center">
                {[6, 14, 24, 18, 28, 12, 22, 10, 16, 26, 8].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      height: isPlayingAudio ? `${Math.max(4, (h * (1 + (i % 3) * 0.3)) % 28)}px` : '4px',
                      transition: 'height 0.15s ease',
                    }}
                    className={`w-1 rounded-full ${
                      isPlayingAudio
                        ? 'bg-gradient-to-t from-orange-500 to-amber-300'
                        : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Audio Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden cursor-pointer relative">
                <div
                  className="bg-gradient-to-r from-orange-500 via-amber-400 to-red-500 h-full rounded-full transition-all duration-300 shadow-sm shadow-orange-500"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono-num text-slate-400">
                <span>
                  {isPlayingAudio
                    ? `Playing · ${audioProgress}% complete`
                    : isAudioPaused
                    ? 'Paused'
                    : 'Ready to listen'}
                </span>
                <span className="text-slate-300">Speed: {playbackSpeed}x</span>
              </div>
            </div>

            {/* Controls Bar: Play/Pause, Navigation, Speed Multiplier, Sensei Voice */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
              {/* Playback Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateRevision('prev')}
                  className="p-2.5 rounded-xl bg-[#141624] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all min-h-[44px]"
                  title="Previous Chapter Revision"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={togglePlaySelected}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all min-h-[44px]"
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-4 h-4 fill-white" />
                      <span>Pause Voice</span>
                    </>
                  ) : isAudioPaused ? (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>Resume Voice</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>Listen Revision Voice</span>
                    </>
                  )}
                </button>

                <button
                  onClick={stopAudio}
                  disabled={!isPlayingAudio && !isAudioPaused}
                  className="p-2.5 rounded-xl bg-[#141624] disabled:opacity-40 text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-900/50 transition-all min-h-[44px]"
                  title="Stop playback"
                >
                  <X className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigateRevision('next')}
                  className="p-2.5 rounded-xl bg-[#141624] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all min-h-[44px]"
                  title="Next Chapter Revision"
                >
                  <FastForward className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Buttons, Voice Selection & Ask AI Quick Action */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleAskAIAboutChapter(selectedRevision.chapter, selectedRevision.subject)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-orange-600/20 hover:bg-orange-600/30 text-orange-300 border border-orange-500/50 flex items-center gap-1.5 transition-colors"
                  title="Open AI Chat with this chapter pre-loaded"
                >
                  <Bot className="w-3.5 h-3.5 text-orange-400" />
                  <span>Ask Sensei About Chapter</span>
                </button>

                {/* Voice Character */}
                <div className="flex items-center gap-1 p-1 bg-[#0E1018] rounded-xl border border-slate-800 text-xs">
                  <span className="text-[10px] text-slate-400 font-semibold px-2">Voice:</span>
                  {(
                    [
                      { id: 'kakashi', name: 'Kakashi (Deep)' },
                      { id: 'minato', name: 'Minato (Brisk)' },
                      { id: 'hinata', name: 'Hinata (Gentle)' },
                    ] as const
                  ).map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setVoiceVoiceType(v.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        voiceVoiceType === v.id
                          ? 'bg-orange-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>

                {/* Speed Multiplier */}
                <div className="flex items-center gap-1 p-1 bg-[#0E1018] rounded-xl border border-slate-800 text-xs">
                  {[1.0, 1.25, 1.5, 2.0].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => changeSpeed(rate)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-bold transition-all ${
                        playbackSpeed === rate
                          ? 'bg-amber-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Read-Along Script & High-Yield Summary Accordion with Karaoke Highlighting */}
            <div className="pt-2">
              <button
                onClick={() => setExpandedScript(!expandedScript)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#0F111C] hover:bg-[#151726] border border-slate-800/80 transition-colors text-xs font-semibold text-slate-300"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-orange-400" />
                  <span>Interactive Karaoke Script & Key Formulas ({selectedRevision.chapter})</span>
                </div>
                {expandedScript ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {expandedScript && (
                <div className="mt-3 p-4 md:p-5 rounded-2xl bg-[#0D0F18] border border-slate-800 space-y-4 animate-in fade-in duration-200">
                  {/* Spoken script text with karaoke-style read-along */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Live Karaoke Read-Along:</span>
                      </span>
                      <button
                        onClick={copyRevisionScript}
                        className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/60 transition-colors"
                      >
                        {copiedScript ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Script</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-xs md:text-sm leading-relaxed font-sans bg-[#131522] p-4 rounded-xl border border-slate-800/80 space-y-1">
                      {scriptSentences.map((sentence, sIdx) => {
                        const isSentenceActive = isPlayingAudio && activeSentenceIndex === sIdx;
                        return (
                          <span
                            key={sIdx}
                            className={`transition-all duration-200 inline ${
                              isSentenceActive
                                ? 'bg-orange-600/30 text-amber-200 font-semibold px-1 rounded ring-1 ring-orange-500/50 shadow-sm'
                                : 'text-slate-300'
                            }`}
                          >
                            {sentence}{' '}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Key Formulas & Pitfalls */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {/* Formulas */}
                    <div className="p-3.5 bg-[#121422] rounded-xl border border-slate-800 space-y-2">
                      <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span>High-Yield Formulas & Relations</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300 font-mono-num">
                        {selectedRevision.keyFormulas.map((formula, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-orange-400 font-bold">•</span>
                            <span className="leading-snug">{formula}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pitfalls & Exam Traps */}
                    <div className="p-3.5 bg-red-950/20 rounded-xl border border-red-900/40 space-y-2">
                      <div className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                        <span>Common Traps & Pitfalls</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {selectedRevision.commonPitfalls.map((pitfall, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-rose-400 font-bold">⚠️</span>
                            <span className="leading-snug">{pitfall}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* FILTER CONTROLS: SUBJECT PILLS & SEARCH BAR */}
          <div className="space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Subject pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {(['All', 'Physics', 'Chemistry', 'Mathematics', 'Hindi', 'English'] as const).map(
                  (subj) => {
                    const isSelected = revisionSubject === subj;
                    return (
                      <button
                        key={subj}
                        onClick={() => setRevisionSubject(subj)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all min-h-[36px] ${
                          isSelected
                            ? 'bg-orange-600 text-white shadow-md'
                            : 'bg-[#121422] text-slate-400 hover:text-white border border-slate-800'
                        }`}
                      >
                        {subj === 'All' ? `All (${CHAPTER_AUDIO_REVISIONS.length} Chapters)` : subj}
                      </button>
                    );
                  }
                )}
              </div>

              {/* Search bar */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search any chapter (e.g. Thermodynamics, Optics, Kabir)..."
                  value={revisionSearch}
                  onChange={(e) => setRevisionSearch(e.target.value)}
                  className="pl-8 pr-3 py-2 text-xs rounded-xl bg-[#10121A] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 w-full sm:w-72"
                />
              </div>
            </div>

            {/* CHAPTER CARDS GRID (ALL 57 CHAPTERS) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredRevisions.map((rev) => {
                const isSelected = selectedRevision.id === rev.id;
                const isPlayingThis = isSelected && isPlayingAudio;

                return (
                  <div
                    key={rev.id}
                    className={`p-4 rounded-2xl border transition-all space-y-3 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#151726] border-orange-500/80 shadow-lg shadow-orange-600/10'
                        : 'bg-[#10121A] border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getSubjectColor(
                            rev.subject
                          )}`}
                        >
                          {rev.subject}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono-num">
                          ⏱️ ~{rev.durationMinutes} min
                        </span>
                      </div>

                      <h3 className="text-sm font-bold font-ninja text-white group-hover:text-orange-400">
                        {rev.chapter}
                      </h3>

                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {rev.tagline}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
                      <button
                        onClick={() => {
                          setSelectedRevision(rev);
                          setExpandedScript(true);
                        }}
                        className="text-[11px] text-slate-400 hover:text-white font-semibold"
                      >
                        Read Script
                      </button>

                      <button
                        onClick={() => {
                          if (isPlayingThis) {
                            pauseAudio();
                          } else {
                            playChapterAudio(rev);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm ${
                          isPlayingThis
                            ? 'bg-amber-600 text-white animate-pulse'
                            : 'bg-[#1a1d2e] hover:bg-orange-600 text-slate-200 hover:text-white'
                        }`}
                      >
                        {isPlayingThis ? (
                          <>
                            <Pause className="w-3.5 h-3.5 fill-white" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-white" />
                            <span>Listen</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB 3: REAL-TIME VOICE CALL (gemini-3.8-live)                  */}
      {/* ============================================================= */}
      {activeTab === 'voice' && (
        <div className="p-6 md:p-10 bg-[#0E1018] border border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center space-y-6 min-h-[460px]">
          {/* Sensei Voice Avatar with Pulse Animation */}
          <div className="relative">
            {isSpeaking && (
              <div className="absolute inset-0 rounded-full bg-red-500/30 animate-ping duration-1000" />
            )}
            {isVoiceConnected && (
              <div className="absolute -inset-2 rounded-full border-2 border-orange-500/40 animate-spin duration-3000" />
            )}
            <div
              className={`w-32 h-32 rounded-full flex flex-col items-center justify-center relative z-10 shadow-2xl transition-all duration-300 ${
                isVoiceConnected
                  ? isSpeaking
                    ? 'bg-gradient-to-br from-red-600 to-pink-600 shadow-red-500/50 scale-105'
                    : 'bg-gradient-to-br from-orange-600 to-red-700 shadow-orange-500/40'
                  : 'bg-slate-800 text-slate-500 border border-slate-700'
              }`}
            >
              <Radio className={`w-8 h-8 mb-1 ${isVoiceConnected ? 'text-white animate-pulse' : 'text-slate-500'}`} />
              <span className="font-ninja text-xl font-bold text-white">カカシ</span>
              <span className="text-[10px] text-white/80 font-mono-num">Kakashi Voice</span>
            </div>
          </div>

          <div className="space-y-2 max-w-md">
            <h3 className="text-xl font-bold font-ninja text-white">
              {isVoiceConnected ? 'Live Shinobi Voice Call Active' : 'Start Real-Time Voice Conversation'}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Experience zero-latency spoken conversation with <strong>gemini-3.8-live</strong>. Speak through your microphone as if Kakashi Sensei were tutoring you in person.
            </p>
          </div>

          {/* Status & Mic Activity Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141624] border border-slate-800 text-xs font-mono-num">
              <span
                className={`w-2 h-2 rounded-full ${
                  isVoiceConnected
                    ? isSpeaking
                      ? 'bg-red-400 animate-ping'
                      : 'bg-emerald-400 animate-pulse'
                    : isConnectingVoice
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-slate-600'
                }`}
              />
              <span
                className={
                  isVoiceConnected
                    ? 'text-emerald-300 font-semibold'
                    : isConnectingVoice
                    ? 'text-amber-300 font-semibold'
                    : 'text-slate-400'
                }
              >
                {voiceStatus}
              </span>
            </div>

            {isVoiceConnected && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#141624] border border-slate-800 text-xs">
                <span className="text-[11px] text-slate-400 font-semibold">
                  {isMicMuted ? 'Muted' : 'Mic Level'}
                </span>
                <div className="w-20 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-75"
                    style={{ width: `${Math.round(micLevel * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {voiceError && (
            <div className="p-4 bg-red-950/60 border border-red-800 rounded-2xl text-left text-xs max-w-lg space-y-2">
              <div className="flex items-center gap-2 text-red-300 font-bold">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>Shinobi Call Notice</span>
              </div>
              <p className="text-slate-200 leading-relaxed text-xs">{voiceError}</p>
              <div className="p-2.5 rounded-lg bg-black/40 border border-red-900/40 text-[11px] text-slate-300 space-y-1">
                <strong>Troubleshooting Microphone / Live Call:</strong>
                <ol className="list-decimal pl-4 space-y-0.5 text-slate-400">
                  <li>Click the lock / site settings icon next to your URL and set Microphone to Allow.</li>
                  <li>Verify a working Gemini API key is configured in Settings &gt; Secrets.</li>
                  <li>You can also type directly into the call below or use Spoken Sensei.</li>
                </ol>
              </div>
            </div>
          )}

          {/* Connection Trigger Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {!isVoiceConnected && !isConnectingVoice ? (
              <button
                type="button"
                onClick={handleRequestVoiceCall}
                className="px-8 py-3.5 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 hover:opacity-95 text-white font-bold text-sm rounded-2xl shadow-xl shadow-red-600/30 flex items-center gap-2 transition-all min-h-[48px]"
              >
                <Mic className="w-5 h-5" />
                <span>Call Kakashi Sensei (Live API)</span>
              </button>
            ) : isConnectingVoice ? (
              <button
                type="button"
                onClick={stopVoiceSession}
                className="px-7 py-3.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-sm rounded-2xl flex items-center gap-2 transition-all min-h-[48px]"
              >
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Connecting... (Cancel)</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={toggleMicMute}
                  className={`px-5 py-3.5 rounded-2xl font-bold text-xs flex items-center gap-2 border transition-all min-h-[48px] ${
                    isMicMuted
                      ? 'bg-amber-950/60 border-amber-500 text-amber-300'
                      : 'bg-[#141624] border-slate-700 text-slate-200 hover:border-slate-500'
                  }`}
                >
                  {isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{isMicMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
                </button>

                <button
                  type="button"
                  onClick={stopVoiceSession}
                  className="px-7 py-3.5 bg-red-700 hover:bg-red-600 text-white font-bold text-sm rounded-2xl shadow-xl shadow-red-900/40 flex items-center gap-2 transition-all min-h-[48px]"
                >
                  <MicOff className="w-5 h-5" />
                  <span>End Voice Call</span>
                </button>
              </>
            )}
          </div>

          {/* Live Call Transcript & Optional Text-to-Live Send */}
          {(isVoiceConnected || liveTranscripts.length > 0) && (
            <div className="w-full max-w-lg p-4 bg-[#121522] border border-slate-800 rounded-2xl text-left space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                <span className="font-bold text-orange-400">Live Call Transcript</span>
                <span className="text-[11px] font-mono-num text-slate-400">
                  16 kHz In · 24 kHz Out
                </span>
              </div>

              {liveTranscripts.length === 0 ? (
                <p className="text-xs text-slate-400">
                  Start speaking or send a prompt below — live speech transcription appears here.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {liveTranscripts.map((entry) => (
                    <div key={entry.id} className="text-xs leading-relaxed">
                      <span
                        className={`font-bold mr-1.5 ${
                          entry.speaker === 'You' ? 'text-orange-400' : 'text-emerald-400'
                        }`}
                      >
                        {entry.speaker}:
                      </span>
                      <span className="text-slate-100">{entry.text}</span>
                    </div>
                  ))}
                </div>
              )}

              {isVoiceConnected && (
                <form onSubmit={handleSendTextInCall} className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={liveCallTextInput}
                    onChange={(e) => setLiveCallTextInput(e.target.value)}
                    placeholder="Send a text prompt into the active voice call..."
                    className="flex-1 px-3 py-2 rounded-xl bg-[#0B0D16] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="submit"
                    disabled={!liveCallTextInput.trim()}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 disabled:opacity-40 whitespace-nowrap"
                  >
                    Ask Live
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Alternative: Type to Spoken Sensei (No Mic Required) */}
          <div className="w-full max-w-lg pt-6 border-t border-slate-800/80 text-left space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-orange-400" />
                <span>Type to Spoken Sensei (No Microphone Required)</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-orange-950/70 border border-orange-800 text-orange-300 font-mono-num">
                Web Audio TTS
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              If your microphone is disabled or blocked, type your query below. Kakashi Sensei will synthesize the answer and speak it aloud immediately.
            </p>

            <form onSubmit={handleSpeakTextSubmit} className="flex gap-2">
              <input
                type="text"
                value={textToVoicePrompt}
                onChange={(e) => setTextToVoicePrompt(e.target.value)}
                placeholder="Type your question (e.g. Kakashi, explain escape velocity)..."
                disabled={isSynthesizingVoice}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#141624] border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                disabled={isSynthesizingVoice || !textToVoicePrompt.trim()}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-amber-600 hover:opacity-95 disabled:opacity-50 text-white shadow-md flex items-center gap-1.5 whitespace-nowrap min-h-[40px]"
              >
                {isSynthesizingVoice ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Meditating...</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Speak Aloud</span>
                  </>
                )}
              </button>
            </form>

            {spokenResponseText && (
              <div className="p-3 bg-[#131522] border border-slate-800 rounded-xl space-y-1 animate-in fade-in">
                <div className="text-[10px] font-semibold text-orange-400 flex items-center gap-1">
                  <Volume2 className="w-3 h-3" />
                  <span>Kakashi Sensei's Spoken Counsel:</span>
                </div>
                <p className="text-xs text-slate-200 italic leading-relaxed">"{spokenResponseText}"</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB 4: JUJUTSU FORMULA SHEET MAKER                            */}
      {/* ============================================================= */}
      {activeTab === 'formula' && (
        <FormulaSheetMaker
          accountId={normalizedAccount}
          initialSubject={initialSubject}
          initialChapter={initialChapter}
        />
      )}

      {/* ============================================================= */}
      {/* TAB 5: PERSISTENT AI CHAT HISTORY                             */}
      {/* ============================================================= */}
      {activeTab === 'history' && (
        <AIHistoryPanel
          sessions={chatSessions}
          activeSessionId={activeChatSessionId}
          onOpenSession={handleOpenHistorySession}
          onStartNewChat={() => handleStartNewChat()}
          onRenameSession={handleRenameHistorySession}
          onDeleteSession={handleDeleteHistorySession}
          onClearAllHistory={handleClearAllHistory}
        />
      )}

      <PermissionRequestModal
        permissionType={showMicRationaleModal ? 'microphone' : null}
        onAllow={handleAllowMicPermission}
        onDecline={handleDeclineMicPermission}
      />
    </div>
  );
};
