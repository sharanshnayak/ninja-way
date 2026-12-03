import React, { useState, useEffect, useMemo } from 'react';
import { Question } from '../../types';
import { ParsedQuestionLabRecord } from '../../types/lab';
import { analyzeQuestionForLab } from '../../utils/labIntelligence';
import { PhysicsLabWorkspace } from './PhysicsLabWorkspace';
import { ChemistryLabWorkspace } from './ChemistryLabWorkspace';
import {
  Sparkles,
  Upload,
  Bookmark,
  RefreshCw,
  Loader2,
  AlertTriangle,
  ArrowRight,
  Star,
  CheckCircle2,
  Eye,
  Ban,
  SlidersHorizontal,
} from 'lucide-react';

const QUESTION_LAB_HISTORY_KEY = 'ninja_way_question_lab_history_v2';

interface QuestionToLabViewProps {
  incomingQuestion?: Question | null;
  onEarnXP?: (amount: number, reason: string) => void;
}

function loadSavedHistory(): ParsedQuestionLabRecord[] {
  try {
    const raw = localStorage.getItem(QUESTION_LAB_HISTORY_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

export const QuestionToLabView: React.FC<QuestionToLabViewProps> = ({
  incomingQuestion,
  onEarnXP,
}) => {
  const [questionInput, setQuestionInput] = useState<string>(
    incomingQuestion?.question || ''
  );
  const [uploadedPreview, setUploadedPreview] = useState<string>('');
  const [uploadedMime, setUploadedMime] = useState<string>('image/png');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorState, setErrorState] = useState<{
    stage: 'parsing' | 'diagram' | 'simulation' | 'calculation';
    message: string;
  } | null>(null);
  const [simRevision, setSimRevision] = useState<number>(1);

  // User-supplied clarification inputs for missing numerical parameters
  const [clarificationInputs, setClarificationInputs] = useState<Record<string, string>>({});

  const [history, setHistory] = useState<ParsedQuestionLabRecord[]>(loadSavedHistory);
  const [activeRecord, setActiveRecord] = useState<ParsedQuestionLabRecord | null>(() => {
    if (incomingQuestion) return analyzeQuestionForLab(incomingQuestion);
    return loadSavedHistory()[0] || null;
  });

  const saveRecord = (rec: ParsedQuestionLabRecord) => {
    setHistory((prev) => {
      const next = [rec, ...prev.filter((r) => r.id !== rec.id)].slice(0, 20);
      try {
        localStorage.setItem(QUESTION_LAB_HISTORY_KEY, JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  useEffect(() => {
    if (incomingQuestion) {
      setQuestionInput(incomingQuestion.question);
      setUploadedPreview('');
      setErrorState(null);
      setClarificationInputs({});
      const analyzed = analyzeQuestionForLab(incomingQuestion);
      setActiveRecord(analyzed);
      setSimRevision((r) => r + 1);
      saveRecord(analyzed);
    }
  }, [incomingQuestion]);

  const activeImagePreview = uploadedPreview || incomingQuestion?.image || '';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedMime(file.type || 'image/png');
    setErrorState(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
      }
    };
    reader.onerror = () => {
      setErrorState({
        stage: 'diagram',
        message: 'Could not read the uploaded diagram file. Try another PNG, JPG, or PDF.',
      });
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeWithAI = async () => {
    if (!questionInput.trim() && !activeImagePreview) return;
    setIsAnalyzing(true);
    setErrorState(null);

    try {
      const baseImage = uploadedPreview || undefined;
      const resp = await fetch('/api/lab/parse-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText: questionInput,
          imageBase64: baseImage,
          mimeType: uploadedMime,
          subjectHint: incomingQuestion?.subject,
          chapterHint: incomingQuestion?.chapter,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'AI question parser returned an error.');
      }

      // Cross-check with deterministic local analysis to retain robust parameter defaults
      const localBaseline = analyzeQuestionForLab({
        question: data.questionTextExtracted || questionInput,
        subject: data.subject || incomingQuestion?.subject,
        chapter: data.chapter || incomingQuestion?.chapter,
        section: data.topic || incomingQuestion?.section,
        solution: incomingQuestion?.solution,
        image: activeImagePreview || undefined,
      });

      const record: ParsedQuestionLabRecord = {
        ...localBaseline,
        id: `qlab-${Date.now()}`,
        sourceQuestionId: incomingQuestion?.id,
        questionText: data.questionTextExtracted || questionInput || localBaseline.questionText,
        subject: data.subject === 'Chemistry' ? 'Chemistry' : 'Physics',
        chapter: data.chapter || localBaseline.chapter,
        topic: data.topic || localBaseline.topic,
        concept: data.concept || localBaseline.concept,
        labStatus: data.labStatus || localBaseline.labStatus,
        eligibilityReason: data.eligibilityReason || localBaseline.eligibilityReason,
        extractedValues:
          Array.isArray(data.extractedValues) && data.extractedValues.length > 0
            ? data.extractedValues
            : localBaseline.extractedValues,
        unknownQuantities:
          Array.isArray(data.unknownQuantities) && data.unknownQuantities.length > 0
            ? data.unknownQuantities
            : localBaseline.unknownQuantities,
        formulas:
          Array.isArray(data.formulas) && data.formulas.length > 0
            ? data.formulas
            : localBaseline.formulas,
        scientificLaws:
          Array.isArray(data.scientificLaws) && data.scientificLaws.length > 0
            ? data.scientificLaws
            : localBaseline.scientificLaws,
        chemicalSubstances:
          Array.isArray(data.chemicalSubstances) && data.chemicalSubstances.length > 0
            ? data.chemicalSubstances
            : localBaseline.chemicalSubstances,
        reactionConditions:
          Array.isArray(data.reactionConditions) && data.reactionConditions.length > 0
            ? data.reactionConditions
            : localBaseline.reactionConditions,
        diagramContext: data.diagramContext || localBaseline.diagramContext,
        missingOrAmbiguous:
          Array.isArray(data.missingOrAmbiguous) ? data.missingOrAmbiguous : localBaseline.missingOrAmbiguous,
        physicsTopicId: data.physicsTopicId || localBaseline.physicsTopicId,
        physicsParams: {
          ...(localBaseline.physicsParams || {}),
          ...(data.physicsParams || {}),
        },
        chemistryMode: data.chemistryMode || localBaseline.chemistryMode,
        chemistryReactionId: data.chemistryReactionId || localBaseline.chemistryReactionId,
        chemistryParams: {
          ...(localBaseline.chemistryParams || {}),
          ...(data.chemistryParams || {}),
        },
        balancedEquation: data.balancedEquation || localBaseline.balancedEquation,
        stepByStepMath:
          Array.isArray(data.stepByStepMath) && data.stepByStepMath.length > 0
            ? data.stepByStepMath
            : localBaseline.stepByStepMath,
        whyItHappens: data.whyItHappens || localBaseline.whyItHappens,
        finalResultSummary: data.finalResultSummary || localBaseline.finalResultSummary,
        createdAt: new Date().toISOString(),
      };

      setClarificationInputs({});
      setActiveRecord(record);
      setSimRevision((r) => r + 1);
      saveRecord(record);
    } catch (err: any) {
      setErrorState({
        stage: 'parsing',
        message: err?.message || 'AI parsing unavailable — configured using deterministic syllabus engine.',
      });
      if (questionInput.trim()) {
        const local = analyzeQuestionForLab({
          question: questionInput,
          subject: incomingQuestion?.subject,
          chapter: incomingQuestion?.chapter,
          image: activeImagePreview || undefined,
        });
        setActiveRecord(local);
        setSimRevision((r) => r + 1);
        saveRecord(local);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Suggest clarification fields when numerical parameters are missing or ambiguous
  const clarificationFields = useMemo(() => {
    if (!activeRecord?.missingOrAmbiguous || activeRecord.missingOrAmbiguous.length === 0) return [];
    if (activeRecord.subject === 'Physics') {
      const topic = activeRecord.physicsTopicId || '';
      if (topic === 'inclined_plane' || topic === 'newtons_laws_friction') {
        return [
          { key: 'mass', label: 'Mass (m)', unit: 'kg', defaultStr: String(activeRecord.physicsParams?.mass ?? 5) },
          { key: 'angle', label: 'Incline Angle (θ)', unit: '°', defaultStr: String(activeRecord.physicsParams?.angle ?? 30) },
          { key: 'mu', label: 'Friction Coeff (μ)', unit: '', defaultStr: String(activeRecord.physicsParams?.mu ?? 0.2) },
        ];
      }
      if (topic === 'projectile_motion') {
        return [
          { key: 'u', label: 'Launch Speed (u)', unit: 'm/s', defaultStr: String(activeRecord.physicsParams?.u ?? 20) },
          { key: 'angle', label: 'Launch Angle (θ)', unit: '°', defaultStr: String(activeRecord.physicsParams?.angle ?? 45) },
        ];
      }
      if (topic === 'pendulum_shm' || topic === 'simple_pendulum' || topic === 'time_period_pendulum') {
        return [
          { key: 'length', label: 'Pendulum Length (L)', unit: 'm', defaultStr: String(activeRecord.physicsParams?.length ?? 1.0) },
          { key: 'g', label: 'Gravity (g)', unit: 'm/s²', defaultStr: String(activeRecord.physicsParams?.g ?? 9.8) },
        ];
      }
      if (topic === 'atwood_machine' || topic === 'pulley_systems') {
        return [
          { key: 'm1', label: 'Mass m₁', unit: 'kg', defaultStr: String(activeRecord.physicsParams?.m1 ?? 6) },
          { key: 'm2', label: 'Mass m₂', unit: 'kg', defaultStr: String(activeRecord.physicsParams?.m2 ?? 4) },
          { key: 'g', label: 'Gravity (g)', unit: 'm/s²', defaultStr: String(activeRecord.physicsParams?.g ?? 9.8) },
        ];
      }
      if (topic === 'banking_roads' || topic === 'circular_motion' || topic === 'centripetal_force') {
        return [
          { key: 'radius', label: 'Track Radius (R)', unit: 'm', defaultStr: String(activeRecord.physicsParams?.radius ?? 50) },
          { key: 'bankAngle', label: 'Banking Angle (θ)', unit: '°', defaultStr: String(activeRecord.physicsParams?.bankAngle ?? 15) },
          { key: 'speed', label: 'Speed (v)', unit: 'm/s', defaultStr: String(activeRecord.physicsParams?.speed ?? 20) },
        ];
      }
      if (topic === 'boat_water_resistance') {
        return [
          { key: 'mass', label: 'Boat Mass (m)', unit: 'kg', defaultStr: String(activeRecord.physicsParams?.mass ?? 100) },
          { key: 'v0', label: 'Initial Speed (v₀)', unit: 'm/s', defaultStr: String(activeRecord.physicsParams?.v0 ?? 10) },
          { key: 'dragK', label: 'Drag Coeff (k)', unit: 'kg/s', defaultStr: String(activeRecord.physicsParams?.dragK ?? 20) },
        ];
      }
      return [
        { key: 'mass', label: 'Mass (m)', unit: 'kg', defaultStr: String(activeRecord.physicsParams?.mass ?? 5) },
        { key: 'u', label: 'Speed (u)', unit: 'm/s', defaultStr: String(activeRecord.physicsParams?.u ?? 10) },
      ];
    }

    if (activeRecord.chemistryMode === 'electrochemistry') {
      return [
        { key: 'concAnode', label: '[Anode Ion]', unit: 'M', defaultStr: String(activeRecord.chemistryParams?.concAnode ?? 1.0) },
        { key: 'concCathode', label: '[Cathode Ion]', unit: 'M', defaultStr: String(activeRecord.chemistryParams?.concCathode ?? 1.0) },
      ];
    }
    return [
      { key: 'volA', label: 'Vol Reagent A', unit: 'mL', defaultStr: String(activeRecord.chemistryParams?.volA ?? 25) },
      { key: 'molA', label: 'Molarity A', unit: 'M', defaultStr: String(activeRecord.chemistryParams?.molA ?? 0.2) },
      { key: 'volB', label: 'Vol Reagent B', unit: 'mL', defaultStr: String(activeRecord.chemistryParams?.volB ?? 25) },
      { key: 'molB', label: 'Molarity B', unit: 'M', defaultStr: String(activeRecord.chemistryParams?.molB ?? 0.2) },
    ];
  }, [activeRecord]);

  const handleApplyClarifications = () => {
    if (!activeRecord) return;
    const updatedValues = [...activeRecord.extractedValues];
    const nextPhysicsParams = { ...(activeRecord.physicsParams || {}) };
    const nextChemParams = { ...(activeRecord.chemistryParams || {}) };

    clarificationFields.forEach((f) => {
      const raw = clarificationInputs[f.key] ?? f.defaultStr;
      const parsed = parseFloat(raw);
      if (Number.isNaN(parsed)) return;

      if (activeRecord.subject === 'Physics') {
        nextPhysicsParams[f.key] = parsed;
        if (f.key === 'angle') {
          nextPhysicsParams.incDeg = parsed;
          nextPhysicsParams.bankAngle = parsed;
        }
        if (f.key === 'u') {
          nextPhysicsParams.v0 = parsed;
          nextPhysicsParams.u0 = parsed;
        }
      } else {
        (nextChemParams as Record<string, any>)[f.key] = parsed;
      }

      const existingIdx = updatedValues.findIndex((ev) => ev.label === f.label);
      const token = { label: f.label, symbol: f.key, value: String(parsed), unit: f.unit };
      if (existingIdx >= 0) updatedValues[existingIdx] = token;
      else updatedValues.push(token);
    });

    const updatedRecord: ParsedQuestionLabRecord = {
      ...activeRecord,
      physicsParams: nextPhysicsParams,
      chemistryParams: nextChemParams,
      extractedValues: updatedValues,
      missingOrAmbiguous: [],
      wasModified: true,
    };
    setActiveRecord(updatedRecord);
    setSimRevision((r) => r + 1);
    saveRecord(updatedRecord);
  };

  const toggleFavorite = (id: string) => {
    setHistory((prev) => {
      const next = prev.map((r) => (r.id === id ? { ...r, isFavorite: !r.isFavorite } : r));
      try {
        localStorage.setItem(QUESTION_LAB_HISTORY_KEY, JSON.stringify(next));
      } catch (_) {}
      return next;
    });
    if (activeRecord?.id === id) {
      setActiveRecord({ ...activeRecord, isFavorite: !activeRecord.isFavorite });
    }
  };

  const statusBadge =
    activeRecord?.labStatus === 'LAB AVAILABLE'
      ? {
          cls: 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300',
          icon: CheckCircle2,
          label: 'LAB AVAILABLE',
        }
      : activeRecord?.labStatus === 'CONCEPT VISUALIZATION'
      ? {
          cls: 'bg-cyan-950/50 border-cyan-500/40 text-cyan-300',
          icon: Eye,
          label: 'CONCEPT VISUALIZATION',
        }
      : {
          cls: 'bg-amber-950/50 border-amber-500/40 text-amber-300',
          icon: Ban,
          label: 'NOT SUITABLE FOR LAB',
        };

  return (
    <div className="space-y-4">
      {/* Top Question Input / Image / PDF Uploader */}
      <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Question-to-Experiment Intelligence
            </div>
            <h2 className="text-lg font-black font-ninja text-white">
              Inspect Any JEE Question in the Synchronized Virtual Lab
            </h2>
          </div>

          {activeRecord && (
            <div className="flex items-center gap-2.5 text-xs font-mono-num">
              <span
                className={`px-2.5 py-1 rounded-lg border font-bold inline-flex items-center gap-1.5 ${statusBadge.cls}`}
              >
                <statusBadge.icon className="w-3.5 h-3.5" />
                <span>{statusBadge.label}</span>
              </span>
              <span className="text-slate-300 font-semibold">{activeRecord.subject}</span>
              <button
                type="button"
                onClick={() => toggleFavorite(activeRecord.id)}
                className={`p-1.5 rounded-lg border ${
                  activeRecord.isFavorite
                    ? 'border-amber-500 text-amber-400 bg-amber-950/30'
                    : 'border-slate-700 text-slate-400'
                }`}
                title="Bookmark Experiment"
              >
                <Star className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <textarea
            rows={2}
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            placeholder="Paste any Physics or Chemistry JEE problem statement here (or upload a question screenshot / PDF)..."
            className="lg:col-span-8 p-3 rounded-xl bg-[#08090D] border border-slate-700 text-xs text-white focus:outline-none focus:border-orange-500"
          />

          <div className="lg:col-span-4 flex flex-col justify-between gap-2">
            <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#141624] border border-dashed border-slate-600 hover:border-orange-500 text-xs text-slate-300 cursor-pointer">
              <Upload className="w-4 h-4 text-orange-400" />
              <span className="truncate">
                {uploadedPreview ? 'Uploaded Image / PDF Ready' : 'Upload Question Image or PDF'}
              </span>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={isAnalyzing || (!questionInput.trim() && !activeImagePreview)}
                onClick={handleAnalyzeWithAI}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white disabled:opacity-40 flex items-center justify-center gap-1.5"
              >
                {isAnalyzing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>Analyze with AI</span>
              </button>

              {questionInput.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setErrorState(null);
                    setClarificationInputs({});
                    const quick = analyzeQuestionForLab({
                      question: questionInput,
                      subject: incomingQuestion?.subject,
                      chapter: incomingQuestion?.chapter,
                      image: activeImagePreview || undefined,
                    });
                    setActiveRecord(quick);
                    setSimRevision((r) => r + 1);
                    saveRecord(quick);
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-[#141624] border border-slate-700 text-slate-200 hover:border-cyan-500"
                  title="Instant Offline Syllabus Classification & Extraction"
                >
                  Parse Locally
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stage-wise Error Handling with Retry */}
        {errorState && (
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong className="uppercase">[{errorState.stage} stage]</strong> {errorState.message}
              </span>
            </div>
            <button
              type="button"
              onClick={handleAnalyzeWithAI}
              className="px-3 py-1 rounded-lg bg-amber-600 text-white font-bold text-[11px] hover:bg-amber-500"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      {/* THREE-PANEL QUESTION LAB WORKSPACE */}
      {activeRecord ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* LEFT PANEL (4 cols): Original Question, Attached Diagram, Givens, Editable Clarification */}
            <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Original Question &amp; Extracted Givens
                </span>
                <button
                  type="button"
                  onClick={handleAnalyzeWithAI}
                  className="text-[11px] font-semibold text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Re-analyze</span>
                </button>
              </div>

              <div className="p-3 rounded-xl bg-[#08090D] border border-slate-800 text-xs text-slate-200 leading-relaxed whitespace-pre-line max-h-48 overflow-y-auto">
                {activeRecord.questionText}
              </div>

              {/* Preserved Question Diagram / Uploaded Figure */}
              {activeImagePreview && (!uploadedPreview || uploadedMime.startsWith('image/')) && (
                <div className="p-2 rounded-xl bg-white border border-slate-700 space-y-1">
                  <img
                    src={activeImagePreview}
                    alt="Question diagram"
                    className="w-full max-h-44 object-contain rounded"
                  />
                  {activeRecord.diagramContext && (
                    <div className="text-[10px] text-slate-700 px-1">{activeRecord.diagramContext}</div>
                  )}
                </div>
              )}

              {/* Missing / Ambiguous Clarification Prompt + Live Editable Parameter Inputs */}
              {activeRecord.missingOrAmbiguous && activeRecord.missingOrAmbiguous.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 space-y-2.5">
                  <div className="font-bold flex items-center gap-1.5 text-amber-300">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Clarification Needed (Supply Missing Values)</span>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                    {activeRecord.missingOrAmbiguous.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                  {clarificationFields.length > 0 && activeRecord.labStatus !== 'NOT SUITABLE FOR LAB' && (
                    <div className="space-y-2 pt-1 border-t border-amber-500/20">
                      <div className="grid grid-cols-2 gap-1.5">
                        {clarificationFields.map((f) => (
                          <div key={f.key} className="space-y-0.5">
                            <label className="block text-[10px] text-amber-200/80">
                              {f.label} {f.unit ? `(${f.unit})` : ''}
                            </label>
                            <input
                              type="number"
                              step="any"
                              value={clarificationInputs[f.key] ?? f.defaultStr}
                              onChange={(e) =>
                                setClarificationInputs((prev) => ({
                                  ...prev,
                                  [f.key]: e.target.value,
                                }))
                              }
                              className="w-full px-2 py-1 rounded bg-[#08090D] border border-amber-500/40 text-xs font-mono-num text-white"
                            />
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyClarifications}
                        className="w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold"
                      >
                        Apply &amp; Update Simulation
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Extracted Values */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase text-slate-400">
                  Extracted Given Quantities
                </div>
                {activeRecord.extractedValues.length === 0 ? (
                  <div className="text-xs text-slate-500">
                    {activeRecord.labStatus === 'NOT SUITABLE FOR LAB'
                      ? 'Conceptual / theoretical problem — no laboratory apparatus inputs required.'
                      : 'No explicit numerical values parsed — adjust sliders or supply missing inputs above.'}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-1.5">
                    {activeRecord.extractedValues.map((ev, i) => (
                      <div key={i} className="p-2 rounded-lg bg-[#0B0D14] border border-slate-800 text-xs font-mono-num">
                        <div className="text-[10px] text-slate-400 truncate">{ev.label}</div>
                        <div className="font-bold text-cyan-300">
                          {ev.value} {ev.unit}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Unknown Quantities & Substances / Conditions */}
              {activeRecord.unknownQuantities && activeRecord.unknownQuantities.length > 0 && (
                <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800 text-xs space-y-1">
                  <div className="text-[10px] font-bold uppercase text-purple-300">Target Unknowns</div>
                  <div className="text-slate-200">{activeRecord.unknownQuantities.join(' · ')}</div>
                </div>
              )}

              {activeRecord.chemicalSubstances && activeRecord.chemicalSubstances.length > 0 && (
                <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800 text-xs space-y-1">
                  <div className="text-[10px] font-bold uppercase text-emerald-300">
                    Chemical Substances &amp; Conditions
                  </div>
                  <div className="text-slate-200">{activeRecord.chemicalSubstances.join(', ')}</div>
                  {activeRecord.reactionConditions && activeRecord.reactionConditions.length > 0 && (
                    <div className="text-[11px] text-slate-400">
                      {activeRecord.reactionConditions.join(' · ')}
                    </div>
                  )}
                </div>
              )}

              {history.length > 1 && (
                <div className="pt-2 border-t border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase">
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Recent Inspected ({history.length})</span>
                  </div>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {history.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => {
                          setActiveRecord(h);
                          setSimRevision((r) => r + 1);
                        }}
                        className={`w-full p-2 rounded-lg text-left text-[11px] border truncate flex items-center justify-between ${
                          h.id === activeRecord.id
                            ? 'border-orange-500 bg-orange-950/20 text-white'
                            : 'border-slate-800 bg-[#08090D] text-slate-400'
                        }`}
                      >
                        <span className="truncate">{h.concept}</span>
                        {h.isFavorite && <Star className="w-3 h-3 text-amber-400 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            {/* RIGHT SUMMARY (8 cols -> Formulas, Laws, Step-by-Step Math, Final Verified Conclusion) */}
            <aside className="lg:col-span-8 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div>
                  <span className="text-xs font-bold text-cyan-400">
                    {activeRecord.chapter}
                    {activeRecord.topic ? ` · ${activeRecord.topic}` : ''}
                  </span>
                  <h3 className="text-base font-black font-ninja text-white">
                    {activeRecord.concept}
                  </h3>
                </div>
                {activeRecord.balancedEquation && (
                  <span className="text-xs font-mono-num font-bold text-orange-300">
                    {activeRecord.balancedEquation}
                  </span>
                )}
              </div>

              {activeRecord.eligibilityReason && (
                <div className="p-2.5 rounded-xl bg-[#08090D] border border-slate-800 text-xs text-slate-300">
                  <strong className="text-slate-100">Classification Rationale:</strong>{' '}
                  {activeRecord.eligibilityReason}
                </div>
              )}

              {(activeRecord.formulas?.length || activeRecord.scientificLaws?.length) ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {activeRecord.formulas && activeRecord.formulas.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
                      <div className="text-[10px] font-bold uppercase text-cyan-400 mb-1">Relevant Formulas</div>
                      <div className="font-mono-num text-slate-200 space-y-0.5">
                        {activeRecord.formulas.map((fm, idx) => (
                          <div key={idx}>{fm}</div>
                        ))}
                      </div>
                    </div>
                  )}
                  {activeRecord.scientificLaws && activeRecord.scientificLaws.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
                      <div className="text-[10px] font-bold uppercase text-purple-400 mb-1">Scientific Laws &amp; Principles</div>
                      <div className="text-slate-200">{activeRecord.scientificLaws.join(' · ')}</div>
                    </div>
                  )}
                </div>
              ) : null}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1.5">
                  <div className="font-bold text-orange-400 uppercase text-[11px]">
                    Step-by-Step Mathematical Formulation
                  </div>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-200 leading-relaxed">
                    {activeRecord.stepByStepMath.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ol>
                </div>

                <div className="p-3 bg-[#0B0D14] border border-cyan-500/30 rounded-xl space-y-1.5">
                  <div className="font-bold text-cyan-400 uppercase text-[11px]">
                    Why It Happens &amp; Verified Conclusion
                  </div>
                  <p className="text-slate-200 leading-relaxed">{activeRecord.whyItHappens}</p>
                  <div className="pt-2 border-t border-slate-800 text-emerald-300 font-semibold flex items-start gap-1.5">
                    <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>{activeRecord.finalResultSummary}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* SMART ELIGIBILITY GATE: Only launch real synchronized simulation for LAB AVAILABLE or CONCEPT VISUALIZATION */}
          {activeRecord.labStatus === 'NOT SUITABLE FOR LAB' ? (
            <div className="p-6 bg-[#10121A] border border-amber-500/30 rounded-2xl text-center space-y-2">
              <Ban className="w-7 h-7 text-amber-400 mx-auto" />
              <h3 className="text-base font-black font-ninja text-white">
                Analytical Problem — No Virtual Lab Simulation Required
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl mx-auto leading-relaxed">
                {activeRecord.eligibilityReason ||
                  'This question tests theoretical definitions, nomenclature, or pure dimensional algebra rather than a live apparatus experiment.'}
              </p>
            </div>
          ) : activeRecord.subject === 'Physics' ? (
            <PhysicsLabWorkspace
              key={`${activeRecord.id}-${simRevision}`}
              initialTopicId={activeRecord.physicsTopicId || 'inclined_plane'}
              initialParams={activeRecord.physicsParams}
              hideBrowser
              onEarnXP={onEarnXP}
            />
          ) : (
            <ChemistryLabWorkspace
              key={`${activeRecord.id}-${simRevision}`}
              initialReactionId={activeRecord.chemistryReactionId}
              initialMode={activeRecord.chemistryMode}
              initialChemParams={activeRecord.chemistryParams}
              hideTabBar={activeRecord.labStatus === 'CONCEPT VISUALIZATION'}
              onEarnXP={onEarnXP}
            />
          )}
        </div>
      ) : (
        <div className="p-10 bg-[#10121A] border border-dashed border-slate-800 rounded-2xl text-center space-y-2 text-xs text-slate-400">
          Paste any JEE Physics or Chemistry question above—or click &ldquo;CHECK IN LAB&rdquo; inside the PYQ Vault or DPP sheet—to auto-configure an interactive simulation with step-by-step calculations.
        </div>
      )}
    </div>
  );
};

