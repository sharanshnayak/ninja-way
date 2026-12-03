export interface LabReagent {
  id: string;
  formula: string;
  name: string;
  molarMass: number;
  defaultMolarity: number; // M
  defaultColor: string;
  type: 'acid' | 'base' | 'salt' | 'indicator' | 'metal' | 'solvent' | 'oxidizer';
}

export type IndicatorType = 'phenolphthalein' | 'methyl_orange' | 'litmus';

export interface LabVesselDef {
  id: 'beaker' | 'test_tube' | 'conical_flask' | 'cylinder' | 'burette';
  name: string;
  capacityMl: number;
}

export interface ChemistryWorkbenchOutput {
  reactionName: string;
  occurred: boolean;
  balancedEquation: string;
  reactantsText: string;
  productsText: string;
  conditions: string;
  moleRatios: string;
  limitingReagent: string;
  excessReagent: string;
  theoreticalYieldG: string;
  actualYieldG: string;
  oxidationNumbers: string;
  electronTransfer: string;
  mechanismSummary: string;
  whySimple: string;
  whyAdvanced: string;
  visual: {
    solutionColor: string;
    precipitateFormula?: string;
    precipitateColor?: string;
    gasFormula?: string;
    temperatureC: number;
    pH: number;
    equivalenceVolMl?: number;
    indicatorNote?: string;
  };
  graphs: {
    id: string;
    title: string;
    xLabel: string;
    yLabel: string;
    series: { id: string; label: string; unit: string; color: string; points: { x: number; y: number }[] }[];
  }[];
}

export const LAB_VESSELS: LabVesselDef[] = [
  { id: 'beaker', name: '250 mL Beaker', capacityMl: 250 },
  { id: 'conical_flask', name: 'Conical Flask (Titration)', capacityMl: 250 },
  { id: 'test_tube', name: 'Borosilicate Test Tube', capacityMl: 30 },
  { id: 'cylinder', name: 'Measuring Cylinder', capacityMl: 100 },
  { id: 'burette', name: '50 mL Burette + Clamp', capacityMl: 50 },
];

export const LAB_REAGENTS: LabReagent[] = [
  { id: 'h2o', formula: 'H₂O', name: 'Distilled Water', molarMass: 18.015, defaultMolarity: 55.5, defaultColor: '#38BDF8', type: 'solvent' },
  { id: 'hcl', formula: 'HCl', name: 'Hydrochloric Acid', molarMass: 36.46, defaultMolarity: 0.5, defaultColor: '#E2E8F0', type: 'acid' },
  { id: 'naoh', formula: 'NaOH', name: 'Sodium Hydroxide', molarMass: 40.0, defaultMolarity: 0.5, defaultColor: '#E2E8F0', type: 'base' },
  { id: 'agno3', formula: 'AgNO₃', name: 'Silver Nitrate', molarMass: 169.87, defaultMolarity: 0.2, defaultColor: '#E2E8F0', type: 'salt' },
  { id: 'bacl2', formula: 'BaCl₂', name: 'Barium Chloride', molarMass: 208.23, defaultMolarity: 0.25, defaultColor: '#E2E8F0', type: 'salt' },
  { id: 'cuso4', formula: 'CuSO₄', name: 'Copper(II) Sulfate', molarMass: 159.61, defaultMolarity: 0.3, defaultColor: '#0EA5E9', type: 'salt' },
  { id: 'na2so4', formula: 'Na₂SO₄', name: 'Sodium Sulfate', molarMass: 142.04, defaultMolarity: 0.3, defaultColor: '#E2E8F0', type: 'salt' },
  { id: 'pbno3', formula: 'Pb(NO₃)₂', name: 'Lead(II) Nitrate', molarMass: 331.2, defaultMolarity: 0.2, defaultColor: '#E2E8F0', type: 'salt' },
  { id: 'ki', formula: 'KI', name: 'Potassium Iodide', molarMass: 166.0, defaultMolarity: 0.4, defaultColor: '#F1F5F9', type: 'salt' },
  { id: 'fecl3', formula: 'FeCl₃', name: 'Iron(III) Chloride', molarMass: 162.2, defaultMolarity: 0.2, defaultColor: '#F59E0B', type: 'salt' },
  { id: 'kscn', formula: 'KSCN', name: 'Potassium Thiocyanate', molarMass: 97.18, defaultMolarity: 0.3, defaultColor: '#E2E8F0', type: 'salt' },
  { id: 'kmno4', formula: 'KMnO₄', name: 'Potassium Permanganate', molarMass: 158.03, defaultMolarity: 0.05, defaultColor: '#9333EA', type: 'oxidizer' },
  { id: 'h2c2o4', formula: 'H₂C₂O₄', name: 'Oxalic Acid', molarMass: 90.03, defaultMolarity: 0.1, defaultColor: '#E2E8F0', type: 'acid' },
  { id: 'na2co3', formula: 'Na₂CO₃', name: 'Sodium Carbonate', molarMass: 105.99, defaultMolarity: 0.4, defaultColor: '#E2E8F0', type: 'base' },
  { id: 'zn', formula: 'Zn', name: 'Zinc Granules', molarMass: 65.38, defaultMolarity: 1.0, defaultColor: '#94A3B8', type: 'metal' },
  { id: 'phen', formula: 'HIn', name: 'Phenolphthalein', molarMass: 318.32, defaultMolarity: 0.01, defaultColor: '#F8FAFC', type: 'indicator' },
];

export interface WorkbenchReactionSpec {
  id: string;
  reagents: [string, string]; // pair of reagent ids
  optionalCatalystOrHeat?: boolean;
  name: string;
  balancedEquation: string;
  stoichA: number;
  stoichB: number;
  productName: string;
  productMolarMass: number;
  productStoich: number;
  yieldEfficiency: number; // e.g. 0.94
  conditions: string;
  deltaH_kJ: number; // negative = exothermic
  solutionColor: string;
  precipitateFormula?: string;
  precipitateColor?: string;
  gasFormula?: string;
  oxidationNumbers: string;
  electronTransfer: string;
  mechanismSummary: string;
  whySimple: string;
  whyAdvanced: string;
}

export const WORKBENCH_REACTIONS: WorkbenchReactionSpec[] = [
  {
    id: 'hcl_naoh',
    reagents: ['hcl', 'naoh'],
    name: 'Strong Acid–Strong Base Neutralisation',
    balancedEquation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)',
    stoichA: 1,
    stoichB: 1,
    productName: 'NaCl',
    productMolarMass: 58.44,
    productStoich: 1,
    yieldEfficiency: 0.99,
    conditions: '298 K, Aqueous',
    deltaH_kJ: -57.3,
    solutionColor: '#38BDF8',
    oxidationNumbers: 'H(+1), Cl(−1), Na(+1), O(−2) — No change (non-redox acid–base)',
    electronTransfer: '0 e⁻ transferred; proton transfer H⁺ + OH⁻ → H₂O',
    mechanismSummary: 'Brønsted–Lowry proton transfer from H₃O⁺ to OH⁻ forming neutral water.',
    whySimple: 'Acid H⁺ ions and base OH⁻ ions neutralize each other directly into water and dissolved salt while releasing brisk warmth.',
    whyAdvanced: 'Constant ΔH°_neut = −57.3 kJ/mol applies to any dilute strong monoprotic acid + strong base because net ionic equation is strictly H⁺(aq) + OH⁻(aq) → H₂O(l).',
  },
  {
    id: 'agno3_hcl',
    reagents: ['agno3', 'hcl'],
    name: 'Silver Chloride Curdy White Precipitation',
    balancedEquation: 'AgNO₃(aq) + HCl(aq) → AgCl(s)↓ + HNO₃(aq)',
    stoichA: 1,
    stoichB: 1,
    productName: 'AgCl',
    productMolarMass: 143.32,
    productStoich: 1,
    yieldEfficiency: 0.97,
    conditions: '298 K, Dilute HNO₃ / HCl',
    deltaH_kJ: -65.5,
    solutionColor: '#CBD5E1',
    precipitateFormula: 'AgCl(s)',
    precipitateColor: '#F8FAFC',
    oxidationNumbers: 'Ag(+1), N(+5), Cl(−1) — Metathesis (ionic exchange)',
    electronTransfer: '0 e⁻ transferred (ionic double displacement)',
    mechanismSummary: 'Ionic product [Ag⁺][Cl⁻] vastly exceeds Ksp(AgCl) = 1.8 × 10⁻¹⁰ causing instant crystallization.',
    whySimple: 'Silver and chloride ions grip together so tightly that water cannot keep them dissolved, forming a thick white curd.',
    whyAdvanced: 'AgCl precipitate dissolves cleanly in excess NH₄OH via linear diamminesilver(I) complex [Ag(NH₃)₂]⁺ formation.',
  },
  {
    id: 'pbno3_ki',
    reagents: ['pbno3', 'ki'],
    name: 'Golden Spangles Lead(II) Iodide Precipitation',
    balancedEquation: 'Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)↓ + 2 KNO₃(aq)',
    stoichA: 1,
    stoichB: 2,
    productName: 'PbI₂',
    productMolarMass: 461.01,
    productStoich: 1,
    yieldEfficiency: 0.95,
    conditions: '298 K (recrystallizes as golden spangles upon cooling hot solution)',
    deltaH_kJ: -46.0,
    solutionColor: '#FEF08A',
    precipitateFormula: 'PbI₂(s)',
    precipitateColor: '#FACC15',
    oxidationNumbers: 'Pb(+2), I(−1), K(+1), N(+5) — Non-redox',
    electronTransfer: '0 e⁻ transferred',
    mechanismSummary: 'When Q_sp = [Pb²⁺][I⁻]² > Ksp (7.9 × 10⁻⁹), bright yellow hexagonal platelets of PbI₂ nucleate.',
    whySimple: 'Two transparent liquids instantly erupt into opaque bright yellow paint-like crystals.',
    whyAdvanced: 'Soluble in hot water due to positive enthalpy of dissolution; slow cooling yields shimmering "Golden Rain" hexagonal crystals; also dissolves in excess KI as [PbI₄]²⁻.',
  },
  {
    id: 'bacl2_na2so4',
    reagents: ['bacl2', 'na2so4'],
    name: 'Confirmatory Sulfate White Barium Sulfate Precipitate',
    balancedEquation: 'BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2 NaCl(aq)',
    stoichA: 1,
    stoichB: 1,
    productName: 'BaSO₄',
    productMolarMass: 233.39,
    productStoich: 1,
    yieldEfficiency: 0.98,
    conditions: '298 K, Dilute HCl medium confirms SO₄²⁻',
    deltaH_kJ: -26.0,
    solutionColor: '#E2E8F0',
    precipitateFormula: 'BaSO₄(s)',
    precipitateColor: '#FFFFFF',
    oxidationNumbers: 'Ba(+2), S(+6), Cl(−1), Na(+1) — Non-redox',
    electronTransfer: '0 e⁻ transferred',
    mechanismSummary: 'Ultra-low solubility (Ksp = 1.1 × 10⁻¹⁰) precipitates BaSO₄ insoluble even in boiling conc. HCl/HNO₃.',
    whySimple: 'Barium sulfate is completely insoluble in water and acids, making a dense chalk-white cloud.',
    whyAdvanced: 'Unlike BaCO₃ or BaSO₃ which dissolve in HCl, BaSO₄ remains completely undissolved, making this the definitive JEE salt-analysis sulfate test.',
  },
  {
    id: 'fecl3_kscn',
    reagents: ['fecl3', 'kscn'],
    name: 'Blood-Red Ferric Thiocyanate Complexation',
    balancedEquation: 'FeCl₃(aq) + SCN⁻(aq) ⇌ [Fe(SCN)(H₂O)₅]²⁺(aq) + 3 Cl⁻',
    stoichA: 1,
    stoichB: 1,
    productName: '[Fe(SCN)]Cl₂',
    productMolarMass: 184.8,
    productStoich: 1,
    yieldEfficiency: 0.92,
    conditions: '298 K, Slightly acidic aqueous solution',
    deltaH_kJ: -12.0,
    solutionColor: '#991B1B',
    oxidationNumbers: 'Fe stays +3 throughout (high-spin d⁵); S(−2), C(+4), N(−3)',
    electronTransfer: 'Coordinate covalent ligand exchange (no net redox); intense LMCT transition gives blood-red color',
    mechanismSummary: 'Ambidentate N/S-donor SCN⁻ displaces an aqua ligand on Fe³⁺; Ligand-to-Metal Charge Transfer (LMCT) absorbs blue-green light.',
    whySimple: 'Pale amber iron chloride and clear thiocyanate turn dramatic deep blood-red on contact without making a solid precipitate.',
    whyAdvanced: 'High-spin d⁵ Fe³⁺ has zero spin-allowed d–d transitions; the intense crimson color arises purely from SCN⁻ → Fe³⁺ LMCT absorption band.',
  },
  {
    id: 'cuso4_naoh',
    reagents: ['cuso4', 'naoh'],
    name: 'Copper(II) Hydroxide Sky-Blue Gel Precipitation',
    balancedEquation: 'CuSO₄(aq) + 2 NaOH(aq) → Cu(OH)₂(s)↓ + Na₂SO₄(aq)',
    stoichA: 1,
    stoichB: 2,
    productName: 'Cu(OH)₂',
    productMolarMass: 97.56,
    productStoich: 1,
    yieldEfficiency: 0.96,
    conditions: '298 K (heating dehydrates to black CuO + H₂O)',
    deltaH_kJ: -32.0,
    solutionColor: '#38BDF8',
    precipitateFormula: 'Cu(OH)₂(s)',
    precipitateColor: '#0284C7',
    oxidationNumbers: 'Cu(+2), S(+6), Na(+1), O(−2), H(+1)',
    electronTransfer: '0 e⁻ transferred (Lewis acid–base precipitation)',
    mechanismSummary: 'Hydroxide ligands deprotonate hexaaquacopper(II) forming insoluble gelatinous blue Cu(OH)₂.',
    whySimple: 'Clear blue copper solution clouds into bright sky-blue jelly flakes when strong base is added.',
    whyAdvanced: 'Unlike Zn(OH)₂ or Al(OH)₃, Cu(OH)₂ is NOT strongly amphoteric in cold dilute NaOH, though heating converts it to black CuO.',
  },
  {
    id: 'kmno4_h2c2o4',
    reagents: ['kmno4', 'h2c2o4'],
    name: 'Autocatalytic Redox Titration (MnO₄⁻ vs Oxalic Acid)',
    balancedEquation: '2 MnO₄⁻ + 5 H₂C₂O₄ + 6 H⁺ → 2 Mn²⁺ + 10 CO₂↑ + 8 H₂O',
    stoichA: 2,
    stoichB: 5,
    productName: 'Mn²⁺ / CO₂',
    productMolarMass: 44.01,
    productStoich: 10,
    yieldEfficiency: 0.98,
    conditions: '60°C warm acidic H₂SO₄ medium; autocatalyzed by generated Mn²⁺',
    deltaH_kJ: -180.0,
    solutionColor: '#E2E8F0',
    gasFormula: 'CO₂↑',
    oxidationNumbers: 'Mn: +7 → +2 (reduced by 5 e⁻); C: +3 → +4 (oxidized by 1 e⁻ per C)',
    electronTransfer: '10 e⁻ transferred per 2 mol MnO₄⁻ + 5 mol C₂O₄²⁻',
    mechanismSummary: 'Slow initial rate accelerates sharply once Mn²⁺ forms (autocatalysis via Mn³⁺-oxalate intermediates), decolorizing deep purple KMnO₄ with CO₂ bubbles.',
    whySimple: 'Deep royal purple permanganate turns completely colorless while fizzing carbon dioxide bubbles as oxalate steals its oxygens.',
    whyAdvanced: 'Always acidify with dil. H₂SO₄—never HCl (since Cl⁻ gets oxidized to Cl₂) or HNO₃ (competing oxidizer). KMnO₄ acts as its own self-indicator!',
  },
  {
    id: 'na2co3_hcl',
    reagents: ['na2co3', 'hcl'],
    name: 'Carbonate Brisk Effervescence Test',
    balancedEquation: 'Na₂CO₃(aq) + 2 HCl(aq) → 2 NaCl(aq) + H₂O(l) + CO₂(g)↑',
    stoichA: 1,
    stoichB: 2,
    productName: 'CO₂',
    productMolarMass: 44.01,
    productStoich: 1,
    yieldEfficiency: 0.96,
    conditions: '298 K, Dilute HCl',
    deltaH_kJ: -38.0,
    solutionColor: '#CBD5E1',
    gasFormula: 'CO₂↑',
    oxidationNumbers: 'C(+4), Na(+1), Cl(−1), H(+1) — Non-redox',
    electronTransfer: '0 e⁻ transferred',
    mechanismSummary: 'Sequential protonation forms unstable H₂CO₃ which decomposes instantaneously into water and escaping CO₂ gas.',
    whySimple: 'Mixing baking/washing soda carbonate with acid causes immediate energetic fizzing of colorless CO₂ bubbles.',
    whyAdvanced: 'Colorless odorless CO₂ turns limewater Ca(OH)₂ milky (CaCO₃↓), clearing again on excess CO₂ due to soluble Ca(HCO₃)₂.',
  },
  {
    id: 'zn_hcl',
    reagents: ['zn', 'hcl'],
    name: 'Single-Displacement Hydrogen Evolution',
    balancedEquation: 'Zn(s) + 2 HCl(aq) → ZnCl₂(aq) + H₂(g)↑',
    stoichA: 1,
    stoichB: 2,
    productName: 'H₂',
    productMolarMass: 2.016,
    productStoich: 1,
    yieldEfficiency: 0.95,
    conditions: '298 K, E°(Zn²⁺/Zn) = −0.76 V < 0.00 V',
    deltaH_kJ: -153.0,
    solutionColor: '#94A3B8',
    gasFormula: 'H₂↑',
    oxidationNumbers: 'Zn: 0 → +2 (oxidized); H: +1 → 0 (reduced)',
    electronTransfer: '2 e⁻ transferred per Zn atom dissolved',
    mechanismSummary: 'Zinc has a more negative standard reduction potential than H⁺/H₂, reducing hydronium ions to hydrogen gas.',
    whySimple: 'Acid attacks grey zinc granules, steadily bubbling off flammable hydrogen gas while warming the vessel.',
    whyAdvanced: 'Remember Cu (E° = +0.34 V) does NOT liberate H₂ with HCl because it lies below Hydrogen in the electrochemical series!',
  },
];

function computeIndicatorColor(
  baseColor: string,
  ph: number,
  withIndicator: boolean,
  indicatorType: IndicatorType
): { color: string; note: string } {
  if (!withIndicator) return { color: baseColor, note: 'No indicator added' };
  if (indicatorType === 'methyl_orange') {
    if (ph < 3.1) return { color: '#EF4444', note: `Methyl Orange: Red (pH ${ph.toFixed(2)} < 3.1)` };
    if (ph <= 4.4) return { color: '#F97316', note: `Methyl Orange: Orange transition (pH ${ph.toFixed(2)} in 3.1–4.4)` };
    return { color: '#FACC15', note: `Methyl Orange: Golden Yellow (pH ${ph.toFixed(2)} > 4.4)` };
  }
  if (indicatorType === 'litmus') {
    if (ph < 5.0) return { color: '#EF4444', note: `Litmus: Red (acidic pH ${ph.toFixed(2)})` };
    if (ph <= 8.0) return { color: '#A855F7', note: `Litmus: Neutral Purple (pH ${ph.toFixed(2)})` };
    return { color: '#3B82F6', note: `Litmus: Blue (basic pH ${ph.toFixed(2)})` };
  }
  if (ph < 8.2) return { color: baseColor, note: `Phenolphthalein: Colorless (pH ${ph.toFixed(2)} < 8.2)` };
  if (ph <= 10.0) return { color: '#F472B6', note: `Phenolphthalein: Pale Rose Endpoint (pH ${ph.toFixed(2)})` };
  return { color: '#EC4899', note: `Phenolphthalein: Deep Pink (pH ${ph.toFixed(2)} > 10.0)` };
}

export function evaluateChemistryMix(
  reagentAId: string,
  volAMl: number,
  molarityA: number,
  reagentBId: string,
  volBMl: number,
  molarityB: number,
  tempCInput: number,
  withIndicator: boolean,
  indicatorType: IndicatorType = 'phenolphthalein'
): ChemistryWorkbenchOutput {
  const regA = LAB_REAGENTS.find((r) => r.id === reagentAId) || LAB_REAGENTS[1];
  const regB = LAB_REAGENTS.find((r) => r.id === reagentBId) || LAB_REAGENTS[2];

  const molesA = (volAMl / 1000) * molarityA;
  const molesB = (volBMl / 1000) * molarityB;

  const match = WORKBENCH_REACTIONS.find(
    (rxn) =>
      (rxn.reagents[0] === reagentAId && rxn.reagents[1] === reagentBId) ||
      (rxn.reagents[1] === reagentAId && rxn.reagents[0] === reagentBId)
  );

  // Neutral / Non-reacting mixture or water dilution
  if (!match) {
    const phEst =
      regA.type === 'acid' || regB.type === 'acid'
        ? 1.8
        : regA.type === 'base' || regB.type === 'base'
        ? 12.2
        : 7.0;
    const indInfo = computeIndicatorColor(regA.defaultColor, phEst, withIndicator, indicatorType);

    return {
      reactionName: `Physical Mixture / Dilution (${regA.formula} + ${regB.formula})`,
      occurred: false,
      balancedEquation: `${regA.formula}(aq) + ${regB.formula}(aq) → Spectator Ion Equilibrium (No Net Reaction)`,
      reactantsText: `${regA.formula} (${molesA.toFixed(4)} mol) + ${regB.formula} (${molesB.toFixed(4)} mol)`,
      productsText: 'Unchanged hydrated ions in solution',
      conditions: `${tempCInput}°C, Total Volume = ${(volAMl + volBMl).toFixed(1)} mL`,
      moleRatios: '1 : 1 physical mixing (no chemical consumption)',
      limitingReagent: 'N/A (No chemical reaction)',
      excessReagent: 'Both species remain unconsumed',
      theoreticalYieldG: '0.000 g',
      actualYieldG: '0.000 g',
      oxidationNumbers: 'All oxidation states remain unchanged.',
      electronTransfer: '0 e⁻ transferred',
      mechanismSummary: 'Ions mix homogeneously by diffusion without precipitation, gas escape, acid–base shift, or redox change.',
      whySimple: 'Neither reagent forces a solid, gas, or electron exchange here, so they simply dilute together calmly.',
      whyAdvanced: 'Reaction quotient Q does not cross Ksp or E°cell threshold (>0 V) at these conditions.',
      visual: {
        solutionColor: indInfo.color,
        temperatureC: tempCInput,
        pH: phEst,
        indicatorNote: indInfo.note,
      },
      graphs: [
        {
          id: 'conc',
          title: 'Diluted Ion Concentration vs Time',
          xLabel: 't (s)',
          yLabel: 'Molarity (M)',
          series: [
            {
              id: 'ca',
              label: `[${regA.formula}]`,
              unit: 'M',
              color: '#06B6D4',
              points: [0, 5, 10, 20, 30].map((t) => ({ x: t, y: Number(((molesA / ((volAMl + volBMl) / 1000)) || 0).toFixed(3)) })),
            },
            {
              id: 'cb',
              label: `[${regB.formula}]`,
              unit: 'M',
              color: '#F97316',
              points: [0, 5, 10, 20, 30].map((t) => ({ x: t, y: Number(((molesB / ((volAMl + volBMl) / 1000)) || 0).toFixed(3)) })),
            },
          ],
        },
      ],
    };
  }

  // Match stoichiometry order
  const aIsFirst = match.reagents[0] === reagentAId;
  const n1 = aIsFirst ? molesA : molesB;
  const n2 = aIsFirst ? molesB : molesA;
  const reg1 = aIsFirst ? regA : regB;
  const reg2 = aIsFirst ? regB : regA;

  const eq1 = n1 / match.stoichA;
  const eq2 = n2 / match.stoichB;
  const rxnExt = Math.min(eq1, eq2);

  const limiting = eq1 <= eq2 ? `${reg1.formula} (${n1.toFixed(4)} mol)` : `${reg2.formula} (${n2.toFixed(4)} mol)`;
  const excess =
    Math.abs(eq1 - eq2) < 1e-6
      ? 'Stoichiometric Match (None in excess)'
      : eq1 > eq2
      ? `${reg1.formula} (+${(n1 - rxnExt * match.stoichA).toFixed(4)} mol left)`
      : `${reg2.formula} (+${(n2 - rxnExt * match.stoichB).toFixed(4)} mol left)`;

  const productMoles = rxnExt * match.productStoich;
  const theoG = productMoles * match.productMolarMass;
  const actG = theoG * match.yieldEfficiency;

  const totalL = Math.max(0.005, (volAMl + volBMl) / 1000);
  const cHeatCap = totalL * 4.184; // kJ/K approx water
  const qReleasedKj = Math.abs(match.deltaH_kJ) * rxnExt;
  const deltaT = match.deltaH_kJ < 0 ? Math.min(35, qReleasedKj / cHeatCap) : 0;
  const finalTemp = tempCInput + deltaT;

  let finalPh = 7.0;
  if (match.id === 'hcl_naoh') {
    const excessH = molesA - molesB; // assuming A=hcl or B=hcl
    const hNet = reagentAId === 'hcl' ? excessH : -excessH;
    if (Math.abs(hNet) < 1e-5) finalPh = 7.0;
    else if (hNet > 0) finalPh = Math.max(0.5, -Math.log10(hNet / totalL));
    else finalPh = Math.min(13.5, 14 + Math.log10(-hNet / totalL));
  } else if (reg1.type === 'acid' || reg2.type === 'acid') {
    finalPh = 2.4;
  } else if (reg1.type === 'base' || reg2.type === 'base') {
    finalPh = 11.2;
  }

  const indInfo = computeIndicatorColor(match.solutionColor, finalPh, withIndicator, indicatorType);
  const visualColor = indInfo.color;
  const eqVolMl = Number(
    ((volAMl * molarityA * (aIsFirst ? match.stoichB / match.stoichA : match.stoichA / match.stoichB)) / Math.max(0.01, molarityB)).toFixed(2)
  );

  // Generate dynamic [C]-t, Rate-t, pH-V, and T-t curves!
  const concA = [];
  const concB = [];
  const rateCurve = [];
  const tempCurve = [];
  const phTitration = [];

  const c1Init = n1 / totalL;
  const c2Init = n2 / totalL;
  const kRate = match.id === 'kmno4_h2c2o4' ? 0.14 : 0.35;

  for (let i = 0; i <= 30; i++) {
    const t = i;
    const progress = 1 - Math.exp(-kRate * t);
    const c1t = Math.max(0, c1Init - (rxnExt * match.stoichA * progress) / totalL);
    const c2t = Math.max(0, c2Init - (rxnExt * match.stoichB * progress) / totalL);
    const rate = match.id === 'kmno4_h2c2o4'
      ? Math.max(0.01, kRate * c1t * (0.2 + progress * 2.5) * 100)
      : Math.max(0, kRate * c1Init * Math.exp(-kRate * t) * 100);

    concA.push({ x: t, y: Number(c1t.toFixed(4)) });
    concB.push({ x: t, y: Number(c2t.toFixed(4)) });
    rateCurve.push({ x: t, y: Number(rate.toFixed(2)) });
    tempCurve.push({ x: t, y: Number((tempCInput + deltaT * progress).toFixed(2)) });
  }

  for (let vAdd = 0; vAdd <= Math.max(10, volBMl * 1.6); vAdd += Math.max(1, (volBMl * 1.6) / 25)) {
    const eqRatio = vAdd / Math.max(1, volAMl * (molarityA / Math.max(0.01, molarityB)));
    let phPt = 7;
    if (eqRatio < 0.95) phPt = 1.2 + eqRatio * 2.1;
    else if (eqRatio <= 1.05) phPt = 7.0;
    else phPt = 11.2 + Math.min(2.2, (eqRatio - 1.05) * 1.8);
    phTitration.push({ x: Number(vAdd.toFixed(1)), y: Number(phPt.toFixed(2)) });
  }

  return {
    reactionName: match.name,
    occurred: true,
    balancedEquation: match.balancedEquation,
    reactantsText: `${reg1.formula} (${n1.toFixed(4)} mol) + ${reg2.formula} (${n2.toFixed(4)} mol)`,
    productsText: `${match.productName} (${productMoles.toFixed(4)} mol theoretical)`,
    conditions: `${match.conditions} · Total Vol ${(volAMl + volBMl).toFixed(0)} mL`,
    moleRatios: `${match.stoichA} ${reg1.formula} : ${match.stoichB} ${reg2.formula} → ${match.productStoich} ${match.productName}`,
    limitingReagent: limiting,
    excessReagent: excess,
    theoreticalYieldG: `${theoG.toFixed(3)} g`,
    actualYieldG: `${actG.toFixed(3)} g (${Math.round(match.yieldEfficiency * 100)}% yield)`,
    oxidationNumbers: match.oxidationNumbers,
    electronTransfer: match.electronTransfer,
    mechanismSummary: match.mechanismSummary,
    whySimple: match.whySimple,
    whyAdvanced: match.whyAdvanced,
    visual: {
      solutionColor: visualColor,
      precipitateFormula: match.precipitateFormula,
      precipitateColor: match.precipitateColor,
      gasFormula: match.gasFormula,
      temperatureC: Number(finalTemp.toFixed(1)),
      pH: Number(finalPh.toFixed(2)),
      equivalenceVolMl: eqVolMl,
      indicatorNote: indInfo.note,
    },
    graphs: [
      {
        id: 'conc',
        title: '[C]–t Concentration Decay',
        xLabel: 't (s)',
        yLabel: 'Molarity (M)',
        series: [
          { id: 'c1', label: `[${reg1.formula}]`, unit: 'M', color: '#06B6D4', points: concA },
          { id: 'c2', label: `[${reg2.formula}]`, unit: 'M', color: '#F97316', points: concB },
        ],
      },
      {
        id: 'rate_temp',
        title: 'Rate–t & Temp T–t',
        xLabel: 't (s)',
        yLabel: 'Value',
        series: [
          { id: 'r', label: 'Rate (mM/s)', unit: 'mM/s', color: '#A855F7', points: rateCurve },
          { id: 'temp', label: 'Temp (°C)', unit: '°C', color: '#EF4444', points: tempCurve },
        ],
      },
      {
        id: 'ph_v',
        title: 'pH–Volume Curve',
        xLabel: 'Added Vol (mL)',
        yLabel: 'pH',
        series: [{ id: 'ph', label: 'pH', unit: '', color: '#10B981', points: phTitration }],
      },
    ],
  };
}

export interface MolecularReactionSlowMo {
  id: string;
  title: string;
  equation: string;
  activationEaKj: number;
  deltaHKj: number;
  mechanismNote: string;
  leftReactants: { label: string; color: string; pairColor?: string }[];
  rightProducts: { label: string; color: string; pairColor?: string }[];
}

export const SLOW_MO_REACTIONS: MolecularReactionSlowMo[] = [
  {
    id: 'sn2_ch3cl',
    title: 'SN2 Backside Attack (Walden Inversion)',
    equation: 'HO⁻ + CH₃—Cl → [HO···CH₃···Cl]‡ → HO—CH₃ + Cl⁻',
    activationEaKj: 102,
    deltaHKj: -75,
    mechanismNote: 'Nucleophile HO⁻ approaches 180° opposite to leaving Cl⁻. Geometry passes through trigonal bipyramidal pentacoordinate transition state and inverts configuration.',
    leftReactants: [
      { label: 'HO⁻', color: '#EF4444' },
      { label: 'CH₃–Cl', color: '#22C55E', pairColor: '#64748B' },
    ],
    rightProducts: [
      { label: 'HO–CH₃', color: '#38BDF8', pairColor: '#EF4444' },
      { label: 'Cl⁻', color: '#16A34A' },
    ],
  },
  {
    id: 'h2_i2',
    title: 'Bimolecular Collision & Bond Exchange',
    equation: 'H₂(g) + I₂(g) → [H₂I₂]‡ → 2 HI(g)',
    activationEaKj: 165,
    deltaHKj: -13,
    mechanismNote: 'Only effective orientation collisions with kinetic energy E ≥ Ea overcome the 4-center transition state to break H–H and I–I bonds and form two H–I bonds.',
    leftReactants: [
      { label: 'H–H', color: '#F8FAFC', pairColor: '#E2E8F0' },
      { label: 'I–I', color: '#9333EA', pairColor: '#7E22CE' },
    ],
    rightProducts: [
      { label: 'H–I', color: '#9333EA', pairColor: '#F8FAFC' },
      { label: 'H–I', color: '#9333EA', pairColor: '#F8FAFC' },
    ],
  },
  {
    id: 'h_plus_oh',
    title: 'Proton Transfer Neutralisation',
    equation: 'H₃O⁺ + OH⁻ → 2 H₂O',
    activationEaKj: 12,
    deltaHKj: -57.3,
    mechanismNote: 'Diffusion-controlled fast proton jump along hydrogen-bonded water network—essentially zero steric barrier.',
    leftReactants: [
      { label: 'H₃O⁺', color: '#F97316' },
      { label: 'OH⁻', color: '#3B82F6' },
    ],
    rightProducts: [
      { label: 'H₂O', color: '#38BDF8' },
      { label: 'H₂O', color: '#38BDF8' },
    ],
  },
];

// ============================================================================
// ELECTROCHEMISTRY (GALVANIC CELL & NERNST EQUATION) ENGINE
// ============================================================================
export interface ElectrodeSpec {
  symbol: string;
  ionFormula: string;
  nElectrons: number;
  e0RedV: number;
  color: string;
}

export const ELECTRODE_SPECIES: ElectrodeSpec[] = [
  { symbol: 'Mg', ionFormula: 'Mg²⁺', nElectrons: 2, e0RedV: -2.37, color: '#CBD5E1' },
  { symbol: 'Al', ionFormula: 'Al³⁺', nElectrons: 3, e0RedV: -1.66, color: '#94A3B8' },
  { symbol: 'Zn', ionFormula: 'Zn²⁺', nElectrons: 2, e0RedV: -0.76, color: '#64748B' },
  { symbol: 'Fe', ionFormula: 'Fe²⁺', nElectrons: 2, e0RedV: -0.44, color: '#78716C' },
  { symbol: 'Ni', ionFormula: 'Ni²⁺', nElectrons: 2, e0RedV: -0.25, color: '#A3A3A3' },
  { symbol: 'Cu', ionFormula: 'Cu²⁺', nElectrons: 2, e0RedV: +0.34, color: '#D97706' },
  { symbol: 'Ag', ionFormula: 'Ag⁺', nElectrons: 1, e0RedV: +0.80, color: '#E2E8F0' },
];

export interface ElectrochemCellOutput {
  anode: ElectrodeSpec;
  cathode: ElectrodeSpec;
  nTotal: number;
  e0CellV: number;
  eCellV: number;
  reactionQuotient: number;
  deltaG0Kj: number;
  deltaGKj: number;
  isSpontaneous: boolean;
  cellNotation: string;
  balancedEquation: string;
  steps: string[];
  graphs: ChemistryWorkbenchOutput['graphs'];
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function evaluateElectrochemCell(params: {
  anodeSpecies: string;
  cathodeSpecies: string;
  concAnode: number;
  concCathode: number;
  tempK: number;
}): ElectrochemCellOutput {
  const anode = ELECTRODE_SPECIES.find((e) => e.symbol === params.anodeSpecies) || ELECTRODE_SPECIES[2];
  const cathode = ELECTRODE_SPECIES.find((e) => e.symbol === params.cathodeSpecies) || ELECTRODE_SPECIES[5];

  const cA = Math.max(0.001, params.concAnode);
  const cC = Math.max(0.001, params.concCathode);
  const T = Math.max(200, params.tempK);

  const lcm = (anode.nElectrons * cathode.nElectrons) / gcd(anode.nElectrons, cathode.nElectrons);
  const coeffA = lcm / anode.nElectrons;
  const coeffC = lcm / cathode.nElectrons;

  const e0CellV = cathode.e0RedV - anode.e0RedV;
  const Q = Math.pow(cA, coeffA) / Math.pow(cC, coeffC);
  const nernstFactor = (8.314 * T) / (lcm * 96485);
  const eCellV = e0CellV - nernstFactor * Math.log(Q);
  const deltaG0Kj = (-lcm * 96.485 * e0CellV);
  const deltaGKj = (-lcm * 96.485 * eCellV);

  const cellNotation = `${anode.symbol}(s) | ${anode.ionFormula}(${cA.toFixed(2)} M) || ${cathode.ionFormula}(${cC.toFixed(2)} M) | ${cathode.symbol}(s)`;
  const balancedEquation = `${coeffA > 1 ? coeffA : ''}${anode.symbol}(s) + ${coeffC > 1 ? coeffC : ''}${cathode.ionFormula}(aq) → ${coeffA > 1 ? coeffA : ''}${anode.ionFormula}(aq) + ${coeffC > 1 ? coeffC : ''}${cathode.symbol}(s)`;

  const steps = [
    `E°_cell = E°(${cathode.ionFormula}/${cathode.symbol}) − E°(${anode.ionFormula}/${anode.symbol}) = ${cathode.e0RedV.toFixed(2)} − (${anode.e0RedV.toFixed(2)}) = ${e0CellV.toFixed(3)} V`,
    `Reaction Quotient Q = [${anode.ionFormula}]^${coeffA} / [${cathode.ionFormula}]^${coeffC} = ${Q.toFixed(4)} (n = ${lcm} e⁻)`,
    `Nernst Eq: E_cell = ${e0CellV.toFixed(3)} − ((RT/nF) ln Q) = ${eCellV.toFixed(3)} V`,
    `Free Energy: ΔG = −nFE_cell = ${deltaGKj.toFixed(2)} kJ/mol (${eCellV > 0 ? 'Spontaneous Galvanic Cell' : 'Non-spontaneous / Reversed'})`,
  ];

  const qPts = [];
  for (let exp = -3; exp <= 3; exp += 0.5) {
    const qVal = Math.pow(10, exp);
    const ePt = e0CellV - nernstFactor * Math.log(qVal);
    qPts.push({ x: Number(exp.toFixed(1)), y: Number(ePt.toFixed(3)) });
  }

  return {
    anode,
    cathode,
    nTotal: lcm,
    e0CellV,
    eCellV,
    reactionQuotient: Q,
    deltaG0Kj,
    deltaGKj,
    isSpontaneous: eCellV > 0,
    cellNotation,
    balancedEquation,
    steps,
    graphs: [
      {
        id: 'nernst',
        title: 'Nernst E_cell vs log₁₀ Q',
        xLabel: 'log₁₀ Q',
        yLabel: 'E_cell (V)',
        series: [{ id: 'ecell', label: 'E_cell', unit: 'V', color: '#06B6D4', points: qPts }],
      },
    ],
  };
}

// ============================================================================
// CHEMICAL EQUILIBRIUM (LE CHATELIER'S PRINCIPLE) ENGINE
// ============================================================================
export interface EquilibriumSystemSpec {
  id: 'haber' | 'no2_n2o4' | 'pcl5' | 'fe_scn';
  name: string;
  equation: string;
  deltaHKj: number;
  deltaNg: number;
  kc298: number;
  reactantColor: string;
  productColor: string;
  note: string;
}

export const EQUILIBRIUM_SYSTEMS: EquilibriumSystemSpec[] = [
  {
    id: 'haber',
    name: 'Haber Ammonia Synthesis',
    equation: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)',
    deltaHKj: -92.4,
    deltaNg: -2,
    kc298: 6.0,
    reactantColor: '#38BDF8',
    productColor: '#A855F7',
    note: 'Exothermic (ΔH < 0) with fewer product gas moles (Δn_g = −2): high pressure & moderate temperature favor NH₃.',
  },
  {
    id: 'no2_n2o4',
    name: 'NO₂ / N₂O₄ Dimer Equilibrium',
    equation: 'N₂O₄(g, colorless) ⇌ 2 NO₂(g, brown)',
    deltaHKj: +57.2,
    deltaNg: +1,
    kc298: 0.45,
    reactantColor: '#CBD5E1',
    productColor: '#B45309',
    note: 'Endothermic dissociation (ΔH > 0, Δn_g = +1): heating deepens reddish-brown NO₂ color; compression shifts toward colorless N₂O₄.',
  },
  {
    id: 'pcl5',
    name: 'PCl₅ Thermal Dissociation',
    equation: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)',
    deltaHKj: +87.9,
    deltaNg: +1,
    kc298: 0.85,
    reactantColor: '#94A3B8',
    productColor: '#84CC16',
    note: 'Endothermic (ΔH > 0, Δn_g = +1): high temperature increases dissociation α, whereas compressing raises reverse association.',
  },
  {
    id: 'fe_scn',
    name: 'Ferric Thiocyanate Equilibrium',
    equation: 'Fe³⁺(aq) + SCN⁻(aq) ⇌ [Fe(SCN)]²⁺(aq)',
    deltaHKj: -12.0,
    deltaNg: 0,
    kc298: 4.5,
    reactantColor: '#F59E0B',
    productColor: '#991B1B',
    note: 'Pressure has negligible effect on aqueous equilibrium (Δn_g = 0); adding Fe³⁺ or SCN⁻ intensifies deep blood-red complex.',
  },
];

export interface ChemicalEquilibriumOutput {
  system: EquilibriumSystemSpec;
  kcAtT: number;
  reactionQuotientQ: number;
  shiftDirection: 'Forward →' | 'Reverse ←' | 'At Equilibrium ⇌';
  productFraction: number;
  vesselColor: string;
  steps: string[];
  graphs: ChemistryWorkbenchOutput['graphs'];
}

export function evaluateChemicalEquilibrium(params: {
  systemId: 'haber' | 'no2_n2o4' | 'pcl5' | 'fe_scn';
  tempK: number;
  pressureAtm: number;
  stress: 'none' | 'temp_up' | 'temp_down' | 'pressure_up' | 'add_reactant';
}): ChemicalEquilibriumOutput {
  const sys = EQUILIBRIUM_SYSTEMS.find((s) => s.id === params.systemId) || EQUILIBRIUM_SYSTEMS[0];
  const T = Math.max(220, params.tempK);
  const P = Math.max(0.2, params.pressureAtm);

  // Van 't Hoff adjustment: ln(K2/K1) = -(dH/R)*(1/T2 - 1/T1) (scaled smoothly for clarity)
  const vantHoffExp = clamp((-sys.deltaHKj * 1000 / 8.314) * (1 / T - 1 / 298) * 0.12, -3.5, 3.5);
  const kcAtT = Number((sys.kc298 * Math.exp(vantHoffExp)).toFixed(3));

  // Effective Q perturbation due to pressure / stress
  let qFactor = 1.0;
  if (sys.deltaNg !== 0) {
    qFactor *= Math.pow(P / 1.0, sys.deltaNg * 0.4);
  }
  if (params.stress === 'add_reactant') qFactor *= 0.45;
  if (params.stress === 'pressure_up' && sys.deltaNg !== 0) qFactor *= sys.deltaNg < 0 ? 0.55 : 1.75;
  if (params.stress === 'temp_up') qFactor *= sys.deltaHKj > 0 ? 0.65 : 1.45;
  if (params.stress === 'temp_down') qFactor *= sys.deltaHKj > 0 ? 1.45 : 0.65;

  const reactionQuotientQ = Number((sys.kc298 * qFactor).toFixed(3));
  const ratio = reactionQuotientQ / Math.max(0.01, kcAtT);

  const shiftDirection: ChemicalEquilibriumOutput['shiftDirection'] =
    ratio < 0.92 ? 'Forward →' : ratio > 1.08 ? 'Reverse ←' : 'At Equilibrium ⇌';

  const productFraction = clamp(kcAtT / (1 + kcAtT), 0.12, 0.92);
  const vesselColor = productFraction > 0.52 ? sys.productColor : sys.reactantColor;

  const steps = [
    `Van 't Hoff Relation: ΔH = ${sys.deltaHKj > 0 ? '+' : ''}${sys.deltaHKj} kJ/mol → K_c(${T} K) = ${kcAtT}`,
    `Instantaneous Quotient Q = ${reactionQuotientQ} vs K_c = ${kcAtT}`,
    shiftDirection === 'Forward →'
      ? `Since Q < K_c, forward reaction rate dominates until products restore Q = K_c.`
      : shiftDirection === 'Reverse ←'
      ? `Since Q > K_c, reverse reaction rate dominates until reactants restore Q = K_c.`
      : `System is dynamically balanced (r_forward = r_reverse, Q = K_c).`,
  ];

  const qCurve = [], kCurve = [];
  for (let i = 0; i <= 24; i++) {
    const t = i * 0.5;
    const relax = Math.exp(-0.28 * t);
    const qNow = kcAtT + (reactionQuotientQ - kcAtT) * relax;
    qCurve.push({ x: t, y: Number(qNow.toFixed(3)) });
    kCurve.push({ x: t, y: kcAtT });
  }

  return {
    system: sys,
    kcAtT,
    reactionQuotientQ,
    shiftDirection,
    productFraction,
    vesselColor,
    steps,
    graphs: [
      {
        id: 'q_kc',
        title: 'Equilibrium Relaxation Q(t) → K_c',
        xLabel: 't (s)',
        yLabel: 'Q / K_c',
        series: [
          { id: 'q', label: 'Quotient Q(t)', unit: '', color: '#F97316', points: qCurve },
          { id: 'kc', label: 'Target K_c', unit: '', color: '#10B981', points: kCurve },
        ],
      },
    ],
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

