import React, { useState, useEffect, useMemo } from 'react';
import { CustomLabExperiment, CustomExperimentVariable } from '../../types/lab';
import {
  Wand2,
  Plus,
  Trash2,
  Save,
  Play,
  Pause,
  RotateCcw,
  BookmarkCheck,
  Loader2,
  AlertCircle,
} from 'lucide-react';

const CUSTOM_LAB_STORAGE_KEY = 'ninja_way_custom_lab_experiments_v1';

const DEFAULT_CUSTOM_EXPS: CustomLabExperiment[] = [
  {
    id: 'cust-elastic-pe',
    name: 'Nonlinear Quartic Spring Potential',
    discipline: 'Physics',
    description: 'Compute stored potential energy U = ½kx² + ¼βx⁴ for anharmonic oscillator.',
    variables: [
      { name: 'Linear Stiffness', symbol: 'k', unit: 'N/m', min: 10, max: 300, defaultValue: 120 },
      { name: 'Cubic Perturbation', symbol: 'b', unit: 'N/m³', min: 0, max: 100, defaultValue: 25 },
      { name: 'Displacement', symbol: 'x', unit: 'm', min: 0, max: 2, defaultValue: 0.8 },
    ],
    initialConditions: 'Equilibrium at x = 0 m, mass m = 1 kg',
    formulaExpression: '0.5 * k * x * x + 0.25 * b * x * x * x * x',
    outputLabel: 'Stored Energy U',
    outputUnit: 'J',
    equipment: ['Anharmonic Spring', 'Laser Displacement Sensor'],
    animationBehavior: 'oscillation',
    assumptions: ['Conservative 1D restoring potential without damping'],
    createdAt: new Date().toISOString(),
  },
];

function loadSavedCustomExps(): CustomLabExperiment[] {
  try {
    const raw = localStorage.getItem(CUSTOM_LAB_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return DEFAULT_CUSTOM_EXPS;
}

function safeEvalFormula(expr: string, vars: Record<string, number>): { value: number; error?: string } {
  try {
    const keys = Object.keys(vars);
    const vals = keys.map((k) => vars[k]);
    // Restrict strictly to mathematical formula symbols
    if (/window|document|fetch|import|eval|Function|process|global/i.test(expr)) {
      return { value: 0, error: 'Disallowed identifier in expression.' };
    }
    const fn = new Function(...keys, `return (${expr});`);
    const res = Number(fn(...vals));
    if (!Number.isFinite(res)) return { value: 0, error: 'Expression evaluated to NaN/Infinity.' };
    return { value: res };
  } catch (err: any) {
    return { value: 0, error: err?.message || 'Syntax error in formula' };
  }
}

export const CustomLabBuilder: React.FC = () => {
  const [savedExps, setSavedExps] = useState<CustomLabExperiment[]>(loadSavedCustomExps);
  const [activeExp, setActiveExp] = useState<CustomLabExperiment>(savedExps[0]);
  const [varValues, setVarValues] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    savedExps[0].variables.forEach((v) => {
      init[v.symbol] = v.defaultValue;
    });
    return init;
  });

  // Natural Language Generator state
  const [nlpPrompt, setNlpPrompt] = useState<string>('');
  const [clarifications, setClarifications] = useState<string>('');
  const [pendingQuestions, setPendingQuestions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genError, setGenError] = useState<string | null>(null);

  // Form builder state
  const [showFormBuilder, setShowFormBuilder] = useState<boolean>(false);
  const [formName, setFormName] = useState<string>('');
  const [formDiscipline, setFormDiscipline] = useState<'Physics' | 'Chemistry'>('Physics');
  const [formDesc, setFormDesc] = useState<string>('');
  const [formInit, setFormInit] = useState<string>('Standard ambient 298 K');
  const [formFormula, setFormFormula] = useState<string>('0.5 * m * v * v');
  const [formOutLabel, setFormOutLabel] = useState<string>('Kinetic Energy');
  const [formOutUnit, setFormOutUnit] = useState<string>('J');
  const [formBehavior, setFormBehavior] = useState<CustomLabExperiment['animationBehavior']>('linear-motion');
  const [formVars, setFormVars] = useState<CustomExperimentVariable[]>([
    { name: 'Mass', symbol: 'm', unit: 'kg', min: 1, max: 50, defaultValue: 4 },
    { name: 'Velocity', symbol: 'v', unit: 'm/s', min: 0, max: 30, defaultValue: 10 },
  ]);

  // Animation playback state
  const [playing, setPlaying] = useState<boolean>(true);
  const [phase, setPhase] = useState<number>(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * 1.2) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const selectExp = (exp: CustomLabExperiment) => {
    setActiveExp(exp);
    const nextVals: Record<string, number> = {};
    exp.variables.forEach((v) => {
      nextVals[v.symbol] = v.defaultValue;
    });
    setVarValues(nextVals);
    setShowFormBuilder(false);
  };

  const persistExps = (list: CustomLabExperiment[]) => {
    setSavedExps(list);
    try {
      localStorage.setItem(CUSTOM_LAB_STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}
  };

  const handleNlpGenerate = async () => {
    if (!nlpPrompt.trim()) return;
    setIsGenerating(true);
    setGenError(null);

    try {
      const resp = await fetch('/api/lab/custom-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: nlpPrompt, clarifications }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Generator failed');
      }

      if (data.needsClarification && Array.isArray(data.clarifyingQuestions) && data.clarifyingQuestions.length > 0 && !clarifications.trim()) {
        setPendingQuestions(data.clarifyingQuestions);
        setIsGenerating(false);
        return;
      }

      setPendingQuestions([]);
      const generated: CustomLabExperiment = {
        id: `cust-${Date.now()}`,
        name: data.name || 'Custom Lab Experiment',
        discipline: data.discipline === 'Chemistry' ? 'Chemistry' : 'Physics',
        description: data.description || nlpPrompt,
        initialConditions: data.initialConditions || 'Standard configuration',
        formulaExpression: data.formulaExpression || '1',
        outputLabel: data.outputLabel || 'Result',
        outputUnit: data.outputUnit || '',
        equipment: Array.isArray(data.equipment) ? data.equipment : ['Digital Meter'],
        animationBehavior: data.animationBehavior || 'linear-motion',
        assumptions: Array.isArray(data.assumptions) ? data.assumptions : [],
        variables: Array.isArray(data.variables) && data.variables.length > 0
          ? data.variables
          : [{ name: 'Parameter x', symbol: 'x', unit: 'u', min: 1, max: 100, defaultValue: 10 }],
        createdAt: new Date().toISOString(),
      };

      const nextList = [generated, ...savedExps];
      persistExps(nextList);
      selectExp(generated);
      setNlpPrompt('');
      setClarifications('');
    } catch (err: any) {
      setGenError(err?.message || 'Could not generate experiment.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveManualForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formFormula.trim()) return;
    const created: CustomLabExperiment = {
      id: `cust-${Date.now()}`,
      name: formName.trim(),
      discipline: formDiscipline,
      description: formDesc.trim() || 'User-defined custom virtual experiment.',
      initialConditions: formInit.trim(),
      formulaExpression: formFormula.trim(),
      outputLabel: formOutLabel.trim() || 'Output',
      outputUnit: formOutUnit.trim(),
      equipment: ['Custom Sensor Bench'],
      animationBehavior: formBehavior,
      variables: formVars,
      createdAt: new Date().toISOString(),
    };
    const nextList = [created, ...savedExps];
    persistExps(nextList);
    selectExp(created);
    setFormName('');
    setFormDesc('');
  };

  const computed = useMemo(
    () => safeEvalFormula(activeExp.formulaExpression, varValues),
    [activeExp.formulaExpression, varValues]
  );

  return (
    <div className="space-y-4">
      {/* Top Bar: Natural-Language Builder + Toggle Form Builder */}
      <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Custom Virtual Lab Studio
            </div>
            <h2 className="text-lg font-black font-ninja text-white">
              Design or Describe Your Own Experiment
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowFormBuilder((s) => !s)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#161826] border border-slate-700 hover:border-orange-500 text-slate-200 flex items-center gap-2 self-start"
          >
            <Plus className="w-4 h-4 text-orange-400" />
            <span>{showFormBuilder ? 'Back to Live Runner' : 'Open Form Experiment Builder'}</span>
          </button>
        </div>

        {/* Natural Language Input */}
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={nlpPrompt}
            onChange={(e) => setNlpPrompt(e.target.value)}
            placeholder='Describe any experiment (e.g. "Block m sliding on spring k with initial compression x" or "Ideal gas work P V")...'
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#08090D] border border-slate-700 text-xs text-white focus:outline-none focus:border-purple-500"
          />
          <button
            type="button"
            disabled={isGenerating || !nlpPrompt.trim()}
            onClick={handleNlpGenerate}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 disabled:opacity-40 text-white flex items-center justify-center gap-2 shrink-0"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            <span>Generate Experiment</span>
          </button>
        </div>

        {pendingQuestions.length > 0 && (
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 space-y-2 text-xs">
            <div className="font-bold text-amber-300">
              Missing Required Details — Please Specify (No Guessed Numbers):
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-200">
              {pendingQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input
                type="text"
                value={clarifications}
                onChange={(e) => setClarifications(e.target.value)}
                placeholder="Provide your exact missing values or confirm STP assumptions..."
                className="flex-1 px-3 py-1.5 rounded-lg bg-[#08090D] border border-slate-700 text-xs text-white"
              />
              <button
                type="button"
                onClick={handleNlpGenerate}
                className="px-4 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {genError && (
          <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{genError}</span>
          </div>
        )}
      </div>

      {showFormBuilder ? (
        <form
          onSubmit={handleSaveManualForm}
          className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4 max-w-3xl"
        >
          <h3 className="text-base font-black font-ninja text-white">
            Manual Custom Experiment Builder
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Experiment Name</label>
              <input
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Damped Spring Decay"
                className="w-full px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Discipline</label>
              <select
                value={formDiscipline}
                onChange={(e) => setFormDiscipline(e.target.value as 'Physics' | 'Chemistry')}
                className="w-full px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-slate-400 font-semibold">
                Governing Formula (JS math using variable symbols)
              </label>
              <input
                required
                value={formFormula}
                onChange={(e) => setFormFormula(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 font-mono-num text-cyan-300"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Animation Style</label>
              <select
                value={formBehavior}
                onChange={(e) => setFormBehavior(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
              >
                <option value="linear-motion">Linear Motion</option>
                <option value="oscillation">Oscillation</option>
                <option value="projectile">Projectile</option>
                <option value="circuit-flow">Circuit Flow</option>
                <option value="reaction-vessel">Reaction Vessel</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <input
              value={formOutLabel}
              onChange={(e) => setFormOutLabel(e.target.value)}
              placeholder="Output Label (e.g. Kinetic Energy)"
              className="px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
            />
            <input
              value={formOutUnit}
              onChange={(e) => setFormOutUnit(e.target.value)}
              placeholder="Output Unit (e.g. J)"
              className="px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
            />
          </div>

          <textarea
            rows={2}
            value={formDesc}
            onChange={(e) => setFormDesc(e.target.value)}
            placeholder="Experiment objective and assumptions..."
            className="w-full px-3 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-xs text-white"
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-orange-400">Variables &amp; Slider Bounds</span>
              <button
                type="button"
                onClick={() =>
                  setFormVars((prev) => [
                    ...prev,
                    { name: 'Var', symbol: `x${prev.length + 1}`, unit: 'u', min: 0, max: 50, defaultValue: 5 },
                  ])
                }
                className="text-cyan-400 font-bold hover:underline"
              >
                + Add Variable
              </button>
            </div>
            {formVars.map((v, idx) => (
              <div key={idx} className="grid grid-cols-6 gap-1.5 text-xs">
                <input
                  value={v.name}
                  onChange={(e) => setFormVars((p) => p.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))}
                  placeholder="Name"
                  className="col-span-2 px-2 py-1.5 rounded bg-[#08090D] border border-slate-700 text-white"
                />
                <input
                  value={v.symbol}
                  onChange={(e) => setFormVars((p) => p.map((x, i) => (i === idx ? { ...x, symbol: e.target.value } : x)))}
                  placeholder="Sym"
                  className="px-2 py-1.5 rounded bg-[#08090D] border border-slate-700 text-cyan-300 font-mono-num"
                />
                <input
                  value={v.unit}
                  onChange={(e) => setFormVars((p) => p.map((x, i) => (i === idx ? { ...x, unit: e.target.value } : x)))}
                  placeholder="Unit"
                  className="px-2 py-1.5 rounded bg-[#08090D] border border-slate-700 text-white"
                />
                <input
                  type="number"
                  value={v.max}
                  onChange={(e) => setFormVars((p) => p.map((x, i) => (i === idx ? { ...x, max: Number(e.target.value) } : x)))}
                  placeholder="Max"
                  className="px-2 py-1.5 rounded bg-[#08090D] border border-slate-700 text-white font-mono-num"
                />
                <button
                  type="button"
                  onClick={() => setFormVars((p) => p.filter((_, i) => i !== idx))}
                  className="p-1.5 text-red-400 hover:bg-red-950/30 rounded"
                >
                  <Trash2 className="w-3.5 h-3.5 mx-auto" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save &amp; Launch Custom Lab</span>
          </button>
        </form>
      ) : (
        /* THREE-PANEL RUNNER FOR CUSTOM EXPERIMENT */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* LEFT: Saved List + Live Parameter Sliders */}
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-400">
                <BookmarkCheck className="w-4 h-4" />
                <span>Saved Experiments ({savedExps.length})</span>
              </div>
              <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                {savedExps.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => selectExp(exp)}
                    className={`w-full p-2 rounded-xl border text-left text-xs transition-all ${
                      exp.id === activeExp.id
                        ? 'border-purple-500 bg-purple-950/30 text-white'
                        : 'border-slate-800 bg-[#08090D] text-slate-300'
                    }`}
                  >
                    <div className="font-bold truncate">{exp.name}</div>
                    <div className="text-[10px] text-slate-400">{exp.discipline}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800">
              {activeExp.variables.map((v) => {
                const val = varValues[v.symbol] ?? v.defaultValue;
                return (
                  <div key={v.symbol} className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-300">
                        {v.name} ({v.symbol})
                      </span>
                      <span className="font-mono-num font-bold text-orange-400">
                        {val} {v.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={v.min}
                      max={v.max}
                      step={(v.max - v.min) / 100 || 0.1}
                      value={val}
                      onChange={(e) =>
                        setVarValues((prev) => ({
                          ...prev,
                          [v.symbol]: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-purple-500"
                    />
                  </div>
                );
              })}
            </div>
          </aside>

          {/* CENTER: Interactive Custom Simulation Canvas */}
          <section className="lg:col-span-5 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <h3 className="text-base font-black font-ninja text-white">{activeExp.name}</h3>
            <svg viewBox="0 0 540 260" className="w-full h-64 bg-[#07090F] rounded-xl border border-slate-800">
              {activeExp.animationBehavior === 'oscillation' ? (
                <g>
                  <line x1="80" y1="130" x2={270 + Math.sin(phase) * 90} y2="130" stroke="#94A3B8" strokeWidth="4" strokeDasharray="8,4" />
                  <rect x={270 + Math.sin(phase) * 90} y="105" width="44" height="50" rx="6" fill="#A855F7" />
                </g>
              ) : activeExp.animationBehavior === 'reaction-vessel' ? (
                <g>
                  <rect x="210" y="75" width="120" height="140" rx="10" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
                  <rect x="214" y="125" width="112" height="86" rx="6" fill="#06B6D4" fillOpacity={0.45 + 0.25 * Math.sin(phase)} />
                </g>
              ) : (
                <g>
                  <line x1="60" y1="185" x2="480" y2="185" stroke="#475569" strokeWidth="2" />
                  <circle cx={90 + ((phase / (Math.PI * 2)) * 360)} cy="155" r="18" fill="#F97316" />
                </g>
              )}
              <text x="270" y="55" textAnchor="middle" fill="#A855F7" fontSize="14" fontWeight="bold">
                {activeExp.outputLabel}: {computed.value.toFixed(3)} {activeExp.outputUnit}
              </text>
            </svg>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-600 text-white flex items-center gap-1.5"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const resetVals: Record<string, number> = {};
                  activeExp.variables.forEach((v) => {
                    resetVals[v.symbol] = v.defaultValue;
                  });
                  setVarValues(resetVals);
                  setPhase(0);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-300 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </section>

          {/* RIGHT: Live Formula Output & Assumptions */}
          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3 text-xs">
            <div className="p-3 bg-[#0B0D14] border border-purple-500/30 rounded-xl space-y-1">
              <div className="text-slate-400">{activeExp.outputLabel}</div>
              <div className="text-2xl font-black font-mono-num text-purple-300">
                {computed.error ? computed.error : `${computed.value.toFixed(3)} ${activeExp.outputUnit}`}
              </div>
            </div>

            <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1">
              <div className="text-[10px] uppercase text-slate-400">Formula Expression</div>
              <div className="font-mono-num text-cyan-300">{activeExp.formulaExpression}</div>
            </div>

            <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1">
              <div className="text-[10px] uppercase text-slate-400">Initial Conditions</div>
              <div className="text-slate-200">{activeExp.initialConditions}</div>
            </div>

            {activeExp.assumptions && activeExp.assumptions.length > 0 && (
              <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1">
                <div className="text-[10px] uppercase text-amber-400">Assumptions</div>
                <ul className="list-disc pl-4 text-slate-300">
                  {activeExp.assumptions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
