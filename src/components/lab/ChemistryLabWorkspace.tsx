import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LAB_VESSELS,
  LAB_REAGENTS,
  SLOW_MO_REACTIONS,
  evaluateChemistryMix,
  WORKBENCH_REACTIONS,
  IndicatorType,
  ELECTRODE_SPECIES,
  evaluateElectrochemCell,
  EQUILIBRIUM_SYSTEMS,
  evaluateChemicalEquilibrium,
} from '../../utils/chemistryEngine';
import { ChemistryExperimentMode, ChemistryQuestionParams } from '../../types/lab';
import { MOLECULES_3D } from '../../data/molecules3d';
import { ThreeMoleculeAtomViewer } from './ThreeMoleculeAtomViewer';
import { PeriodicTableExplorer } from './PeriodicTableExplorer';
import { ChemistryExperimentStage } from '../ChemistryExperimentStage';
import { LiveGraphPanel } from './LiveGraphPanel';
import { ChallengeModePanel } from './ChallengeModePanel';
import {
  FlaskConical,
  Atom,
  Grid3X3,
  Zap,
  BookOpen,
  Play,
  Pause,
  RotateCcw,
  RefreshCw,
  Flame,
  Maximize2,
  Minimize2,
  Sparkles,
  BatteryCharging,
  Scale,
} from 'lucide-react';

interface ChemistryLabWorkspaceProps {
  initialReactionId?: string;
  initialMode?: ChemistryExperimentMode;
  initialChemParams?: ChemistryQuestionParams;
  hideTabBar?: boolean;
  onEarnXP?: (amount: number, reason: string) => void;
}

type ChemModuleTab =
  | 'workbench'
  | 'electrochemistry'
  | 'equilibrium'
  | 'molecules3d'
  | 'periodic118'
  | 'slowmo'
  | 'practicals55';

export const ChemistryLabWorkspace: React.FC<ChemistryLabWorkspaceProps> = ({
  initialReactionId,
  initialMode,
  initialChemParams,
  hideTabBar = false,
  onEarnXP,
}) => {
  const [activeTab, setActiveTab] = useState<ChemModuleTab>('workbench');

  // Workbench state
  const [vesselId, setVesselId] = useState<'beaker' | 'test_tube' | 'conical_flask' | 'cylinder' | 'burette'>('conical_flask');
  const [reagentAId, setReagentAId] = useState<string>('pbno3');
  const [volA, setVolA] = useState<number>(25);
  const [molA, setMolA] = useState<number>(0.2);
  const [reagentBId, setReagentBId] = useState<string>('ki');
  const [volB, setVolB] = useState<number>(30);
  const [molB, setMolB] = useState<number>(0.4);
  const [tempC, setTempC] = useState<number>(25);
  const [withIndicator, setWithIndicator] = useState<boolean>(false);
  const [indicatorType, setIndicatorType] = useState<IndicatorType>('phenolphthalein');

  // Animation & transport state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMult, setSpeedMult] = useState<number>(1);
  const [isSlowMo, setIsSlowMo] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [rightTab, setRightTab] = useState<'calc' | 'why' | 'challenge'>('calc');
  const [whyDepth, setWhyDepth] = useState<'simple' | 'advanced'>('advanced');

  // Electrochemistry (Galvanic Cell) state
  const [anodeSpecies, setAnodeSpecies] = useState<string>('Zn');
  const [cathodeSpecies, setCathodeSpecies] = useState<string>('Cu');
  const [concAnode, setConcAnode] = useState<number>(1.0);
  const [concCathode, setConcCathode] = useState<number>(1.0);
  const [echemTempK, setEchemTempK] = useState<number>(298);
  const [echemPlaying, setEchemPlaying] = useState<boolean>(true);
  const [echemSpeed, setEchemSpeed] = useState<number>(1);
  const [echemPhase, setEchemPhase] = useState<number>(0);

  // Equilibrium (Le Chatelier) state
  const [eqSystemId, setEqSystemId] = useState<'haber' | 'no2_n2o4' | 'pcl5' | 'fe_scn'>('haber');
  const [eqTempK, setEqTempK] = useState<number>(298);
  const [eqPressureAtm, setEqPressureAtm] = useState<number>(1.0);
  const [eqStress, setEqStress] = useState<'none' | 'temp_up' | 'temp_down' | 'pressure_up' | 'add_reactant'>('none');
  const [eqPlaying, setEqPlaying] = useState<boolean>(true);
  const [eqSpeed, setEqSpeed] = useState<number>(1);
  const [eqPhase, setEqPhase] = useState<number>(0);

  // 3D Molecule Viewer state
  const [selectedMolId, setSelectedMolId] = useState<string>('h2o');
  const [showLonePairs, setShowLonePairs] = useState<boolean>(true);
  const [showDipole, setShowDipole] = useState<boolean>(true);
  const [showDensity, setShowDensity] = useState<boolean>(false);

  // Slow-Motion Molecular Collision state
  const [slowMoRxnId, setSlowMoRxnId] = useState<string>('sn2_ch3cl');
  const [slowMoPlaying, setSlowMoPlaying] = useState<boolean>(true);
  const [slowMoSpeed, setSlowMoSpeed] = useState<number>(0.5);
  const [slowMoT, setSlowMoT] = useState<number>(0);

  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Store question baseline so Reset restores extracted values instead of hardcoded defaults
  const questionChemBaselineRef = useRef<{
    vesselId: 'beaker' | 'test_tube' | 'conical_flask' | 'cylinder' | 'burette';
    reagentAId: string;
    reagentBId: string;
    volA: number;
    molA: number;
    volB: number;
    molB: number;
    tempC: number;
    withIndicator: boolean;
    indicatorType: IndicatorType;
    anodeSpecies: string;
    cathodeSpecies: string;
    concAnode: number;
    concCathode: number;
    echemTempK: number;
    eqSystemId: 'haber' | 'no2_n2o4' | 'pcl5' | 'fe_scn';
    eqTempK: number;
    eqPressureAtm: number;
    eqStress: 'none' | 'temp_up' | 'temp_down' | 'pressure_up' | 'add_reactant';
  }>({
    vesselId: 'conical_flask',
    reagentAId: 'pbno3',
    reagentBId: 'ki',
    volA: 25,
    molA: 0.2,
    volB: 30,
    molB: 0.4,
    tempC: 25,
    withIndicator: false,
    indicatorType: 'phenolphthalein',
    anodeSpecies: 'Zn',
    cathodeSpecies: 'Cu',
    concAnode: 1.0,
    concCathode: 1.0,
    echemTempK: 298,
    eqSystemId: 'haber',
    eqTempK: 298,
    eqPressureAtm: 1.0,
    eqStress: 'none',
  });

  // Sync external question preset / mode / extracted params
  useEffect(() => {
    const p = initialChemParams;
    const rxn = initialReactionId
      ? WORKBENCH_REACTIONS.find((r) => r.id === initialReactionId)
      : undefined;

    if (initialMode === 'molecule_vsepr') {
      setActiveTab('molecules3d');
      if (p?.moleculeId) setSelectedMolId(p.moleculeId);
      return;
    }

    if (initialMode === 'atomic_periodic') {
      setActiveTab('periodic118');
      return;
    }

    if (initialMode === 'kinetics') {
      setActiveTab('slowmo');
      setSlowMoT(0);
      setSlowMoPlaying(true);
      return;
    }

    if (initialMode === 'electrochemistry') {
      const nextAnode = p?.anodeSpecies || 'Zn';
      const nextCathode = p?.cathodeSpecies || 'Cu';
      const nextCA = p?.concAnode ?? 1.0;
      const nextCC = p?.concCathode ?? 1.0;
      const nextTK = p?.tempC !== undefined ? Math.round(p.tempC + 273.15) : 298;
      setAnodeSpecies(nextAnode);
      setCathodeSpecies(nextCathode);
      setConcAnode(nextCA);
      setConcCathode(nextCC);
      setEchemTempK(nextTK);
      setEchemPhase(0);
      setEchemPlaying(true);
      setActiveTab('electrochemistry');
      questionChemBaselineRef.current = {
        ...questionChemBaselineRef.current,
        anodeSpecies: nextAnode,
        cathodeSpecies: nextCathode,
        concAnode: nextCA,
        concCathode: nextCC,
        echemTempK: nextTK,
      };
      return;
    }

    if (initialMode === 'equilibrium') {
      const nextSys = p?.eqSystemId || 'haber';
      const nextStress = p?.eqStress || 'none';
      const nextTempK =
        p?.tempC !== undefined
          ? Math.round(p.tempC + 273.15)
          : nextStress === 'temp_up'
          ? 450
          : nextStress === 'temp_down'
          ? 260
          : 298;
      const nextP = nextStress === 'pressure_up' ? 4.0 : 1.0;
      setEqSystemId(nextSys);
      setEqStress(nextStress);
      setEqTempK(nextTempK);
      setEqPressureAtm(nextP);
      setEqPhase(0);
      setEqPlaying(true);
      setActiveTab('equilibrium');
      questionChemBaselineRef.current = {
        ...questionChemBaselineRef.current,
        eqSystemId: nextSys,
        eqStress: nextStress,
        eqTempK: nextTempK,
        eqPressureAtm: nextP,
      };
      return;
    }

    if (initialMode === 'reaction' || initialMode === 'indicator' || initialMode === 'titration' || rxn || p) {
      const nextRegA = p?.reagentAId || rxn?.reagents[0] || 'hcl';
      const nextRegB = p?.reagentBId || rxn?.reagents[1] || 'naoh';
      const regADef = LAB_REAGENTS.find((r) => r.id === nextRegA);
      const regBDef = LAB_REAGENTS.find((r) => r.id === nextRegB);
      const nextVolA = p?.volA ?? 25;
      const nextMolA = p?.molA ?? regADef?.defaultMolarity ?? 0.2;
      const nextVolB = p?.volB ?? 25;
      const nextMolB = p?.molB ?? regBDef?.defaultMolarity ?? 0.2;
      const nextTempC = p?.tempC ?? 25;
      const nextWithInd = p?.withIndicator ?? (initialMode === 'indicator' || initialMode === 'titration');
      const nextIndType = p?.indicatorType || 'phenolphthalein';
      const nextVessel: typeof vesselId = initialMode === 'titration' ? 'burette' : 'conical_flask';

      setActiveTab('workbench');
      setVesselId(nextVessel);
      setReagentAId(nextRegA);
      setReagentBId(nextRegB);
      setVolA(nextVolA);
      setMolA(nextMolA);
      setVolB(nextVolB);
      setMolB(nextMolB);
      setTempC(nextTempC);
      setWithIndicator(nextWithInd);
      setIndicatorType(nextIndType);
      setProgress(0);
      setIsPlaying(true);

      questionChemBaselineRef.current = {
        ...questionChemBaselineRef.current,
        vesselId: nextVessel,
        reagentAId: nextRegA,
        reagentBId: nextRegB,
        volA: nextVolA,
        molA: nextMolA,
        volB: nextVolB,
        molB: nextMolB,
        tempC: nextTempC,
        withIndicator: nextWithInd,
        indicatorType: nextIndType,
      };
    }
  }, [initialReactionId, initialMode, initialChemParams]);

  const mixOutput = useMemo(
    () =>
      evaluateChemistryMix(
        reagentAId,
        volA,
        molA,
        reagentBId,
        volB,
        molB,
        tempC,
        withIndicator,
        indicatorType
      ),
    [reagentAId, volA, molA, reagentBId, volB, molB, tempC, withIndicator, indicatorType]
  );

  const electroOutput = useMemo(
    () =>
      evaluateElectrochemCell({
        anodeSpecies,
        cathodeSpecies,
        concAnode,
        concCathode,
        tempK: echemTempK,
      }),
    [anodeSpecies, cathodeSpecies, concAnode, concCathode, echemTempK]
  );

  const eqOutput = useMemo(
    () =>
      evaluateChemicalEquilibrium({
        systemId: eqSystemId,
        tempK: eqTempK,
        pressureAtm: eqPressureAtm,
        stress: eqStress,
      }),
    [eqSystemId, eqTempK, eqPressureAtm, eqStress]
  );

  // Workbench reaction progress loop
  useEffect(() => {
    if (!isPlaying || activeTab !== 'workbench') return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const spd = isSlowMo ? 0.25 : speedMult;
      setProgress((p) => {
        const next = p + dt * 0.35 * spd;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speedMult, isSlowMo, activeTab]);

  // Electrochemistry electron & salt-bridge animation loop
  useEffect(() => {
    if (!echemPlaying || activeTab !== 'electrochemistry') return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setEchemPhase((p) => (p + dt * 0.45 * echemSpeed) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [echemPlaying, echemSpeed, activeTab]);

  // Equilibrium particle dynamic relaxation loop
  useEffect(() => {
    if (!eqPlaying || activeTab !== 'equilibrium') return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setEqPhase((p) => (p + dt * 0.5 * eqSpeed) % 100);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [eqPlaying, eqSpeed, activeTab]);

  // Slow-mo collision loop
  useEffect(() => {
    if (!slowMoPlaying || activeTab !== 'slowmo') return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSlowMoT((prev) => {
        const next = prev + dt * 0.28 * slowMoSpeed;
        return next > 1 ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [slowMoPlaying, slowMoSpeed, activeTab]);

  useEffect(() => {
    const onFs = () =>
      setIsFullscreen(Boolean(stageWrapRef.current && document.fullscreenElement === stageWrapRef.current));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const activeMol = useMemo(
    () => MOLECULES_3D.find((m) => m.id === selectedMolId) || MOLECULES_3D[0],
    [selectedMolId]
  );

  const activeSlowMo = useMemo(
    () => SLOW_MO_REACTIONS.find((r) => r.id === slowMoRxnId) || SLOW_MO_REACTIONS[0],
    [slowMoRxnId]
  );

  const toggleFullscreen = async () => {
    if (!stageWrapRef.current) return;
    if (document.fullscreenElement !== stageWrapRef.current) {
      await stageWrapRef.current.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const handleResetWorkbench = () => {
    const b = questionChemBaselineRef.current;
    setVesselId(b.vesselId);
    setReagentAId(b.reagentAId);
    setReagentBId(b.reagentBId);
    setVolA(b.volA);
    setMolA(b.molA);
    setVolB(b.volB);
    setMolB(b.molB);
    setTempC(b.tempC);
    setWithIndicator(b.withIndicator);
    setIndicatorType(b.indicatorType);
    setProgress(0);
    setIsPlaying(false);
  };

  const handleResetElectrochem = () => {
    const b = questionChemBaselineRef.current;
    setAnodeSpecies(b.anodeSpecies);
    setCathodeSpecies(b.cathodeSpecies);
    setConcAnode(b.concAnode);
    setConcCathode(b.concCathode);
    setEchemTempK(b.echemTempK);
    setEchemPhase(0);
    setEchemPlaying(false);
  };

  const handleResetEquilibrium = () => {
    const b = questionChemBaselineRef.current;
    setEqSystemId(b.eqSystemId);
    setEqTempK(b.eqTempK);
    setEqPressureAtm(b.eqPressureAtm);
    setEqStress(b.eqStress);
    setEqPhase(0);
    setEqPlaying(false);
  };

  return (
    <div ref={stageWrapRef} className="space-y-4 bg-[#08090D]">
      {/* Sub-Module Switcher Bar */}
      {!hideTabBar && (
        <div className="p-2 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'workbench', label: 'Reaction & Titration', icon: FlaskConical },
                { id: 'electrochemistry', label: 'Galvanic Cell / Nernst', icon: BatteryCharging },
                { id: 'equilibrium', label: 'Equilibrium / Le Chatelier', icon: Scale },
                { id: 'molecules3d', label: '3D Molecule Studio', icon: Atom },
                { id: 'periodic118', label: '118 Elements & Atoms', icon: Grid3X3 },
                { id: 'slowmo', label: 'Slow-Mo Kinetics', icon: Zap },
                { id: 'practicals55', label: '55 Syllabus Practicals', icon: BookOpen },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    active
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-[#08090D] border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500"
            title="Toggle Full-Screen Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      )}

      {/* MODULE 1: THREE-PANEL INTERACTIVE CHEMISTRY WORKBENCH */}
      {activeTab === 'workbench' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* LEFT PANEL (3 cols): Glassware, Reagent Bottles, Volumes, Molarity, Heat */}
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                1. Apparatus Vessel
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {LAB_VESSELS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVesselId(v.id)}
                    className={`p-2 rounded-xl border text-left text-[11px] font-semibold transition-all ${
                      vesselId === v.id
                        ? 'border-cyan-500 bg-cyan-950/30 text-cyan-200'
                        : 'border-slate-800 bg-[#08090D] text-slate-400 hover:text-white'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Reaction Pair Presets */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Validated Reaction Presets
              </div>
              <select
                value={`${reagentAId}::${reagentBId}`}
                onChange={(e) => {
                  const [a, b] = e.target.value.split('::');
                  setReagentAId(a);
                  setReagentBId(b);
                  setProgress(0);
                  setIsPlaying(true);
                }}
                className="w-full px-2.5 py-2 rounded-xl bg-[#08090D] border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {WORKBENCH_REACTIONS.map((rxn) => (
                  <option key={rxn.id} value={`${rxn.reagents[0]}::${rxn.reagents[1]}`}>
                    {rxn.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Reagent A & B Controls */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="space-y-1.5 p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
                <div className="text-[11px] font-bold text-orange-300">Reagent A (Analyte Vessel)</div>
                <select
                  value={reagentAId}
                  onChange={(e) => {
                    setReagentAId(e.target.value);
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  className="w-full px-2 py-1.5 rounded-lg bg-[#12141F] border border-slate-700 text-xs text-white"
                >
                  {LAB_REAGENTS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.formula} — {r.name}
                    </option>
                  ))}
                </select>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Volume: {volA} mL</span>
                  <span className="font-mono-num text-cyan-300">{molA} M</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={volA}
                  onChange={(e) => setVolA(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <input
                  type="range"
                  min={0.05}
                  max={1.0}
                  step={0.05}
                  value={molA}
                  onChange={(e) => setMolA(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div className="space-y-1.5 p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
                <div className="text-[11px] font-bold text-cyan-300">Reagent B (Burette / Titrant)</div>
                <select
                  value={reagentBId}
                  onChange={(e) => {
                    setReagentBId(e.target.value);
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  className="w-full px-2 py-1.5 rounded-lg bg-[#12141F] border border-slate-700 text-xs text-white"
                >
                  {LAB_REAGENTS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.formula} — {r.name}
                    </option>
                  ))}
                </select>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Added: {volB} mL</span>
                  <span className="font-mono-num text-cyan-300">{molB} M</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={volB}
                  onChange={(e) => setVolB(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
                <input
                  type="range"
                  min={0.05}
                  max={1.0}
                  step={0.05}
                  value={molB}
                  onChange={(e) => setMolB(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              {/* Burner Heating & Indicator Dropper */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    <span>Bunsen Heater</span>
                  </span>
                  <span className="font-mono-num font-bold text-orange-400">{tempC}°C</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={95}
                  step={2}
                  value={tempC}
                  onChange={(e) => setTempC(Number(e.target.value))}
                  className="w-full accent-red-500"
                />

                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={withIndicator}
                    onChange={(e) => setWithIndicator(e.target.checked)}
                    className="rounded accent-pink-500"
                  />
                  <span>Add Acid–Base Indicator Dropper</span>
                </label>

                {withIndicator && (
                  <select
                    value={indicatorType}
                    onChange={(e) => setIndicatorType(e.target.value as IndicatorType)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#08090D] border border-pink-500/40 text-xs text-pink-200 focus:outline-none"
                  >
                    <option value="phenolphthalein">Phenolphthalein (pH 8.2–10.0 Pink)</option>
                    <option value="methyl_orange">Methyl Orange (pH 3.1–4.4 Red→Yellow)</option>
                    <option value="litmus">Litmus Solution (Red pH &lt; 5 · Blue pH &gt; 8)</option>
                  </select>
                )}
              </div>
            </div>
          </aside>

          {/* CENTER PANEL (5 cols): Interactive Animated Apparatus Vessel + Live Curves */}
          <section className="lg:col-span-5 space-y-3">
            <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-num text-cyan-400 font-bold">
                    {mixOutput.occurred ? 'REACTION OBSERVED' : 'PHYSICAL DILUTION'}
                  </div>
                  <h2 className="text-base font-black font-ninja text-white">
                    {mixOutput.reactionName}
                  </h2>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono-num">
                  <span className="text-orange-300">{mixOutput.visual.temperatureC}°C</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-emerald-300">pH {mixOutput.visual.pH}</span>
                </div>
              </div>

              {/* Animated SVG Chemical Bench */}
              <svg viewBox="0 0 540 290" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
                {/* Retort Stand */}
                <rect x="65" y="245" width="130" height="8" rx="3" fill="#334155" />
                <rect x="85" y="30" width="7" height="217" fill="#475569" />
                <rect x="85" y="55" width="95" height="5" fill="#475569" />

                {/* Burette / Pipette feeding into vessel */}
                <rect x="174" y="26" width="14" height="109" rx="3" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                <rect x="176" y={42 + progress * 50} width="10" height={Math.max(8, 90 - progress * 50)} fill="#38BDF8" fillOpacity="0.65" />
                {/* Stopcock */}
                <rect x="169" y="130" width="24" height="5" rx="2" fill="#F97316" />
                {/* Falling droplet while active */}
                {progress < 0.98 && (
                  <circle cx="181" cy={142 + ((progress * 500) % 42)} r="3.5" fill="#38BDF8" />
                )}

                {/* Glass Vessel */}
                {vesselId === 'conical_flask' || vesselId === 'burette' ? (
                  <g>
                    <path
                      d="M 162,145 L 162,175 L 122,240 Q 118,248 128,248 L 234,248 Q 244,248 240,240 L 200,175 L 200,145"
                      fill="#0B1120"
                      stroke="#CBD5E1"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M 140,210 L 125,240 Q 122,245 129,245 L 233,245 Q 240,245 237,240 L 222,210 Z"
                      fill={mixOutput.visual.solutionColor}
                      fillOpacity={0.35 + progress * 0.55}
                    />
                  </g>
                ) : (
                  <g>
                    <rect
                      x={vesselId === 'test_tube' ? 161 : 132}
                      y="148"
                      width={vesselId === 'test_tube' ? 40 : 98}
                      height="98"
                      rx={vesselId === 'test_tube' ? 18 : 8}
                      fill="#0B1120"
                      stroke="#CBD5E1"
                      strokeWidth="2.2"
                    />
                    <rect
                      x={vesselId === 'test_tube' ? 163 : 134}
                      y="188"
                      width={vesselId === 'test_tube' ? 36 : 94}
                      height="56"
                      rx={vesselId === 'test_tube' ? 14 : 6}
                      fill={mixOutput.visual.solutionColor}
                      fillOpacity={0.35 + progress * 0.55}
                    />
                  </g>
                )}

                {/* Settling Precipitate Crystals */}
                {mixOutput.visual.precipitateFormula && progress > 0.15 && (
                  <g>
                    {Array.from({ length: 14 }).map((_, i) => (
                      <circle
                        key={i}
                        cx={140 + (i * 7) % 85}
                        cy={240 - Math.max(0, (1 - progress) * 28) + (i % 3)}
                        r="3"
                        fill={mixOutput.visual.precipitateColor || '#FFFFFF'}
                        fillOpacity={Math.min(1, progress * 1.4)}
                      />
                    ))}
                  </g>
                )}

                {/* Gas Bubbles */}
                {mixOutput.visual.gasFormula && progress > 0.1 && (
                  <g>
                    {[0, 1, 2, 3, 4].map((b) => (
                      <circle
                        key={b}
                        cx={162 + b * 9}
                        cy={225 - ((progress * 180 + b * 17) % 65)}
                        r="3.2"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="1.4"
                      />
                    ))}
                  </g>
                )}

                {/* Bunsen Flame when heated > 35°C */}
                {tempC > 35 && (
                  <path
                    d="M 173,268 Q 181,246 189,268 Q 181,274 173,268"
                    fill="#F97316"
                    opacity="0.85"
                  />
                )}

                {/* Right-side Digital Sensors Overlay */}
                <rect x="295" y="30" width="222" height="225" rx="12" fill="#0B0D14" stroke="#1E293B" />
                <text x="312" y="54" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  BALANCED EQUATION
                </text>
                <text x="312" y="76" fill="#F8FAFC" fontSize="10.5" fontWeight="bold">
                  {mixOutput.balancedEquation.slice(0, 34)}
                </text>
                {mixOutput.balancedEquation.length > 34 && (
                  <text x="312" y="92" fill="#F8FAFC" fontSize="10.5" fontWeight="bold">
                    {mixOutput.balancedEquation.slice(34)}
                  </text>
                )}

                <text x="312" y="122" fill="#94A3B8" fontSize="10" fontFamily="monospace">OBSERVED PHENOMENON:</text>
                <text x="312" y="140" fill="#F97316" fontSize="11" fontWeight="bold">
                  {mixOutput.visual.precipitateFormula
                    ? `Precipitate: ${mixOutput.visual.precipitateFormula}`
                    : mixOutput.visual.gasFormula
                    ? `Effervescence: ${mixOutput.visual.gasFormula}`
                    : withIndicator
                    ? 'Indicator Colour Transition'
                    : 'Clear Homogeneous Shift'}
                </text>
                <text x="312" y="164" fill="#10B981" fontSize="11" fontFamily="monospace">
                  Yield: {mixOutput.actualYieldG}
                </text>
                <text x="312" y="185" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                  Temp: {mixOutput.visual.temperatureC}°C · pH: {mixOutput.visual.pH}
                </text>
                {mixOutput.visual.equivalenceVolMl !== undefined && (
                  <text x="312" y="206" fill="#38BDF8" fontSize="10" fontFamily="monospace">
                    Eq. Vol: {mixOutput.visual.equivalenceVolMl} mL (Added {volB} mL)
                  </text>
                )}
                {mixOutput.visual.indicatorNote && (
                  <text x="312" y="227" fill="#F472B6" fontSize="9.5" fontFamily="monospace">
                    {mixOutput.visual.indicatorNote.slice(0, 36)}
                  </text>
                )}
              </svg>

              {/* Transport Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#08090D] border border-slate-800 rounded-xl">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (progress >= 0.99) setProgress(0);
                      setIsPlaying((p) => !p);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white flex items-center gap-1.5"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProgress(0);
                      setIsPlaying(true);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-200 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetWorkbench}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-300 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsSlowMo((s) => !s)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                      isSlowMo
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-[#141624] border-slate-800 text-slate-400'
                    }`}
                  >
                    Slow-Mo 0.25×
                  </button>
                  <select
                    value={speedMult}
                    onChange={(e) => {
                      setIsSlowMo(false);
                      setSpeedMult(Number(e.target.value));
                    }}
                    className="px-2 py-1 rounded-lg bg-[#141624] border border-slate-800 text-xs font-mono-num text-white"
                  >
                    <option value={0.5}>0.5×</option>
                    <option value={1}>1.0×</option>
                    <option value={2}>2.0×</option>
                    <option value={3}>3.0×</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Dynamic Chemistry Graphs */}
            <LiveGraphPanel tabs={mixOutput.graphs} />
          </section>

          {/* RIGHT PANEL (4 cols): Full Stoichiometry, Yield, Oxidation Numbers, Theory/Why */}
          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#08090D] border border-slate-800 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setRightTab('calc')}
                className={`py-1.5 rounded-lg ${rightTab === 'calc' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
              >
                Calculations
              </button>
              <button
                type="button"
                onClick={() => setRightTab('why')}
                className={`py-1.5 rounded-lg ${rightTab === 'why' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
              >
                Mechanism
              </button>
              <button
                type="button"
                onClick={() => setRightTab('challenge')}
                className={`py-1.5 rounded-lg ${rightTab === 'challenge' ? 'bg-amber-600 text-white' : 'text-slate-400'}`}
              >
                Challenge
              </button>
            </div>

            {rightTab === 'calc' && (
              <div className="space-y-2.5 text-xs max-h-[500px] overflow-y-auto pr-1">
                {[
                  { k: 'Reactants', v: mixOutput.reactantsText, c: 'text-orange-300' },
                  { k: 'Products', v: mixOutput.productsText, c: 'text-emerald-300' },
                  { k: 'Balanced Equation', v: mixOutput.balancedEquation, c: 'text-cyan-300 font-bold' },
                  { k: 'Conditions', v: mixOutput.conditions, c: 'text-slate-200' },
                  { k: 'Mole Ratio', v: mixOutput.moleRatios, c: 'text-slate-200' },
                  { k: 'Limiting Reagent', v: mixOutput.limitingReagent, c: 'text-rose-300 font-bold' },
                  { k: 'Excess Reagent', v: mixOutput.excessReagent, c: 'text-amber-300' },
                  { k: 'Theoretical Yield', v: mixOutput.theoreticalYieldG, c: 'text-white font-bold' },
                  { k: 'Actual Yield', v: mixOutput.actualYieldG, c: 'text-emerald-400 font-bold' },
                  { k: 'Oxidation Numbers', v: mixOutput.oxidationNumbers, c: 'text-purple-300' },
                  { k: 'Electron Transfer', v: mixOutput.electronTransfer, c: 'text-cyan-200' },
                ].map((row) => (
                  <div key={row.k} className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800 space-y-0.5">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">{row.k}</div>
                    <div className={`font-mono-num ${row.c}`}>{row.v}</div>
                  </div>
                ))}
              </div>
            )}

            {rightTab === 'why' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1.5">
                  <div className="font-bold text-orange-400 uppercase text-[11px]">
                    Reaction Mechanism Summary
                  </div>
                  <p className="text-slate-200 leading-relaxed">{mixOutput.mechanismSummary}</p>
                </div>

                <div className="p-3 bg-[#0B0D14] border border-cyan-500/30 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-bold text-cyan-400 uppercase text-[11px]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Why It Happens</span>
                    </span>
                    <div className="flex gap-1 bg-[#12141F] p-0.5 rounded text-[10px]">
                      <button
                        type="button"
                        onClick={() => setWhyDepth('simple')}
                        className={`px-2 py-0.5 rounded font-bold ${whyDepth === 'simple' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
                      >
                        Intuitive
                      </button>
                      <button
                        type="button"
                        onClick={() => setWhyDepth('advanced')}
                        className={`px-2 py-0.5 rounded font-bold ${whyDepth === 'advanced' ? 'bg-cyan-600 text-white' : 'text-slate-400'}`}
                      >
                        JEE Adv
                      </button>
                    </div>
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {whyDepth === 'simple' ? mixOutput.whySimple : mixOutput.whyAdvanced}
                  </p>
                </div>
              </div>
            )}

            {rightTab === 'challenge' && (
              <ChallengeModePanel
                prompt={`Based on ${molA} M (${volA} mL) + ${molB} M (${volB} mL), predict the theoretical product mass formed in grams!`}
                targetLabel="Theo. Yield"
                expectedValue={mixOutput.theoreticalYieldG.replace(/[^0-9.]/g, '') || '0'}
                unit="g"
                hint={`Compute moles = Molarity × Volume(L). Check limiting reagent ratio ${mixOutput.moleRatios}.`}
                onSuccess={() =>
                  onEarnXP && onEarnXP(15, `Solved Stoichiometry Challenge: ${mixOutput.reactionName}`)
                }
              />
            )}
          </aside>
        </div>
      )}

      {/* MODULE 2: ELECTROCHEMISTRY / GALVANIC CELL & NERNST SIMULATOR */}
      {activeTab === 'electrochemistry' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
              Galvanic Half-Cells
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-orange-300">Anode (Oxidation Left)</label>
              <select
                value={anodeSpecies}
                onChange={(e) => setAnodeSpecies(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
              >
                {ELECTRODE_SPECIES.map((sp) => (
                  <option key={sp.symbol} value={sp.symbol}>
                    {sp.symbol} | {sp.ionFormula} (E° = {sp.e0RedV.toFixed(2)} V)
                  </option>
                ))}
              </select>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>[{electroOutput.anode.ionFormula}]</span>
                <span className="font-mono-num text-cyan-300">{concAnode.toFixed(2)} M</span>
              </div>
              <input
                type="range"
                min={0.01}
                max={2.0}
                step={0.05}
                value={concAnode}
                onChange={(e) => setConcAnode(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <label className="text-[11px] font-semibold text-emerald-300">Cathode (Reduction Right)</label>
              <select
                value={cathodeSpecies}
                onChange={(e) => setCathodeSpecies(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
              >
                {ELECTRODE_SPECIES.map((sp) => (
                  <option key={sp.symbol} value={sp.symbol}>
                    {sp.ionFormula} | {sp.symbol} (E° = {sp.e0RedV.toFixed(2)} V)
                  </option>
                ))}
              </select>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>[{electroOutput.cathode.ionFormula}]</span>
                <span className="font-mono-num text-cyan-300">{concCathode.toFixed(2)} M</span>
              </div>
              <input
                type="range"
                min={0.01}
                max={2.0}
                step={0.05}
                value={concCathode}
                onChange={(e) => setConcCathode(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Temperature</span>
                <span className="font-mono-num text-amber-300">{echemTempK} K</span>
              </div>
              <input
                type="range"
                min={250}
                max={373}
                step={5}
                value={echemTempK}
                onChange={(e) => setEchemTempK(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </aside>

          <section className="lg:col-span-5 space-y-3">
            <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-num font-bold text-cyan-400">
                    {electroOutput.cellNotation}
                  </div>
                  <h2 className="text-base font-black font-ninja text-white">
                    Galvanic Cell &amp; Nernst EMF Stage
                  </h2>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono-num font-bold border ${
                    electroOutput.isSpontaneous
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                  }`}
                >
                  E_cell = {electroOutput.eCellV.toFixed(3)} V
                </span>
              </div>

              <svg viewBox="0 0 540 270" className="w-full h-64 bg-[#07090F] rounded-xl border border-slate-800">
                {/* Left Beaker (Anode) */}
                <rect x="65" y="115" width="130" height="125" rx="8" fill="#0B1120" stroke="#94A3B8" strokeWidth="2" />
                <rect x="67" y="150" width="126" height="88" rx="6" fill="#0EA5E9" fillOpacity="0.22" />
                <rect x="98" y="88" width="18" height="120" rx="3" fill={electroOutput.anode.color} stroke="#E2E8F0" />
                <text x="107" y="255" textAnchor="middle" fill="#F97316" fontSize="11" fontWeight="bold">
                  Anode: {electroOutput.anode.symbol} ({concAnode.toFixed(2)} M)
                </text>

                {/* Right Beaker (Cathode) */}
                <rect x="345" y="115" width="130" height="125" rx="8" fill="#0B1120" stroke="#94A3B8" strokeWidth="2" />
                <rect x="347" y="150" width="126" height="88" rx="6" fill="#0284C7" fillOpacity="0.35" />
                <rect x="424" y="88" width="18" height="120" rx="3" fill={electroOutput.cathode.color} stroke="#E2E8F0" />
                <text x="433" y="255" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold">
                  Cathode: {electroOutput.cathode.symbol} ({concCathode.toFixed(2)} M)
                </text>

                {/* Salt Bridge */}
                <path
                  d="M 160,175 L 160,105 Q 160,90 175,90 L 365,90 Q 380,90 380,105 L 380,175"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="12"
                  strokeOpacity="0.3"
                />
                <text x="270" y="94" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontWeight="bold">
                  KNO₃ Salt Bridge (K⁺ → · NO₃⁻ ←)
                </text>

                {/* External Wire & Voltmeter */}
                <path d="M 107,88 L 107,38 L 433,38 L 433,88" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
                <circle cx="270" cy="38" r="22" fill="#0B0D14" stroke="#38BDF8" strokeWidth="2" />
                <text x="270" y="42" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  {electroOutput.eCellV.toFixed(2)}V
                </text>

                {/* Animated Electron Flow */}
                {[0, 0.25, 0.5, 0.75].map((off, idx) => {
                  const tPos = electroOutput.isSpontaneous
                    ? (echemPhase + off) % 1
                    : (1 - ((echemPhase + off) % 1));
                  const ex = 115 + tPos * 310;
                  return (
                    <g key={idx}>
                      <circle cx={ex} cy={38} r="4.5" fill="#FACC15" />
                      <text x={ex} y={24} textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="bold">
                        e⁻
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Transport */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#08090D] border border-slate-800 rounded-xl">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEchemPlaying((p) => !p)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-600 text-white flex items-center gap-1.5"
                  >
                    {echemPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                    <span>{echemPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEchemPhase(0);
                      setEchemPlaying(true);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-200 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetElectrochem}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-300 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <select
                  value={echemSpeed}
                  onChange={(e) => setEchemSpeed(Number(e.target.value))}
                  className="px-2 py-1 rounded-lg bg-[#141624] border border-slate-800 text-xs font-mono-num text-white"
                >
                  <option value={0.25}>0.25× Slow-Mo</option>
                  <option value={0.5}>0.5×</option>
                  <option value={1}>1.0×</option>
                  <option value={2}>2.0×</option>
                </select>
              </div>
            </div>

            <LiveGraphPanel tabs={electroOutput.graphs} />
          </section>

          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
              <div className="text-[10px] uppercase text-slate-400">Net Cell Reaction</div>
              <div className="font-mono-num font-bold text-cyan-300 mt-0.5">{electroOutput.balancedEquation}</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
                <div className="text-[10px] text-slate-400">E°_cell</div>
                <div className="font-mono-num font-bold text-white text-base">{electroOutput.e0CellV.toFixed(3)} V</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800">
                <div className="text-[10px] text-slate-400">Nernst E_cell</div>
                <div className="font-mono-num font-bold text-emerald-400 text-base">{electroOutput.eCellV.toFixed(3)} V</div>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800 space-y-1.5">
              <div className="text-[10px] uppercase text-orange-400 font-bold">Step-by-Step Nernst Proof</div>
              {electroOutput.steps.map((s, idx) => (
                <div key={idx} className="font-mono-num text-slate-200 leading-relaxed">
                  {idx + 1}. {s}
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* MODULE 3: CHEMICAL EQUILIBRIUM / LE CHATELIER SIMULATOR */}
      {activeTab === 'equilibrium' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3 text-xs">
            <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
              Equilibrium Reaction
            </div>
            <select
              value={eqSystemId}
              onChange={(e) => setEqSystemId(e.target.value as typeof eqSystemId)}
              className="w-full px-2.5 py-2 rounded-lg bg-[#08090D] border border-slate-700 text-white"
            >
              {EQUILIBRIUM_SYSTEMS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Temperature</span>
                <span className="font-mono-num text-orange-300">{eqTempK} K</span>
              </div>
              <input
                type="range"
                min={240}
                max={700}
                step={10}
                value={eqTempK}
                onChange={(e) => setEqTempK(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Total Pressure</span>
                <span className="font-mono-num text-cyan-300">{eqPressureAtm.toFixed(1)} atm</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.5}
                value={eqPressureAtm}
                onChange={(e) => setEqPressureAtm(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="text-[11px] font-bold uppercase text-slate-400">Apply Le Chatelier Stress</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'none', label: 'Baseline' },
                    { id: 'temp_up', label: 'Heat (+T)' },
                    { id: 'temp_down', label: 'Cool (−T)' },
                    { id: 'pressure_up', label: 'Compress (+P)' },
                    { id: 'add_reactant', label: 'Add Reactant' },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setEqStress(st.id)}
                    className={`p-2 rounded-lg border text-[11px] font-semibold ${
                      eqStress === st.id
                        ? 'border-orange-500 bg-orange-950/30 text-orange-200'
                        : 'border-slate-800 bg-[#08090D] text-slate-400'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section className="lg:col-span-5 space-y-3">
            <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-num text-cyan-400 font-bold">
                    {eqOutput.system.equation}
                  </div>
                  <h2 className="text-base font-black font-ninja text-white">{eqOutput.system.name}</h2>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-orange-950/40 border border-orange-500/40 text-orange-300 text-xs font-bold">
                  Shift: {eqOutput.shiftDirection}
                </span>
              </div>

              <svg viewBox="0 0 540 245" className="w-full h-60 bg-[#07090F] rounded-xl border border-slate-800">
                {/* Reaction Chamber whose height responds inversely to Pressure */}
                {(() => {
                  const pistonY = 38 + Math.min(70, (eqPressureAtm - 0.5) * 7.5);
                  const prodCount = Math.round(eqOutput.productFraction * 18);
                  return (
                    <g>
                      <rect x="40" y="25" width="260" height="190" rx="8" fill="#0B1120" stroke="#94A3B8" strokeWidth="2" />
                      <rect x="42" y={pistonY} width="256" height={213 - pistonY} fill={eqOutput.vesselColor} fillOpacity="0.16" />
                      <rect x="42" y={pistonY - 10} width="256" height="10" fill="#475569" />
                      <rect x="165" y="15" width="10" height={pistonY - 15} fill="#64748B" />
                      {Array.from({ length: 18 }).map((_, i) => {
                        const isProd = i < prodCount;
                        const px = 65 + ((i * 37 + Math.round(eqPhase * (1 + (i % 3) * 0.4))) % 210);
                        const py = pistonY + 18 + ((i * 29 + Math.round(eqPhase * 0.7)) % Math.max(30, 185 - pistonY));
                        return (
                          <circle
                            key={i}
                            cx={px}
                            cy={py}
                            r={isProd ? 6.5 : 5}
                            fill={isProd ? eqOutput.system.productColor : eqOutput.system.reactantColor}
                          />
                        );
                      })}
                      <rect x="320" y="30" width="195" height="185" rx="10" fill="#0B0D14" stroke="#1E293B" />
                      <text x="336" y="56" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                        DYNAMIC QUOTIENT vs Kc
                      </text>
                      <text x="336" y="84" fill="#F8FAFC" fontSize="13" fontWeight="bold" fontFamily="monospace">
                        Kc(T) = {eqOutput.kcAtT}
                      </text>
                      <text x="336" y="108" fill="#F97316" fontSize="13" fontWeight="bold" fontFamily="monospace">
                        Q = {eqOutput.reactionQuotientQ}
                      </text>
                      <text x="336" y="138" fill="#10B981" fontSize="11.5" fontWeight="bold">
                        {eqOutput.shiftDirection}
                      </text>
                      <text x="336" y="166" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                        ΔH = {eqOutput.system.deltaHKj > 0 ? '+' : ''}{eqOutput.system.deltaHKj} kJ/mol
                      </text>
                      <text x="336" y="186" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                        Δn_g = {eqOutput.system.deltaNg}
                      </text>
                    </g>
                  );
                })()}
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#08090D] border border-slate-800 rounded-xl">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEqPlaying((p) => !p)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-600 text-white flex items-center gap-1.5"
                  >
                    {eqPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                    <span>{eqPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEqPhase(0);
                      setEqPlaying(true);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-200 flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetEquilibrium}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-300 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <select
                  value={eqSpeed}
                  onChange={(e) => setEqSpeed(Number(e.target.value))}
                  className="px-2 py-1 rounded-lg bg-[#141624] border border-slate-800 text-xs font-mono-num text-white"
                >
                  <option value={0.25}>0.25× Slow-Mo</option>
                  <option value={0.5}>0.5×</option>
                  <option value={1}>1.0×</option>
                  <option value={2}>2.0×</option>
                </select>
              </div>
            </div>

            <LiveGraphPanel tabs={eqOutput.graphs} />
          </section>

          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3 text-xs">
            <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1.5">
              <div className="text-[11px] font-bold uppercase text-orange-400">Van ’t Hoff &amp; Le Chatelier Analysis</div>
              {eqOutput.steps.map((st, idx) => (
                <div key={idx} className="text-slate-200 leading-relaxed">
                  {idx + 1}. {st}
                </div>
              ))}
            </div>
            <div className="p-3 bg-[#0B0D14] border border-cyan-500/30 rounded-xl text-slate-200 leading-relaxed">
              <strong className="text-cyan-400">Concept Insight:</strong> {eqOutput.system.note}
            </div>
          </aside>
        </div>
      )}

      {/* MODULE 4: 3D MOLECULAR STRUCTURE VISUALIZER */}
      {activeTab === 'molecules3d' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Select VSEPR Molecule
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MOLECULES_3D.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMolId(m.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    m.id === activeMol.id
                      ? 'bg-cyan-600 text-white border-cyan-400'
                      : 'bg-[#08090D] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="text-sm font-black">{m.formula}</div>
                  <div className="text-[10px] opacity-80 truncate">{m.name}</div>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showLonePairs}
                  onChange={(e) => setShowLonePairs(e.target.checked)}
                  className="accent-purple-500"
                />
                <span>Show Lone Pair Lobes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showDipole}
                  onChange={(e) => setShowDipole(e.target.checked)}
                  className="accent-cyan-500"
                />
                <span>Show Net Dipole Moment</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showDensity}
                  onChange={(e) => setShowDensity(e.target.checked)}
                  className="accent-orange-500"
                />
                <span>Electron Density Envelope</span>
              </label>
            </div>
          </aside>

          <section className="lg:col-span-5">
            <ThreeMoleculeAtomViewer
              mode="molecule"
              molecule={activeMol}
              showLonePairs={showLonePairs}
              showDipole={showDipole}
              showElectronDensity={showDensity}
              heightClass="h-96"
            />
          </section>

          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-2.5 text-xs">
            <h3 className="text-lg font-black font-ninja text-white">
              {activeMol.name} ({activeMol.formula})
            </h3>
            {[
              ['Hybridization', activeMol.hybridization],
              ['Steric Number', `${activeMol.stericNumber} (${activeMol.bondingPairs} bp + ${activeMol.lonePairsCount} lp)`],
              ['Electron Geometry', activeMol.electronGeometry],
              ['Molecular Shape', activeMol.molecularShape],
              ['Bond Angles', activeMol.bondAngles],
              ['Polarity & μ', `${activeMol.polarity} · ${activeMol.dipoleMoment}`],
              ['Lewis Summary', activeMol.lewisSummary],
            ].map(([k, v]) => (
              <div key={k} className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800 flex justify-between gap-2">
                <span className="text-slate-400">{k}</span>
                <span className="font-mono-num font-bold text-slate-100 text-right">{v}</span>
              </div>
            ))}
            <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-slate-200 leading-relaxed">
              <strong className="text-cyan-400">JEE VSEPR Rule:</strong> {activeMol.jeeNotes}
            </div>
          </aside>
        </div>
      )}

      {/* MODULE 5: 118 ELEMENT PERIODIC TABLE + 3D ATOM LAB */}
      {activeTab === 'periodic118' && (
        <PeriodicTableExplorer initialSymbol={initialChemParams?.elementSymbol} />
      )}

      {/* MODULE 6: SLOW-MOTION MOLECULE COLLISION & BOND BREAKING/FORMING */}
      {activeTab === 'slowmo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Collision Mechanism
            </div>
            {SLOW_MO_REACTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setSlowMoRxnId(r.id);
                  setSlowMoT(0);
                }}
                className={`w-full p-2.5 rounded-xl border text-left transition-all ${
                  r.id === activeSlowMo.id
                    ? 'border-orange-500 bg-orange-950/30 text-white'
                    : 'border-slate-800 bg-[#08090D] text-slate-300'
                }`}
              >
                <div className="text-xs font-bold">{r.title}</div>
                <div className="text-[10px] font-mono-num text-cyan-300 mt-0.5 truncate">{r.equation}</div>
              </button>
            ))}
          </aside>

          <section className="lg:col-span-5 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black font-ninja text-white">{activeSlowMo.title}</h3>
              <span className="text-xs font-mono-num text-orange-400">
                Progress: {Math.round(slowMoT * 100)}%
              </span>
            </div>

            <svg viewBox="0 0 540 260" className="w-full h-64 bg-[#07090F] rounded-xl border border-slate-800">
              {Math.abs(slowMoT - 0.5) < 0.18 && (
                <circle cx="270" cy="125" r="56" fill="#A855F7" fillOpacity="0.22" />
              )}
              {slowMoT < 0.5 ? (
                <g>
                  <circle cx={90 + slowMoT * 280} cy="125" r="22" fill={activeSlowMo.leftReactants[0].color} />
                  <text x={90 + slowMoT * 280} y="129" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">
                    {activeSlowMo.leftReactants[0].label}
                  </text>
                  <circle cx={450 - slowMoT * 280} cy="125" r="26" fill={activeSlowMo.leftReactants[1].color} />
                  <text x={450 - slowMoT * 280} y="129" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">
                    {activeSlowMo.leftReactants[1].label}
                  </text>
                </g>
              ) : (
                <g>
                  <circle cx={240 - (slowMoT - 0.5) * 260} cy="125" r="24" fill={activeSlowMo.rightProducts[0].color} />
                  <text x={240 - (slowMoT - 0.5) * 260} y="129" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">
                    {activeSlowMo.rightProducts[0].label}
                  </text>
                  <circle cx={300 + (slowMoT - 0.5) * 260} cy="125" r="22" fill={activeSlowMo.rightProducts[1].color} />
                  <text x={300 + (slowMoT - 0.5) * 260} y="129" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">
                    {activeSlowMo.rightProducts[1].label}
                  </text>
                </g>
              )}
              <text x="270" y="38" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="monospace">
                {Math.abs(slowMoT - 0.5) < 0.16 ? '‡ ACTIVATED TRANSITION STATE (Ea PEAK)' : activeSlowMo.equation}
              </text>
              <text x="270" y="242" textAnchor="middle" fill="#64748B" fontSize="10">
                Conceptual collision &amp; bond-rearrangement animation (not empirical femtosecond QM trajectory)
              </text>
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#08090D] rounded-xl border border-slate-800">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSlowMoPlaying((p) => !p)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 text-white"
                >
                  {slowMoPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlowMoT(0);
                    setSlowMoPlaying(true);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-200"
                >
                  Replay
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlowMoT(0);
                    setSlowMoPlaying(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] text-slate-300"
                >
                  Reset
                </button>
              </div>
              <select
                value={slowMoSpeed}
                onChange={(e) => setSlowMoSpeed(Number(e.target.value))}
                className="px-2.5 py-1 rounded-lg bg-[#141624] border border-slate-700 text-xs font-mono-num text-white"
              >
                <option value={0.25}>Ultra Slow (0.25×)</option>
                <option value={0.5}>Slow Motion (0.5×)</option>
                <option value={1}>Normal (1.0×)</option>
              </select>
            </div>
          </section>

          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3 text-xs">
            <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1">
              <div className="text-slate-400">Activation Energy Barrier (Ea)</div>
              <div className="text-lg font-black font-mono-num text-orange-400">
                {activeSlowMo.activationEaKj} kJ/mol
              </div>
            </div>
            <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1">
              <div className="text-slate-400">Enthalpy Change (ΔH)</div>
              <div className="text-lg font-black font-mono-num text-emerald-400">
                {activeSlowMo.deltaHKj} kJ/mol
              </div>
            </div>
            <div className="p-3 bg-[#0B0D14] border border-cyan-500/30 rounded-xl text-slate-200 leading-relaxed">
              <strong className="text-cyan-400">Transition State Theory:</strong> {activeSlowMo.mechanismNote}
            </div>
          </aside>
        </div>
      )}

      {/* MODULE 7: EXISTING 55 SYLLABUS PRACTICALS & ALDOL GUIDE */}
      {activeTab === 'practicals55' && <ChemistryExperimentStage onEarnXP={onEarnXP} />}
    </div>
  );
};

