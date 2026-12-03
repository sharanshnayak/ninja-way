import { Question } from '../types';
import {
  ChemistryExperimentMode,
  ChemistryQuestionParams,
  LabAvailabilityStatus,
  ParsedQuestionLabRecord,
} from '../types/lab';
import { PHYSICS_LAB_TOPICS } from './physicsEngine';
import { MOLECULES_3D } from '../data/molecules3d';
import { PERIODIC_ELEMENTS_118 } from '../data/periodicTable118';
import { LAB_REAGENTS, WORKBENCH_REACTIONS } from './chemistryEngine';

export interface LabEligibilitySummary {
  status: LabAvailabilityStatus;
  reason: string;
  confidence: 'high' | 'medium' | 'low';
}

interface ExtractedParamToken {
  label: string;
  symbol: string;
  value: string;
  unit: string;
  numericValue: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function detectUnknowns(textLower: string): string[] {
  const unknowns: string[] = [];
  if (/\bacceleration\b|\bretardation\b/.test(textLower)) unknowns.push('Acceleration (a)');
  if (/\bvelocity\b|\bspeed\b/.test(textLower)) unknowns.push('Velocity / Speed (v)');
  if (/\btime period\b|\bperiod of oscillation\b/.test(textLower)) unknowns.push('Time Period (T)');
  else if (/\btime\b|\bhow long\b|\bduration\b/.test(textLower)) unknowns.push('Time (t / T)');
  if (/\brange\b|\bhorizontal distance\b/.test(textLower)) unknowns.push('Horizontal Range (R)');
  if (/\bmaximum height\b|\bmax height\b|\bheight\b/.test(textLower)) unknowns.push('Height (H)');
  if (/\btension\b/.test(textLower)) unknowns.push('Tension (T)');
  if (/\bnormal\b|\breaction force\b/.test(textLower)) unknowns.push('Normal Reaction (N)');
  if (/\bfriction\b/.test(textLower)) unknowns.push('Friction Force (f)');
  if (/\bstopping distance\b|\bdistance travelled\b|\bdistance covered\b|\bdrift\b/.test(textLower)) {
    unknowns.push('Distance / Displacement (s)');
  }
  if (/\bcompression\b|\bextension\b/.test(textLower)) unknowns.push('Spring Displacement (x)');
  if (/\bph\b|\bpoh\b/.test(textLower)) unknowns.push('Solution pH');
  if (/\bmolarity\b|\bconcentration\b|\bnormality\b|\bvolume\b/.test(textLower)) {
    unknowns.push('Molarity / Equivalence Volume');
  }
  if (/\bemf\b|\be_cell\b|\be°cell\b|\bcell potential\b|\breduction potential\b/.test(textLower)) {
    unknowns.push('Cell EMF (E_cell)');
  }
  if (/\bequilibrium\b|\bkc\b|\bkp\b|\bdirection of shift\b/.test(textLower)) {
    unknowns.push('Equilibrium Constant / Shift Direction');
  }
  if (/\bhybridi[sz]ation\b|\bshape\b|\bgeometry\b|\bbond angle\b|\bdipole\b/.test(textLower)) {
    unknowns.push('VSEPR Geometry & Hybridization');
  }
  if (/\bcolou?r\b|\bindicator\b|\bend\s?point\b/.test(textLower)) {
    unknowns.push('Indicator Color Transition');
  }
  return Array.from(new Set(unknowns));
}

function detectMoleculeId(rawText: string): string | undefined {
  const normalized = rawText
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/₄/g, '4')
    .replace(/₅/g, '5')
    .replace(/₆/g, '6');

  const lookup: [RegExp, string][] = [
    [/\bXeF4\b/i, 'xef4'],
    [/\bSF6\b/i, 'sf6'],
    [/\bPCl5\b/i, 'pcl5'],
    [/\bBF3\b/i, 'bf3'],
    [/\bSO2\b/i, 'so2'],
    [/\bCO2\b/i, 'co2'],
    [/\bCH4\b|\bmethane\b/i, 'ch4'],
    [/\bNH3\b|\bammonia\b/i, 'nh3'],
    [/\bH2O\b|\bwater molecule\b/i, 'h2o'],
    [/\bC2H4\b|\bethene\b|\bethylene\b/i, 'c2h4'],
    [/\bC2H2\b|\bethyne\b|\bacetylene\b/i, 'c2h2'],
  ];

  for (const [pat, id] of lookup) {
    if (pat.test(normalized)) return id;
  }
  return undefined;
}

function detectElementSymbol(rawText: string): string | undefined {
  const found = PERIODIC_ELEMENTS_118.find((el) => {
    const nameMatch = new RegExp(`\\b${el.name}\\b`, 'i').test(rawText);
    const symMatch = el.symbol.length >= 2 && new RegExp(`\\b${el.symbol}\\b`).test(rawText);
    return nameMatch || symMatch;
  });
  return found?.symbol;
}

function extractPhysicsNumbers(rawText: string): {
  tokens: ExtractedParamToken[];
  params: Record<string, number>;
} {
  const tokens: ExtractedParamToken[] = [];
  const params: Record<string, number> = {};

  // Mass (kg / g)
  const massMatch = rawText.match(/(?:mass(?:\s+of)?|m\s*=|block\s+of|body\s+of|boat\s+of)\s*(\d+(?:\.\d+)?)\s*(kg|g)\b/i)
    || rawText.match(/(\d+(?:\.\d+)?)\s*(kg)\b/i);
  if (massMatch) {
    const rawVal = parseFloat(massMatch[1]);
    const isGram = massMatch[2].toLowerCase() === 'g';
    const kgVal = isGram ? rawVal / 1000 : rawVal;
    params.mass = Number(kgVal.toFixed(4));
    tokens.push({ label: 'Mass', symbol: 'm', value: massMatch[1], unit: massMatch[2], numericValue: kgVal });
  }

  // Two masses (m1, m2) for pulley/collision
  const twoMass = [...rawText.matchAll(/(\d+(?:\.\d+)?)\s*kg\b/gi)].map((m) => parseFloat(m[1]));
  if (twoMass.length >= 2) {
    params.m1 = twoMass[0];
    params.m2 = twoMass[1];
  } else if (twoMass.length === 1 && params.m1 === undefined) {
    params.m1 = twoMass[0];
  }

  // Angle (deg / °)
  const angleMatch = rawText.match(/(\d+(?:\.\d+)?)\s*(?:°|\bdeg(?:ree)?s?\b)/i)
    || rawText.match(/angle(?:\s+of)?\s*(\d+(?:\.\d+)?)/i);
  if (angleMatch) {
    const deg = parseFloat(angleMatch[1]);
    params.angle = deg;
    params.bankAngle = deg;
    params.incDeg = deg;
    params.ampDeg = clamp(deg, 2, 30);
    tokens.push({ label: 'Angle', symbol: 'θ', value: angleMatch[1], unit: '°', numericValue: deg });
  }

  // Friction coefficient μ
  const muMatch = rawText.match(/(?:coefficient of (?:static |kinetic )?friction|friction coefficient|μ|mu)\s*(?:is|=|of)?\s*(\d+(?:\.\d+)?)/i);
  if (muMatch) {
    const mu = parseFloat(muMatch[1]);
    params.mu = mu;
    params.muK = mu;
    params.muS = clamp(mu + 0.05, 0, 1);
    tokens.push({ label: 'Friction Coefficient', symbol: 'μ', value: muMatch[1], unit: '', numericValue: mu });
  }

  // Gravity g
  const gMatch = rawText.match(/\bg\s*=\s*(9\.8\d*|10(?:\.0+)?|1\.6\d*)/i);
  if (gMatch) {
    const gVal = parseFloat(gMatch[1]);
    params.g = gVal;
    tokens.push({ label: 'Gravity', symbol: 'g', value: gMatch[1], unit: 'm/s²', numericValue: gVal });
  }

  // Speed / velocity (m/s or km/h)
  const speedMatches = [...rawText.matchAll(/(\d+(?:\.\d+)?)\s*(m\/s|m\s*s\^-?1|km\/h|kmph)\b/gi)];
  if (speedMatches.length > 0) {
    const toMs = (val: number, unit: string) =>
      /km/i.test(unit) ? Number(((val * 5) / 18).toFixed(2)) : val;
    const vFirst = toMs(parseFloat(speedMatches[0][1]), speedMatches[0][2]);
    params.u = vFirst;
    params.v0 = vFirst;
    params.u0 = vFirst;
    params.speed = vFirst;
    params.u1 = vFirst;
    params.v1 = vFirst;
    tokens.push({
      label: 'Initial Speed',
      symbol: 'u',
      value: speedMatches[0][1],
      unit: speedMatches[0][2],
      numericValue: vFirst,
    });
    if (speedMatches.length >= 2) {
      const vSecond = toMs(parseFloat(speedMatches[1][1]), speedMatches[1][2]);
      params.u2 = vSecond;
      params.vRiver = vSecond;
      tokens.push({
        label: 'Secondary / Stream Speed',
        symbol: 'v₂',
        value: speedMatches[1][1],
        unit: speedMatches[1][2],
        numericValue: vSecond,
      });
    }
  }

  // Length / Height / Radius / Distance (m / cm)
  const lenMatch = rawText.match(/(?:length|height|radius|width|distance|depth|from a tower of)\s*(?:of|is|=)?\s*(\d+(?:\.\d+)?)\s*(m|cm)\b/i)
    || rawText.match(/(\d+(?:\.\d+)?)\s*(m|cm)\b(?!\/s)/i);
  if (lenMatch) {
    const rawVal = parseFloat(lenMatch[1]);
    const isCm = lenMatch[2].toLowerCase() === 'cm';
    const mVal = isCm ? rawVal / 100 : rawVal;
    params.length = mVal;
    params.height = mVal;
    params.h0 = mVal;
    params.radius = mVal;
    params.width = mVal;
    params.depth = mVal;
    tokens.push({ label: 'Length / Distance', symbol: 'L', value: lenMatch[1], unit: lenMatch[2], numericValue: mVal });
  }

  // Spring constant k (N/m)
  const springMatch = rawText.match(/(\d+(?:\.\d+)?)\s*N\/m\b/i)
    || rawText.match(/spring constant\s*(?:is|=|of)?\s*(\d+(?:\.\d+)?)/i);
  if (springMatch) {
    const k = parseFloat(springMatch[1]);
    params.k = k;
    tokens.push({ label: 'Spring Stiffness', symbol: 'k', value: springMatch[1], unit: 'N/m', numericValue: k });
  }

  // Water drag coefficient k (kg/s or N s/m)
  const dragMatch = rawText.match(/(?:drag|resistance|retarding)\s*(?:coefficient|constant|force)?\s*(?:k|b)?\s*(?:is|=|of)?\s*(\d+(?:\.\d+)?)\s*(?:kg\/s|N\s*s\/m|N·s\/m)?/i);
  if (dragMatch && /boat|water|drag|resist/i.test(rawText)) {
    const kDrag = parseFloat(dragMatch[1]);
    params.dragK = kDrag;
    tokens.push({ label: 'Water Drag Coeff', symbol: 'k', value: dragMatch[1], unit: 'kg/s', numericValue: kDrag });
  }

  // Frequency (Hz)
  const freqMatch = rawText.match(/(\d+(?:\.\d+)?)\s*Hz\b/i);
  if (freqMatch) {
    const f = parseFloat(freqMatch[1]);
    params.f0 = f;
    params.freq = f;
    tokens.push({ label: 'Frequency', symbol: 'f', value: freqMatch[1], unit: 'Hz', numericValue: f });
  }

  // Voltage / Resistance / Capacitance
  const voltMatch = rawText.match(/(\d+(?:\.\d+)?)\s*V\b/);
  if (voltMatch) {
    params.emf = parseFloat(voltMatch[1]);
    params.vPeak = parseFloat(voltMatch[1]);
    tokens.push({ label: 'Voltage', symbol: 'V', value: voltMatch[1], unit: 'V', numericValue: parseFloat(voltMatch[1]) });
  }
  const ohmMatch = rawText.match(/(\d+(?:\.\d+)?)\s*(Ω|ohm|kΩ)/i);
  if (ohmMatch) {
    const rVal = parseFloat(ohmMatch[1]);
    params.r1 = rVal;
    params.res = rVal;
    params.resK = /k/i.test(ohmMatch[2]) ? rVal : Math.max(1, rVal / 1000);
    tokens.push({ label: 'Resistance', symbol: 'R', value: ohmMatch[1], unit: ohmMatch[2], numericValue: rVal });
  }
  const capMatch = rawText.match(/(\d+(?:\.\d+)?)\s*(μF|uF|mF)/i);
  if (capMatch) {
    params.capUF = parseFloat(capMatch[1]);
    params.capUf = parseFloat(capMatch[1]);
    tokens.push({ label: 'Capacitance', symbol: 'C', value: capMatch[1], unit: capMatch[2], numericValue: parseFloat(capMatch[1]) });
  }

  // Wavelength (nm)
  const nmMatch = rawText.match(/(\d+(?:\.\d+)?)\s*nm\b/i);
  if (nmMatch) {
    params.lambdaNm = parseFloat(nmMatch[1]);
    tokens.push({ label: 'Wavelength', symbol: 'λ', value: nmMatch[1], unit: 'nm', numericValue: parseFloat(nmMatch[1]) });
  }

  return { tokens, params };
}

function extractChemistryParameters(rawText: string): {
  tokens: ExtractedParamToken[];
  chemParams: ChemistryQuestionParams;
  substances: string[];
  conditions: string[];
} {
  const tokens: ExtractedParamToken[] = [];
  const chemParams: ChemistryQuestionParams = {};
  const substances: string[] = [];
  const conditions: string[] = [];

  // Molarities
  const molarities = [...rawText.matchAll(/(\d+(?:\.\d+)?)\s*M\b/g)];
  if (molarities[0]) {
    chemParams.molA = clamp(parseFloat(molarities[0][1]), 0.05, 2.0);
    tokens.push({ label: 'Molarity A', symbol: 'M₁', value: molarities[0][1], unit: 'M', numericValue: chemParams.molA });
  }
  if (molarities[1]) {
    chemParams.molB = clamp(parseFloat(molarities[1][1]), 0.05, 2.0);
    tokens.push({ label: 'Molarity B', symbol: 'M₂', value: molarities[1][1], unit: 'M', numericValue: chemParams.molB });
  }

  // Volumes
  const vols = [...rawText.matchAll(/(\d+(?:\.\d+)?)\s*(mL|ml|L)\b/g)];
  if (vols[0]) {
    const val = parseFloat(vols[0][1]);
    const ml = vols[0][2] === 'L' ? val * 1000 : val;
    chemParams.volA = clamp(ml, 5, 200);
    tokens.push({ label: 'Volume A', symbol: 'V₁', value: vols[0][1], unit: vols[0][2], numericValue: ml });
  }
  if (vols[1]) {
    const val = parseFloat(vols[1][1]);
    const ml = vols[1][2] === 'L' ? val * 1000 : val;
    chemParams.volB = clamp(ml, 5, 200);
    tokens.push({ label: 'Volume B', symbol: 'V₂', value: vols[1][1], unit: vols[1][2], numericValue: ml });
  }

  // Temperature
  const tempC = rawText.match(/(\d+(?:\.\d+)?)\s*°\s*C\b/i);
  const tempK = rawText.match(/(\d+(?:\.\d+)?)\s*K\b/);
  if (tempC) {
    chemParams.tempC = clamp(parseFloat(tempC[1]), 10, 95);
    conditions.push(`Temperature = ${tempC[1]} °C`);
    tokens.push({ label: 'Temperature', symbol: 'T', value: tempC[1], unit: '°C', numericValue: chemParams.tempC });
  } else if (tempK) {
    const cVal = parseFloat(tempK[1]) - 273.15;
    chemParams.tempC = clamp(Number(cVal.toFixed(1)), 10, 95);
    conditions.push(`Temperature = ${tempK[1]} K`);
    tokens.push({ label: 'Temperature', symbol: 'T', value: tempK[1], unit: 'K', numericValue: parseFloat(tempK[1]) });
  }

  // Known chemical species
  const speciesChecks: [RegExp, string][] = [
    [/\bHCl\b|hydrochloric acid/i, 'HCl'],
    [/\bNaOH\b|sodium hydroxide/i, 'NaOH'],
    [/\bH2SO4\b|H₂SO₄|sulfuric acid|sulphuric acid/i, 'H₂SO₄'],
    [/\bKOH\b|potassium hydroxide/i, 'KOH'],
    [/\bAgNO3\b|AgNO₃|silver nitrate/i, 'AgNO₃'],
    [/\bBaCl2\b|BaCl₂|barium chloride/i, 'BaCl₂'],
    [/\bCuSO4\b|CuSO₄|copper\s*(?:\(II\))?\s*sulfate/i, 'CuSO₄'],
    [/\bNa2SO4\b|Na₂SO₄|sodium sulfate/i, 'Na₂SO₄'],
    [/\bPb\(NO3\)2\b|Pb\(NO₃\)₂|lead\s*(?:\(II\))?\s*nitrate/i, 'Pb(NO₃)₂'],
    [/\bKI\b|potassium iodide/i, 'KI'],
    [/\bFeCl3\b|FeCl₃|ferric chloride/i, 'FeCl₃'],
    [/\bKSCN\b|thiocyanate/i, 'KSCN'],
    [/\bKMnO4\b|KMnO₄|permanganate/i, 'KMnO₄'],
    [/\bH2C2O4\b|H₂C₂O₄|oxalic acid/i, 'H₂C₂O₄'],
    [/\bNa2CO3\b|Na₂CO₃|sodium carbonate/i, 'Na₂CO₃'],
    [/\bZn\b|zinc/i, 'Zn'],
    [/\bCu\b|copper/i, 'Cu'],
    [/\bphenolphthalein\b/i, 'Phenolphthalein'],
    [/\bmethyl orange\b/i, 'Methyl Orange'],
    [/\blitmus\b/i, 'Litmus'],
    [/\bNH3\b|NH₃|ammonia/i, 'NH₃'],
    [/\bPCl5\b|PCl₅/i, 'PCl₅'],
    [/\bN2O4\b|NO2\b/i, 'NO₂ / N₂O₄'],
  ];

  speciesChecks.forEach(([pat, label]) => {
    if (pat.test(rawText)) substances.push(label);
  });

  if (/phenolphthalein/i.test(rawText)) {
    chemParams.withIndicator = true;
    chemParams.indicatorType = 'phenolphthalein';
  } else if (/methyl\s+orange/i.test(rawText)) {
    chemParams.withIndicator = true;
    chemParams.indicatorType = 'methyl_orange';
  } else if (/litmus/i.test(rawText)) {
    chemParams.withIndicator = true;
    chemParams.indicatorType = 'litmus';
  }

  if (/acidic medium|h2so4|dil\.?\s*hcl/i.test(rawText)) conditions.push('Acidic medium');
  if (/warm|heated|heat/i.test(rawText)) conditions.push('Elevated temperature / Heating');
  if (/298\s*k|standard/i.test(rawText)) conditions.push('Standard conditions (298 K, 1 atm)');

  return { tokens, chemParams, substances: Array.from(new Set(substances)), conditions };
}

/**
 * Intelligent Question Understanding, Extraction & 3-Tier Smart Eligibility Classifier.
 * Evaluates each question individually — never blanket-enables by chapter.
 */
export function analyzeQuestionForLab(
  q: Question | { question: string; subject?: string; chapter?: string; section?: string; solution?: string; image?: string }
): ParsedQuestionLabRecord {
  const rawQuestion = (q.question || '').trim();
  const chapter = q.chapter || '';
  const section = ('section' in q ? q.section : '') || '';
  const combined = `${rawQuestion} ${chapter} ${section}`.toLowerCase();

  const looksChem =
    q.subject === 'Chemistry' ||
    /\b(molar|molarity|titrat|kmno4|acid|base|ph\b|precipit|agno3|pb\(no3\)|cuso4|bacl2|kscn|fecl3|equilibrium|kc\b|kp\b|le chatelier|galvanic|daniell|nernst|emf|electrode|cathode|anode|vsepr|hybridi[sz]ation|bond angle|dipole|orbital|auf?bau|phenolphthalein|methyl orange|litmus|indicator|enthalpy|gibbs|oxidation|reduction|electrolysis|iupac|isomer|reagent|ester|alkane|alkene|benzene)\b/i.test(
      combined
    );

  const subject: 'Physics' | 'Chemistry' = looksChem ? 'Chemistry' : 'Physics';
  const hasImage = 'image' in q && Boolean(q.image);
  const mentionsFigure = /\b(shown in(?: the)? figure|adjacent figure|given figure|in the diagram|shown below|as shown)\b/i.test(combined);
  const diagramContext = hasImage
    ? 'Question includes an attached diagram/figure for geometric & parameter verification.'
    : mentionsFigure
    ? 'Question text references a figure/diagram.'
    : undefined;

  const unknowns = detectUnknowns(combined);

  // If question is non-PCM (Maths / Hindi / English)
  if (q.subject && q.subject !== 'Physics' && q.subject !== 'Chemistry') {
    return {
      id: `qlab-${Date.now()}`,
      sourceQuestionId: 'id' in q ? q.id : undefined,
      questionText: rawQuestion,
      subject: 'Physics',
      chapter: chapter || 'Non-Lab Subject',
      topic: section || chapter,
      concept: 'Not a Physics/Chemistry Experiment',
      labStatus: 'NOT SUITABLE FOR LAB',
      eligibilityReason: `Subject "${q.subject}" is mathematical/linguistic and does not map to a physical or chemical laboratory experiment.`,
      confidence: 'high',
      extractedValues: [],
      unknownQuantities: unknowns,
      stepByStepMath: [],
      whyItHappens: 'Interactive virtual laboratory simulations apply strictly to Physics and Chemistry experiments or spatial scientific visualizations.',
      finalResultSummary: q.solution || 'Review analytical solution in PYQ / DPP view.',
      createdAt: new Date().toISOString(),
    };
  }

  // =========================================================================
  // CHEMISTRY INTELLIGENCE & 3-TIER CLASSIFIER
  // =========================================================================
  if (subject === 'Chemistry') {
    const { tokens, chemParams, substances, conditions } = extractChemistryParameters(rawQuestion);
    const extractedValues = tokens.map(({ label, symbol, value, unit }) => ({ label, symbol, value, unit }));
    const missingOrAmbiguous: string[] = [];

    if (mentionsFigure && !hasImage) {
      missingOrAmbiguous.push('The question references an external diagram that was not attached.');
    }

    // 1. VSEPR / Molecular Geometry / Hybridization -> CONCEPT VISUALIZATION
    const molId = detectMoleculeId(rawQuestion);
    const isVseprConcept =
      /\b(vsepr|hybridi[sz]ation|molecular geometry|molecular shape|geometry of|shape of|bond angle|lone pair|dipole moment|steric number|planar|octahedral|tetrahedral|pyramidal)\b/i.test(
        combined
      ) || Boolean(molId && /\b(structure|shape|geometry|hybrid|polar|angle|linear|bent)\b/i.test(combined));

    if (isVseprConcept) {
      const targetMol = MOLECULES_3D.find((m) => m.id === molId) || MOLECULES_3D[0];
      if (!molId) {
        missingOrAmbiguous.push('Specific molecule formula not matched in 3D VSEPR library; specify e.g. H2O, NH3, CH4, SF6, XeF4, PCl5.');
      }
      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Chemical Bonding and Molecular Structure',
        topic: section || 'VSEPR Theory & Molecular Geometry',
        concept: `3D VSEPR Geometry: ${targetMol.formula} (${targetMol.molecularShape})`,
        labStatus: 'CONCEPT VISUALIZATION',
        eligibilityReason: 'Best taught via interactive 3D molecular geometry, lone-pair repulsion lobes, and dipole vector visualization rather than a wet-lab reaction.',
        confidence: molId ? 'high' : 'medium',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Hybridization, Electron Geometry & Molecular Shape'],
        formulas: [`Steric Number = ½(V + M − C + A) = ${targetMol.stericNumber}`, `Hybridization: ${targetMol.hybridization}`],
        scientificLaws: ['VSEPR Repulsion Hierarchy (lp–lp > lp–bp > bp–bp)', 'Valence Bond Hybridization'],
        chemicalSubstances: substances.length ? substances : [targetMol.formula],
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: `chem_vsepr_${targetMol.id}`,
        chemistryMode: 'molecule_vsepr',
        chemistryParams: { ...chemParams, moleculeId: targetMol.id },
        stepByStepMath: [
          `Central atom steric number = ${targetMol.stericNumber} (${targetMol.bondingPairs} bond pairs + ${targetMol.lonePairsCount} lone pairs)`,
          `Hybridization = ${targetMol.hybridization} → Electron Geometry: ${targetMol.electronGeometry}`,
          `Actual Molecular Shape: ${targetMol.molecularShape} · Bond Angle: ${targetMol.bondAngles}`,
          `Net Dipole & Polarity: ${targetMol.polarity} (${targetMol.dipoleMoment})`,
        ],
        whyItHappens: targetMol.jeeNotes,
        finalResultSummary: q.solution || `${targetMol.formula} adopts ${targetMol.molecularShape} (${targetMol.hybridization}, ${targetMol.bondAngles}).`,
        createdAt: new Date().toISOString(),
      };
    }

    // 2. Atomic Structure / Quantum Orbitals / Periodic Trends -> CONCEPT VISUALIZATION
    const isAtomicOrPeriodic =
      /\b(bohr|orbital|quantum number|electronic configuration|aufbau|pauli|hund|ionisation|ionization enthalpy|atomic radius|electronegativity|periodic trend|shells|3d orbital|2p orbital)\b/i.test(
        combined
      ) && !/\btitrat|precipit|galvanic|cell potential|nernst|equilibrium\b/i.test(combined);

    if (isAtomicOrPeriodic) {
      const sym = detectElementSymbol(rawQuestion) || 'C';
      const el = PERIODIC_ELEMENTS_118.find((e) => e.symbol === sym) || PERIODIC_ELEMENTS_118[5];
      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Atomic Structure & Periodicity',
        topic: section || 'Atomic Orbitals & Periodic Trends',
        concept: `3D Atomic Structure & Periodic Profile: ${el.name} (Z=${el.z})`,
        labStatus: 'CONCEPT VISUALIZATION',
        eligibilityReason: 'Conceptual visualization of 3D Bohr shells, orbital lobes, electronic configuration, and periodic trends.',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Electronic Configuration & Orbital Visualization'],
        formulas: ['r_n = 0.529 n² / Z Å', 'E_n = −13.6 Z² / n² eV'],
        scientificLaws: ['Aufbau Principle', 'Pauli Exclusion Principle', 'Hund’s Rule of Maximum Multiplicity'],
        chemicalSubstances: [el.symbol],
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: `chem_atom_${el.symbol}`,
        chemistryMode: 'atomic_periodic',
        chemistryParams: { ...chemParams, elementSymbol: el.symbol },
        stepByStepMath: [
          `Atomic Number Z = ${el.z} (${el.name}), Shell Distribution: ${el.shells.join(', ')}`,
          `Ground-state Configuration: ${el.electronConfig}`,
          `Electronegativity: ${el.electronegativity ?? 'Noble/N/A'} · Oxidation States: ${el.oxidationStates}`,
        ],
        whyItHappens: `Valence shell configuration (${el.electronConfig}) determines atomic radius, screening effect, and chemical reactivity across periods and groups.`,
        finalResultSummary: q.solution || `${el.name} (${el.symbol}): ${el.electronConfig}.`,
        createdAt: new Date().toISOString(),
      };
    }

    // 3. Reject purely factual/theoretical Chemistry (IUPAC, organic naming, biomolecules trivia, pure theory statements) -> NOT SUITABLE FOR LAB
    const isPureTheoryChem =
      /\b(iupac name|correct iupac|structural isomers|optical isomers|geometrical isomers|which of the following statements|incorrect statement|correct statement|assertion|reason|vitamin|deficiency|monomer of|polymer|biodegradable|ore of|metallurgy|froth floatation|empirical formula|percentage of carbon|dalton)\b/i.test(
        combined
      ) &&
      !/\b(titrat|kmno4|indicator|phenolphthalein|methyl orange|precipit|galvanic|emf|nernst|equilibrium|le chatelier|neutrali[sz]|ph\b|hcl|naoh|agno3|bacl2)\b/i.test(
        combined
      );

    if (isPureTheoryChem) {
      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Chemistry',
        topic: section || 'Theoretical Concept',
        concept: 'Theoretical / Nomenclature Question (No Simulation Needed)',
        labStatus: 'NOT SUITABLE FOR LAB',
        eligibilityReason: 'Purely theoretical, nomenclature, isomer-counting, or factual statement question — best solved analytically rather than via virtual lab.',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns,
        chemicalSubstances: substances,
        diagramContext,
        stepByStepMath: q.solution ? [q.solution] : ['Review NCERT theory & structural rules directly.'],
        whyItHappens: 'Not every Chemistry problem maps to a dynamic apparatus simulation.',
        finalResultSummary: q.solution || 'Conceptual problem — refer to verified solution.',
        createdAt: new Date().toISOString(),
      };
    }

    // 4. Electrochemistry / Galvanic Cell / Nernst EMF -> LAB AVAILABLE
    if (/\b(galvanic|daniell|nernst|emf|e°cell|e_cell|cell potential|electrode potential|anode|cathode|salt bridge|zn\|zn|cu\|cu|faraday|electrolysis)\b/i.test(combined)) {
      const anode = /\bmg\b|magnesium/i.test(rawQuestion) ? 'Mg' : /\bfe\b|iron/i.test(rawQuestion) ? 'Fe' : 'Zn';
      const cathode = /\bag\b|silver/i.test(rawQuestion) ? 'Ag' : /\bni\b|nickel/i.test(rawQuestion) ? 'Ni' : 'Cu';
      const cAnode = chemParams.molA ?? 1.0;
      const cCathode = chemParams.molB ?? 1.0;

      if (!chemParams.molA && /nernst|concentration|m\b/i.test(combined) && !/\bstandard\b|e°/i.test(combined)) {
        missingOrAmbiguous.push('Half-cell ion concentrations ([Anode] and [Cathode] in M) were not fully specified; using 1.0 M standard state until updated.');
      }

      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Redox Reactions and Electrochemistry',
        topic: section || 'Galvanic Cells & Nernst Equation',
        concept: `Electrochemical Cell: ${anode} | ${anode}²⁺ || ${cathode}²⁺ | ${cathode}`,
        labStatus: 'LAB AVAILABLE',
        eligibilityReason: 'Supports live interactive Galvanic cell animation with anode/cathode electron flow, salt-bridge ion migration, and Nernst EMF calculation.',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Cell EMF (E_cell) & ΔG°'],
        formulas: ['E°_cell = E°_cathode − E°_anode', 'E_cell = E°_cell − (0.0591 / n) log₁₀ Q', 'ΔG = −n F E_cell'],
        scientificLaws: ['Nernst Equation', 'Faraday’s Laws of Electrolysis', 'Oxidation at Anode, Reduction at Cathode'],
        chemicalSubstances: substances.length ? substances : [anode, cathode],
        reactionConditions: conditions.length ? conditions : ['298 K, Aqueous Salt Bridge (KNO₃)'],
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: 'chem_electrochemistry',
        chemistryMode: 'electrochemistry',
        chemistryParams: {
          ...chemParams,
          anodeSpecies: anode,
          cathodeSpecies: cathode,
          concAnode: cAnode,
          concCathode: cCathode,
        },
        balancedEquation: `${anode}(s) + ${cathode}²⁺(aq) → ${anode}²⁺(aq) + ${cathode}(s)`,
        stepByStepMath: [
          `Anode (Oxidation): ${anode}(s) → ${anode}²⁺(aq) + 2e⁻`,
          `Cathode (Reduction): ${cathode}²⁺(aq) + 2e⁻ → ${cathode}(s)`,
          `Apply Nernst Equation: E_cell = E°_cell − (0.0591 / 2) log₁₀([${anode}²⁺] / [${cathode}²⁺])`,
        ],
        whyItHappens: 'Electrons spontaneously flow through the external wire from the lower reduction-potential anode to the higher reduction-potential cathode while salt-bridge ions preserve electroneutrality.',
        finalResultSummary: q.solution || 'Adjust half-cell concentrations or electrode metals in the interactive Galvanic Cell bench.',
        createdAt: new Date().toISOString(),
      };
    }

    // 5. Chemical Equilibrium / Le Chatelier -> LAB AVAILABLE
    const isAcidBaseOrIndicator = /\b(titrat|burette|phenolphthalein|methyl orange|litmus|indicator|colou?r change|ph of)\b/i.test(rawQuestion);
    if (
      !isAcidBaseOrIndicator &&
      (/\b(le chatelier|chemical equilibrium|kc\b|kp\b|reaction quotient|reversible|pcl5|haber|nh3 formation|n2o4|no2|equilibrium constant|shift.*equilibrium|equilibrium.*shift)\b/i.test(
        combined
      ) ||
        /\bequilibrium\b/i.test(rawQuestion))
    ) {
      const eqSystemId: ChemistryQuestionParams['eqSystemId'] =
        /pcl5/i.test(combined)
          ? 'pcl5'
          : /no2|n2o4/i.test(combined)
          ? 'no2_n2o4'
          : /fecl3|kscn|thiocyanate/i.test(combined)
          ? 'fe_scn'
          : 'haber';

      const eqStress: ChemistryQuestionParams['eqStress'] =
        /increas.*temp|high temp|heat/i.test(combined)
          ? 'temp_up'
          : /cool|decreas.*temp/i.test(combined)
          ? 'temp_down'
          : /pressure|compress|volume decreas/i.test(combined)
          ? 'pressure_up'
          : 'none';

      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Equilibrium',
        topic: section || 'Chemical Equilibrium & Le Chatelier’s Principle',
        concept: 'Interactive Chemical Equilibrium & Le Chatelier Simulator',
        labStatus: 'LAB AVAILABLE',
        eligibilityReason: 'Dynamic equilibrium reaction rates, Q vs Kc shifts, and temperature/pressure stress response can be simulated interactively.',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Shift Direction & Equilibrium Concentrations'],
        formulas: ['K_c = [Products]^p / [Reactants]^r', 'K_p = K_c (RT)^{Δn_g}', 'ΔG° = −RT ln K'],
        scientificLaws: ['Law of Mass Action', 'Le Chatelier’s Principle'],
        chemicalSubstances: substances,
        reactionConditions: conditions,
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: 'chem_equilibrium',
        chemistryMode: 'equilibrium',
        chemistryParams: { ...chemParams, eqSystemId, eqStress },
        balancedEquation:
          eqSystemId === 'haber'
            ? 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)   (ΔH = −92.4 kJ/mol)'
            : eqSystemId === 'pcl5'
            ? 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)   (ΔH = +87.9 kJ/mol)'
            : eqSystemId === 'no2_n2o4'
            ? 'N₂O₄(g, colorless) ⇌ 2 NO₂(g, brown)   (ΔH = +57.2 kJ/mol)'
            : 'Fe³⁺(aq) + SCN⁻(aq) ⇌ [Fe(SCN)]²⁺(aq, blood-red)',
        stepByStepMath: [
          'Compare Reaction Quotient Q with Equilibrium Constant K_c.',
          'If Q < K_c, forward rate dominates until Q = K_c; if Q > K_c, reverse shift occurs.',
          'Raising temperature shifts endothermic direction (ΔH > 0); raising pressure favors fewer gas moles.',
        ],
        whyItHappens: 'At equilibrium, forward and reverse rates become equal; external stress shifts composition to counteract the imposed change.',
        finalResultSummary: q.solution || 'Observe real-time Q vs Kc bars and particle conversions under T, P, and concentration stress.',
        createdAt: new Date().toISOString(),
      };
    }

    // 6. Titration -> LAB AVAILABLE
    if (/\b(titrat|burette|pipette|equivalence point|end\s*point|standardi[sz]|normality|n1v1|m1v1|oxalic acid|kmno4)\b/i.test(combined)) {
      const isRedoxTitration = /kmno4|oxalic|mohr|fe2\+/i.test(combined);
      const rxn = isRedoxTitration
        ? WORKBENCH_REACTIONS.find((r) => r.id === 'kmno4_h2c2o4')!
        : WORKBENCH_REACTIONS.find((r) => r.id === 'hcl_naoh')!;

      if (!chemParams.volA || !chemParams.molA) {
        missingOrAmbiguous.push('Analyte volume or molarity was incomplete; verify exact mL and M sliders in the Titration bench.');
      }

      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Solutions & Volumetric Analysis',
        topic: section || 'Volumetric Titration & Equivalence Curve',
        concept: isRedoxTitration ? 'Redox Titration (KMnO₄ vs Oxalic Acid)' : 'Acid–Base Burette Titration',
        labStatus: 'LAB AVAILABLE',
        eligibilityReason: 'Supports live burette drop-by-drop titration, endpoint indicator color transition, and pH-volume curve.',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Equivalence Volume / Unknown Molarity'],
        formulas: isRedoxTitration ? ['n₁ M₁ V₁ = n₂ M₂ V₂ (n-factor balanced)'] : ['M_a V_a = M_b V_b', 'pH = −log₁₀[H⁺]'],
        scientificLaws: ['Law of Chemical Equivalence', 'Stoichiometric Mole Conservation'],
        chemicalSubstances: substances.length ? substances : isRedoxTitration ? ['KMnO₄', 'H₂C₂O₄'] : ['HCl', 'NaOH', 'Phenolphthalein'],
        reactionConditions: conditions,
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: 'chem_titration',
        chemistryMode: 'titration',
        chemistryReactionId: rxn.id,
        chemistryParams: {
          ...chemParams,
          reagentAId: rxn.reagents[0],
          reagentBId: rxn.reagents[1],
          volA: chemParams.volA ?? 25,
          molA: chemParams.molA ?? 0.1,
          volB: chemParams.volB ?? 25,
          molB: chemParams.molB ?? 0.1,
          withIndicator: true,
          indicatorType: chemParams.indicatorType || 'phenolphthalein',
        },
        balancedEquation: rxn.balancedEquation,
        stepByStepMath: [
          `Balanced Equation: ${rxn.balancedEquation}`,
          `Equivalence Condition: ${rxn.stoichB} × (M₁V₁) = ${rxn.stoichA} × (M₂V₂)`,
          rxn.mechanismSummary,
        ],
        whyItHappens: rxn.whyAdvanced,
        finalResultSummary: q.solution || 'Watch burette addition cross the equivalence point and flip flask color.',
        createdAt: new Date().toISOString(),
      };
    }

    // 7. Indicator Colour Change -> LAB AVAILABLE
    if (/\b(phenolphthalein|methyl orange|litmus|indicator|colou?r change)\b/i.test(combined)) {
      const indType = chemParams.indicatorType || 'phenolphthalein';
      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Ionic Equilibrium',
        topic: section || 'Acid–Base Indicators & pH Range',
        concept: `Indicator Colour Transition (${indType.replace('_', ' ')})`,
        labStatus: 'LAB AVAILABLE',
        eligibilityReason: 'Interactive pH-driven indicator color shift simulator (Phenolphthalein, Methyl Orange, Litmus).',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Final pH & Indicator Colour'],
        formulas: ['pH = pK_In + log₁₀([In⁻] / [HIn])', 'Colour range ≈ pK_In ± 1'],
        scientificLaws: ['Ostwald Indicator Equilibrium Theory'],
        chemicalSubstances: substances.length ? substances : ['HCl', 'NaOH', indType],
        reactionConditions: conditions,
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: 'chem_indicator',
        chemistryMode: 'indicator',
        chemistryReactionId: 'hcl_naoh',
        chemistryParams: {
          ...chemParams,
          reagentAId: 'hcl',
          reagentBId: 'naoh',
          volA: chemParams.volA ?? 25,
          molA: chemParams.molA ?? 0.2,
          volB: chemParams.volB ?? 30,
          molB: chemParams.molB ?? 0.2,
          withIndicator: true,
          indicatorType: indType,
        },
        balancedEquation: 'HIn(aq, unionized color 1) ⇌ H⁺(aq) + In⁻(aq, ionized color 2)',
        stepByStepMath: [
          'Phenolphthalein switches from colorless (pH < 8.2) to pink (pH > 10.0).',
          'Methyl Orange switches from red (pH < 3.1) through orange to yellow (pH > 4.4).',
          'Net H⁺ vs OH⁻ moles after mixing set final pH and conjugate indicator ratio.',
        ],
        whyItHappens: 'Weak organic acid/base indicators change electronic conjugation (and light absorption wavelength) when protonated vs deprotonated.',
        finalResultSummary: q.solution || 'Vary acid/base proportions to watch real-time pH and indicator color flip.',
        createdAt: new Date().toISOString(),
      };
    }

    // 8. Acid-Base Neutralization, Precipitation, Gas Evolution, Redox Workbench Reactions -> LAB AVAILABLE
    let rxnId = '';
    if (/\b(kmno4|permanganate|oxalic)\b/i.test(combined)) rxnId = 'kmno4_h2c2o4';
    else if (/\b(agno3|agcl|silver nitrate)\b/i.test(combined)) rxnId = 'agno3_hcl';
    else if (/\b(bacl2|baso4|barium)\b/i.test(combined)) rxnId = 'bacl2_na2so4';
    else if (/\b(pbi2|pb\(no3\)|lead.*iodide|golden spangle)\b/i.test(combined)) rxnId = 'pbno3_ki';
    else if (/\b(na2co3|carbonate|effervescence)\b/i.test(combined)) rxnId = 'na2co3_hcl';
    else if (/\b(fecl3|kscn|thiocyanate|blood.?red)\b/i.test(combined)) rxnId = 'fecl3_kscn';
    else if (/\b(cuso4|cu\(oh\)|copper.*hydroxide)\b/i.test(combined)) rxnId = 'cuso4_naoh';
    else if (/\b(zinc|zn\b).*(hcl|acid|hydrogen)\b/i.test(combined)) rxnId = 'zn_hcl';
    else if (/\b(hcl|naoh|koh|h2so4|neutrali[sz]|strong acid|strong base|acid.*base|ph of (?:a )?(?:solution|mixture))\b/i.test(combined)) rxnId = 'hcl_naoh';

    if (rxnId) {
      const rxn = WORKBENCH_REACTIONS.find((r) => r.id === rxnId) || WORKBENCH_REACTIONS[0];
      const regA = LAB_REAGENTS.find((r) => r.id === rxn.reagents[0]);
      const regB = LAB_REAGENTS.find((r) => r.id === rxn.reagents[1]);

      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Chemical Reactions & Stoichiometry',
        topic: section || rxn.name,
        concept: rxn.name,
        labStatus: 'LAB AVAILABLE',
        eligibilityReason: 'Matches an interactive chemical reaction workbench simulation with stoichiometry, limiting reagent, pH, precipitate/gas, and enthalpy calculations.',
        confidence: 'high',
        extractedValues,
        unknownQuantities: unknowns.length ? unknowns : ['Limiting Reagent, Product Yield & pH'],
        formulas: ['n = M × V(L)', 'Theoretical Yield = n_limiting × (stoich_prod / stoich_lim) × M_prod', 'q = ΔH × n_rxn'],
        scientificLaws: ['Law of Conservation of Mass', 'Stoichiometric Equivalence'],
        chemicalSubstances: substances.length ? substances : [regA?.formula || '', regB?.formula || ''].filter(Boolean),
        reactionConditions: conditions.length ? conditions : [rxn.conditions],
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: `chem_rxn_${rxn.id}`,
        chemistryMode: 'reaction',
        chemistryReactionId: rxn.id,
        chemistryParams: {
          ...chemParams,
          reagentAId: rxn.reagents[0],
          reagentBId: rxn.reagents[1],
          volA: chemParams.volA ?? 25,
          molA: chemParams.molA ?? regA?.defaultMolarity ?? 0.2,
          volB: chemParams.volB ?? 25,
          molB: chemParams.molB ?? regB?.defaultMolarity ?? 0.2,
          tempC: chemParams.tempC ?? 25,
        },
        balancedEquation: rxn.balancedEquation,
        stepByStepMath: [
          `Balanced Equation: ${rxn.balancedEquation}`,
          `Stoichiometric Molar Ratio = ${rxn.stoichA} : ${rxn.stoichB}`,
          rxn.mechanismSummary,
        ],
        whyItHappens: rxn.whyAdvanced,
        finalResultSummary: q.solution || rxn.whySimple,
        createdAt: new Date().toISOString(),
      };
    }

    // 9. Chemical Kinetics -> LAB AVAILABLE (Slow-mo molecular kinetics)
    if (/\b(activation energy|arrhenius|rate constant|sn2|transition state|rate of reaction|half.?life.*order|first order)\b/i.test(combined)) {
      return {
        id: `qlab-${Date.now()}`,
        sourceQuestionId: 'id' in q ? q.id : undefined,
        questionText: rawQuestion,
        subject: 'Chemistry',
        chapter: chapter || 'Chemical Kinetics',
        topic: section || 'Reaction Kinetics & Collision Theory',
        concept: 'Slow-Motion Collision & Activation Energy Barrier',
        labStatus: 'LAB AVAILABLE',
        eligibilityReason: 'Visualizes effective molecular collisions, activation energy barrier Ea, and transition-state formation.',
        confidence: 'medium',
        extractedValues,
        unknownQuantities: unknowns,
        formulas: ['k = A e^(−E_a / RT)', 't_{1/2} = 0.693 / k (1st order)'],
        scientificLaws: ['Arrhenius Equation', 'Collision & Transition State Theory'],
        chemicalSubstances: substances,
        reactionConditions: conditions,
        diagramContext,
        missingOrAmbiguous,
        simulationTemplateId: 'chem_kinetics',
        chemistryMode: 'kinetics',
        stepByStepMath: [
          'Reactant molecules must collide with kinetic energy E ≥ E_a and proper steric orientation.',
          'At transition-state peak (‡), old bonds partially break while new bonds form.',
        ],
        whyItHappens: 'Lowering temperature or increasing Ea exponentially reduces the fraction of molecules exceeding the barrier e^(−Ea/RT).',
        finalResultSummary: q.solution || 'Inspect collision trajectory and transition-state energy profile.',
        createdAt: new Date().toISOString(),
      };
    }

    // Fallback for Chemistry questions without an authentic experiment
    return {
      id: `qlab-${Date.now()}`,
      sourceQuestionId: 'id' in q ? q.id : undefined,
      questionText: rawQuestion,
      subject: 'Chemistry',
      chapter: chapter || 'General Chemistry',
      topic: section || 'Analytical Chemistry',
      concept: 'Analytical / Theoretical Chemistry Problem',
      labStatus: 'NOT SUITABLE FOR LAB',
      eligibilityReason: 'Question does not describe a supported dynamic reaction, titration, electrochemical cell, equilibrium shift, or 3D molecular visualization.',
      confidence: 'low',
      extractedValues,
      unknownQuantities: unknowns,
      chemicalSubstances: substances,
      diagramContext,
      stepByStepMath: q.solution ? [q.solution] : ['Solve algebraically using standard NCERT/JEE principles.'],
      whyItHappens: 'No experimental apparatus is required for purely theoretical or numerical mole-algebra chemistry items.',
      finalResultSummary: q.solution || 'Use Ask Sensei or the verified solution breakdown.',
      createdAt: new Date().toISOString(),
    };
  }

  // =========================================================================
  // PHYSICS INTELLIGENCE & 3-TIER CLASSIFIER
  // =========================================================================
  const { tokens, params } = extractPhysicsNumbers(rawQuestion);
  const extractedValues = tokens.map(({ label, symbol, value, unit }) => ({ label, symbol, value, unit }));
  const missingOrAmbiguous: string[] = [];

  if (mentionsFigure && !hasImage) {
    missingOrAmbiguous.push('The question refers to a figure/diagram; attach the image or verify the extracted numeric parameters manually.');
  }

  // Reject purely mathematical / dimensional / theoretical physics questions -> NOT SUITABLE FOR LAB
  const isExperimentalVernierOrPendulum = /\b(vernier|screw gauge|pendulum)\b/i.test(combined);
  const isDimensionalOrTheoretical =
    !isExperimentalVernierOrPendulum &&
    (/\b(dimensional formula|dimensions of|same dimensions|unit of|units of|si unit|significant figures|percentage error|least count|match list|assertion|reason|which of the following statements|incorrect statement|correct statement|conservative force is|state function|zeroth law defines|entropy of universe)\b/i.test(
      combined
    ) ||
      (/units and dimensions/i.test(chapter) && !/\bpendulum|vernier|screw gauge\b/i.test(combined)));

  if (isDimensionalOrTheoretical) {
    return {
      id: `qlab-${Date.now()}`,
      sourceQuestionId: 'id' in q ? q.id : undefined,
      questionText: rawQuestion,
      subject: 'Physics',
      chapter: chapter || 'Physics Concepts',
      topic: section || 'Dimensional / Theoretical Analysis',
      concept: 'Theoretical / Dimensional Analysis (No Simulation Needed)',
      labStatus: 'NOT SUITABLE FOR LAB',
      eligibilityReason: 'Dimensional analysis, error propagation, or pure conceptual statement questions are algebraic/theoretical rather than physical experiments.',
      confidence: 'high',
      extractedValues,
      unknownQuantities: unknowns,
      diagramContext,
      stepByStepMath: q.solution ? [q.solution] : ['Verify dimensional homogeneity [M^a L^b T^c] directly.'],
      whyItHappens: 'Dimensional algebra and conceptual theory questions do not benefit from a time-stepped physical simulation.',
      finalResultSummary: q.solution || 'Review step-by-step algebraic solution in PYQ / DPP.',
      createdAt: new Date().toISOString(),
    };
  }

  // Concept Visualization Physics cases (Bohr atom, Electric field lines, Wave interference conceptual)
  if (/\b(bohr|hydrogen spectrum|lyman|balmer|paschen|energy level|transition from n)\b/i.test(combined)) {
    const topic = PHYSICS_LAB_TOPICS.find((t) => t.id === 'bohr_model') || PHYSICS_LAB_TOPICS[0];
    const simParams = { ...(topic.presetParams || {}), ...params };
    return {
      id: `qlab-${Date.now()}`,
      sourceQuestionId: 'id' in q ? q.id : undefined,
      questionText: rawQuestion,
      subject: 'Physics',
      chapter: chapter || 'Atoms and Nuclei',
      topic: section || 'Bohr Atomic Model',
      concept: topic.title,
      labStatus: 'CONCEPT VISUALIZATION',
      eligibilityReason: 'Interactive quantum energy-level & spectral photon visualization.',
      confidence: 'high',
      extractedValues,
      unknownQuantities: unknowns.length ? unknowns : ['Photon Energy ΔE & Wavelength λ'],
      formulas: ['E_n = −13.6 Z² / n² eV', 'ΔE = hc / λ = 1240 eV·nm / λ(nm)'],
      scientificLaws: ['Bohr’s Frequency Condition', 'Quantization of Angular Momentum L = nħ'],
      diagramContext,
      missingOrAmbiguous,
      simulationTemplateId: topic.id,
      physicsTopicId: topic.id,
      physicsParams: simParams,
      stepByStepMath: topic.theorySteps,
      whyItHappens: topic.whyItHappensAdvanced,
      finalResultSummary: q.solution || topic.summary,
      createdAt: new Date().toISOString(),
    };
  }

  // Experimental Physics Topic Matching (Question-Specific Parameter Mapping!)
  let topicId = '';
  let laws: string[] = [];
  let formulas: string[] = [];

  if (/\b(boat|river|stream|water resistance|drag force.*water|cross(?:ing)? a river)\b/i.test(combined)) {
    topicId = 'boat_water_resistance';
    laws = ['Newton’s Second Law with Velocity-Dependent Drag (F = −kv)', 'Relative Velocity Vector Addition'];
    formulas = ['m(dv/dt) = −kv ⇒ v(t) = v₀e^(−kt/m)', 's_max = mv₀/k', 't_cross = d/v_boat, Drift = v_r × t_cross'];
    if (params.v0 === undefined) missingOrAmbiguous.push('Initial boat speed v₀ (m/s) is not explicitly specified.');
    if (/drag|resistance/i.test(combined) && params.dragK === undefined) {
      missingOrAmbiguous.push('Water drag constant k (kg/s) is not explicitly specified.');
    }
  } else if (/\b(inclined plane|incline|ramp|wedge)\b/i.test(combined)) {
    topicId = 'inclined_plane';
    laws = ['Newton’s Second Law (ΣF = ma)', 'Coulomb Friction Law (f_k = μN)'];
    formulas = ['N = mg cosθ', 'f = μN', 'a = g(sinθ − μ cosθ)'];
    if (params.angle === undefined) missingOrAmbiguous.push('Inclination angle θ (in degrees) is not specified.');
    if (/rough|friction/i.test(combined) && params.mu === undefined) {
      missingOrAmbiguous.push('Coefficient of friction μ is missing for a rough incline.');
    }
  } else if (/\b(pulley|atwood|two masses.*string|light inextensible string)\b/i.test(combined)) {
    topicId = 'atwood_machine';
    laws = ['Newton’s Second Law for Connected Systems', 'Constraint Motion Along String'];
    formulas = ['a = |m₁ − m₂|g / (m₁ + m₂)', 'T = 2m₁m₂g / (m₁ + m₂)'];
    if (params.m1 === undefined || params.m2 === undefined) {
      missingOrAmbiguous.push('Both hanging masses m₁ and m₂ (kg) are needed to solve exact acceleration & tension.');
    }
  } else if (/\b(pendulum)\b/i.test(combined)) {
    topicId = 'simple_pendulum';
    laws = ['Simple Harmonic Motion (Small-Angle Restoring Torque)'];
    formulas = ['T = 2π √(L / g)', 'ω = √(g / L)'];
    if (params.length === undefined) missingOrAmbiguous.push('Pendulum string length L (in m) is missing.');
  } else if (/\b(shm|simple harmonic|spring-mass|oscillat)\b/i.test(combined)) {
    topicId = 'shm';
    laws = ['Hooke’s Law (F = −kx)', 'Conservation of Mechanical Energy in SHM'];
    formulas = ['T = 2π √(m / k)', 'v_max = Aω', 'E = ½kA²'];
  } else if (/\b(banked|banking of roads)\b/i.test(combined)) {
    topicId = 'banking_roads';
    laws = ['Centripetal Force Radial Equilibrium'];
    formulas = ['v_opt = √(Rg tanθ)', 'v_max = √[Rg(tanθ + μ)/(1 − μ tanθ)]'];
    if (params.radius === undefined) missingOrAmbiguous.push('Curve radius R (m) is not specified.');
  } else if (/\b(circular|centripetal|vertical circle|whirled in a circle)\b/i.test(combined)) {
    topicId = 'circular_motion';
    laws = ['Uniform Circular Motion Kinematics', 'Centripetal Acceleration (a_c = v²/R)'];
    formulas = ['F_c = mv² / R = mω²R', 'T = 2πR / v'];
    if (params.radius === undefined) missingOrAmbiguous.push('Circular path radius R (m) is not specified.');
  } else if (/\b(helicopter|cliff|thrown horizontally|horizontally from|aeroplane|stairway)\b/i.test(combined)) {
    topicId = 'horizontal_projectile';
    laws = ['2D Independence of Horizontal & Vertical Motion under Gravity'];
    formulas = ['t = √(2h₀ / g)', 'R = u × √(2h₀ / g)'];
    params.angle = 0;
  } else if (/\b(projectile|projected at an angle|oblique|range|angle of projection|trajectory|max(?:imum)? height.*range)\b/i.test(combined)) {
    topicId = 'projectile_motion';
    laws = ['Uniform Gravitational Field Projectile Kinematics'];
    formulas = ['T = 2u sinθ / g', 'H = u² sin²θ / (2g)', 'R = u² sin(2θ) / g'];
    if (params.u === undefined) missingOrAmbiguous.push('Initial projection speed u (m/s) is missing.');
    if (params.angle === undefined) missingOrAmbiguous.push('Launch angle θ (degrees) is missing.');
  } else if (/\b(vertically upward|thrown up|thrown vertically)\b/i.test(combined)) {
    topicId = 'vertical_motion';
    laws = ['1D Uniformly Accelerated Vertical Motion (a = −g)'];
    formulas = ['v = u − gt', 'H_max = u² / (2g)', 'y = h₀ + ut − ½gt²'];
  } else if (/\b(dropped|free fall|freely falling|falls from height|tower)\b/i.test(combined)) {
    topicId = 'free_fall';
    laws = ['Galileo’s Law of Free Fall'];
    formulas = ['t = √(2H / g)', 'v = √(2gH)'];
    if (params.height === undefined) missingOrAmbiguous.push('Drop height H (m) is missing.');
  } else if (/\b(collision|restitution|rebound|head-on|inelastic|elastic collision)\b/i.test(combined)) {
    topicId = 'collisions';
    laws = ['Conservation of Linear Momentum', 'Newton’s Law of Restitution'];
    formulas = ['m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'e = (v₂ − v₁)/(u₁ − u₂)'];
  } else if (/\b(spring|compression|elongation|hooke)\b/i.test(combined)) {
    topicId = 'work_energy_theorem';
    laws = ['Work–Energy Theorem', 'Conservation of Mechanical Energy'];
    formulas = ['½mv₀² = ½kx² + μmgx'];
  } else if (/\b(rolling|moment of inertia|solid sphere|hollow cylinder|disc rolling)\b/i.test(combined)) {
    topicId = 'rolling_motion';
    laws = ['Pure Rolling Kinematics (v = ωR)', 'Torque–Angular Acceleration (τ = Iα)'];
    formulas = ['a_cm = g sinθ / (1 + I/(mR²))'];
  } else if (/\b(buoyant|archimedes|submerged|float(?:s|ing)|density of fluid)\b/i.test(combined)) {
    topicId = 'archimedes_principle';
    laws = ['Archimedes’ Principle of Buoyancy'];
    formulas = ['F_B = ρ_fluid V_sub g', 'Submerged fraction = ρ_solid / ρ_fluid'];
  } else if (/\b(bernoulli|torricelli|efflux|orifice|venturi)\b/i.test(combined)) {
    topicId = 'torricellis_theorem';
    laws = ['Bernoulli’s Principle', 'Torricelli’s Theorem'];
    formulas = ['P + ½ρv² + ρgh = const', 'v_efflux = √(2g(H − h))'];
  } else if (/\b(stokes|terminal velocity|viscous|capillary)\b/i.test(combined)) {
    topicId = 'terminal_velocity';
    laws = ['Stokes’ Law', 'Terminal Velocity Equilibrium'];
    formulas = ['v_T = 2r²Δρg / (9η)'];
  } else if (/\b(carnot|adiabatic|isothermal|pv diagram|thermodynamic process)\b/i.test(combined)) {
    topicId = 'pv_diagrams';
    laws = ['First Law of Thermodynamics (ΔQ = ΔU + ΔW)', 'Carnot Efficiency Theorem'];
    formulas = ['η = 1 − T_C / T_H', 'W_iso = nRT ln(V₂/V₁)'];
  } else if (/\b(calorimetry|specific heat|thermal equilibrium|mix(?:ed|ing) with water)\b/i.test(combined)) {
    topicId = 'calorimetry';
    laws = ['Principle of Calorimetry (Heat Lost = Heat Gained)'];
    formulas = ['m₁c₁(T₁ − T_eq) = m₂c₂(T_eq − T₂)'];
  } else if (/\b(capacitor|rc circuit|time constant|charging.*capacitor)\b/i.test(combined)) {
    topicId = 'capacitor_rc';
    laws = ['Kirchhoff’s Voltage Law for RC Networks'];
    formulas = ['τ = RC', 'q(t) = CV(1 − e^(−t/τ))'];
  } else if (/\b(wheatstone|metre bridge|meter bridge|kirchhoff|resistor network)\b/i.test(combined)) {
    topicId = 'wheatstone_bridge';
    laws = ['Ohm’s Law', 'Kirchhoff’s Laws & Wheatstone Balance'];
    formulas = ['R₁ / R₂ = R₃ / R₄'];
  } else if (/\b(ydse|young'?s double slit|fringe width|interference pattern)\b/i.test(combined)) {
    topicId = 'ydse';
    laws = ['Huygens’ Principle & Coherent Superposition'];
    formulas = ['β = λD / d'];
  } else if (/\b(snell|prism|refractive index|critical angle|total internal|thin lens|convex lens|concave lens)\b/i.test(combined)) {
    topicId = combined.includes('prism') ? 'prism_deviation' : combined.includes('lens') ? 'lens_formula' : 'snells_law';
    laws = ['Snell’s Law of Refraction', 'Thin Lens Formula'];
    formulas = ['n₁ sin i = n₂ sin r', '1/v − 1/u = 1/f'];
  } else if (/\b(photoelectric|stopping potential|work function|threshold frequency)\b/i.test(combined)) {
    topicId = 'photoelectric_effect';
    laws = ['Einstein’s Photoelectric Equation'];
    formulas = ['eV_s = hν − φ₀ = (1240 / λ_nm) − φ₀'];
  } else if (/\b(half-life|radioactive|nuclear decay|activity of)\b/i.test(combined)) {
    topicId = 'radioactive_decay';
    laws = ['Rutherford–Soddy Law of Radioactive Decay'];
    formulas = ['N(t) = N₀ e^(−λt)', 'T_{1/2} = ln(2) / λ'];
  } else if (/\b(doppler|siren|apparent frequency)\b/i.test(combined)) {
    topicId = 'doppler_effect';
    laws = ['Doppler Effect in Sound'];
    formulas = ['f′ = f₀ (c ± v_o) / (c ∓ v_s)'];
  } else if (/\b(standing wave|sonometer|organ pipe|harmonic|node|antinode)\b/i.test(combined)) {
    topicId = 'standing_waves';
    laws = ['Wave Superposition & Boundary Resonance'];
    formulas = ['v = √(T/μ)', 'f_n = n v / (2L)'];
  } else if (/\b(coulomb|electric field|point charge|dipole.*field)\b/i.test(combined)) {
    const topic = PHYSICS_LAB_TOPICS.find((t) => t.id === 'electric_field') || PHYSICS_LAB_TOPICS[0];
    return {
      id: `qlab-${Date.now()}`,
      sourceQuestionId: 'id' in q ? q.id : undefined,
      questionText: rawQuestion,
      subject: 'Physics',
      chapter: chapter || 'Electrostatics',
      topic: section || 'Coulomb’s Law & Electric Field',
      concept: topic.title,
      labStatus: 'CONCEPT VISUALIZATION',
      eligibilityReason: 'Visualizes electrostatic field intensity and potential distribution between point charges.',
      confidence: 'medium',
      extractedValues,
      unknownQuantities: unknowns.length ? unknowns : ['Electric Field E & Potential V'],
      formulas: ['E = kq / r²', 'V = kq / r'],
      scientificLaws: ['Coulomb’s Inverse-Square Law', 'Electrostatic Superposition'],
      diagramContext,
      missingOrAmbiguous,
      simulationTemplateId: topic.id,
      physicsTopicId: topic.id,
      physicsParams: { ...(topic.presetParams || {}), ...params },
      stepByStepMath: topic.theorySteps,
      whyItHappens: topic.whyItHappensAdvanced,
      finalResultSummary: q.solution || topic.summary,
      createdAt: new Date().toISOString(),
    };
  }

  // Low-confidence check: if NO specific Physics experiment matched, mark NOT SUITABLE FOR LAB!
  if (!topicId) {
    return {
      id: `qlab-${Date.now()}`,
      sourceQuestionId: 'id' in q ? q.id : undefined,
      questionText: rawQuestion,
      subject: 'Physics',
      chapter: chapter || 'Physics',
      topic: section || 'Analytical Physics',
      concept: 'Analytical / Abstract Physics Problem',
      labStatus: 'NOT SUITABLE FOR LAB',
      eligibilityReason: 'Low confidence mapping: this question appears purely algebraic, symbolic, or theoretical without a matching dynamic laboratory apparatus.',
      confidence: 'low',
      extractedValues,
      unknownQuantities: unknowns,
      diagramContext,
      stepByStepMath: q.solution ? [q.solution] : ['Use symbolic laws and vector/calculus derivations directly.'],
      whyItHappens: 'Only verified physical setups are routed to the Virtual Lab so simulations stay physically faithful.',
      finalResultSummary: q.solution || 'Use Ask Sensei or the verified analytical solution.',
      createdAt: new Date().toISOString(),
    };
  }

  const topic = PHYSICS_LAB_TOPICS.find((t) => t.id === topicId) || PHYSICS_LAB_TOPICS[0];
  const simParams: Record<string, number> = { ...(topic.presetParams || {}) };
  // Apply ONLY extracted question parameters constrained to parameter ranges
  topic.parameters.forEach((pDef) => {
    if (params[pDef.key] !== undefined && !Number.isNaN(params[pDef.key])) {
      simParams[pDef.key] = clamp(params[pDef.key], pDef.min, pDef.max);
    }
  });

  return {
    id: `qlab-${Date.now()}`,
    sourceQuestionId: 'id' in q ? q.id : undefined,
    questionText: rawQuestion,
    subject: 'Physics',
    chapter: chapter || topic.group,
    topic: section || topic.title,
    concept: topic.title,
    labStatus: 'LAB AVAILABLE',
    eligibilityReason: `Directly maps to the interactive "${topic.title}" physics simulation with synchronized equations and animation.`,
    confidence: missingOrAmbiguous.length > 0 ? 'medium' : 'high',
    extractedValues,
    unknownQuantities: unknowns.length ? unknowns : [topic.challengeQuestion.targetMetricLabel],
    formulas: formulas.length ? formulas : undefined,
    scientificLaws: laws.length ? laws : undefined,
    diagramContext,
    missingOrAmbiguous,
    simulationTemplateId: topic.id,
    physicsTopicId: topic.id,
    physicsParams: simParams,
    stepByStepMath: topic.theorySteps,
    whyItHappens: topic.whyItHappensAdvanced,
    finalResultSummary: q.solution || topic.summary,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Lightweight classifier helper used across PYQ, DPP, and Test Review buttons.
 */
export function classifyQuestionForLab(
  q: Question | { question: string; subject?: string; chapter?: string; section?: string; solution?: string; image?: string }
): LabEligibilitySummary {
  const analysis = analyzeQuestionForLab(q);
  return {
    status: analysis.labStatus,
    reason: analysis.eligibilityReason || analysis.concept,
    confidence: analysis.confidence || 'medium',
  };
}
