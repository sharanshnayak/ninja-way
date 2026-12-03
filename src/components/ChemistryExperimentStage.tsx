import React, { useState, useMemo, useEffect } from 'react';
import {
  JEE_TITRATIONS,
  JEE_SALT_IONS,
  JEE_ORGANIC_REACTIONS,
  JEE_PREPARATIONS,
  ALDOL_STUDY_PRACTICE,
  ChemistryCategory,
} from '../data/jeeExperiments';
import {
  Flame,
  Snowflake,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Play,
  ArrowRight,
  TestTube,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';

interface ChemistryExperimentStageProps {
  onEarnXP?: (amount: number, reason: string) => void;
}

type AldolVariant = 'self' | 'cross_mixed' | 'cross_directed' | 'intramolecular';
type ReactionCondition = 'cold' | 'heat';
type OtherChemId = 'cuso4_enthalpy' | 'neutralization' | 'lyophilic' | 'lyophobic' | 'iodine_clock';
type JeeAdvVisualId =
  | 'coordination'
  | 'ligand_exchange'
  | 'galvanic_cell'
  | 'electrolysis'
  | 'tyndall'
  | 'adsorption'
  | 'emulsion'
  | 'kinetics_cross';

interface QuickJumpItem {
  no: string;
  label: string;
  cat: ChemistryCategory;
  targetId: string;
}

const CHEM_QUICK_INDEX: QuickJumpItem[] = [
  ...JEE_SALT_IONS.map((ion) => ({
    no: ion.expNo,
    label: ion.ion,
    cat: 'salt_analysis' as ChemistryCategory,
    targetId: ion.id,
  })),
  { no: '#19', label: 'Acid-Base Titration', cat: 'titration', targetId: 'oxalic_naoh' },
  { no: '#20', label: 'Oxalic Acid vs KMnO₄ Titration', cat: 'titration', targetId: 'kmno4_oxalic' },
  { no: '#21', label: "Mohr's Salt vs KMnO₄ Titration", cat: 'titration', targetId: 'kmno4_fas' },
  ...JEE_PREPARATIONS.map((p) => ({
    no: p.expNo,
    label: p.title,
    cat: 'preparations' as ChemistryCategory,
    targetId: p.id,
  })),
  ...JEE_ORGANIC_REACTIONS.filter((r) => r.expNo.startsWith('#')).map((r) => ({
    no: r.expNo,
    label: r.title,
    cat: 'organic' as ChemistryCategory,
    targetId: r.id,
  })),
  { no: '#37', label: 'Enthalpy of Solution of CuSO₄', cat: 'other_chem', targetId: 'cuso4_enthalpy' },
  { no: '#38', label: 'Enthalpy of Neutralisation', cat: 'other_chem', targetId: 'neutralization' },
  { no: '#39', label: 'Preparation of Lyophilic Sol', cat: 'other_chem', targetId: 'lyophilic' },
  { no: '#40', label: 'Preparation of Lyophobic Sol', cat: 'other_chem', targetId: 'lyophobic' },
  { no: '#41', label: 'Kinetic Study of I⁻ with H₂O₂', cat: 'other_chem', targetId: 'iodine_clock' },
  { no: '#48', label: 'Coordination Compound Formation', cat: 'jee_adv_visual', targetId: 'coordination' },
  { no: '#49', label: 'Ligand Exchange Reactions', cat: 'jee_adv_visual', targetId: 'ligand_exchange' },
  { no: '#50', label: 'Electrochemical Cell Demonstration', cat: 'jee_adv_visual', targetId: 'galvanic_cell' },
  { no: '#51', label: 'Electrolysis Demonstration', cat: 'jee_adv_visual', targetId: 'electrolysis' },
  { no: '#52', label: 'Tyndall Effect', cat: 'jee_adv_visual', targetId: 'tyndall' },
  { no: '#53', label: 'Adsorption Demonstration', cat: 'jee_adv_visual', targetId: 'adsorption' },
  { no: '#54', label: 'Emulsion Formation', cat: 'jee_adv_visual', targetId: 'emulsion' },
  { no: '#55', label: 'Chemical Kinetics Simulation', cat: 'jee_adv_visual', targetId: 'kinetics_cross' },
];

export const ChemistryExperimentStage: React.FC<ChemistryExperimentStageProps> = ({
  onEarnXP,
}) => {
  const [category, setCategory] = useState<ChemistryCategory>('salt_analysis');
  const [globalSearch, setGlobalSearch] = useState<string>('');

  // -------------------------------------------------------------------------
  // A. SALT ANALYSIS STATE (#1–#18, #42–#46)
  // -------------------------------------------------------------------------
  const [saltFilter, setSaltFilter] = useState<'All' | 'Cation' | 'Anion'>('All');
  const [selectedIonId, setSelectedIonId] = useState<string>(JEE_SALT_IONS[0].id);
  const [ionTested, setIonTested] = useState<boolean>(true);

  const filteredIons = useMemo(
    () => JEE_SALT_IONS.filter((item) => saltFilter === 'All' || item.type === saltFilter),
    [saltFilter]
  );

  const activeIon = useMemo(
    () => JEE_SALT_IONS.find((i) => i.id === selectedIonId) || JEE_SALT_IONS[0],
    [selectedIonId]
  );

  // -------------------------------------------------------------------------
  // B. VOLUMETRIC TITRATION STATE (#19–#21)
  // -------------------------------------------------------------------------
  const [selectedTitrationId, setSelectedTitrationId] = useState<string>(JEE_TITRATIONS[0].id);
  const [addedMl, setAddedMl] = useState<number>(0);
  const [isFlaskHeated, setIsFlaskHeated] = useState<boolean>(false);
  const [userCalcMolarity, setUserCalcMolarity] = useState<string>('');
  const [titrationFeedback, setTitrationFeedback] = useState<string | null>(null);

  const activeTitration = useMemo(
    () => JEE_TITRATIONS.find((t) => t.id === selectedTitrationId) || JEE_TITRATIONS[0],
    [selectedTitrationId]
  );

  const equivalenceMl = useMemo(() => {
    return (
      (activeTitration.moleRatioTitrantOverAnalyte *
        activeTitration.trueAnalyteMolarity *
        activeTitration.analyteVolumeMl) /
      activeTitration.titrantMolarity
    );
  }, [activeTitration]);

  const titrationState = useMemo(() => {
    if (activeTitration.needsHeating && !isFlaskHeated && addedMl > 0) {
      return {
        status: 'unheated' as const,
        color: '#7E22CE',
        msg: 'Reaction sluggish at room temperature! Click "Heat to 60 °C" so Mn²⁺ autocatalyst forms.',
      };
    }
    if (Math.abs(addedMl - equivalenceMl) <= 0.3) {
      return {
        status: 'endpoint' as const,
        color: activeTitration.colorAtEndpoint,
        msg: `End-point reached at ${addedMl.toFixed(1)} mL! (${activeTitration.endpointLabel})`,
      };
    }
    if (addedMl > equivalenceMl + 0.3) {
      return {
        status: 'over' as const,
        color: activeTitration.colorOverTitrated,
        msg: `Over-titrated (${addedMl.toFixed(1)} mL > V_eq ${equivalenceMl.toFixed(1)} mL). Reset burette to catch faint colour!`,
      };
    }
    return {
      status: 'running' as const,
      color: activeTitration.colorBefore,
      msg: `Added ${addedMl.toFixed(1)} mL. Add drops gently near equivalence point (~${equivalenceMl.toFixed(1)} mL).`,
    };
  }, [addedMl, equivalenceMl, activeTitration, isFlaskHeated]);

  const handleSelectTitration = (id: string) => {
    setSelectedTitrationId(id);
    setAddedMl(0);
    setIsFlaskHeated(false);
    setUserCalcMolarity('');
    setTitrationFeedback(null);
  };

  const handleCheckTitrationMolarity = () => {
    const parsed = Number(userCalcMolarity);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setTitrationFeedback('Enter a valid positive Molarity (M).');
      return;
    }
    const err = Math.abs(parsed - activeTitration.trueAnalyteMolarity);
    if (err <= 0.005) {
      setTitrationFeedback(
        `Correct! True Molarity = ${activeTitration.trueAnalyteMolarity.toFixed(3)} M (V_eq = ${equivalenceMl.toFixed(1)} mL).`
      );
      if (onEarnXP) {
        onEarnXP(30, `Volumetric Titration Verified: ${activeTitration.title}`);
      }
    } else {
      setTitrationFeedback(
        `Not quite (${parsed} M). Remember N₁V₁ = N₂V₂ and equivalence volume V_eq ≈ ${equivalenceMl.toFixed(1)} mL.`
      );
    }
  };

  // -------------------------------------------------------------------------
  // C. PREPARATION OF CHEMICAL COMPOUNDS STATE (#22–#27)
  // -------------------------------------------------------------------------
  const [selectedPrepId, setSelectedPrepId] = useState<string>(JEE_PREPARATIONS[0].id);
  const [prepStepIdx, setPrepStepIdx] = useState<number>(0);

  const activePrep = useMemo(
    () => JEE_PREPARATIONS.find((p) => p.id === selectedPrepId) || JEE_PREPARATIONS[0],
    [selectedPrepId]
  );

  // -------------------------------------------------------------------------
  // D. ORGANIC DETECTION & ALDOL STATE (#28–#36, #47, Aldol)
  // -------------------------------------------------------------------------
  const [showAldolGuide, setShowAldolGuide] = useState<boolean>(false);
  const [selectedOrganicId, setSelectedOrganicId] = useState<string>(JEE_ORGANIC_REACTIONS[0].id);
  const [aldolVariant, setAldolVariant] = useState<AldolVariant>('cross_directed');
  const [condition, setCondition] = useState<ReactionCondition>('heat');
  const [activeMechStep, setActiveMechStep] = useState<number>(0);
  const [runCounter, setRunCounter] = useState<number>(1);
  const [practiceChoices, setPracticeChoices] = useState<Record<string, number>>({});
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);

  const aldolDetails = useMemo(() => {
    const isHeat = condition === 'heat';
    switch (aldolVariant) {
      case 'self':
        return {
          title: 'Self-Aldol: Ethanal + Ethanal',
          reactants: '2 CH₃-CHO',
          productEquation: isHeat
            ? '2 CH₃-CHO —(dil. NaOH, Δ)→ CH₃-CH=CH-CHO (But-2-enal) + H₂O'
            : '2 CH₃-CHO —(dil. NaOH, 5 °C)→ CH₃-CH(OH)-CH₂-CHO (3-Hydroxybutanal)',
          observation: isHeat
            ? 'Pale yellow solution with conjugated crotonaldehyde.'
            : 'Colorless viscous mixture containing β-hydroxyaldehyde.',
          flaskColor: isHeat ? '#FBBF24' : '#E2E8F0',
          hasPrecipitate: false,
          mechSteps: [
            {
              title: '1. Enolate Formation',
              detail: 'OH⁻ abstracts an acidic α-H (pKa ~ 17) from ethanal to give resonance-stabilized enolate.',
              equation: 'CH₃-CHO + OH⁻ ⇌ [CH₂=CH-O⁻ ↔ ⁻CH₂-CHO] + H₂O',
            },
            {
              title: '2. Nucleophilic Addition',
              detail: 'α-Carbon attacks the δ⁺ carbonyl carbon of a second ethanal molecule.',
              equation: '⁻CH₂-CHO + CH₃-CHO → CH₃-CH(OH)-CH₂-CHO',
            },
            {
              title: '3. E1cb Dehydration (On Heating)',
              detail: isHeat
                ? 'Heat drives base-catalyzed E1cb elimination of OH⁻ to give conjugated But-2-enal.'
                : 'Cold conditions preserve 3-hydroxybutanal without dehydration.',
              equation: 'CH₃-CH(OH)-CH₂-CHO —(OH⁻, Δ)→ CH₃-CH=CH-CHO + H₂O',
            },
          ],
          trap: '3-hydroxybutanal has 1 chiral center (racemic) and But-2-enal has E/Z isomers (trans major).',
        };
      case 'cross_mixed':
        return {
          title: 'Mixed Cross-Aldol: Ethanal + Propanal (4 Products)',
          reactants: 'CH₃-CHO + CH₃-CH₂-CHO',
          productEquation: isHeat
            ? '4 α,β-unsaturated aldehydes: But-2-enal + 2-Methylpent-2-enal + Pent-2-enal + 2-Methylbut-2-enal'
            : 'Mixture of 4 constitutional β-hydroxyaldehydes',
          observation: isHeat
            ? 'Unselective mixture of 4 conjugated enals because BOTH aldehydes have α-H.'
            : 'Mixture of 4 distinct β-hydroxyaldehydes.',
          flaskColor: isHeat ? '#FB923C' : '#F1F5F9',
          hasPrecipitate: false,
          mechSteps: [
            {
              title: '1. Dual Enolate Formation',
              detail: 'Both ethanal and propanal contain α-H, generating TWO nucleophilic enolates.',
              equation: '⁻CH₂-CHO  AND  CH₃-C⁻H-CHO',
            },
            {
              title: '2. Four Parallel Additions',
              detail: '2 enolates × 2 electrophiles = 2 self-aldol + 2 cross-aldol products.',
              equation: '4 Distinct Structural Pathways',
            },
            {
              title: '3. Dehydration Amplification',
              detail: isHeat
                ? 'Heating converts all 4 adducts into 4 conjugated enals.'
                : 'Cold medium stops at 4 β-hydroxyaldehydes.',
              equation: '4 Enals (Heat) / 4 Aldols (Cold)',
            },
          ],
          trap: 'Two different carbonyls that BOTH have α-H yield 4 constitutional products unless kinetic control (LDA, −78 °C) is used!',
        };
      case 'cross_directed':
        return {
          title: 'Directed Cross-Aldol (Claisen–Schmidt): Benzaldehyde + Acetophenone',
          reactants: 'Ph-CHO (no α-H) + Ph-CO-CH₃',
          productEquation:
            'Ph-CHO + CH₃-CO-Ph —(dil. NaOH)→ Ph-CH=CH-CO-Ph (Benzalacetophenone / Chalcone) + H₂O',
          observation: 'Yellow crystalline chalcone separates due to extended aryl–enone conjugation.',
          flaskColor: '#FACC15',
          hasPrecipitate: isHeat,
          mechSteps: [
            {
              title: '1. Exclusive Enolate Formation',
              detail: 'Ph-CHO has NO α-H; only acetophenone forms the enolate.',
              equation: 'Ph-CO-CH₃ + OH⁻ ⇌ Ph-CO-CH₂⁻ + H₂O',
            },
            {
              title: '2. Electrophilic Capture',
              detail: 'Enolate preferentially attacks the more electrophilic aldehyde Ph-CHO.',
              equation: 'Ph-CHO + ⁻CH₂-CO-Ph → Ph-CH(OH)-CH₂-CO-Ph',
            },
            {
              title: '3. Spontaneous Conjugative Dehydration',
              detail: 'Even mild warming dehydrates rapidly because Ph–CH=CH–CO–Ph extends conjugation.',
              equation: 'Ph-CH(OH)-CH₂-CO-Ph → Ph-CH=CH-CO-Ph + H₂O',
            },
          ],
          trap: 'Claisen–Schmidt gives 1 major product because Ph-CHO has NO α-H.',
        };
      case 'intramolecular':
        return {
          title: 'Intramolecular Aldol: Heptane-2,6-dione Cyclization',
          reactants: 'CH₃-CO-(CH₂)₃-CO-CH₃',
          productEquation: isHeat
            ? 'Heptane-2,6-dione —(dil. NaOH, Δ)→ 3-Methylcyclohex-2-en-1-one + H₂O'
            : 'Heptane-2,6-dione —(dil. NaOH, 5 °C)→ 3-Hydroxy-3-methylcyclohexan-1-one',
          observation: isHeat
            ? 'Clean 6-membered conjugated cyclohexenone ring.'
            : 'Cyclic β-hydroxyketone intermediate.',
          flaskColor: isHeat ? '#F97316' : '#CBD5E1',
          hasPrecipitate: false,
          mechSteps: [
            {
              title: '1. Regioselective Enolate Selection',
              detail: 'Terminal C1 enolate closes a 6-membered ring instead of strained 4-membered ring from C3.',
              equation: 'C1(⁻CH₂) attacks C6(=O) → 6-Membered Ring',
            },
            {
              title: '2. Intramolecular Closure',
              detail: 'Fast ring closure (entropically favored) gives cyclic β-hydroxyketone.',
              equation: '3-Hydroxy-3-methylcyclohexan-1-one',
            },
            {
              title: '3. E1cb Elimination',
              detail: isHeat
                ? 'Elimination yields conjugated 3-methylcyclohex-2-en-1-one.'
                : 'Low temperature traps cyclic aldol.',
              equation: '→ 3-Methylcyclohex-2-en-1-one + H₂O',
            },
          ],
          trap: 'Always test both possible enolates and select the 5- or 6-membered ring pathway.',
        };
    }
  }, [aldolVariant, condition]);

  const activeOrganic = useMemo(
    () => JEE_ORGANIC_REACTIONS.find((r) => r.id === selectedOrganicId) || JEE_ORGANIC_REACTIONS[0],
    [selectedOrganicId]
  );

  // -------------------------------------------------------------------------
  // E. OTHER CHEMICAL EXPERIMENTS (#37–#41)
  // -------------------------------------------------------------------------
  const [otherChemId, setOtherChemId] = useState<OtherChemId>('cuso4_enthalpy');
  const [cuso4Form, setCuso4Form] = useState<'anhydrous' | 'hydrated'>('anhydrous');
  const [cuso4Grams, setCuso4Grams] = useState<number>(8.0);
  const [acidChoice, setAcidChoice] = useState<'HCl' | 'CH3COOH' | 'HF'>('HCl');
  const [lyophilicKind, setLyophilicKind] = useState<'starch' | 'albumin' | 'gum'>('starch');
  const [lyophobicElectrolyte, setLyophobicElectrolyte] = useState<'none' | 'NaCl' | 'BaCl2' | 'AlCl3'>('none');
  const [iodideM, setIodideM] = useState<number>(0.1);
  const [peroxideM, setPeroxideM] = useState<number>(0.1);
  const [iodineElapsed, setIodineElapsed] = useState<number>(0);
  const [isIodineRunning, setIsIodineRunning] = useState<boolean>(false);

  const iodineClockTargetS = useMemo(() => {
    const rate = (iodideM / 0.1) * (peroxideM / 0.1);
    return Math.max(3, Number((18 / rate).toFixed(1)));
  }, [iodideM, peroxideM]);

  useEffect(() => {
    if (category !== 'other_chem' || otherChemId !== 'iodine_clock' || !isIodineRunning) return;
    const id = setInterval(() => {
      setIodineElapsed((t) => {
        if (t + 0.2 >= iodineClockTargetS) {
          setIsIodineRunning(false);
          return iodineClockTargetS;
        }
        return Number((t + 0.2).toFixed(1));
      });
    }, 200);
    return () => clearInterval(id);
  }, [category, otherChemId, isIodineRunning, iodineClockTargetS]);

  // -------------------------------------------------------------------------
  // F. ADDITIONAL JEE ADVANCED VISUAL MODULES (#48–#55)
  // -------------------------------------------------------------------------
  const [advModuleId, setAdvModuleId] = useState<JeeAdvVisualId>('coordination');
  const [coordComplex, setCoordComplex] = useState<'cu_nh3' | 'fe_scn' | 'ni_dmg' | 'co_nh3'>('cu_nh3');
  const [ligandSystem, setLigandSystem] = useState<'cobalt_cl' | 'copper_nh3'>('cobalt_cl');
  const [excessLigand, setExcessLigand] = useState<boolean>(true);
  const [znConcM, setZnConcM] = useState<number>(0.1);
  const [cuConcM, setCuConcM] = useState<number>(1.0);
  const [electrolysisFeed, setElectrolysisFeed] = useState<'molten_nacl' | 'aq_nacl' | 'aq_cuso4_pt' | 'aq_cuso4_cu'>('aq_cuso4_pt');
  const [electrolysisAmps, setElectrolysisAmps] = useState<number>(2.0);
  const [electrolysisMins, setElectrolysisMins] = useState<number>(15);
  const [laserOn, setLaserOn] = useState<boolean>(true);
  const [charcoalGrams, setCharcoalGrams] = useState<number>(2.5);
  const [hasEmulsifier, setHasEmulsifier] = useState<boolean>(true);
  const [emulsionType, setEmulsionType] = useState<'ow' | 'wo'>('ow');
  const [thiosulfateM, setThiosulfateM] = useState<number>(0.1);
  const [kineticsTempC, setKineticsTempC] = useState<number>(30);
  const [kineticsElapsed, setKineticsElapsed] = useState<number>(0);
  const [isKineticsRunning, setIsKineticsRunning] = useState<boolean>(false);

  const targetTurbidityTimeS = useMemo(() => {
    const rateFactor = (thiosulfateM / 0.1) * Math.pow(2, (kineticsTempC - 30) / 10);
    return Math.max(4, Number((24 / rateFactor).toFixed(1)));
  }, [thiosulfateM, kineticsTempC]);

  useEffect(() => {
    if (category !== 'jee_adv_visual' || advModuleId !== 'kinetics_cross' || !isKineticsRunning) return;
    const id = setInterval(() => {
      setKineticsElapsed((t) => {
        if (t + 0.2 >= targetTurbidityTimeS) {
          setIsKineticsRunning(false);
          return targetTurbidityTimeS;
        }
        return Number((t + 0.2).toFixed(1));
      });
    }, 200);
    return () => clearInterval(id);
  }, [category, advModuleId, isKineticsRunning, targetTurbidityTimeS]);

  const turbidityOpacity = Math.min(0.95, kineticsElapsed / Math.max(1, targetTurbidityTimeS));

  // Quick-jump search results across all 55 experiments
  const quickMatches = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    return CHEM_QUICK_INDEX.filter(
      (item) => item.no.toLowerCase().includes(q) || item.label.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [globalSearch]);

  const handleQuickJump = (item: QuickJumpItem) => {
    setCategory(item.cat);
    if (item.cat === 'salt_analysis') {
      setSaltFilter('All');
      setSelectedIonId(item.targetId);
      setIonTested(true);
    } else if (item.cat === 'titration') {
      handleSelectTitration(item.targetId);
    } else if (item.cat === 'preparations') {
      setSelectedPrepId(item.targetId);
      setPrepStepIdx(0);
    } else if (item.cat === 'organic') {
      setSelectedOrganicId(item.targetId);
      setShowAldolGuide(false);
      setActiveMechStep(0);
    } else if (item.cat === 'other_chem') {
      setOtherChemId(item.targetId as OtherChemId);
    } else if (item.cat === 'jee_adv_visual') {
      setAdvModuleId(item.targetId as JeeAdvVisualId);
    }
    setGlobalSearch('');
  };

  return (
    <div className="space-y-5">
      {/* Category Selector (Sections A–F) + Search All 55 */}
      <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="text-xs font-semibold text-cyan-300">
            55 Interactive Chemistry Modules (Sections A–F · Qualitative, Titration, Synthesis, Organic, Physical &amp; JEE Adv Visuals)
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Jump to #1–#55 (e.g. Pb2+, Iodine, Daniell)..."
              className="w-full md:w-72 pl-8 pr-3 py-1.5 rounded-xl bg-[#08090D] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            {quickMatches.length > 0 && (
              <div className="absolute right-0 mt-1.5 w-full md:w-80 bg-[#0B0D14] border border-slate-700 rounded-xl shadow-2xl z-30 p-1.5 space-y-1">
                {quickMatches.map((m) => (
                  <button
                    key={`${m.no}-${m.targetId}`}
                    type="button"
                    onClick={() => handleQuickJump(m)}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-cyan-600/20 text-xs text-slate-200 flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{m.label}</span>
                    <span className="text-[10px] font-mono-num text-cyan-400 shrink-0">{m.no}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'salt_analysis', label: 'A. Salt Analysis (1–18, 42–46)' },
              { id: 'titration', label: 'B. Titrimetric (19–21)' },
              { id: 'preparations', label: 'C. Preparations (22–27)' },
              { id: 'organic', label: 'D. Organic & Aldol (28–36, 47)' },
              { id: 'other_chem', label: 'E. Calorimetry, Sols & I₂ Clock (37–41)' },
              { id: 'jee_adv_visual', label: 'F. JEE Adv Visuals (48–55)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                category === tab.id
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-[#08090D] border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* A. QUALITATIVE SALT ANALYSIS (#1–#18 + #42–#46)                     */}
      {/* =================================================================== */}
      {category === 'salt_analysis' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <div className="text-[11px] font-mono-num text-cyan-400 font-bold">
                  {activeIon.expNo} · {activeIon.type} · {activeIon.group}
                </div>
                <h2 className="text-base font-bold font-ninja text-white">{activeIon.ion}</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIonTested(true);
                  if (onEarnXP) onEarnXP(15, `Salt Test Confirmed: ${activeIon.ion}`);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-600 to-blue-600 text-white flex items-center gap-1.5"
              >
                <TestTube className="w-3.5 h-3.5" />
                <span>Run Confirmatory Test</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-[#08090D] border border-slate-800 rounded-xl">
              <div className="sm:col-span-4 flex flex-col items-center">
                <svg viewBox="0 0 120 165" className="w-28 h-40">
                  {activeIon.flameColor && (
                    <path d="M 46 28 Q 60 2 74 28 Z" fill={activeIon.flameColor} opacity="0.88" />
                  )}
                  <path
                    d="M 42 35 L 78 35 L 78 128 A 18 18 0 0 1 42 128 Z"
                    fill="#0F172A"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                  <path
                    d="M 44 82 L 76 82 L 76 128 A 16 16 0 0 1 44 128 Z"
                    fill={ionTested ? activeIon.visualColor : '#E2E8F0'}
                    opacity="0.85"
                  />
                  {ionTested && activeIon.precipitateColor && (
                    <path d="M 44 126 A 16 16 0 0 0 76 126 Z" fill={activeIon.precipitateColor} />
                  )}
                  {activeIon.gasLabel && (
                    <text x="60" y="24" textAnchor="middle" fill="#FACC15" fontSize="10" fontFamily="monospace">
                      {activeIon.gasLabel}
                    </text>
                  )}
                </svg>
                <span className="text-[11px] font-mono-num text-slate-400">
                  {activeIon.flameColor ? 'Flame + Wet Test' : 'Wet Test Tube'}
                </span>
              </div>

              <div className="sm:col-span-8 space-y-2.5">
                <div className="text-xs text-cyan-300 font-semibold">Reagent: {activeIon.reagent}</div>
                <div className="p-3 rounded-lg bg-[#10121A] border border-slate-800 text-xs font-mono-num text-amber-300">
                  {activeIon.equation}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{activeIon.observation}</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-700/40 flex items-start gap-2 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">JEE Salt Analysis Note:</strong> {activeIon.jeeNote}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {(['All', 'Cation', 'Anion'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setSaltFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      saltFilter === f
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                        : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    {f === 'All' ? `All (${JEE_SALT_IONS.length})` : `${f}s`}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {filteredIons.map((ion) => (
                <button
                  key={ion.id}
                  type="button"
                  onClick={() => {
                    setSelectedIonId(ion.id);
                    setIonTested(true);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl border ${
                    selectedIonId === ion.id
                      ? 'bg-cyan-950/30 border-cyan-500 text-white'
                      : 'bg-[#0B0C12] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold">{ion.ion}</span>
                    <span className="text-[10px] font-mono-num text-cyan-400 shrink-0">{ion.expNo}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {ion.type} · {ion.group}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* B. TITRIMETRIC ANALYSIS (#19–#21)                                   */}
      {/* =================================================================== */}
      {category === 'titration' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <div className="text-[11px] font-mono-num text-cyan-400 font-bold">{activeTitration.expNo}</div>
                <h2 className="text-base font-bold font-ninja text-white">{activeTitration.title}</h2>
                <div className="text-xs text-slate-400 font-mono-num">
                  Burette: {activeTitration.titrantMolarity} M {activeTitration.titrantName} · {activeTitration.indicatorName}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAddedMl(0);
                  setTitrationFeedback(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#141624] border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Burette</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-[#08090D] border border-slate-800 rounded-xl">
              <div className="sm:col-span-5 flex flex-col items-center">
                <svg viewBox="0 0 180 245" className="w-40 h-56">
                  <rect x="82" y="10" width="16" height="115" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                  <rect
                    x="84"
                    y={14 + Math.min(100, (addedMl / 35) * 100)}
                    width="12"
                    height={Math.max(5, 108 - Math.min(100, (addedMl / 35) * 100))}
                    fill={activeTitration.id.includes('kmno4') ? '#A855F7' : '#38BDF8'}
                  />
                  <rect x="75" y="124" width="30" height="6" rx="2" fill="#F97316" />
                  <line x1="90" y1="130" x2="90" y2="146" stroke="#94A3B8" strokeWidth="2" />
                  <path
                    d="M 74 150 L 106 150 L 104 168 L 132 222 Q 134 232 120 234 L 60 234 Q 46 232 48 222 L 76 168 Z"
                    fill="#0F172A"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                  <path
                    d="M 59 198 L 121 198 L 130 222 Q 132 230 119 232 L 61 232 Q 48 230 50 222 Z"
                    fill={titrationState.color}
                    opacity="0.9"
                  />
                  {isFlaskHeated && <path d="M 74 244 Q 90 233 106 244 Z" fill="#F97316" />}
                </svg>
                <div className="text-xs font-mono-num text-cyan-300 font-bold">
                  Burette Added: {addedMl.toFixed(1)} mL
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3">
                <div className="p-3 rounded-lg bg-[#10121A] border border-slate-800 text-xs font-mono-num text-amber-300">
                  {activeTitration.equation}
                </div>
                <div
                  className={`p-3 rounded-lg border text-xs ${
                    titrationState.status === 'endpoint'
                      ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-semibold'
                      : titrationState.status === 'over'
                      ? 'bg-red-950/40 border-red-500 text-red-300'
                      : 'bg-[#10121A] border-slate-800 text-slate-300'
                  }`}
                >
                  {titrationState.msg}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[0.1, 0.5, 1.0, 5.0].map((inc) => (
                    <button
                      key={inc}
                      type="button"
                      onClick={() => setAddedMl((v) => Math.min(40, Number((v + inc).toFixed(1))))}
                      className="px-3 py-2 rounded-xl text-xs font-mono-num font-bold bg-[#141624] hover:bg-cyan-600/20 border border-slate-700 hover:border-cyan-500 text-white"
                    >
                      +{inc} mL
                    </button>
                  ))}
                  {activeTitration.needsHeating && (
                    <button
                      type="button"
                      onClick={() => setIsFlaskHeated((h) => !h)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1 ${
                        isFlaskHeated ? 'bg-orange-600 border-orange-500 text-white' : 'bg-[#141624] border-slate-700 text-slate-300'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>{isFlaskHeated ? 'Heated (60 °C)' : 'Heat to 60 °C'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#141624] border border-slate-800 space-y-2.5">
              <div className="text-xs font-bold text-slate-200">
                Calculate Unknown Molarity of {activeTitration.analyteName}:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={userCalcMolarity}
                  onChange={(e) => setUserCalcMolarity(e.target.value)}
                  placeholder="Enter Molarity (M), e.g., 0.05"
                  className="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-[#08090D] border border-slate-700 text-xs font-mono-num text-white"
                />
                <button
                  type="button"
                  onClick={handleCheckTitrationMolarity}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  Verify Molarity
                </button>
              </div>
              {titrationFeedback && <p className="text-xs text-cyan-300">{titrationFeedback}</p>}
            </div>

            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-700/40 flex items-start gap-2 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">JEE Titration Trap:</strong> {activeTitration.jeeTrap}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Titrimetric Analysis (#19–#21)
            </h3>
            {JEE_TITRATIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTitration(t.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                  selectedTitrationId === t.id
                    ? 'bg-cyan-950/30 border-cyan-500 text-white'
                    : 'bg-[#0B0C12] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{t.title}</span>
                  <span className="text-[10px] font-mono-num text-cyan-400">{t.expNo}</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">{t.indicatorName}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* C. PREPARATION OF CHEMICAL COMPOUNDS (#22–#27)                      */}
      {/* =================================================================== */}
      {category === 'preparations' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <div className="text-[11px] font-mono-num text-cyan-400 font-bold">
                  {activePrep.expNo} · {activePrep.formula}
                </div>
                <h2 className="text-base font-bold font-ninja text-white">{activePrep.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = (prepStepIdx + 1) % activePrep.steps.length;
                  setPrepStepIdx(next);
                  if (next === activePrep.steps.length - 1 && onEarnXP) {
                    onEarnXP(20, `Crystals Harvested: ${activePrep.title}`);
                  }
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-600 to-blue-600 text-white flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next Synthesis Step ({prepStepIdx + 1}/{activePrep.steps.length})</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-[#08090D] border border-slate-800 rounded-xl">
              <div className="sm:col-span-4 flex flex-col items-center">
                <svg viewBox="0 0 130 155" className="w-32 h-36">
                  <rect x="30" y="30" width="70" height="90" rx="6" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
                  <rect x="32" y="65" width="66" height="53" rx="4" fill={activePrep.crystalColor} opacity="0.28" />
                  {/* Crystals growing as steps advance */}
                  {prepStepIdx >= 2 && (
                    <g fill={activePrep.crystalColor}>
                      <polygon points="45,112 52,102 59,112 52,118" />
                      <polygon points="62,114 70,101 78,114 70,118" />
                      <polygon points="77,112 85,103 91,112 85,117" />
                    </g>
                  )}
                  {prepStepIdx <= 2 && <path d="M 52 136 Q 65 123 78 136 Z" fill="#F97316" />}
                  {prepStepIdx === 3 && <rect x="38" y="125" width="54" height="7" rx="3" fill="#38BDF8" opacity="0.6" />}
                </svg>
                <span className="text-[11px] font-mono-num text-slate-400 text-center">
                  {prepStepIdx === 3 ? activePrep.crystalShape : 'Synthesis in Progress'}
                </span>
              </div>

              <div className="sm:col-span-8 space-y-2.5">
                <div className="text-xs text-cyan-300 font-semibold">Reactants: {activePrep.reactants}</div>
                <div className="p-2.5 rounded-lg bg-[#10121A] border border-slate-800 text-xs font-mono-num text-amber-300">
                  {activePrep.equation}
                </div>
                <div className="space-y-1.5">
                  {activePrep.steps.map((st, idx) => (
                    <div
                      key={st}
                      onClick={() => setPrepStepIdx(idx)}
                      className={`p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        prepStepIdx === idx
                          ? 'bg-cyan-950/30 border-cyan-500 text-white'
                          : idx < prepStepIdx
                          ? 'bg-emerald-950/20 border-emerald-700/40 text-emerald-300'
                          : 'bg-[#10121A] border-slate-800 text-slate-400'
                      }`}
                    >
                      <span className="font-bold mr-1.5">Step {idx + 1}:</span>
                      {st}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-700/40 flex items-start gap-2 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">JEE Synthesis Viva Trap:</strong> {activePrep.jeeNote}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Compound Preparations (#22–#27)
            </h3>
            {JEE_PREPARATIONS.map((prep) => (
              <button
                key={prep.id}
                type="button"
                onClick={() => {
                  setSelectedPrepId(prep.id);
                  setPrepStepIdx(0);
                }}
                className={`w-full text-left p-3 rounded-xl border ${
                  selectedPrepId === prep.id
                    ? 'bg-cyan-950/30 border-cyan-500 text-white'
                    : 'bg-[#0B0C12] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{prep.title}</span>
                  <span className="text-[10px] font-mono-num text-cyan-400">{prep.expNo}</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono-num mt-0.5">{prep.formula}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* D. ORGANIC DETECTION (#28–#36, #47) & ALDOL STUDY GUIDE             */}
      {/* =================================================================== */}
      {category === 'organic' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-slate-400">
              Test Nitrogen, Sulphur, Halogens, –OH, Phenols, –CHO, Ketones, –COOH, –NH₂, Nitro (–NO₂), &amp; Aldol Condensation.
            </div>
            <button
              type="button"
              onClick={() => setShowAldolGuide((g) => !g)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                showAldolGuide
                  ? 'bg-orange-600 border-orange-500 text-white'
                  : 'bg-[#141624] border-slate-700 text-orange-300 hover:border-orange-500'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{showAldolGuide ? 'Back to Organic Detection Lab' : 'Aldol Condensation 6-Section Study Guide'}</span>
            </button>
          </div>

          {showAldolGuide ? (
            <div className="p-6 md:p-8 bg-[#10121A] border border-slate-800 rounded-2xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                    JEE Organic Chemistry Tutor · Structured Study Guide
                  </div>
                  <h2 className="text-xl md:text-2xl font-black font-ninja text-white mt-1">
                    Aldol Condensation (Cross-Aldol &amp; Intramolecular Aldol)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOrganicId('aldol');
                    setShowAldolGuide(false);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600/20 text-cyan-300 border border-cyan-500/40 flex items-center gap-1.5"
                >
                  <span>Simulate Aldol in Flask</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800 space-y-2">
                  <h3 className="font-ninja text-base font-bold text-orange-400">1. Reaction Overview</h3>
                  <p>Enolizable aldehydes/ketones (with ≥1 α-H) form an enolate nucleophile and attack another carbonyl to build a C–C bond:</p>
                  <ul className="list-disc pl-4 space-y-1 text-xs">
                    <li><strong>Cross-Aldol:</strong> Between two different carbonyls (cleanest when one lacks α-H).</li>
                    <li><strong>Intramolecular Aldol:</strong> Dicarbonyl cyclization into unstrained 5- or 6-membered rings.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800 space-y-2">
                  <h3 className="font-ninja text-base font-bold text-orange-400">2. Reagents &amp; Conditions</h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs">
                    <li><strong>Cold dil. Base (NaOH/KOH, 5–10 °C):</strong> Stops at β-hydroxy carbonyl (Aldol addition).</li>
                    <li><strong>Dil. Base + Heat (Δ):</strong> E1cb dehydration to α,β-unsaturated carbonyl.</li>
                    <li><strong>Acidic (H⁺/Δ) or Directed (LDA, −78 °C):</strong> Selective kinetic cross-aldol.</li>
                  </ul>
                </div>

                <div className="md:col-span-2 p-4 rounded-xl bg-[#141624] border border-slate-800 space-y-2.5">
                  <h3 className="font-ninja text-base font-bold text-orange-400">3. Mechanism &amp; Electron Flow</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#0A0C12] border border-slate-800 space-y-1">
                      <div className="font-bold text-cyan-300">Enolate Formation</div>
                      <p>OH⁻ removes α-H; σ electrons shift to form resonance-stabilized [⁻CH₂–CH=O ↔ CH₂=CH–O⁻].</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0A0C12] border border-slate-800 space-y-1">
                      <div className="font-bold text-cyan-300">Nucleophilic Addition</div>
                      <p>α-Carbon attacks δ⁺ carbonyl C of partner → alkoxide protonates to β-hydroxy carbonyl.</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#0A0C12] border border-slate-800 space-y-1">
                      <div className="font-bold text-cyan-300">E1cb Dehydration (Δ)</div>
                      <p>Base abstracts remaining α-H to form carbanion → expels OH⁻ yielding conjugated C=C–C=O.</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800 space-y-2">
                  <h3 className="font-ninja text-base font-bold text-orange-400">4. Selectivity, Exceptions &amp; Traps</h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs">
                    <li><strong>α-H Requirement:</strong> HCHO, Ph-CHO, Me₃C-CHO lack α-H → Cannizzaro in conc. NaOH instead.</li>
                    <li><strong>Self vs Cross:</strong> Two enolizable carbonyls give 4 structural products; 1 non-enolizable + 1 ketone gives 1 major product.</li>
                    <li><strong>Cold vs Heat:</strong> Ph-CHO adducts dehydrate near RT due to Ph–C=C–C=O conjugation.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800 space-y-2">
                  <h3 className="font-ninja text-base font-bold text-orange-400">5. Main vs. Advanced Angle</h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs">
                    <li><strong>JEE Main:</strong> Product counts, α-H eligibility, and 5-/6-membered cyclic enones.</li>
                    <li><strong>JEE Advanced:</strong> Kinetic vs thermodynamic enolates, Robinson Annulation, Retro-Aldol cleavage.</li>
                  </ul>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#141624] border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-ninja text-base font-bold text-orange-400">6. Practice Set</h3>
                  <button
                    type="button"
                    onClick={() => setShowAllAnswers((s) => !s)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-200"
                  >
                    {showAllAnswers ? 'Hide Answers' : 'Reveal Answers'}
                  </button>
                </div>

                <div className="space-y-3">
                  {ALDOL_STUDY_PRACTICE.map((item) => {
                    const picked = practiceChoices[item.id];
                    const hasPicked = picked !== undefined;
                    return (
                      <div key={item.id} className="p-4 rounded-xl bg-[#0A0C12] border border-slate-800 space-y-2.5">
                        <p className="text-xs sm:text-sm font-medium text-slate-100">{item.question}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.options.map((opt, idx) => {
                            const isSelected = picked === idx;
                            const isCorrect = idx === item.answerIndex;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setPracticeChoices((p) => ({ ...p, [item.id]: idx }))}
                                className={`p-2.5 rounded-lg border text-left text-xs flex items-center justify-between ${
                                  (hasPicked || showAllAnswers) && isCorrect
                                    ? 'border-emerald-500 bg-emerald-950/30 text-emerald-300 font-semibold'
                                    : hasPicked && isSelected && !isCorrect
                                    ? 'border-red-500 bg-red-950/30 text-red-300'
                                    : 'border-slate-800 bg-[#10121A] text-slate-300'
                                }`}
                              >
                                <span>{opt}</span>
                                {(hasPicked || showAllAnswers) && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                                {hasPicked && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-400" />}
                              </button>
                            );
                          })}
                        </div>
                        {(hasPicked || showAllAnswers) && (
                          <div className="p-2.5 rounded bg-[#121521] text-xs text-slate-300">
                            <strong className="text-emerald-400">Answer: {item.answerLabel}</strong> — {item.solution}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="text-[11px] font-mono-num text-cyan-400 font-bold">
                      {selectedOrganicId === 'aldol' ? 'ORG · ALDOL' : activeOrganic.expNo}
                    </div>
                    <h2 className="text-base font-bold font-ninja text-white">
                      {selectedOrganicId === 'aldol' ? aldolDetails.title : activeOrganic.title}
                    </h2>
                    <div className="text-xs text-slate-400 font-mono-num">
                      {selectedOrganicId === 'aldol' ? aldolDetails.reactants : activeOrganic.reagents}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRunCounter((c) => c + 1);
                      setActiveMechStep(0);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-600 to-blue-600 text-white flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Reaction</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-4 bg-[#08090D] border border-slate-800 rounded-xl">
                  <div className="sm:col-span-4 flex flex-col items-center">
                    <svg viewBox="0 0 140 155" className="w-32 h-36">
                      <path
                        d="M 52 16 L 88 16 L 86 45 L 116 118 Q 120 132 104 134 L 36 134 Q 20 132 24 118 L 54 45 Z"
                        fill="#0F172A"
                        stroke="#94A3B8"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M 41 84 L 99 84 L 114 118 Q 117 130 103 132 L 37 132 Q 23 130 26 118 Z"
                        fill={
                          selectedOrganicId === 'aldol'
                            ? aldolDetails.flaskColor
                            : condition === 'heat'
                            ? activeOrganic.flaskColorHeat
                            : activeOrganic.flaskColorCold
                        }
                        opacity="0.85"
                      />
                      {((selectedOrganicId === 'aldol' && aldolDetails.hasPrecipitate) ||
                        (selectedOrganicId !== 'aldol' && activeOrganic.hasPrecipitateHeat && condition === 'heat')) && (
                        <ellipse cx="70" cy="127" rx="34" ry="4" fill="#FFFFFF" opacity="0.9" />
                      )}
                      {condition === 'heat' ? (
                        <path d="M 56 149 Q 70 135 84 149 Z" fill="#F97316" />
                      ) : (
                        <rect x="42" y="139" width="56" height="6" rx="3" fill="#38BDF8" opacity="0.5" />
                      )}
                    </svg>
                    <span className="text-[11px] font-mono-num text-slate-400">
                      Run #{runCounter} · {condition === 'heat' ? 'Heated (Δ)' : 'Cold (5 °C)'}
                    </span>
                  </div>

                  <div className="sm:col-span-8 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                      Balanced Chemical Outcome
                    </div>
                    <div className="p-3 rounded-lg bg-[#10121A] border border-slate-800 text-xs font-mono-num text-white">
                      {selectedOrganicId === 'aldol'
                        ? aldolDetails.productEquation
                        : condition === 'heat'
                        ? activeOrganic.equationHeat
                        : activeOrganic.equationCold}
                    </div>
                    <p className="text-xs text-slate-300">
                      <strong className="text-white">Observation:</strong>{' '}
                      {selectedOrganicId === 'aldol'
                        ? aldolDetails.observation
                        : condition === 'heat'
                        ? activeOrganic.observationHeat
                        : activeOrganic.observationCold}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Mechanism &amp; Electron Flow
                    </span>
                    <div className="flex gap-1">
                      {(selectedOrganicId === 'aldol' ? aldolDetails.mechSteps : activeOrganic.mechanismSteps).map(
                        (s, idx) => (
                          <button
                            key={s.title}
                            type="button"
                            onClick={() => setActiveMechStep(idx)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-bold border ${
                              activeMechStep === idx
                                ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                                : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                            }`}
                          >
                            Step {idx + 1}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                  {(() => {
                    const steps = selectedOrganicId === 'aldol' ? aldolDetails.mechSteps : activeOrganic.mechanismSteps;
                    const st = steps[activeMechStep] || steps[0];
                    return (
                      <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800 space-y-1.5">
                        <div className="text-xs font-bold text-cyan-300">{st.title}</div>
                        <p className="text-xs text-slate-300">{st.detail}</p>
                        <div className="p-2 rounded bg-[#08090D] font-mono-num text-xs text-amber-300">{st.equation}</div>
                      </div>
                    );
                  })()}
                </div>

                <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-700/40 flex items-start gap-2 text-xs text-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300">JEE Exam Trap:</strong>{' '}
                    {selectedOrganicId === 'aldol' ? aldolDetails.trap : activeOrganic.trapNote}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {JEE_ORGANIC_REACTIONS.map((rxn) => (
                    <button
                      key={rxn.id}
                      type="button"
                      onClick={() => {
                        setSelectedOrganicId(rxn.id);
                        setActiveMechStep(0);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl border ${
                        selectedOrganicId === rxn.id
                          ? 'bg-cyan-950/30 border-cyan-500 text-white'
                          : 'bg-[#0B0C12] border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">{rxn.title}</span>
                        <span className="text-[10px] font-mono-num text-cyan-400 shrink-0">{rxn.expNo}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">{rxn.reagents}</div>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOrganicId('aldol');
                      setActiveMechStep(0);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border ${
                      selectedOrganicId === 'aldol'
                        ? 'bg-cyan-950/30 border-cyan-500 text-white'
                        : 'bg-[#0B0C12] border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Aldol Condensation (Self, Cross &amp; Intramolecular)</span>
                      <span className="text-[10px] font-mono-num text-orange-400">ALDOL</span>
                    </div>
                    <div className="text-[11px] text-slate-400">dil. NaOH (Cold vs Δ) · Enolate + E1cb</div>
                  </button>
                </div>

                {selectedOrganicId === 'aldol' && (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                    {(
                      [
                        { id: 'self', label: 'Self-Aldol' },
                        { id: 'cross_mixed', label: 'Mixed Cross (4P)' },
                        { id: 'cross_directed', label: 'Directed (PhCHO)' },
                        { id: 'intramolecular', label: 'Intramolecular' },
                      ] as const
                    ).map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setAldolVariant(v.id)}
                        className={`p-2 rounded-lg text-[11px] font-semibold border ${
                          aldolVariant === v.id
                            ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                            : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setCondition('cold')}
                    className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                      condition === 'cold' ? 'bg-sky-950/60 border-sky-400 text-sky-300' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    <Snowflake className="w-4 h-4" />
                    <span>Cold / Room Temp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCondition('heat')}
                    className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                      condition === 'heat' ? 'bg-orange-950/60 border-orange-500 text-orange-300' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    <Flame className="w-4 h-4" />
                    <span>Heated (Δ)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* E. OTHER CHEMICAL EXPERIMENTS (#37–#41)                             */}
      {/* =================================================================== */}
      {category === 'other_chem' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'cuso4_enthalpy', label: '#37 Enthalpy of Solution (CuSO₄)' },
                { id: 'neutralization', label: '#38 Enthalpy of Neutralisation' },
                { id: 'lyophilic', label: '#39 Lyophilic Sol Prep' },
                { id: 'lyophobic', label: '#40 Lyophobic Sol Prep' },
                { id: 'iodine_clock', label: '#41 I⁻ + H₂O₂ Kinetics (Iodine Clock)' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setOtherChemId(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                  otherChemId === item.id
                    ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                    : 'bg-[#10121A] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* #37: Enthalpy of Solution of CuSO4 */}
          {otherChemId === 'cuso4_enthalpy' && (() => {
            const molarMass = cuso4Form === 'anhydrous' ? 159.6 : 249.7;
            const deltaH = cuso4Form === 'anhydrous' ? -66.5 : 11.7; // kJ/mol
            const moles = cuso4Grams / molarMass;
            const qKj = -deltaH * moles;
            const deltaTC = (qKj * 1000) / (100 * 4.184); // 100 g water calorimeter
            const finalTemp = 25 + deltaTC;

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setCuso4Form('anhydrous')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                        cuso4Form === 'anhydrous'
                          ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                          : 'bg-[#08090D] border-slate-800 text-slate-400'
                      }`}
                    >
                      Anhydrous CuSO₄ (White → Blue · Exothermic)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCuso4Form('hydrated')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                        cuso4Form === 'hydrated'
                          ? 'bg-sky-600/20 border-sky-500 text-sky-300'
                          : 'bg-[#08090D] border-slate-800 text-slate-400'
                      }`}
                    >
                      Hydrated CuSO₄·5H₂O (Blue · Endothermic)
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3 font-mono-num">
                    <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[11px] text-slate-400">ΔH_solution</div>
                      <div className={`text-lg font-bold ${deltaH < 0 ? 'text-orange-400' : 'text-sky-400'}`}>
                        {deltaH > 0 ? `+${deltaH}` : deltaH} kJ/mol
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[11px] text-slate-400">Temperature Change</div>
                      <div className={`text-lg font-bold ${deltaTC >= 0 ? 'text-orange-400' : 'text-cyan-400'}`}>
                        {deltaTC >= 0 ? `+${deltaTC.toFixed(2)}` : deltaTC.toFixed(2)} °C
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[11px] text-slate-400">Final Bath Temp</div>
                      <div className="text-lg font-bold text-emerald-400">{finalTemp.toFixed(2)} °C</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300">
                    Hess's Law link: Enthalpy of Hydration = ΔH_sol(CuSO₄) − ΔH_sol(CuSO₄·5H₂O) = (−66.5) − (+11.7) = <strong>−78.2 kJ/mol</strong>!
                  </p>
                </div>
                <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-num">
                      <span className="text-slate-300">Salt Mass Dissolved (in 100 mL H₂O)</span>
                      <span className="text-cyan-400 font-bold">{cuso4Grams.toFixed(1)} g</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={20}
                      step={0.5}
                      value={cuso4Grams}
                      onChange={(e) => setCuso4Grams(Number(e.target.value))}
                      className="w-full accent-cyan-500"
                    />
                  </div>
                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-700/40 text-xs text-amber-200">
                    <strong className="text-amber-300">Why the opposite sign?</strong> Anhydrous CuSO₄ releases large hydration energy converting Cu²⁺ to [Cu(H₂O)₄]²⁺·SO₄·H₂O, whereas CuSO₄·5H₂O is already hydrated!
                  </div>
                </div>
              </div>
            );
          })()}

          {/* #38: Enthalpy of Neutralisation */}
          {otherChemId === 'neutralization' && (
            <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAcidChoice('HCl')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    acidChoice === 'HCl' ? 'bg-cyan-600 text-white border-cyan-500' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                  }`}
                >
                  Strong Acid: HCl + NaOH
                </button>
                <button
                  type="button"
                  onClick={() => setAcidChoice('CH3COOH')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    acidChoice === 'CH3COOH' ? 'bg-orange-600 text-white border-orange-500' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                  }`}
                >
                  Weak Acid: CH₃COOH + NaOH
                </button>
                <button
                  type="button"
                  onClick={() => setAcidChoice('HF')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    acidChoice === 'HF' ? 'bg-purple-600 text-white border-purple-500' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                  }`}
                >
                  JEE Exception: HF + NaOH
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-num">
                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-xs text-slate-400">ΔH_neutralization</div>
                  <div className="text-xl font-bold text-orange-400">
                    {acidChoice === 'HCl' ? '−57.1 kJ/mol' : acidChoice === 'CH3COOH' ? '−55.2 kJ/mol' : '−68.6 kJ/mol'}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-xs text-slate-400">Ionization / Hydration Shift</div>
                  <div className="text-xl font-bold text-sky-400">
                    {acidChoice === 'HCl' ? '0.0 kJ/mol' : acidChoice === 'CH3COOH' ? '+1.9 kJ/mol' : '−11.5 kJ/mol (F⁻ hyd.)'}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-xs text-slate-400">ΔT (100 mL 1M + 100 mL 1M)</div>
                  <div className="text-xl font-bold text-emerald-400">
                    {acidChoice === 'HCl' ? '+6.8 °C' : acidChoice === 'CH3COOH' ? '+6.6 °C' : '+8.2 °C'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* #39: Lyophilic Sol */}
          {otherChemId === 'lyophilic' && (
            <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'starch', name: 'Starch Sol (Boil paste + filter)' },
                    { id: 'albumin', name: 'Egg Albumin Sol (Cold 5% NaCl)' },
                    { id: 'gum', name: 'Gum Arabic Sol (Warm water)' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setLyophilicKind(s.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                      lyophilicKind === s.id
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                        : 'bg-[#08090D] border-slate-800 text-slate-400'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="font-bold text-cyan-300 mb-1">Preparation Method</div>
                  <p className="text-slate-300">
                    {lyophilicKind === 'starch'
                      ? 'Make thin cold paste of soluble starch, pour slowly into 100 mL boiling distilled water with constant stirring.'
                      : lyophilicKind === 'albumin'
                      ? 'Beat egg white with cold 5% NaCl solution (NOT hot water — heat coagulates albumin irreversibly!).'
                      : 'Grind gum arabic in mortar, dissolve slowly in warm water and decant clear opalescent sol.'}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="font-bold text-emerald-400 mb-1">Reversibility &amp; Stability</div>
                  <p className="text-slate-300">
                    Reversible sol: evaporating water leaves solid residue that readily reforms the colloidal sol upon re-mixing.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="font-bold text-amber-300 mb-1">Protective Action</div>
                  <p className="text-slate-300">
                    High hydration shell makes lyophilic sols resistant to dilute NaCl coagulation (measured by Gold Number).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* #40: Lyophobic Sol */}
          {otherChemId === 'lyophobic' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="text-xs font-mono-num text-amber-300 bg-[#08090D] p-3 rounded-xl border border-slate-800">
                  FeCl₃(aq) + 3 H₂O (boiling) → Fe(OH)₃ (Reddish-Brown +ve Sol) + 3 HCl (remove by dialysis)
                </div>
                <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex flex-col items-center space-y-2">
                  <svg viewBox="0 0 180 140" className="w-44 h-36">
                    <rect x="45" y="20" width="90" height="95" rx="6" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
                    <rect
                      x="47"
                      y="48"
                      width="86"
                      height="65"
                      fill="#991B1B"
                      opacity={lyophobicElectrolyte === 'AlCl3' ? 0.25 : lyophobicElectrolyte === 'BaCl2' ? 0.55 : 0.85}
                    />
                    {lyophobicElectrolyte !== 'none' && (
                      <rect
                        x="47"
                        y={lyophobicElectrolyte === 'AlCl3' ? 92 : lyophobicElectrolyte === 'BaCl2' ? 100 : 108}
                        width="86"
                        height={lyophobicElectrolyte === 'AlCl3' ? 21 : lyophobicElectrolyte === 'BaCl2' ? 13 : 5}
                        fill="#7F1D1D"
                      />
                    )}
                  </svg>
                  <div className="text-xs font-mono-num text-slate-200">
                    {lyophobicElectrolyte === 'none'
                      ? 'Stable Positively Charged Fe(OH)₃ Sol (absorbs Fe³⁺ ions)'
                      : `Coagulation Triggered by ${lyophobicElectrolyte} (Flocculating Ion: Cl⁻ or Hardy–Schulze check)`}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
                <div className="text-xs font-bold text-slate-200">Test Coagulation (Electrolyte Sensitivity)</div>
                <div className="grid grid-cols-2 gap-2">
                  {(['none', 'NaCl', 'BaCl2', 'AlCl3'] as const).map((el) => (
                    <button
                      key={el}
                      type="button"
                      onClick={() => setLyophobicElectrolyte(el)}
                      className={`p-2.5 rounded-xl text-xs font-mono-num font-bold border ${
                        lyophobicElectrolyte === el
                          ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                          : 'bg-[#08090D] border-slate-800 text-slate-400'
                      }`}
                    >
                      {el === 'none' ? 'Pure Dialyzed Sol' : el}
                    </button>
                  ))}
                </div>
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-700/40 text-xs text-amber-200">
                  <strong className="text-amber-300">Hardy–Schulze Rule:</strong> Since Fe(OH)₃ is a POSITIVELY charged sol, coagulating power depends on ANION charge: <strong>[Fe(CN)₆]⁴⁻ &gt; PO₄³⁻ &gt; SO₄²⁻ &gt; Cl⁻</strong>! (For negative As₂S₃ sol, Al³⁺ &gt; Ba²⁺ &gt; Na⁺).
                </div>
              </div>
            </div>
          )}

          {/* #41: Kinetic Study of Iodide Ions with Hydrogen Peroxide */}
          {otherChemId === 'iodine_clock' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-mono-num text-amber-300">
                    H₂O₂ + 2 I⁻ + 2 H⁺ → I₂ + 2 H₂O  (S₂O₃²⁻ + Starch Clock)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIodineElapsed(0);
                      setIsIodineRunning(true);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white"
                  >
                    Mix &amp; Start Clock
                  </button>
                </div>
                <div className="bg-[#08090D] border border-slate-800 rounded-xl p-6 flex flex-col items-center space-y-3">
                  <div
                    className="w-36 h-36 rounded-full border-4 border-slate-600 flex items-center justify-center transition-colors duration-300"
                    style={{
                      backgroundColor: iodineElapsed >= iodineClockTargetS ? '#1E1B4B' : '#F8FAFC',
                    }}
                  >
                    <span className={`text-xs font-bold font-mono-num ${iodineElapsed >= iodineClockTargetS ? 'text-cyan-300' : 'text-slate-800'}`}>
                      {iodineElapsed >= iodineClockTargetS ? 'BLUE-BLACK I₂–STARCH!' : 'Colorless (S₂O₃²⁻ active)'}
                    </span>
                  </div>
                  <div className="text-xs font-mono-num text-cyan-300">
                    Elapsed: {iodineElapsed.toFixed(1)} s · Blue-Black Flash at t = {iodineClockTargetS} s
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono-num">
                    <span className="text-slate-300">[KI] (I⁻ Concentration)</span>
                    <span className="text-cyan-400 font-bold">{iodideM.toFixed(2)} M</span>
                  </div>
                  <input
                    type="range"
                    min={0.05}
                    max={0.25}
                    step={0.05}
                    value={iodideM}
                    onChange={(e) => {
                      setIodideM(Number(e.target.value));
                      setIodineElapsed(0);
                      setIsIodineRunning(false);
                    }}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono-num">
                    <span className="text-slate-300">[H₂O₂] Concentration</span>
                    <span className="text-orange-400 font-bold">{peroxideM.toFixed(2)} M</span>
                  </div>
                  <input
                    type="range"
                    min={0.05}
                    max={0.25}
                    step={0.05}
                    value={peroxideM}
                    onChange={(e) => {
                      setPeroxideM(Number(e.target.value));
                      setIodineElapsed(0);
                      setIsIodineRunning(false);
                    }}
                    className="w-full accent-orange-500"
                  />
                </div>
                <p className="text-xs text-slate-300">
                  As long as fixed Na₂S₂O₃ remains, liberated I₂ is immediately reduced back to I⁻. Once S₂O₃²⁻ exhausts, excess I₂ complexes with starch turning sudden deep blue-black!
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* F. ADDITIONAL JEE ADVANCED VISUAL MODULES (#48–#55)                 */}
      {/* =================================================================== */}
      {category === 'jee_adv_visual' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'coordination', label: '#48 Coordination Formation' },
                { id: 'ligand_exchange', label: '#49 Ligand Exchange' },
                { id: 'galvanic_cell', label: '#50 Electrochemical Cell' },
                { id: 'electrolysis', label: '#51 Electrolysis' },
                { id: 'tyndall', label: '#52 Tyndall Effect' },
                { id: 'adsorption', label: '#53 Adsorption' },
                { id: 'emulsion', label: '#54 Emulsion' },
                { id: 'kinetics_cross', label: '#55 Chemical Kinetics' },
              ] as const
            ).map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => setAdvModuleId(mod.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                  advModuleId === mod.id
                    ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                    : 'bg-[#10121A] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {mod.label}
              </button>
            ))}
          </div>

          {/* #48: Coordination Compound Formation */}
          {advModuleId === 'coordination' && (() => {
            const complexes = {
              cu_nh3: {
                name: 'Tetraamminecopper(II) [Cu(NH₃)₄]²⁺',
                eq: 'Cu²⁺(aq) [pale blue] + 4 NH₃ → [Cu(NH₃)₄]²⁺ [Deep Royal Blue]',
                hybrid: 'dsp² (Square Planar)',
                spin: '1 unpaired e⁻ · Paramagnetic (μ = 1.73 BM)',
                color: '#1D4ED8',
              },
              fe_scn: {
                name: 'Thiocyanatoiron(III) [Fe(H₂O)₅(SCN)]²⁺',
                eq: 'Fe³⁺(aq) + SCN⁻ → [Fe(H₂O)₅(SCN)]²⁺ [Blood Red]',
                hybrid: 'sp³d² (Octahedral · High Spin)',
                spin: '5 unpaired e⁻ · Paramagnetic (μ = 5.92 BM)',
                color: '#B91C1C',
              },
              ni_dmg: {
                name: 'Bis(dimethylglyoximato)nickel(II) [Ni(DMG)₂]',
                eq: 'Ni²⁺ + 2 DMG⁻ (NH₄OH) → [Ni(DMG)₂]↓ [Cherry Red]',
                hybrid: 'dsp² (Square Planar · Chelate)',
                spin: '0 unpaired e⁻ · Diamagnetic (μ = 0 BM)',
                color: '#E11D48',
              },
              co_nh3: {
                name: 'Hexaamminecobalt(III) [Co(NH₃)₆]³⁺',
                eq: 'Co²⁺ + 6 NH₃ + H₂O₂ → [Co(NH₃)₆]³⁺ [Golden Yellow-Orange]',
                hybrid: 'd²sp³ (Inner Orbital Octahedral)',
                spin: '0 unpaired e⁻ · Diamagnetic (μ = 0 BM)',
                color: '#F59E0B',
              },
            };
            const cx = complexes[coordComplex];
            return (
              <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(complexes) as Array<keyof typeof complexes>).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setCoordComplex(k)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                        coordComplex === k
                          ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                          : 'bg-[#08090D] border-slate-800 text-slate-400'
                      }`}
                    >
                      {complexes[k].name.split(' [')[0]}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-4 p-4 rounded-xl bg-[#08090D] border border-slate-800 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full border-4 border-slate-600 shadow-inner" style={{ backgroundColor: cx.color }} />
                    <span className="text-xs font-bold text-white mt-2 text-center">{cx.name}</span>
                  </div>
                  <div className="md:col-span-8 space-y-2.5 text-xs">
                    <div className="p-3 rounded-lg bg-[#141624] border border-slate-800 font-mono-num text-amber-300">{cx.eq}</div>
                    <div className="grid grid-cols-2 gap-3 font-mono-num">
                      <div className="p-3 rounded-lg bg-[#141624] border border-slate-800">
                        <div className="text-[10px] text-slate-400">Hybridization &amp; Shape</div>
                        <div className="font-bold text-sky-400">{cx.hybrid}</div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#141624] border border-slate-800">
                        <div className="text-[10px] text-slate-400">Magnetic Moment (μ)</div>
                        <div className="font-bold text-emerald-400">{cx.spin}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* #49: Ligand Exchange Reactions */}
          {advModuleId === 'ligand_exchange' && (
            <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLigandSystem('cobalt_cl')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    ligandSystem === 'cobalt_cl' ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300' : 'bg-[#08090D] border-slate-800 text-slate-400'
                  }`}
                >
                  [Co(H₂O)₆]²⁺ (Pink) ⇌ [CoCl₄]²⁻ (Blue)
                </button>
                <button
                  type="button"
                  onClick={() => setLigandSystem('copper_nh3')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    ligandSystem === 'copper_nh3' ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300' : 'bg-[#08090D] border-slate-800 text-slate-400'
                  }`}
                >
                  [Cu(H₂O)₆]²⁺ (Sky Blue) ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ (Deep Blue)
                </button>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#08090D] border border-slate-800">
                <div
                  className="w-24 h-28 rounded-b-2xl border-2 border-slate-400 shrink-0 transition-colors"
                  style={{
                    backgroundColor:
                      ligandSystem === 'cobalt_cl'
                        ? excessLigand
                          ? '#2563EB'
                          : '#EC4899'
                        : excessLigand
                        ? '#1E3A8A'
                        : '#38BDF8',
                  }}
                />
                <div className="space-y-2.5 text-xs">
                  <div className="font-mono-num text-amber-300">
                    {ligandSystem === 'cobalt_cl'
                      ? '[Co(H₂O)₆]²⁺ (Octahedral, Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Tetrahedral, Blue) + 6 H₂O'
                      : '[Cu(H₂O)₆]²⁺ (Sky Blue) + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ (Deep Violet-Blue) + 4 H₂O'}
                  </div>
                  <button
                    type="button"
                    onClick={() => setExcessLigand((v) => !v)}
                    className="px-4 py-2 rounded-xl font-bold bg-orange-600 text-white"
                  >
                    {excessLigand ? 'Add Excess H₂O (Shift Left)' : ligandSystem === 'cobalt_cl' ? 'Add conc. HCl / Heat (Shift Right)' : 'Add Excess NH₃(aq) (Shift Right)'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* #50: Electrochemical Cell Demonstration (Daniell Cell) */}
          {advModuleId === 'galvanic_cell' && (() => {
            const e0 = 1.1; // Zn|Zn2+ || Cu2+|Cu = 0.34 - (-0.76) = 1.10 V
            const qRatio = znConcM / cuConcM;
            const eCell = e0 - (0.0591 / 2) * Math.log10(qRatio);
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                    <svg viewBox="0 0 420 190" className="w-full h-48">
                      {/* Left Zn Anode */}
                      <rect x="35" y="65" width="110" height="100" rx="6" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                      <rect x="37" y="95" width="106" height="68" fill="#E2E8F0" opacity="0.22" />
                      <rect x="62" y="45" width="18" height="105" fill="#94A3B8" />
                      <text x="90" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">Zn Anode (−)</text>
                      {/* Right Cu Cathode */}
                      <rect x="275" y="65" width="110" height="100" rx="6" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                      <rect x="277" y="95" width="106" height="68" fill="#0284C7" opacity="0.45" />
                      <rect x="340" y="45" width="18" height="105" fill="#D97706" />
                      <text x="330" y="180" textAnchor="middle" fill="#FBBF24" fontSize="10" fontFamily="monospace">Cu Cathode (+)</text>
                      {/* Salt Bridge */}
                      <path d="M 120 120 L 120 55 L 300 55 L 300 120" fill="none" stroke="#CBD5E1" strokeWidth="14" strokeLinecap="round" opacity="0.7" />
                      <text x="210" y="59" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold" fontFamily="monospace">KCl Salt Bridge</text>
                      {/* External Wire + Voltmeter */}
                      <path d="M 71 45 L 71 18 L 349 18 L 349 45" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
                      <circle cx="210" cy="18" r="16" fill="#141624" stroke="#34D399" strokeWidth="2" />
                      <text x="210" y="22" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">
                        {eCell.toFixed(2)}V
                      </text>
                      <text x="145" y="14" fill="#FACC15" fontSize="9" fontFamily="monospace">e⁻ → → →</text>
                    </svg>
                  </div>
                  <div className="grid grid-cols-3 gap-3 font-mono-num">
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Standard E°_cell</div>
                      <div className="text-base font-bold text-sky-400">1.10 V</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Reaction Quotient Q</div>
                      <div className="text-base font-bold text-amber-400">{qRatio.toFixed(2)}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Nernst E_cell</div>
                      <div className="text-base font-bold text-emerald-400">{eCell.toFixed(3)} V</div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-num">
                      <span className="text-slate-300">[Zn²⁺] Anode</span>
                      <span className="text-sky-400 font-bold">{znConcM.toFixed(2)} M</span>
                    </div>
                    <input type="range" min={0.01} max={2.0} step={0.05} value={znConcM} onChange={(e) => setZnConcM(Number(e.target.value))} className="w-full accent-sky-500" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-num">
                      <span className="text-slate-300">[Cu²⁺] Cathode</span>
                      <span className="text-orange-400 font-bold">{cuConcM.toFixed(2)} M</span>
                    </div>
                    <input type="range" min={0.01} max={2.0} step={0.05} value={cuConcM} onChange={(e) => setCuConcM(Number(e.target.value))} className="w-full accent-orange-500" />
                  </div>
                  <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-700/40 text-xs text-amber-200">
                    <strong>Salt Bridge Ions:</strong> Anions (Cl⁻) migrate to Anode compartment; Cations (K⁺) migrate to Cathode compartment to maintain electrical neutrality.
                  </div>
                </div>
              </div>
            );
          })()}

          {/* #51: Electrolysis Demonstration */}
          {advModuleId === 'electrolysis' && (() => {
            const chargeC = electrolysisAmps * electrolysisMins * 60;
            const faradays = chargeC / 96500;
            const setups = {
              molten_nacl: {
                title: 'Molten NaCl (Inert Electrodes)',
                cathode: 'Na⁺ + e⁻ → Na(l) (Silvery Liquid)',
                anode: '2 Cl⁻ → Cl₂(g)↑ + 2 e⁻ (Green-Yellow Gas)',
                eqMass: 23,
                product: 'Na metal deposited at Cathode',
              },
              aq_nacl: {
                title: 'Aqueous Brine NaCl (Pt Electrodes)',
                cathode: '2 H₂O + 2 e⁻ → H₂(g)↑ + 2 OH⁻ (Alkaline!)',
                anode: '2 Cl⁻ → Cl₂(g)↑ + 2 e⁻ (Overpotential)',
                eqMass: 1,
                product: 'H₂ gas at Cathode (pH rises)',
              },
              aq_cuso4_pt: {
                title: 'Aqueous CuSO₄ (Pt Electrodes)',
                cathode: 'Cu²⁺ + 2 e⁻ → Cu(s)↓ (Red-Brown Deposit)',
                anode: '2 H₂O → O₂(g)↑ + 4 H⁺ + 4 e⁻ (pH drops!)',
                eqMass: 31.75,
                product: 'Cu deposited at Cathode',
              },
              aq_cuso4_cu: {
                title: 'Aqueous CuSO₄ (Copper Electrodes)',
                cathode: 'Cu²⁺ + 2 e⁻ → Cu(s)↓ (Mass increases)',
                anode: 'Cu(s) → Cu²⁺ + 2 e⁻ (Anode dissolves)',
                eqMass: 31.75,
                product: 'Cu refined (Concentration constant!)',
              },
            };
            const st = setups[electrolysisFeed];
            const massDepositedG = faradays * st.eqMass;
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(setups) as Array<keyof typeof setups>).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setElectrolysisFeed(k)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                          electrolysisFeed === k
                            ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                            : 'bg-[#08090D] border-slate-800 text-slate-400'
                        }`}
                      >
                        {setups[k].title}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono-num">
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-emerald-400 font-bold mb-1">CATHODE (− Reduction)</div>
                      <div className="text-white">{st.cathode}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-orange-400 font-bold mb-1">ANODE (+ Oxidation)</div>
                      <div className="text-white">{st.anode}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 font-mono-num">
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Charge Q = I·t</div>
                      <div className="text-base font-bold text-sky-400">{chargeC.toFixed(0)} C</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Faradays (Q/96500)</div>
                      <div className="text-base font-bold text-amber-400">{faradays.toFixed(3)} F</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Mass at Cathode</div>
                      <div className="text-base font-bold text-emerald-400">{massDepositedG.toFixed(3)} g</div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-num">
                      <span className="text-slate-300">Current (I)</span>
                      <span className="text-cyan-400 font-bold">{electrolysisAmps.toFixed(1)} A</span>
                    </div>
                    <input type="range" min={0.5} max={10} step={0.5} value={electrolysisAmps} onChange={(e) => setElectrolysisAmps(Number(e.target.value))} className="w-full accent-cyan-500" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-num">
                      <span className="text-slate-300">Duration (t)</span>
                      <span className="text-orange-400 font-bold">{electrolysisMins} min</span>
                    </div>
                    <input type="range" min={5} max={60} step={5} value={electrolysisMins} onChange={(e) => setElectrolysisMins(Number(e.target.value))} className="w-full accent-orange-500" />
                  </div>
                  <div className="text-xs text-slate-300">Outcome: <strong>{st.product}</strong></div>
                </div>
              </div>
            );
          })()}

          {/* #52: Tyndall Effect */}
          {advModuleId === 'tyndall' && (
            <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-white">Laser Scattering Comparison: True Solution vs Colloidal Sol</div>
                <button
                  type="button"
                  onClick={() => setLaserOn((l) => !l)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                    laserOn ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{laserOn ? 'Laser ON' : 'Laser OFF'}</span>
                </button>
              </div>
              <div className="bg-[#05060A] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 460 155" className="w-full h-44">
                  {/* Laser Pointer */}
                  <rect x="15" y="68" width="48" height="18" rx="3" fill="#475569" />
                  <circle cx="63" cy="77" r="4" fill={laserOn ? '#EF4444' : '#334155'} />
                  {/* Beaker 1: True Solution (NaCl) */}
                  <rect x="110" y="30" width="120" height="95" rx="4" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
                  <rect x="112" y="45" width="116" height="78" fill="#38BDF8" opacity="0.15" />
                  <text x="170" y="142" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">True Solution (NaCl &lt;1nm)</text>
                  {/* Beaker 2: Colloidal Sol (Fe(OH)3 / Milk) */}
                  <rect x="285" y="30" width="120" height="95" rx="4" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
                  <rect x="287" y="45" width="116" height="78" fill="#FDE68A" opacity="0.22" />
                  <text x="345" y="142" textAnchor="middle" fill="#FACC15" fontSize="10" fontFamily="monospace">Colloidal Sol (1–1000nm)</text>
                  {/* Laser Beam */}
                  {laserOn && (
                    <g>
                      <line x1="65" y1="77" x2="110" y2="77" stroke="#EF4444" strokeWidth="3" />
                      <line x1="230" y1="77" x2="285" y2="77" stroke="#EF4444" strokeWidth="3" />
                      {/* Tyndall cone visible ONLY in Colloidal Sol */}
                      <polygon points="285,73 405,65 405,89 285,81" fill="#EF4444" opacity="0.65" />
                      <line x1="405" y1="77" x2="450" y2="77" stroke="#EF4444" strokeWidth="2.5" opacity="0.8" />
                    </g>
                  )}
                </svg>
              </div>
              <p className="text-xs text-slate-300">
                Path of light is <strong>invisible</strong> in True Solution (&lt;1 nm ions cannot scatter visible light) and forms a bright <strong>Tyndall Cone</strong> in the Colloidal Sol (1–1000 nm).
              </p>
            </div>
          )}

          {/* #53: Adsorption Demonstration */}
          {advModuleId === 'adsorption' && (() => {
            const residualPct = Math.max(4, Math.round(100 * Math.exp(-0.55 * charcoalGrams)));
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex items-center justify-around">
                    <div className="flex flex-col items-center">
                      <div className="w-24 h-28 rounded-b-xl border-2 border-slate-500 flex items-end overflow-hidden bg-[#0F172A]">
                        <div className="w-full h-20 transition-opacity" style={{ backgroundColor: '#2563EB', opacity: residualPct / 100 }} />
                      </div>
                      <span className="text-[11px] font-mono-num text-cyan-300 mt-1.5">Dye Remaining: {residualPct}%</span>
                    </div>
                    <div className="space-y-2 text-xs max-w-xs">
                      <div className="font-mono-num text-amber-300">Freundlich Isotherm: x/m = k · C^(1/n) (n &gt; 1)</div>
                      <p className="text-slate-300">
                        Activated charcoal adsorbs Methylene Blue onto its porous high-surface-area interface, leaving a colorless filtrate!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-num">
                      <span className="text-slate-300">Activated Charcoal Mass (m)</span>
                      <span className="text-cyan-400 font-bold">{charcoalGrams.toFixed(1)} g</span>
                    </div>
                    <input type="range" min={0} max={5} step={0.5} value={charcoalGrams} onChange={(e) => setCharcoalGrams(Number(e.target.value))} className="w-full accent-cyan-500" />
                  </div>
                  <div className="text-xs text-slate-300">
                    Adsorption is always exothermic (ΔH &lt; 0, ΔS &lt; 0, ΔG &lt; 0 at low temperature).
                  </div>
                </div>
              </div>
            );
          })()}

          {/* #54: Emulsion Formation */}
          {advModuleId === 'emulsion' && (
            <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHasEmulsifier((v) => !v)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    hasEmulsifier ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  {hasEmulsifier ? 'Soap Emulsifier: ADDED (Stable Milky Emulsion)' : 'No Emulsifier (Separates into 2 Layers)'}
                </button>
                <button
                  type="button"
                  onClick={() => setEmulsionType('ow')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                    emulsionType === 'ow' ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300' : 'bg-[#08090D] border-slate-800 text-slate-400'
                  }`}
                >
                  Oil-in-Water (O/W · Milk)
                </button>
                <button
                  type="button"
                  onClick={() => setEmulsionType('wo')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                    emulsionType === 'wo' ? 'bg-orange-600/20 border-orange-500 text-orange-300' : 'bg-[#08090D] border-slate-800 text-slate-400'
                  }`}
                >
                  Water-in-Oil (W/O · Butter)
                </button>
              </div>
              <div className="p-4 rounded-xl bg-[#08090D] border border-slate-800 flex flex-wrap items-center gap-6">
                <div className="w-24 h-28 rounded-xl border-2 border-slate-500 overflow-hidden flex flex-col">
                  {hasEmulsifier ? (
                    <div className="flex-1 flex items-center justify-center text-[10px] font-bold text-slate-900" style={{ backgroundColor: emulsionType === 'ow' ? '#FEF9C3' : '#FDE047' }}>
                      {emulsionType === 'ow' ? 'O/W Milky' : 'W/O Cream'}
                    </div>
                  ) : (
                    <>
                      <div className="h-12 bg-amber-300 text-[9px] text-slate-900 flex items-center justify-center font-bold">Oil Layer</div>
                      <div className="flex-1 bg-sky-500/40 text-[9px] text-white flex items-center justify-center font-bold">Water Layer</div>
                    </>
                  )}
                </div>
                <div className="text-xs text-slate-300 space-y-1.5 max-w-lg">
                  <div>
                    <strong>Dilution Test:</strong> {emulsionType === 'ow' ? 'Dilutes freely with water without breaking.' : 'Dilutes freely with oil; separates if excess water is added.'}
                  </div>
                  <div>
                    <strong>Dye Solubility Test:</strong> Oil-soluble Sudan III gives colored droplets in O/W, and uniformly colored background in W/O!
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* #55: Chemical Kinetics Simulation (Na2S2O3 + HCl Cross-Mark) */}
          {advModuleId === 'kinetics_cross' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono-num text-slate-300">
                    Na₂S₂O₃ + 2 HCl → 2 NaCl + H₂O + SO₂↑ + S↓ (Colloidal Sulfur)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setKineticsElapsed(0);
                      setIsKineticsRunning(true);
                    }}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-600 text-white"
                  >
                    Mix &amp; Start Timer
                  </button>
                </div>
                <div className="bg-[#08090D] border border-slate-800 rounded-xl p-6 flex flex-col items-center space-y-3">
                  <div className="relative w-32 h-32 rounded-full bg-white flex items-center justify-center border-4 border-slate-600 overflow-hidden">
                    <span className="text-5xl font-black text-slate-900 select-none">✕</span>
                    <div className="absolute inset-0 transition-opacity" style={{ backgroundColor: '#FEF08A', opacity: turbidityOpacity }} />
                  </div>
                  <div className="text-xs font-mono-num text-amber-300">
                    Elapsed: {kineticsElapsed.toFixed(1)} s · Cross Disappears at ≈ {targetTurbidityTimeS} s (Rate ∝ 1/t)
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono-num">
                    <span className="text-slate-300">[Na₂S₂O₃] Concentration</span>
                    <span className="text-cyan-400 font-bold">{thiosulfateM.toFixed(2)} M</span>
                  </div>
                  <input
                    type="range"
                    min={0.04}
                    max={0.2}
                    step={0.02}
                    value={thiosulfateM}
                    onChange={(e) => {
                      setThiosulfateM(Number(e.target.value));
                      setKineticsElapsed(0);
                      setIsKineticsRunning(false);
                    }}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono-num">
                    <span className="text-slate-300">Temperature</span>
                    <span className="text-orange-400 font-bold">{kineticsTempC} °C</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={50}
                    step={5}
                    value={kineticsTempC}
                    onChange={(e) => {
                      setKineticsTempC(Number(e.target.value));
                      setKineticsElapsed(0);
                      setIsKineticsRunning(false);
                    }}
                    className="w-full accent-orange-500"
                  />
                </div>
                <p className="text-xs text-slate-400">
                  Every +10 °C rise roughly doubles the rate (halves the time t for the cross mark to vanish).
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
