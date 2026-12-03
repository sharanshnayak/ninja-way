import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  Bookmark,
  BookmarkCheck,
  FileText,
  Download,
  Printer,
  Trash2,
  BookOpen,
  AlertTriangle,
  Zap,
  Target,
  FlaskConical,
  Atom,
  Binary,
  Library,
  AlertCircle,
  Edit3,
} from 'lucide-react';
import { FormulaSheetRecord, Subject } from '../types';
import { getChaptersForSubject } from '../data/questionBanks';
import {
  loadFormulaSheetsForAccount,
  saveFormulaSheetForAccount,
  deleteFormulaSheetForAccount,
} from '../utils/storage';
import {
  copyToClipboard,
  formatFormulaSheetAsText,
  exportFormulaSheetAsTxt,
  exportFormulaSheetAsPdf,
} from '../utils/formulaSheetExporter';

type FormulaSubject = 'Physics' | 'Chemistry' | 'Mathematics';

interface FormulaSheetMakerProps {
  accountId: string;
  initialSubject?: Subject;
  initialChapter?: string;
}

const FORMULA_SUBJECTS: { id: FormulaSubject; label: string; icon: React.ReactNode; accent: string }[] = [
  {
    id: 'Physics',
    label: 'Physics',
    icon: <Atom className="w-4 h-4" />,
    accent: 'from-violet-600 to-indigo-600 border-violet-500/60',
  },
  {
    id: 'Chemistry',
    label: 'Chemistry',
    icon: <FlaskConical className="w-4 h-4" />,
    accent: 'from-purple-600 to-fuchsia-600 border-fuchsia-500/60',
  },
  {
    id: 'Mathematics',
    label: 'Mathematics',
    icon: <Binary className="w-4 h-4" />,
    accent: 'from-rose-600 to-violet-700 border-rose-500/60',
  },
];

export const FormulaSheetMaker: React.FC<FormulaSheetMakerProps> = ({
  accountId,
  initialSubject,
  initialChapter,
}) => {
  const defaultSubject: FormulaSubject =
    initialSubject === 'Chemistry' || initialSubject === 'Mathematics' ? initialSubject : 'Physics';

  const [subject, setSubject] = useState<FormulaSubject>(defaultSubject);
  const officialChapters = useMemo(() => getChaptersForSubject(subject), [subject]);

  const [selectedChapter, setSelectedChapter] = useState<string>(() => {
    if (initialChapter && getChaptersForSubject(defaultSubject).includes(initialChapter)) {
      return initialChapter;
    }
    return getChaptersForSubject(defaultSubject)[0] || '';
  });

  const [useCustomChapter, setUseCustomChapter] = useState<boolean>(false);
  const [customChapterInput, setCustomChapterInput] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [activeSheet, setActiveSheet] = useState<FormulaSheetRecord | null>(null);
  const [savedSheets, setSavedSheets] = useState<FormulaSheetRecord[]>(() =>
    loadFormulaSheetsForAccount(accountId)
  );
  const [copiedFullSheet, setCopiedFullSheet] = useState<boolean>(false);
  const [copiedFormulaKey, setCopiedFormulaKey] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState<boolean>(false);
  const [showSavedLibrary, setShowSavedLibrary] = useState<boolean>(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    setSavedSheets(loadFormulaSheetsForAccount(accountId));
  }, [accountId]);

  useEffect(() => {
    if (!officialChapters.includes(selectedChapter)) {
      setSelectedChapter(officialChapters[0] || '');
    }
  }, [officialChapters, selectedChapter]);

  const effectiveChapterName = useCustomChapter ? customChapterInput.trim() : selectedChapter.trim();
  const isAlreadySaved = useMemo(() => {
    if (!activeSheet) return false;
    return savedSheets.some((s) => s.id === activeSheet.id);
  }, [activeSheet, savedSheets]);

  const handleGenerate = async () => {
    if (!effectiveChapterName || effectiveChapterName.length < 2) {
      setErrorMsg('Please select a chapter or enter a custom chapter name (at least 2 characters).');
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);
    setSavedToast(false);

    try {
      const response = await fetch('/api/formula-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          chapterName: effectiveChapterName,
          isCustomChapter: useCustomChapter,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.sheet) {
        throw new Error(data.error || 'Failed to generate formula sheet.');
      }

      const nowIso = new Date().toISOString();
      const created: FormulaSheetRecord = {
        id: `fs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        accountId,
        subject: data.sheet.subject,
        chapterName: data.sheet.chapterName,
        isCustomChapter: Boolean(data.sheet.isCustomChapter),
        overview: data.sheet.overview || '',
        sections: Array.isArray(data.sheet.sections) ? data.sheet.sections : [],
        shortcutsAndTricks: Array.isArray(data.sheet.shortcutsAndTricks)
          ? data.sheet.shortcutsAndTricks
          : [],
        jeeConcepts: Array.isArray(data.sheet.jeeConcepts) ? data.sheet.jeeConcepts : [],
        commonMistakes: Array.isArray(data.sheet.commonMistakes)
          ? data.sheet.commonMistakes
          : [],
        createdAt: nowIso,
        updatedAt: nowIso,
        modelUsed: data.sheet.modelUsed || 'gemini-4-hydrogen',
      };

      setActiveSheet(created);
    } catch (err: any) {
      console.error('Formula sheet error:', err);
      setErrorMsg(err?.message || 'Unable to generate formula sheet right now. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveSheet = () => {
    if (!activeSheet) return;
    const updated = saveFormulaSheetForAccount({
      ...activeSheet,
      accountId,
    });
    setSavedSheets(updated);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2400);
  };

  const handleDeleteSaved = (sheetId: string) => {
    const updated = deleteFormulaSheetForAccount(accountId, sheetId);
    setSavedSheets(updated);
    setDeleteConfirmId(null);
  };

  const handleCopyFullSheet = async () => {
    if (!activeSheet) return;
    const ok = await copyToClipboard(formatFormulaSheetAsText(activeSheet));
    if (ok) {
      setCopiedFullSheet(true);
      window.setTimeout(() => setCopiedFullSheet(false), 2200);
    }
  };

  const handleCopySingleFormula = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedFormulaKey(key);
      window.setTimeout(() => setCopiedFormulaKey(null), 1800);
    }
  };

  const handlePrintSheet = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* JJK Cursed Technique Control Header */}
      <div className="p-5 md:p-7 rounded-3xl bg-gradient-to-br from-[#160D28] via-[#100B1C] to-[#0A0812] border border-violet-500/40 shadow-2xl shadow-violet-950/50 space-y-5 print:hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-violet-600/25 border border-violet-500/50 text-[10px] font-bold text-violet-300 uppercase tracking-widest">
                Domain Archive · Limitless
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-rose-600/20 border border-rose-500/40 text-[10px] font-bold text-rose-300 uppercase tracking-widest">
                JEE Main &amp; Advanced Verified
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-black font-ninja text-white tracking-wide flex items-center gap-2.5">
              <span>JUJUTSU FORMULA SHEET MAKER</span>
              <span className="text-lg text-violet-400 select-none">呪術</span>
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Summon an ultra-structured, topic-wise formula grimoire with variable definitions, SI units, mathematical relationships, special conditions, exam shortcuts, and trap alerts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSavedLibrary((prev) => !prev)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 border transition-all self-start md:self-center shrink-0 min-h-[42px] ${
              showSavedLibrary
                ? 'bg-violet-600 text-white border-violet-400 shadow-lg shadow-violet-600/30'
                : 'bg-[#141024] text-violet-200 border-violet-500/40 hover:border-violet-400'
            }`}
          >
            <Library className="w-4 h-4" />
            <span>Saved Grimoires ({savedSheets.length})</span>
          </button>
        </div>

        {/* Subject Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {FORMULA_SUBJECTS.map((item) => {
            const active = subject === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubject(item.id)}
                className={`p-3 rounded-2xl border font-bold text-xs flex items-center justify-center gap-2 transition-all min-h-[46px] ${
                  active
                    ? `bg-gradient-to-r ${item.accent} text-white shadow-lg shadow-violet-700/25`
                    : 'bg-[#120F20] border-slate-800 text-slate-400 hover:text-white hover:border-violet-700/50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Chapter Picker or Custom Chapter Mode */}
        <div className="p-4 rounded-2xl bg-[#0D0A18] border border-violet-900/50 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-violet-400" />
              <span>Select Syllabus Chapter or Enter Custom Topic</span>
            </span>

            <button
              type="button"
              onClick={() => setUseCustomChapter((prev) => !prev)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                useCustomChapter
                  ? 'bg-rose-600/25 border-rose-500/60 text-rose-200'
                  : 'bg-[#161228] border-slate-700 text-slate-300 hover:border-violet-500'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{useCustomChapter ? 'Switch to Chapter List' : 'Enter Custom Chapter Name'}</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            {!useCustomChapter ? (
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-[#151125] border border-slate-700 text-sm text-white focus:outline-none focus:border-violet-500"
              >
                {officialChapters.map((ch) => (
                  <option key={ch} value={ch} className="bg-[#151125]">
                    {ch}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={customChapterInput}
                onChange={(e) => setCustomChapterInput(e.target.value)}
                placeholder={`Enter custom ${subject} chapter (e.g., Rigid Body Rolling on Inclined Plane, Aldol Condensation)...`}
                className="flex-1 px-4 py-3 rounded-xl bg-[#151125] border border-violet-600/50 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-400"
              />
            )}

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !effectiveChapterName}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-rose-600 hover:opacity-95 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-violet-600/30 transition-all min-h-[46px] whitespace-nowrap"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Forging Cursed Formula Scroll...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Formula Sheet</span>
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Saved Formula Sheets Library */}
      {showSavedLibrary && (
        <div className="p-5 rounded-3xl bg-[#100D1D] border border-violet-500/40 space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Library className="w-4 h-4 text-violet-400" />
              <span>Saved Formula Sheets ({savedSheets.length})</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowSavedLibrary(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Close
            </button>
          </div>

          {savedSheets.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center border border-dashed border-slate-800 rounded-2xl">
              No saved formula sheets yet. Generate any chapter sheet and click "Save Sheet".
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {savedSheets.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#161129] border border-slate-800 hover:border-violet-500/60 flex items-center justify-between gap-3 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSheet(item);
                      setShowSavedLibrary(false);
                    }}
                    className="text-left flex-1 min-w-0 space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-violet-950 border border-violet-700/60 text-violet-300">
                        {item.subject}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono-num">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white truncate">{item.chapterName}</div>
                    <div className="text-[11px] text-slate-400">
                      {item.sections.length} sections ·{' '}
                      {item.sections.reduce((acc, s) => acc + s.formulas.length, 0)} formulas
                    </div>
                  </button>

                  {deleteConfirmId === item.id ? (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(item.id)}
                        className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(item.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-950/30 transition-colors shrink-0"
                      title="Delete saved formula sheet"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Active Formula Sheet Display */}
      {!activeSheet ? (
        <div className="p-10 rounded-3xl bg-[#0D0A16] border border-dashed border-violet-800/50 text-center space-y-3 print:hidden">
          <Sparkles className="w-10 h-10 text-violet-400 mx-auto" />
          <h3 className="text-base font-bold font-ninja text-white">
            Ready to Forge Your Formula Sheet
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Pick Physics, Chemistry, or Mathematics above, choose any JEE chapter (or enter a custom topic), and generate a high-yield printable formula reference.
          </p>
        </div>
      ) : (
        <div className="space-y-5 print:text-black print:bg-white">
          {/* Action Bar */}
          <div className="p-4 rounded-2xl bg-[#130E22] border border-violet-500/40 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyFullSheet}
                className="px-3.5 py-2 rounded-xl bg-[#1B1432] hover:bg-violet-700/40 border border-violet-500/40 text-xs font-bold text-violet-100 flex items-center gap-1.5 transition-all"
              >
                {copiedFullSheet ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Entire Sheet Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-violet-300" />
                    <span>Copy Entire Sheet</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSaveSheet}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isAlreadySaved || savedToast
                    ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-300'
                    : 'bg-[#1B1432] hover:bg-violet-700/40 border-violet-500/40 text-violet-100'
                }`}
              >
                {isAlreadySaved || savedToast ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{savedToast ? 'Saved to Grimoires!' : 'Saved'}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                    <span>Save Sheet</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="px-3.5 py-2 rounded-xl bg-[#1B1432] hover:bg-rose-700/30 border border-rose-500/40 text-xs font-bold text-rose-200 flex items-center gap-1.5 transition-all"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => exportFormulaSheetAsTxt(activeSheet)}
                className="px-3.5 py-2 rounded-xl bg-[#161B2E] hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                <span>Export TXT</span>
              </button>

              <button
                type="button"
                onClick={() => exportFormulaSheetAsPdf(activeSheet)}
                className="px-3.5 py-2 rounded-xl bg-[#161B2E] hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-rose-400" />
                <span>Export PDF</span>
              </button>

              <button
                type="button"
                onClick={handlePrintSheet}
                className="px-3.5 py-2 rounded-xl bg-[#161B2E] hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-all"
              >
                <Printer className="w-3.5 h-3.5 text-amber-400" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* 1. Chapter Name, Subject & Overview */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#161029] via-[#100C1E] to-[#0A0812] border border-violet-500/50 shadow-xl space-y-3 print:border-slate-300 print:bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-violet-600/30 border border-violet-400/50 text-xs font-bold text-violet-200 uppercase print:border-slate-400 print:text-black">
                  {activeSheet.subject}
                </span>
                {activeSheet.isCustomChapter && (
                  <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-500/40 text-[10px] font-bold text-rose-300">
                    Custom Topic
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono-num text-slate-400 print:text-slate-700">
                Generated {new Date(activeSheet.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-black font-ninja text-white tracking-wide print:text-black">
              {activeSheet.chapterName}
            </h1>

            {activeSheet.overview && (
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed print:text-slate-800">
                {activeSheet.overview}
              </p>
            )}
          </div>

          {/* 2-7. Topic-Wise Formula Sections */}
          <div className="space-y-5">
            {activeSheet.sections.map((section, sIdx) => (
              <div
                key={sIdx}
                className="p-5 md:p-6 rounded-3xl bg-[#0F0C1A] border border-violet-900/60 space-y-4 print:border-slate-300 print:bg-white print:break-inside-avoid-page"
              >
                <div className="border-b border-violet-900/50 pb-3 print:border-slate-300">
                  <h2 className="text-lg font-black font-ninja text-violet-300 flex items-center gap-2 print:text-black">
                    <span className="w-6 h-6 rounded-lg bg-violet-600/30 border border-violet-500/50 text-xs font-mono-num flex items-center justify-center text-white print:text-black print:border-slate-400">
                      {sIdx + 1}
                    </span>
                    <span>{section.sectionTitle}</span>
                  </h2>
                  {section.summary && (
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed print:text-slate-700">
                      {section.summary}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  {section.formulas.map((f, fIdx) => {
                    const formulaKey = `${sIdx}-${fIdx}`;
                    const copyPayload = `${f.name}\nFormula: ${f.formula}\nSI Units: ${f.siUnits || 'N/A'}\nVariables: ${f.variables.join('; ')}\nNote: ${f.explanation}`;
                    const isCopied = copiedFormulaKey === formulaKey;

                    return (
                      <div
                        key={formulaKey}
                        className={`p-4 md:p-5 rounded-2xl border space-y-3 transition-all print:border-slate-300 print:bg-white ${
                          f.isKeyFormula
                            ? 'bg-gradient-to-br from-[#1C1233] to-[#120D22] border-amber-400/60 shadow-lg shadow-amber-950/20'
                            : 'bg-[#141022] border-slate-800'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-white print:text-black">
                              {sIdx + 1}.{fIdx + 1} {f.name}
                            </span>
                            {f.isKeyFormula && (
                              <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/60 text-[10px] font-bold text-amber-300 uppercase tracking-wider print:text-black">
                                ★ High-Yield Formula
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopySingleFormula(formulaKey, copyPayload)}
                            className="px-2.5 py-1 rounded-lg bg-[#1D1732] hover:bg-violet-600/40 border border-violet-500/40 text-[11px] font-semibold text-violet-200 flex items-center gap-1 transition-colors print:hidden"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-300">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Highlighted Mathematical Equation Box */}
                        <div className="p-3.5 rounded-xl bg-black/50 border border-violet-500/40 font-mono text-sm md:text-base font-bold text-amber-200 tracking-wide overflow-x-auto select-all print:bg-slate-100 print:text-black print:border-slate-400">
                          {f.formula}
                        </div>

                        <p className="text-xs text-slate-200 leading-relaxed print:text-slate-800">
                          {f.explanation}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="p-3 rounded-xl bg-[#0C0915] border border-slate-800/90 space-y-1 print:bg-white print:border-slate-300">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 print:text-black">
                              Variables &amp; SI Units
                            </div>
                            {f.variables.length > 0 && (
                              <ul className="space-y-0.5 text-slate-300 print:text-slate-800">
                                {f.variables.map((v, vi) => (
                                  <li key={vi}>• {v}</li>
                                ))}
                              </ul>
                            )}
                            {f.siUnits && (
                              <div className="pt-1 text-emerald-300 font-semibold print:text-black">
                                SI Units: {f.siUnits}
                              </div>
                            )}
                          </div>

                          <div className="p-3 rounded-xl bg-[#0C0915] border border-slate-800/90 space-y-1.5 print:bg-white print:border-slate-300">
                            {f.relationship && (
                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-violet-400 print:text-black">
                                  Mathematical Relationship
                                </div>
                                <p className="text-slate-300 print:text-slate-800">{f.relationship}</p>
                              </div>
                            )}
                            {f.specialCases && f.specialCases.length > 0 && (
                              <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-400 print:text-black">
                                  Special Cases &amp; Conditions
                                </div>
                                <ul className="space-y-0.5 text-slate-300 print:text-slate-800">
                                  {f.specialCases.map((sc, sci) => (
                                    <li key={sci}>• {sc}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* 8, 9, 10: Shortcuts, JEE Concepts, Common Mistakes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="p-5 rounded-3xl bg-[#120D22] border border-amber-500/40 space-y-3 print:bg-white print:border-slate-300">
              <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 print:text-black">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Shortcuts &amp; Tricks</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-200 leading-relaxed print:text-slate-800">
                {activeSheet.shortcutsAndTricks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-3xl bg-[#120D22] border border-violet-500/40 space-y-3 print:bg-white print:border-slate-300">
              <h3 className="text-sm font-bold text-violet-300 flex items-center gap-2 print:text-black">
                <Target className="w-4 h-4 text-violet-400" />
                <span>JEE Main &amp; Adv Concepts</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-200 leading-relaxed print:text-slate-800">
                {activeSheet.jeeConcepts.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-violet-400 font-bold">{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-3xl bg-[#1A0D16] border border-rose-500/40 space-y-3 print:bg-white print:border-slate-300">
              <h3 className="text-sm font-bold text-rose-300 flex items-center gap-2 print:text-black">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Common Mistakes &amp; Notes</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-200 leading-relaxed print:text-slate-800">
                {activeSheet.commonMistakes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
