export type SyllabusTag = 'JEE Main' | 'JEE Advanced' | 'Main & Advanced';

export type PhysicsExpCategory =
  | 'Mechanics & Properties of Matter'
  | 'Heat, Sound & Optics'
  | 'Electricity & Electronics';

export type PhysicsExperimentKey =
  | 'vernier'
  | 'screw_gauge'
  | 'pendulum'
  | 'metre_scale'
  | 'youngs_modulus'
  | 'surface_tension'
  | 'viscosity'
  | 'resonance_tube'
  | 'calorimeter'
  | 'metre_bridge'
  | 'galvanometer'
  | 'prism'
  | 'optics_bench'
  | 'ohm'
  | 'pn_diode'
  | 'zener_diode'
  | 'electronic_components'
  | 'travelling_microscope'
  | 'potentiometer';

export interface PhysicsExperimentMeta {
  id: PhysicsExperimentKey;
  number: string;
  title: string;
  shortTitle: string;
  category: PhysicsExpCategory;
  syllabus: SyllabusTag;
  formula: string;
  summary: string;
  jeeTip: string;
}

export const JEE_PHYSICS_EXPERIMENTS: PhysicsExperimentMeta[] = [
  {
    id: 'vernier',
    number: 'P01',
    title: 'Vernier Callipers (Diameter & Depth)',
    shortTitle: 'Vernier Callipers',
    category: 'Mechanics & Properties of Matter',
    syllabus: 'Main & Advanced',
    formula: 'Reading = MSR + (VSR × LC) − Zero Error',
    summary: 'Measure external/internal diameter and depth using main scale and sliding vernier coincidence.',
    jeeTip: 'Always subtract Zero Error with its proper algebraic sign: True = Observed − (±Zero Error).',
  },
  {
    id: 'screw_gauge',
    number: 'P02',
    title: 'Screw Gauge (Wire Diameter / Sheet Thickness)',
    shortTitle: 'Screw Gauge',
    category: 'Mechanics & Properties of Matter',
    syllabus: 'Main & Advanced',
    formula: 'Reading = PSR + (CSR × LC) − Zero Error',
    summary: 'Micrometer screw gauge with 100-division circular scale and backlash/zero error correction.',
    jeeTip: 'When circular scale zero lies ABOVE reference line, zero error is negative; when BELOW, it is positive.',
  },
  {
    id: 'pendulum',
    number: 'P03',
    title: 'Simple Pendulum (Determine g & Energy Dissipation)',
    shortTitle: 'Simple Pendulum',
    category: 'Mechanics & Properties of Matter',
    syllabus: 'Main & Advanced',
    formula: 'T = 2π√(L / g)  ⇒  g = 4π²L / T²',
    summary: 'Oscillating bob with live stopwatch, L–T² analysis, and gravitational acceleration measurement.',
    jeeTip: 'Error in g: Δg/g = ΔL/L + 2(ΔT/T). Use L up to center of bob (L = l_string + r_bob).',
  },
  {
    id: 'metre_scale',
    number: 'P04',
    title: 'Metre Scale (Mass by Principle of Moments)',
    shortTitle: 'Metre Scale',
    category: 'Mechanics & Properties of Matter',
    syllabus: 'JEE Main',
    formula: 'm₁ · d₁ = m₂ · d₂ (about knife-edge fulcrum)',
    summary: 'Determine unknown mass by balancing clockwise and anticlockwise torques about the fulcrum.',
    jeeTip: 'If the metre rule itself is uniform and pivoted away from 50 cm, include its own weight torque at 50 cm!',
  },
  {
    id: 'youngs_modulus',
    number: 'P05',
    title: "Young's Modulus of Elasticity (Searle's Method)",
    shortTitle: "Young's Modulus",
    category: 'Mechanics & Properties of Matter',
    syllabus: 'Main & Advanced',
    formula: 'Y = (M · g · L) / (π · r² · Δl)',
    summary: 'Measure wire elongation Δl under slotted weights and inspect the linear Stress–Strain curve.',
    jeeTip: 'Diameter d enters as d², so wire radius error Δr/r contributes 2× to percentage error in Y.',
  },
  {
    id: 'surface_tension',
    number: 'P06',
    title: 'Surface Tension (Capillary Rise & Detergent)',
    shortTitle: 'Surface Tension',
    category: 'Mechanics & Properties of Matter',
    syllabus: 'Main & Advanced',
    formula: 'T = (r · h · ρ · g) / (2 · cos θ)',
    summary: 'Observe meniscus rise in narrow capillaries and how surfactant/detergent lowers surface tension.',
    jeeTip: 'For a capillary of insufficient length (L < h), water does NOT overflow; meniscus flattens to R′ = hR / L.',
  },
  {
    id: 'viscosity',
    number: 'P07',
    title: 'Viscosity (Stokes Terminal Velocity)',
    shortTitle: 'Viscosity',
    category: 'Mechanics & Properties of Matter',
    syllabus: 'Main & Advanced',
    formula: 'η = 2 r² (ρ_s − ρ_l) g / (9 v_t)',
    summary: 'Drop a metallic sphere through viscous fluid and measure terminal velocity v_t.',
    jeeTip: 'Terminal velocity v_t ∝ r²: doubling sphere radius makes terminal velocity 4× faster.',
  },
  {
    id: 'resonance_tube',
    number: 'P08',
    title: 'Resonance Tube (Speed of Sound in Air)',
    shortTitle: 'Resonance Tube',
    category: 'Heat, Sound & Optics',
    syllabus: 'Main & Advanced',
    formula: 'v = 2 f (l₂ − l₁) ,   e = (l₂ − 3 l₁) / 2',
    summary: 'Find 1st and 2nd resonance air column lengths with tuning fork to eliminate end correction.',
    jeeTip: 'Subtracting l₁ from l₂ cancels end correction e = 0.6r cleanly without needing tube radius.',
  },
  {
    id: 'calorimeter',
    number: 'P09',
    title: 'Calorimetry (Specific Heat by Method of Mixtures)',
    shortTitle: 'Calorimetry',
    category: 'Heat, Sound & Optics',
    syllabus: 'Main & Advanced',
    formula: 'm_s c_s (T_s − T_f) = (m_w c_w + W)(T_f − T₀)',
    summary: 'Drop a heated solid into water inside a copper calorimeter to determine specific heat c_s.',
    jeeTip: 'Never forget water equivalent W = m_cal · c_cal of the calorimeter and stirrer in JEE problems.',
  },
  {
    id: 'metre_bridge',
    number: 'P10',
    title: 'Metre Bridge (Unknown Resistance & Specific Resistance)',
    shortTitle: 'Metre Bridge',
    category: 'Electricity & Electronics',
    syllabus: 'Main & Advanced',
    formula: 'X = R · (100 − l) / l   |   ρ = X · π r² / L',
    summary: 'Slide the jockey along the 100 cm wire to achieve exact galvanometer null deflection.',
    jeeTip: 'Keep null point l near 40–60 cm to minimize percentage error; swap R and X to cancel end errors.',
  },
  {
    id: 'galvanometer',
    number: 'P11',
    title: 'Galvanometer (Resistance & Figure of Merit)',
    shortTitle: 'Galvanometer',
    category: 'Electricity & Electronics',
    syllabus: 'Main & Advanced',
    formula: 'G = (R · S) / (R − S) ≈ S   |   k = E / ((R + G) θ)',
    summary: 'Determine coil resistance G and current per division k using series high resistance R and shunt S.',
    jeeTip: 'Only valid when R >> G so closing shunt S barely changes total circuit current drawn from battery E.',
  },
  {
    id: 'prism',
    number: 'P12',
    title: 'Prism (Angle of Minimum Deviation i–δ Curve)',
    shortTitle: 'Prism',
    category: 'Heat, Sound & Optics',
    syllabus: 'Main & Advanced',
    formula: 'μ = sin((A + δ_m) / 2) / sin(A / 2)',
    summary: 'Trace ray refraction through a 60° prism, vary incidence angle i, and locate δ_min where i = e.',
    jeeTip: 'At minimum deviation δ = δ_m: i = e, r₁ = r₂ = A/2, and the internal ray is parallel to the prism base.',
  },
  {
    id: 'optics_bench',
    number: 'P13',
    title: 'Convex Lens and Mirrors (Focal Length u–v Bench)',
    shortTitle: 'Convex Lens & Mirrors',
    category: 'Heat, Sound & Optics',
    syllabus: 'Main & Advanced',
    formula: 'Mirror: 1/v + 1/u = 1/f   |   Lens: 1/v − 1/u = 1/f',
    summary: 'Interactive u–v optical bench with live ray tracing for Convex Lens, Concave Mirror, and Concave Lens.',
    jeeTip: 'In the displacement method for convex lens, f = (D² − d²) / (4D) where D > 4f.',
  },
  {
    id: 'ohm',
    number: 'P14',
    title: "Ohm's Law & Resistivity (V–I Graph)",
    shortTitle: "Ohm's Law",
    category: 'Electricity & Electronics',
    syllabus: 'Main & Advanced',
    formula: 'V = I · R   |   P = I² R',
    summary: 'Vary EMF and rheostat resistance to measure current, load voltage, and verify slope R.',
    jeeTip: 'Ideal Ammeter has R_A → 0 (in series); ideal Voltmeter has R_V → ∞ (in parallel).',
  },
  {
    id: 'pn_diode',
    number: 'P15',
    title: 'P–N Junction Diode (Forward & Reverse I–V Characteristics)',
    shortTitle: 'P-N Junction Diode',
    category: 'Electricity & Electronics',
    syllabus: 'Main & Advanced',
    formula: 'I = I₀ (exp(eV / ηkT) − 1)',
    summary: 'Sweep bias voltage across Silicon/Germanium diodes and observe knee voltage & dynamic resistance.',
    jeeTip: 'Si knee voltage ≈ 0.7 V, Ge knee voltage ≈ 0.3 V. Dynamic resistance r_d = ΔV / ΔI drops sharply past knee.',
  },
  {
    id: 'zener_diode',
    number: 'P16',
    title: 'Zener Diode (Breakdown & Voltage Regulator)',
    shortTitle: 'Zener Diode',
    category: 'Electricity & Electronics',
    syllabus: 'Main & Advanced',
    formula: 'V_out = V_Z (regulated)   |   I_S = I_Z + I_L',
    summary: 'Test reverse breakdown regulation under changing supply V_in, series R_S, and load R_L.',
    jeeTip: 'Zener only regulates when V_thevenin = V_in · R_L / (R_S + R_L) ≥ V_Z; otherwise it stays in cutoff!',
  },
  {
    id: 'electronic_components',
    number: 'P17',
    title: 'Electronic Components Identification & Multimeter Test',
    shortTitle: 'Electronic Components',
    category: 'Electricity & Electronics',
    syllabus: 'JEE Main',
    formula: 'R = (10a + b) × 10ᶜ Ω ± tol   |   Diode: Forward only',
    summary: 'Identify Diode, LED, Transistor (NPN/PNP), IC, Resistor, and Capacitor using multimeter probes & color bands.',
    jeeTip: 'Capacitor blocks steady DC (shows brief charging kick then ∞ Ω); Diode conducts in one polarity (~0.6 V); LED glows when forward biased.',
  },
  {
    id: 'travelling_microscope',
    number: 'P18',
    title: 'Refractive Index of Glass Slab (Travelling Microscope)',
    shortTitle: 'Travelling Microscope',
    category: 'Heat, Sound & Optics',
    syllabus: 'Main & Advanced',
    formula: 'μ = Real Depth / Apparent Depth = (R₃ − R₁) / (R₃ − R₂)',
    summary: 'Measure vertical shift of ink mark through a glass slab using 3 microscope focus readings.',
    jeeTip: 'Normal shift Δt = t(1 − 1/μ). Lycopodium powder on top gives R₃; ink mark without/with slab gives R₁, R₂.',
  },
  {
    id: 'potentiometer',
    number: 'P19',
    title: 'Potentiometer (EMF Comparison & Internal Resistance)',
    shortTitle: 'Potentiometer',
    category: 'Electricity & Electronics',
    syllabus: 'Main & Advanced',
    formula: 'E₁ / E₂ = l₁ / l₂   |   r = R (l₁ / l₂ − 1)',
    summary: 'Compare cell EMFs and measure internal resistance r using shunt resistance R and key K₂.',
    jeeTip: 'Driver cell EMF must ALWAYS exceed test cell EMF, otherwise no null point exists on the wire.',
  },
];

// ===========================================================================
// CHEMISTRY SYLLABUS DEFINITIONS (Titration, Salt Analysis, Organic, Physical)
// ===========================================================================

export type ChemistryCategory =
  | 'salt_analysis'
  | 'titration'
  | 'preparations'
  | 'organic'
  | 'other_chem'
  | 'jee_adv_visual';

export interface TitrationExperiment {
  id: string;
  expNo: string;
  title: string;
  titrantName: string;
  analyteName: string;
  indicatorName: string;
  titrantMolarity: number; // M
  analyteVolumeMl: number; // pipetted mL
  trueAnalyteMolarity: number; // M
  moleRatioTitrantOverAnalyte: number; // n_titrant / n_analyte
  needsHeating: boolean;
  colorBefore: string;
  colorAtEndpoint: string;
  colorOverTitrated: string;
  endpointLabel: string;
  equation: string;
  jeeTrap: string;
}

export const JEE_TITRATIONS: TitrationExperiment[] = [
  {
    id: 'oxalic_naoh',
    expNo: '#19A',
    title: 'Acid–Base Titration: Oxalic Acid vs NaOH',
    titrantName: 'NaOH (Burette)',
    analyteName: 'Oxalic Acid (H₂C₂O₄ · 2H₂O, 20 mL)',
    indicatorName: 'Phenolphthalein (pH 8.2–10.0)',
    titrantMolarity: 0.1,
    analyteVolumeMl: 20,
    trueAnalyteMolarity: 0.05,
    moleRatioTitrantOverAnalyte: 2,
    needsHeating: false,
    colorBefore: '#F8FAFC',
    colorAtEndpoint: '#FBCFE8',
    colorOverTitrated: '#EC4899',
    endpointLabel: 'Colorless → Permanent Faint Pink',
    equation: 'H₂C₂O₄ + 2 NaOH → Na₂C₂O₄ + 2 H₂O',
    jeeTrap: 'Oxalic acid has n-factor = 2! Always use N₁V₁ = N₂V₂ (2 × M_acid × V_acid = 1 × M_NaOH × V_NaOH).',
  },
  {
    id: 'na2co3_hcl',
    expNo: '#19B',
    title: 'Acid–Base Titration: Na₂CO₃ vs HCl (Methyl Orange)',
    titrantName: 'HCl (Burette)',
    analyteName: 'Na₂CO₃ Solution (20 mL)',
    indicatorName: 'Methyl Orange (pH 3.1–4.4)',
    titrantMolarity: 0.1,
    analyteVolumeMl: 20,
    trueAnalyteMolarity: 0.06,
    moleRatioTitrantOverAnalyte: 2,
    needsHeating: false,
    colorBefore: '#FDE047',
    colorAtEndpoint: '#FB923C',
    colorOverTitrated: '#EF4444',
    endpointLabel: 'Golden Yellow → Orange-Pink',
    equation: 'Na₂CO₃ + 2 HCl → 2 NaCl + H₂O + CO₂↑',
    jeeTrap: 'Phenolphthalein stops at 50% neutralization (NaHCO₃); Methyl Orange captures 100% neutralization (CO₂)!',
  },
  {
    id: 'kmno4_oxalic',
    expNo: '#20',
    title: 'Oxalic Acid vs KMnO₄ Titration (Hot Redox)',
    titrantName: 'KMnO₄ (Burette · Self-Indicator)',
    analyteName: 'Oxalic Acid + dil. H₂SO₄ (20 mL)',
    indicatorName: 'Self-Indicator (MnO₄⁻)',
    titrantMolarity: 0.02,
    analyteVolumeMl: 20,
    trueAnalyteMolarity: 0.05,
    moleRatioTitrantOverAnalyte: 0.4,
    needsHeating: true,
    colorBefore: '#F8FAFC',
    colorAtEndpoint: '#F5D0FE',
    colorOverTitrated: '#A855F7',
    endpointLabel: 'Colorless → Permanent Pale Pink (at 60 °C)',
    equation: '2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —(60 °C)→ 2 Mn²⁺ + 10 CO₂↑ + 8 H₂O',
    jeeTrap: 'Heat to 60–70 °C because reaction is slow initially until Mn²⁺ forms and acts as an AUTOCATALYST. Never use HCl (Cl⁻ gets oxidized to Cl₂)!',
  },
  {
    id: 'kmno4_fas',
    expNo: '#21',
    title: "Mohr's Salt vs KMnO₄ Titration (Cold Redox)",
    titrantName: 'KMnO₄ (Burette · Self-Indicator)',
    analyteName: "Mohr's Salt FeSO₄·(NH₄)₂SO₄·6H₂O (20 mL)",
    indicatorName: 'Self-Indicator (MnO₄⁻)',
    titrantMolarity: 0.02,
    analyteVolumeMl: 20,
    trueAnalyteMolarity: 0.1,
    moleRatioTitrantOverAnalyte: 0.2,
    needsHeating: false,
    colorBefore: '#DCFCE7',
    colorAtEndpoint: '#F5D0FE',
    colorOverTitrated: '#9333EA',
    endpointLabel: 'Pale Green → Permanent Faint Pink (Cold)',
    equation: 'MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O',
    jeeTrap: 'Do NOT heat Mohr’s salt! Heating oxidizes Fe²⁺ prematurely to Fe³⁺ via dissolved oxygen.',
  },
];

export interface SaltIonTest {
  id: string;
  expNo: string;
  ion: string;
  type: 'Anion' | 'Cation';
  group: string;
  reagent: string;
  observation: string;
  equation: string;
  visualColor: string;
  precipitateColor?: string;
  gasLabel?: string;
  flameColor?: string;
  jeeNote: string;
}

export const JEE_SALT_IONS: SaltIonTest[] = [
  // CATIONS (A: #1–#10 + F: #42–#45)
  {
    id: 'pb2',
    expNo: '#01',
    ion: 'Detection of Lead Ion (Pb²⁺)',
    type: 'Cation',
    group: 'Group I (dil. HCl) & Group II',
    reagent: 'dil. HCl → hot water + KI / K₂CrO₄',
    observation: 'White PbCl₂ dissolves on boiling; cooling with KI precipitates golden-yellow PbI₂ spangles; yellow PbCrO₄ with K₂CrO₄.',
    equation: 'Pb²⁺ + 2 Cl⁻ → PbCl₂↓ (sol. in hot H₂O) ;  Pb²⁺ + 2 I⁻ → PbI₂↓ (golden)',
    visualColor: '#FEF08A',
    precipitateColor: '#FACC15',
    jeeNote: 'Pb²⁺ precipitates partially in Group I as PbCl₂ and completely in Group II as black PbS.',
  },
  {
    id: 'cu2',
    expNo: '#02',
    ion: 'Detection of Copper Ion (Cu²⁺)',
    type: 'Cation',
    group: 'Group II (H₂S / dil. HCl)',
    reagent: 'H₂S / dil. HCl → NH₄OH excess / K₄[Fe(CN)₆]',
    observation: 'Black CuS dissolves in HNO₃; excess NH₃ forms deep royal-blue [Cu(NH₃)₄]²⁺; chocolate-brown ppt with K₄[Fe(CN)₆].',
    equation: 'Cu²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (deep blue) ;  2 Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆]↓',
    visualColor: '#1D4ED8',
    precipitateColor: '#78350F',
    jeeNote: 'CuS dissolves in KCN to form colourless [Cu(CN)₄]³⁻ (used to separate Cu²⁺ from Cd²⁺ in Group II).',
  },
  {
    id: 'al3',
    expNo: '#03',
    ion: 'Detection of Aluminium Ion (Al³⁺)',
    type: 'Cation',
    group: 'Group III (NH₄Cl + NH₄OH)',
    reagent: 'NH₄Cl + NH₄OH → NaOH excess / Aluminon lake test',
    observation: 'Gelatinous white Al(OH)₃ precipitate; dissolves in excess NaOH as Na[Al(OH)₄] and reappears on boiling with NH₄Cl.',
    equation: 'Al³⁺ + 3 OH⁻ → Al(OH)₃↓ (white) —(OH⁻)→ [Al(OH)₄]⁻ (soluble)',
    visualColor: '#F1F5F9',
    precipitateColor: '#FFFFFF',
    jeeNote: 'Unlike Fe(OH)₃, amphoteric Al(OH)₃ dissolves in excess NaOH; NH₄OH prevents redissolving.',
  },
  {
    id: 'fe3',
    expNo: '#04',
    ion: 'Detection of Iron Ion (Fe³⁺)',
    type: 'Cation',
    group: 'Group III (NH₄Cl + NH₄OH)',
    reagent: 'NH₄Cl + NH₄OH → K₄[Fe(CN)₆] / KSCN',
    observation: 'Reddish-brown Fe(OH)₃ ppt; intense Prussian Blue Fe₄[Fe(CN)₆]₃ with ferrocyanide; blood-red [Fe(SCN)]²⁺ with KSCN.',
    equation: '4 Fe³⁺ + 3 [Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃ (Prussian Blue)',
    visualColor: '#1E3A8A',
    precipitateColor: '#1D4ED8',
    jeeNote: 'NH₄Cl suppresses [OH⁻] by common-ion effect so ONLY low-Ksp Group III hydroxides precipitate (prevents Mg(OH)₂).',
  },
  {
    id: 'zn2',
    expNo: '#05',
    ion: 'Detection of Zinc Ion (Zn²⁺)',
    type: 'Cation',
    group: 'Group IV (H₂S in NH₄OH)',
    reagent: 'H₂S in NH₄OH → NaOH excess / K₄[Fe(CN)₆]',
    observation: 'Dirty-white ZnS ppt soluble in HCl; white Zn(OH)₂ dissolves in excess NaOH as [Zn(OH)₄]²⁻; bluish-white ppt with K₄[Fe(CN)₆].',
    equation: 'Zn²⁺ + S²⁻ → ZnS↓ (dirty white) ;  Zn(OH)₂ + 2 OH⁻ → [Zn(OH)₄]²⁻',
    visualColor: '#E2E8F0',
    precipitateColor: '#CBD5E1',
    jeeNote: 'Zn²⁺ is amphoteric and forms a colourless soluble tetraammine complex [Zn(NH₃)₄]²⁺ in excess NH₃.',
  },
  {
    id: 'ni2',
    expNo: '#06',
    ion: 'Detection of Nickel Ion (Ni²⁺)',
    type: 'Cation',
    group: 'Group IV (H₂S in NH₄OH)',
    reagent: 'H₂S in NH₄OH → Dimethylglyoxime (DMG) + NH₄OH',
    observation: 'Black NiS (insoluble in cold dil. HCl); bright rosy/cherry-red [Ni(DMG)₂] precipitate in ammoniacal medium.',
    equation: 'Ni²⁺ + 2 DMG⁻ → [Ni(DMG)₂]↓ (scarlet-red square planar complex)',
    visualColor: '#FCE7F3',
    precipitateColor: '#E11D48',
    jeeNote: '[Ni(DMG)₂] stability comes from two symmetrical intramolecular O–H···O hydrogen bonds!',
  },
  {
    id: 'ca2',
    expNo: '#07',
    ion: 'Detection of Calcium Ion (Ca²⁺)',
    type: 'Cation',
    group: 'Group V ((NH₄)₂CO₃)',
    reagent: '(NH₄)₂C₂O₄ (Ammonium Oxalate) + Flame Test',
    observation: 'White crystalline CaC₂O₄ precipitate (insoluble in acetic acid); imparts a characteristic Brick-Red Bunsen flame.',
    equation: 'Ca²⁺ + C₂O₄²⁻ → CaC₂O₄↓ (white)  |  Flame: Brick Red (622 nm)',
    visualColor: '#FEF2F2',
    precipitateColor: '#FFFFFF',
    flameColor: '#EF4444',
    jeeNote: 'Must remove Ba²⁺ (K₂CrO₄) and Sr²⁺ ((NH₄)₂SO₄) first, otherwise they also precipitate with oxalate!',
  },
  {
    id: 'ba2',
    expNo: '#08',
    ion: 'Detection of Barium Ion (Ba²⁺)',
    type: 'Cation',
    group: 'Group V ((NH₄)₂CO₃)',
    reagent: 'K₂CrO₄ in CH₃COOH + Flame Test',
    observation: 'Yellow BaCrO₄ precipitate insoluble in acetic acid (soluble in HCl); Apple-Green Bunsen flame.',
    equation: 'Ba²⁺ + CrO₄²⁻ → BaCrO₄↓ (yellow)  |  Flame: Apple Green (524 nm)',
    visualColor: '#ECFDF5',
    precipitateColor: '#FACC15',
    flameColor: '#22C55E',
    jeeNote: 'K₂CrO₄ precipitates Ba²⁺ selectively in acetic acid buffer because Ksp(BaCrO₄) << Ksp(SrCrO₄, CaCrO₄).',
  },
  {
    id: 'mg2',
    expNo: '#09',
    ion: 'Detection of Magnesium Ion (Mg²⁺)',
    type: 'Cation',
    group: 'Group VI (Na₂HPO₄)',
    reagent: 'NH₄Cl + NH₄OH + Na₂HPO₄',
    observation: 'Crystalline white precipitate of magnesium ammonium phosphate formed on scratching inner wall of test tube.',
    equation: 'Mg²⁺ + NH₄⁺ + HPO₄²⁻ + OH⁻ → Mg(NH₄)PO₄↓ (white) + H₂O',
    visualColor: '#F8FAFC',
    precipitateColor: '#FFFFFF',
    jeeNote: 'Mg²⁺ gives NO characteristic Bunsen flame color because its ionization energy is too high for thermal excitation.',
  },
  {
    id: 'nh4',
    expNo: '#10',
    ion: 'Detection of Ammonium Ion (NH₄⁺)',
    type: 'Cation',
    group: 'Group 0',
    reagent: "NaOH (warm) + Nessler's Reagent (K₂[HgI₄] / KOH)",
    observation: 'Pungent NH₃ gas gives dense white NH₄Cl fumes with HCl glass rod; Nessler reagent turns reddish-brown ppt.',
    equation: '2 K₂[HgI₄] + NH₃ + 3 KOH → H₂N-HgO-HgI↓ (brown) + 7 KI + 2 H₂O',
    visualColor: '#9A3412',
    precipitateColor: '#7C2D12',
    gasLabel: 'NH₃↑',
    jeeNote: "Nessler's brown precipitate is the iodide of Millon's base (H₂N·HgO·HgI).",
  },
  // ANIONS (A: #11–#18)
  {
    id: 'co3',
    expNo: '#11',
    ion: 'Detection of Carbonate Ion (CO₃²⁻)',
    type: 'Anion',
    group: 'Group I (dil. H₂SO₄)',
    reagent: 'dil. H₂SO₄ → Lime Water / cold MgSO₄',
    observation: 'Brisk effervescence of CO₂ turns lime water milky; white MgCO₃ ppt even in COLD with MgSO₄.',
    equation: 'CO₃²⁻ + 2 H⁺ → CO₂↑ + H₂O ;  Mg²⁺ + CO₃²⁻ → MgCO₃↓ (white)',
    visualColor: '#F8FAFC',
    precipitateColor: '#FFFFFF',
    gasLabel: 'CO₂↑ brisk fizz',
    jeeNote: 'Cold MgSO₄ gives a white ppt ONLY with CO₃²⁻ (HCO₃⁻ needs boiling to precipitate MgCO₃)!',
  },
  {
    id: 's2',
    expNo: '#12',
    ion: 'Detection of Sulphide Ion (S²⁻)',
    type: 'Anion',
    group: 'Group I (dil. H₂SO₄)',
    reagent: 'dil. H₂SO₄ + Lead Acetate paper / Na-nitroprusside',
    observation: 'Rotten-egg H₂S smell turns lead acetate paper silvery black; intense violet color with sodium nitroprusside.',
    equation: 'S²⁻ + 2 H⁺ → H₂S↑ ;  Na₂[Fe(CN)₅NO] + S²⁻ → Na₄[Fe(CN)₅NOS] (violet)',
    visualColor: '#A855F7',
    precipitateColor: '#1E293B',
    gasLabel: 'H₂S↑',
    jeeNote: 'Nitroprusside purple [Fe(CN)₅NOS]⁴⁻ requires alkaline S²⁻ ions, not acidic free H₂S gas.',
  },
  {
    id: 'so4',
    expNo: '#13',
    ion: 'Detection of Sulphate Ion (SO₄²⁻)',
    type: 'Anion',
    group: 'Group III (Independent)',
    reagent: 'BaCl₂ solution + conc. HCl',
    observation: 'Heavy white crystalline precipitate of BaSO₄, completely insoluble in conc. HCl or conc. HNO₃.',
    equation: 'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)↓ (white)',
    visualColor: '#F8FAFC',
    precipitateColor: '#FFFFFF',
    jeeNote: 'Only BaSO₄ stays undissolved in mineral acids (BaCO₃ and BaSO₃ dissolve with CO₂/SO₂ evolution).',
  },
  {
    id: 'no3',
    expNo: '#14',
    ion: 'Detection of Nitrate Ion (NO₃⁻)',
    type: 'Anion',
    group: 'Group II (conc. H₂SO₄)',
    reagent: 'Freshly prepared FeSO₄ + conc. H₂SO₄ (Brown Ring)',
    observation: 'Sharp dark brown ring forms at the junction between aqueous layer and dense conc. H₂SO₄ below.',
    equation: '[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (brown ring) + H₂O',
    visualColor: '#78350F',
    jeeNote: 'In [Fe(H₂O)₅NO]²⁺, Fe is +1 and NO is +1 (NO⁺), giving 3 unpaired electrons (μ ≈ 3.87 BM).',
  },
  {
    id: 'no2',
    expNo: '#15',
    ion: 'Detection of Nitrite Ion (NO₂⁻)',
    type: 'Anion',
    group: 'Group I (dil. H₂SO₄)',
    reagent: 'dil. H₂SO₄ / Starch–KI paper / Griess–Ilosvay',
    observation: 'Reddish-brown NO₂ fumes even with DILUTE H₂SO₄; turns starch–KI paper deep blue-black.',
    equation: '2 NO₂⁻ + 2 H⁺ → NO↑ + NO₂↑ (brown) + H₂O',
    visualColor: '#FDBA74',
    gasLabel: 'NO₂↑ brown',
    jeeNote: 'NO₂⁻ liberates brown gas with DILUTE acid; NO₃⁻ requires CONC. H₂SO₄ + Cu turnings.',
  },
  {
    id: 'cl',
    expNo: '#16',
    ion: 'Detection of Chloride Ion (Cl⁻)',
    type: 'Anion',
    group: 'Group II (conc. H₂SO₄)',
    reagent: 'K₂Cr₂O₇ + conc. H₂SO₄ (Chromyl Chloride) / AgNO₃',
    observation: 'Deep red CrO₂Cl₂ vapours → yellow Na₂CrO₄ in NaOH; AgNO₃ gives curdy white AgCl soluble in dil. NH₄OH.',
    equation: '4 NaCl + K₂Cr₂O₇ + 6 H₂SO₄ → 2 CrO₂Cl₂↑ (red) + 2 KHSO₄ + 4 NaHSO₄ + 3 H₂O',
    visualColor: '#EF4444',
    precipitateColor: '#FFFFFF',
    gasLabel: 'CrO₂Cl₂↑',
    jeeNote: 'Covalent chlorides (HgCl₂, AgCl, PbCl₂, SnCl₄) do NOT give the Chromyl Chloride test!',
  },
  {
    id: 'br',
    expNo: '#17',
    ion: 'Detection of Bromide Ion (Br⁻)',
    type: 'Anion',
    group: 'Group II (conc. H₂SO₄)',
    reagent: 'Cl₂ water + CHCl₃ layer / AgNO₃ + conc. NH₄OH',
    observation: 'Red-brown Br₂ vapours with conc. H₂SO₄; organic CHCl₃ layer turns Orange-Brown; pale yellow AgBr sparingly soluble in NH₄OH.',
    equation: '2 Br⁻ + Cl₂ → Br₂ (orange in CHCl₃) + 2 Cl⁻  |  Ag⁺ + Br⁻ → AgBr↓',
    visualColor: '#EA580C',
    precipitateColor: '#FEF08A',
    gasLabel: 'Br₂↑ brown',
    jeeNote: 'Unlike NO₂⁻ brown vapours, Br₂ colours CHCl₃ orange-brown and does NOT turn FeSO₄ dark brown.',
  },
  {
    id: 'i',
    expNo: '#18',
    ion: 'Detection of Iodide Ion (I⁻)',
    type: 'Anion',
    group: 'Group II (conc. H₂SO₄)',
    reagent: 'Cl₂ water + CHCl₃ layer / AgNO₃ + NH₄OH',
    observation: 'Violet I₂ vapours on warming with conc. H₂SO₄; CHCl₃ layer turns Violet; bright yellow AgI INSOLUBLE in NH₄OH.',
    equation: '2 I⁻ + Cl₂ → I₂ (violet in CHCl₃) + 2 Cl⁻  |  Ag⁺ + I⁻ → AgI↓',
    visualColor: '#7C3AED',
    precipitateColor: '#FACC15',
    gasLabel: 'I₂↑ violet',
    jeeNote: 'AgX solubility in NH₄OH: AgCl (dil. NH₃) > AgBr (conc. NH₃) > AgI (completely insoluble).',
  },
  // JEE ADVANCED EXTRA QUALITATIVE IONS (F: #42–#46)
  {
    id: 'ag',
    expNo: '#42',
    ion: 'Detection of Silver Ion (Ag⁺)',
    type: 'Cation',
    group: 'Group I (dil. HCl) · JEE Adv',
    reagent: 'dil. HCl → dil. NH₄OH → dil. HNO₃ / K₂CrO₄',
    observation: 'Curdy white AgCl ppt completely soluble in dil. NH₄OH as [Ag(NH₃)₂]⁺; brick-red Ag₂CrO₄ ppt with K₂CrO₄.',
    equation: 'Ag⁺ + Cl⁻ → AgCl↓ —(2 NH₃)→ [Ag(NH₃)₂]⁺ + Cl⁻ (soluble)',
    visualColor: '#F8FAFC',
    precipitateColor: '#FFFFFF',
    jeeNote: 'Acidifying [Ag(NH₃)₂]⁺ with dil. HNO₃ immediately re-precipitates curdy white AgCl.',
  },
  {
    id: 'hg2',
    expNo: '#43',
    ion: 'Detection of Mercury Ion (Hg²⁺)',
    type: 'Cation',
    group: 'Group II (H₂S in dil. HCl) · JEE Adv',
    reagent: 'H₂S / Aqua Regia → SnCl₂ / KI',
    observation: 'Black HgS insoluble even in boiling HNO₃; with SnCl₂ gives silky white Hg₂Cl₂ turning grey Hg; scarlet HgI₂ with KI.',
    equation: '2 HgCl₂ + SnCl₂ → Hg₂Cl₂↓ (white) + SnCl₄ —(SnCl₂)→ 2 Hg↓ (grey)',
    visualColor: '#DC2626',
    precipitateColor: '#EF4444',
    jeeNote: 'Scarlet-red HgI₂ dissolves in excess KI to form colourless Nessler’s ion [HgI₄]²⁻!',
  },
  {
    id: 'cr3',
    expNo: '#44',
    ion: 'Detection of Chromium Ion (Cr³⁺)',
    type: 'Cation',
    group: 'Group III (NH₄Cl + NH₄OH) · JEE Adv',
    reagent: 'NH₄Cl + NH₄OH → NaOH + H₂O₂ (or Na₂O₂) → CH₃COOH + Pb(OAc)₂',
    observation: 'Grey-green Cr(OH)₃ dissolves in alkaline H₂O₂ to bright yellow chromate CrO₄²⁻; yellow PbCrO₄ with lead acetate.',
    equation: '2 Cr(OH)₃ + 4 OH⁻ + 3 H₂O₂ → 2 CrO₄²⁻ (yellow) + 8 H₂O',
    visualColor: '#FACC15',
    precipitateColor: '#16A34A',
    jeeNote: 'CrO₄²⁻ + H₂O₂ in acidic ether forms deep blue CrO₅ (butterfly peroxide, Cr in +6 oxidation state)!',
  },
  {
    id: 'mn2',
    expNo: '#45',
    ion: 'Detection of Manganese Ion (Mn²⁺)',
    type: 'Cation',
    group: 'Group IV (H₂S in NH₄OH) · JEE Adv',
    reagent: 'H₂S in NH₄OH → PbO₂ + conc. HNO₃ (boil)',
    observation: 'Buff/flesh-colored MnS ppt; oxidizing with PbO₂ + conc. HNO₃ yields intense pink/purple permanganate MnO₄⁻.',
    equation: '2 Mn²⁺ + 5 PbO₂ + 4 H⁺ → 2 MnO₄⁻ (purple) + 5 Pb²⁺ + 2 H₂O',
    visualColor: '#A855F7',
    precipitateColor: '#FDBA74',
    jeeNote: 'Do NOT use HCl during PbO₂ oxidation because Cl⁻ interferes and reduces MnO₄⁻!',
  },
  {
    id: 'hco3',
    expNo: '#46',
    ion: 'Detection of Bicarbonate Ion (HCO₃⁻)',
    type: 'Anion',
    group: 'Group I Variant · JEE Adv',
    reagent: 'dil. H₂SO₄ / Cold MgSO₄ → Heat (Δ)',
    observation: 'Effervescence of CO₂ with dil. acid, NO precipitate with cold MgSO₄, white MgCO₃ ppt ONLY on boiling.',
    equation: 'Mg²⁺ + 2 HCO₃⁻ —(cold)→ No ppt —(Δ)→ MgCO₃↓ + H₂O + CO₂↑',
    visualColor: '#E2E8F0',
    precipitateColor: '#FFFFFF',
    gasLabel: 'CO₂↑ on Δ',
    jeeNote: 'Cold MgSO₄ is the standard JEE separator between CO₃²⁻ (white ppt cold) and HCO₃⁻ (ppt only on boiling).',
  },
];

export interface CompoundPreparationDef {
  id: string;
  expNo: string;
  title: string;
  formula: string;
  reactants: string;
  conditions: string;
  crystalColor: string;
  crystalShape: string;
  equation: string;
  steps: string[];
  jeeNote: string;
}

export const JEE_PREPARATIONS: CompoundPreparationDef[] = [
  {
    id: 'prep_mohr',
    expNo: '#22',
    title: "Preparation of Mohr's Salt",
    formula: 'FeSO₄·(NH₄)₂SO₄·6H₂O',
    reactants: 'Equimolar FeSO₄·7H₂O (7.0 g) + (NH₄)₂SO₄ (3.3 g) + dil. H₂SO₄',
    conditions: 'Dissolve in minimal hot water + 2 mL dil. H₂SO₄, concentrate to crystallization point, cool slowly.',
    crystalColor: '#86EFAC',
    crystalShape: 'Pale-Green Monoclinic Crystals',
    equation: 'FeSO₄·7H₂O + (NH₄)₂SO₄ —(dil. H₂SO₄)→ FeSO₄·(NH₄)₂SO₄·6H₂O↓ + H₂O',
    steps: [
      'Weigh equimolar FeSO₄·7H₂O and (NH₄)₂SO₄; add 2 mL dil. H₂SO₄ to suppress Fe²⁺ hydrolysis.',
      'Dissolve in minimal hot distilled water and filter out any insoluble ferric basic salt.',
      'Heat gently up to crystallization point (glass-rod crust test) — do NOT boil to dryness.',
      'Cool undisturbed to harvest pale-green monoclinic crystals; wash with cold water/alcohol.',
    ],
    jeeNote: "dil. H₂SO₄ is mandatory to prevent Fe²⁺ hydrolysis and aerial oxidation to Fe³⁺.",
  },
  {
    id: 'prep_alum',
    expNo: '#23',
    title: 'Preparation of Potash Alum',
    formula: 'K₂SO₄·Al₂(SO₄)₃·24H₂O',
    reactants: 'K₂SO₄ (2.5 g) + Al₂(SO₄)₃·18H₂O (9.6 g) + dil. H₂SO₄',
    conditions: 'Dissolve separately, add dil. H₂SO₄ to Al₂(SO₄)₃ to prevent Al³⁺ hydrolysis, concentrate & cool.',
    crystalColor: '#E2E8F0',
    crystalShape: 'Colorless Octahedral Crystals',
    equation: 'K₂SO₄ + Al₂(SO₄)₃·18H₂O + 6 H₂O → K₂SO₄·Al₂(SO₄)₃·24H₂O↓',
    steps: [
      'Dissolve K₂SO₄ in warm water and Al₂(SO₄)₃·18H₂O in water acidified with a few drops of dil. H₂SO₄.',
      'Mix both clear solutions in a china dish and concentrate over a water bath.',
      'Check crystallization point by cooling a drop on a glass rod.',
      'Cool slowly overnight to grow colorless transparent octahedral crystals.',
    ],
    jeeNote: 'Double salts like Potash Alum and Mohr’s salt completely dissociate into individual K⁺, Al³⁺, SO₄²⁻ ions in water.',
  },
  {
    id: 'prep_acetanilide',
    expNo: '#24',
    title: 'Preparation of Acetanilide',
    formula: 'C₆H₅NHCOCH₃',
    reactants: 'Aniline + Acetic Anhydride + Glacial Acetic Acid (+ Zn dust trace)',
    conditions: 'Reflux 15 min under air condenser, pour into ice-cold water, recrystallize from hot water.',
    crystalColor: '#F8FAFC',
    crystalShape: 'White Flaky Crystals (m.p. 114 °C)',
    equation: 'C₆H₅NH₂ + (CH₃CO)₂O —(CH₃COOH)→ C₆H₅NHCOCH₃ + CH₃COOH',
    steps: [
      'Mix freshly distilled aniline with glacial acetic acid and acetic anhydride in a round-bottom flask.',
      'Add a pinch of Zn dust (reduces coloured impurities) and reflux gently for 15 minutes.',
      'Pour the hot mixture slowly into ice-cold water with stirring to precipitate white acetanilide.',
      'Filter, wash with cold water, and recrystallize from boiling water containing a few drops of ethanol.',
    ],
    jeeNote: 'Acetylating –NH₂ moderates ring activation and prevents tri-substitution / oxidation in later nitration!',
  },
  {
    id: 'prep_nitroacetanilide',
    expNo: '#25',
    title: 'Preparation of p-Nitroacetanilide',
    formula: 'p-O₂N–C₆H₄–NHCOCH₃',
    reactants: 'Acetanilide + Glacial Acetic Acid + conc. H₂SO₄ + fuming HNO₃',
    conditions: 'Keep nitration bath strictly below 10 °C in ice-salt bath, pour onto crushed ice.',
    crystalColor: '#FEF08A',
    crystalShape: 'Pale Yellow Needle Crystals (m.p. 215 °C)',
    equation: 'Ph-NHCOCH₃ + HNO₃ —(H₂SO₄, < 10 °C)→ p-O₂N-C₆H₄-NHCOCH₃ (major)',
    steps: [
      'Dissolve acetanilide in glacial acetic acid and add conc. H₂SO₄ while cooling in an ice bath.',
      'Add nitrating mixture (fuming HNO₃ + conc. H₂SO₄) dropwise keeping T < 10 °C.',
      'Allow to stand 25 min at room temperature, then pour onto crushed ice with stirring.',
      'Recrystallize from ethanol: bulky –NHCOCH₃ sterically favors para isomer over ortho.',
    ],
    jeeNote: 'Direct nitration of aniline gives tar + 47% meta-nitroaniline; protecting as acetanilide yields clean para!',
  },
  {
    id: 'prep_aniline_yellow',
    expNo: '#26',
    title: 'Preparation of Aniline Yellow (p-Aminoazobenzene)',
    formula: 'C₆H₅–N=N–C₆H₄–NH₂',
    reactants: 'Aniline + NaNO₂ + conc. HCl (0–5 °C) → Diazonium + Aniline coupling',
    conditions: 'Diazotize half the aniline at 0–5 °C, couple with remaining aniline in mild acid/acetate buffer.',
    crystalColor: '#F59E0B',
    crystalShape: 'Golden Yellow/Orange Needles',
    equation: 'Ph-N₂⁺Cl⁻ + Ph-NH₂ —(0–5 °C)→ Ph-N=N-C₆H₄-NH₂ (Aniline Yellow)',
    steps: [
      'Dissolve aniline in dil. HCl and chill strictly to 0–5 °C in an ice-salt bath.',
      'Add ice-cold NaNO₂ solution slowly while keeping temperature below 5 °C to form Ph-N₂⁺Cl⁻.',
      'Couple diazonium salt with excess aniline/sodium acetate (diazoamino rearranges to p-aminoazobenzene).',
      'Filter, dry, and recrystallize yellow needles from aqueous ethanol.',
    ],
    jeeNote: 'Above 5 °C, benzenediazonium chloride decomposes irreversibly into phenol + N₂↑ gas.',
  },
  {
    id: 'prep_iodoform',
    expNo: '#27',
    title: 'Preparation of Iodoform (CHI₃)',
    formula: 'CHI₃',
    reactants: 'Acetone (or Ethanol) + I₂ / KI + NaOH (or Na₂CO₃)',
    conditions: 'Warm water bath at 60 °C until brown iodine colour discharges and yellow crystals settle.',
    crystalColor: '#FACC15',
    crystalShape: 'Canary-Yellow Hexagonal Crystals (m.p. 119 °C)',
    equation: 'CH₃COCH₃ + 3 I₂ + 4 NaOH → CHI₃↓ + CH₃COONa + 3 NaI + 3 H₂O',
    steps: [
      'Dissolve iodine in aqueous KI (or mix ethanol/acetone with I₂ solution).',
      'Add dilute NaOH dropwise with shaking in a 60 °C water bath until brown iodine colour disappears.',
      'Allow shiny yellow crystals of CHI₃ with characteristic antiseptic odour to settle.',
      'Filter on Buchner funnel, wash with ice-cold water, and recrystallize from aqueous ethanol.',
    ],
    jeeNote: 'Requires CH₃–C(=O)– or CH₃–CH(OH)– motif; methanol and propan-1-ol fail this test.',
  },
];

export interface ChemistryReactionDef {
  id: string;
  expNo: string;
  title: string;
  category: 'Organic' | 'Analytical' | 'Physical';
  summary: string;
  reagents: string;
  equationCold: string;
  equationHeat: string;
  observationCold: string;
  observationHeat: string;
  flaskColorCold: string;
  flaskColorHeat: string;
  hasPrecipitateHeat?: boolean;
  mechanismSteps: { title: string; detail: string; equation: string }[];
  trapNote: string;
}

export const JEE_ORGANIC_REACTIONS: ChemistryReactionDef[] = [
  {
    id: 'detect_nitrogen',
    expNo: '#28',
    title: "Detection of Nitrogen (Lassaigne's Prussian Blue)",
    category: 'Analytical',
    summary: 'Sodium fusion converts covalent organic N into ionic NaCN, detected as Prussian Blue.',
    reagents: 'Na fusion → H₂O extract + FeSO₄ (boil) + dil. H₂SO₄ + FeCl₃',
    equationCold: 'Na + C + N (fusion) → NaCN',
    equationHeat: '6 CN⁻ + Fe²⁺ → [Fe(CN)₆]⁴⁻ —(Fe³⁺)→ Fe₄[Fe(CN)₆]₃↓ (Prussian Blue)',
    observationCold: 'Alkaline sodium extract containing CN⁻ ions.',
    observationHeat: 'Boiling with FeSO₄ and acidifying gives intense Prussian Blue precipitate/color.',
    flaskColorCold: '#94A3B8',
    flaskColorHeat: '#1D4ED8',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Sodium Fusion to NaCN',
        detail: 'Organic carbon and nitrogen combine with molten sodium to give ionic NaCN.',
        equation: 'Na + C + N —(Δ)→ NaCN',
      },
      {
        title: '2. Ferrocyanide Complexation',
        detail: 'Boiling alkaline NaCN with Fe²⁺ forms hexacyanoferrate(II).',
        equation: 'Fe²⁺ + 6 CN⁻ → [Fe(CN)₆]⁴⁻',
      },
      {
        title: '3. Ferric Ferrocyanide Formation',
        detail: 'Adding Fe³⁺ in acid yields insoluble Prussian Blue Fe₄[Fe(CN)₆]₃.',
        equation: '4 Fe³⁺ + 3 [Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃↓',
      },
    ],
    trapNote: 'Hydrazine (NH₂–NH₂) contains Nitrogen yet FAILS Lassaigne’s N test because it lacks Carbon to make CN⁻!',
  },
  {
    id: 'detect_sulphur',
    expNo: '#29',
    title: "Detection of Sulphur (Lassaigne's Extract)",
    category: 'Analytical',
    summary: 'Sodium fusion yields Na₂S, confirmed by violet sodium nitroprusside & black PbS.',
    reagents: 'Na extract + Na₂[Fe(CN)₅NO]  |  CH₃COOH + (CH₃COO)₂Pb',
    equationCold: 'Na₂S + Na₂[Fe(CN)₅NO] → Na₄[Fe(CN)₅NOS] (Violet)',
    equationHeat: 'Na₂S + (CH₃COO)₂Pb → PbS↓ (Black) + 2 CH₃COONa',
    observationCold: 'Deep purple/violet colour appears instantly with sodium nitroprusside.',
    observationHeat: 'Black precipitate of PbS with acetic acid + lead acetate.',
    flaskColorCold: '#9333EA',
    flaskColorHeat: '#1E293B',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Sodium Sulphide Formation',
        detail: 'Molten Na reduces organic sulphur cleanly into ionic S²⁻.',
        equation: '2 Na + S —(Δ)→ Na₂S',
      },
      {
        title: '2. Nitroprusside Coordination',
        detail: 'S²⁻ adds to nitrosyl ligand in alkaline medium forming violet [Fe(CN)₅NOS]⁴⁻.',
        equation: 'S²⁻ + [Fe(CN)₅NO]²⁻ → [Fe(CN)₅NOS]⁴⁻ (Violet)',
      },
      {
        title: '3. N + S Together Trap',
        detail: 'If both N & S exist, NaSCN gives blood-red [Fe(SCN)]²⁺ unless excess Na splits SCN⁻.',
        equation: 'NaSCN + 2 Na → NaCN + Na₂S',
      },
    ],
    trapNote: 'Acidify the lead acetate portion with acetic acid—NaOH would otherwise precipitate white Pb(OH)₂.',
  },
  {
    id: 'detect_halogens',
    expNo: '#30',
    title: "Detection of Halogens (AgNO₃ & NH₄OH)",
    category: 'Analytical',
    summary: 'Boil sodium extract with conc. HNO₃ first, then differentiate Cl⁻, Br⁻, I⁻ via AgNO₃.',
    reagents: 'conc. HNO₃ (boil) + AgNO₃ → NH₄OH',
    equationCold: 'NaX + AgNO₃ → AgX↓ + NaNO₃',
    equationHeat: 'AgCl (white, sol. NH₃) | AgBr (pale yellow, conc. NH₃) | AgI (yellow, insol.)',
    observationCold: 'Immediate AgX precipitate on adding AgNO₃.',
    observationHeat: 'Prior boiling with conc. HNO₃ expels HCN & H₂S preventing false AgCN/Ag₂S ppts.',
    flaskColorCold: '#F8FAFC',
    flaskColorHeat: '#FDE047',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Expel N/S Interferents',
        detail: 'Boil Na extract with conc. HNO₃ to drive off HCN↑ and H₂S↑ before Ag⁺ addition.',
        equation: 'NaCN + HNO₃ → HCN↑ + NaNO₃ ;  Na₂S + 2 HNO₃ → H₂S↑',
      },
      {
        title: '2. Silver Halide Precipitation',
        detail: 'Halide ions precipitate quantitatively as AgX.',
        equation: 'X⁻ + Ag⁺ → AgX↓',
      },
      {
        title: '3. Ammonia Differential Solubility',
        detail: 'AgCl dissolves in dil. NH₄OH as [Ag(NH₃)₂]⁺; AgI remains insoluble.',
        equation: 'AgCl + 2 NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻',
      },
    ],
    trapNote: 'Fluoride (F⁻) is NOT detected by AgNO₃ because AgF is completely soluble in water!',
  },
  {
    id: 'detect_alcohol',
    expNo: '#31',
    title: 'Detection of Alcoholic –OH Group (CAN, Na & Lucas)',
    category: 'Analytical',
    summary: 'Confirm R–OH via Ceric Ammonium Nitrate red complex, H₂ with Na, & Lucas 1°/2°/3° rate.',
    reagents: 'Ceric Ammonium Nitrate (CAN)  |  Na metal  |  ZnCl₂ + conc. HCl',
    equationCold: '2 R-OH + [Ce(NO₃)₆]²⁻ → [Ce(OR)₂(NO₃)₄]²⁻ (Red) + 2 H⁺ + 2 NO₃⁻',
    equationHeat: 'R-OH + HCl —(ZnCl₂)→ R-Cl↓ (turbidity) + H₂O',
    observationCold: 'Ceric Ammonium Nitrate turns bright red; dry Na evolves brisk H₂ bubbles.',
    observationHeat: 'Lucas test: 3° turbidity immediate, 2° in ~5 min, 1° only on heating.',
    flaskColorCold: '#DC2626',
    flaskColorHeat: '#E2E8F0',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Ceric Ammonium Nitrate Complex',
        detail: 'Alcohol coordinates to Ce(IV), shifting colour from yellow to cherry-red.',
        equation: 'R-OH + Ce(IV) → Red Alkoxy Complex',
      },
      {
        title: '2. Lucas SN1 Rate (3° >> 2° > 1°)',
        detail: 'ZnCl₂ activates –OH into a good leaving group; carbocation stability sets rate.',
        equation: 'R₃C-OH + ZnCl₂ → R₃C⁺ → R₃C-Cl↓ (cloudy)',
      },
      {
        title: '3. Active Hydrogen Check',
        detail: 'Clean metallic Na liberates H₂ effervescence (must use anhydrous alcohol).',
        equation: '2 R-OH + 2 Na → 2 R-ONa + H₂↑',
      },
    ],
    trapNote: 'Allylic and benzylic 1° alcohols give IMMEDIATE Lucas turbidity at RT due to resonance-stabilized carbocations!',
  },
  {
    id: 'detect_phenol',
    expNo: '#32',
    title: 'Detection of Phenolic –OH Group (FeCl₃ & Br₂ Water)',
    category: 'Analytical',
    summary: 'Phenols give violet neutral FeCl₃ complex, white tribromophenol, and Liebermann nitroso color.',
    reagents: 'Neutral FeCl₃  |  Br₂ / H₂O  |  NaNO₂ + conc. H₂SO₄',
    equationCold: '6 Ar-OH + FeCl₃ → [Fe(OAr)₆]³⁻ (Violet) + 3 H⁺ + 3 HCl',
    equationHeat: 'Ph-OH + 3 Br₂ (aq) → 2,4,6-Tribromophenol↓ (White) + 3 HBr',
    observationCold: 'Neutral FeCl₃ immediately forms deep violet/purple solution; fails NaHCO₃ fizz test.',
    observationHeat: 'Bromine water precipitates bulky white 2,4,6-tribromophenol immediately.',
    flaskColorCold: '#7C3AED',
    flaskColorHeat: '#F8FAFC',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Neutral FeCl₃ Complexation',
        detail: 'Phenoxide ligands coordinate to Fe³⁺ giving intense charge-transfer violet color.',
        equation: '6 PhOH + Fe³⁺ → [Fe(OPh)₆]³⁻ (Violet)',
      },
      {
        title: '2. Exhaustive Aqueous Bromination',
        detail: 'In water, phenoxide ion strongly activates ortho/para positions to 2,4,6-tribromophenol.',
        equation: 'PhOH + 3 Br₂(aq) → White Tribromo Precipitate',
      },
      {
        title: '3. Acidity vs Carboxylic Acid',
        detail: 'Phenol (pKa ~ 10) dissolves in NaOH but does NOT evolve CO₂ with NaHCO₃.',
        equation: 'PhOH + NaHCO₃ → No CO₂↑',
      },
    ],
    trapNote: '2,4,6-Trinitrophenol (Picric acid, pKa ≈ 0.4) IS strong enough to evolve CO₂ with NaHCO₃!',
  },
  {
    id: 'detect_aldehyde',
    expNo: '#33',
    title: "Detection of Aldehyde –CHO Group (Tollens' & Fehling's)",
    category: 'Analytical',
    summary: "Aldehydes reduce Tollens' reagent to Silver Mirror and aliphatic aldehydes reduce Fehling's.",
    reagents: "[Ag(NH₃)₂]⁺OH⁻ (Tollens) | Cu²⁺ tartrate (Fehling) | Schiff's",
    equationCold: "R-CHO + Schiff's (decolorized magenta) → Magenta color restored",
    equationHeat: 'R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ —(Δ)→ R-COO⁻ + 2 Ag↓ (Mirror) + 4NH₃ + 2H₂O',
    observationCold: "Restores pink/magenta color of Schiff's reagent without heating.",
    observationHeat: "Tollens: Shiny Silver Mirror coats flask! Fehling (aliphatic): Brick-red Cu₂O ppt.",
    flaskColorCold: '#EC4899',
    flaskColorHeat: '#DC2626',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Hydrated Aldehyde Attack',
        detail: 'Base adds across the aldehyde C=O enabling two-electron oxidation.',
        equation: 'R-CHO + OH⁻ ⇌ R-CH(O⁻)OH',
      },
      {
        title: '2. Ag⁺ / Cu²⁺ Reduction',
        detail: 'Ag⁺ reduces to metallic Ag(0) mirror; Cu²⁺ reduces to brick-red Cu₂O.',
        equation: 'Ag(+1) → Ag(0)↓  |  2 Cu(+2) → Cu₂O(+1)↓',
      },
      {
        title: '3. Aromatic Selectivity',
        detail: "Benzaldehyde (Ph-CHO) gives Tollens' mirror, but FAILS Fehling's test!",
        equation: "Ph-CHO + Fehling's → No Cu₂O ppt",
      },
    ],
    trapNote: 'Formic acid (HCOOH) and α-hydroxy ketones (fructose) also reduce Tollens’ reagent!',
  },
  {
    id: 'detect_ketone',
    expNo: '#34',
    title: 'Detection of Ketone >C=O Group (2,4-DNP & Nitroprusside)',
    category: 'Analytical',
    summary: 'Ketones form 2,4-DNP hydrazone, fail Tollens/Fehling, and react with Na-nitroprusside.',
    reagents: '2,4-Dinitrophenylhydrazine  |  Na-nitroprusside + NaOH  |  I₂ + NaOH',
    equationCold: 'R₂C=O + 2,4-DNP → Yellow/Orange Hydrazone↓ + H₂O',
    equationHeat: 'CH₃COR + 3 I₂ + 4 NaOH —(Δ)→ RCOONa + CHI₃↓ (Yellow) + 3 NaI + 3 H₂O',
    observationCold: '2,4-DNP gives orange-yellow ppt; methyl ketones turn wine-red with alkaline nitroprusside.',
    observationHeat: 'Methyl ketones (CH₃CO–) precipitate yellow CHI₃ on warming with I₂ + NaOH.',
    flaskColorCold: '#F97316',
    flaskColorHeat: '#FACC15',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. 2,4-DNP Carbonyl Screen',
        detail: 'Nucleophilic addition-elimination confirms C=O (shared by aldehydes & ketones).',
        equation: '>C=O + H₂N-NH-Ar → >C=N-NH-Ar↓ (Orange)',
      },
      {
        title: '2. Alkaline Nitroprusside Enolate',
        detail: 'Methyl ketone enolate attacks [Fe(CN)₅NO]²⁻ to produce wine-red colour.',
        equation: 'CH₃COCH₃ + OH⁻ + [Fe(CN)₅NO]²⁻ → Red Complex',
      },
      {
        title: '3. Haloform Cleavage (CH₃CO–)',
        detail: 'Triiodination + acyl cleavage confirms methyl ketone vs other ketones.',
        equation: 'R-CO-CI₃ + OH⁻ → R-COO⁻ + CHI₃↓',
      },
    ],
    trapNote: 'Pentan-2-one gives Iodoform + wine-red nitroprusside; Pentan-3-one gives 2,4-DNP ONLY (negative Iodoform)!',
  },
  {
    id: 'detect_carboxyl',
    expNo: '#35',
    title: 'Detection of Carboxyl –COOH Group (NaHCO₃ & Ester)',
    category: 'Analytical',
    summary: 'Differentiates carboxylic acids via brisk NaHCO₃ effervescence & fruity esterification.',
    reagents: 'aq. NaHCO₃  |  C₂H₅OH + conc. H₂SO₄ (warm)',
    equationCold: 'R-COOH + NaHCO₃ → R-COONa + H₂O + CO₂↑ (Brisk Effervescence)',
    equationHeat: 'R-COOH + C₂H₅OH —(conc. H₂SO₄, Δ)⇌ R-COOC₂H₅ (Fruity Ester) + H₂O',
    observationCold: 'Instant brisk effervescence of odourless CO₂ with saturated NaHCO₃.',
    observationHeat: 'Heating with ethanol + few drops conc. H₂SO₄ produces sweet fruity odour.',
    flaskColorCold: '#E2E8F0',
    flaskColorHeat: '#FEF08A',
    mechanismSteps: [
      {
        title: '1. Bicarbonate Proton Transfer',
        detail: 'R-COOH (pKa ~ 4.8) is stronger than H₂CO₃ (pKa ~ 6.3), driving CO₂ evolution.',
        equation: 'R-COOH + HCO₃⁻ → R-COO⁻ + H₂O + CO₂↑',
      },
      {
        title: '2. Acid-Catalyzed Esterification',
        detail: 'Protonated acid undergoes tetrahedral attack by ethanol.',
        equation: 'R-COOH + C₂H₅¹⁸OH ⇌ R-CO¹⁸OC₂H₅ + H₂O',
      },
      {
        title: '3. ¹⁸O Isotopic Proof',
        detail: 'Alcohol oxygen stays in the ester; acid –OH leaves as H₂O.',
        equation: 'C–O cleavage occurs on the carboxylic acid',
      },
    ],
    trapNote: 'CO₂ evolved in NaHCO₃ test comes from NaHCO₃ carbon, NOT from the –COOH group!',
  },
  {
    id: 'detect_amino',
    expNo: '#36',
    title: 'Detection of Amino –NH₂ Group (Carbylamine, Hinsberg & Azo)',
    category: 'Organic',
    summary: 'Differentiate 1°, 2°, 3° aliphatic and aromatic amines cleanly.',
    reagents: 'CHCl₃ + alc. KOH | PhSO₂Cl + KOH | NaNO₂/HCl + β-Naphthol',
    equationCold: 'Ar-NH₂ + NaNO₂/HCl (0–5 °C) → Ar-N₂⁺ —(β-naphthol)→ Scarlet Azo Dye',
    equationHeat: 'R-NH₂ + CHCl₃ + 3 KOH —(Δ)→ R-N⁺≡C⁻ (Foul Isocyanide) + 3 KCl + 3 H₂O',
    observationCold: '1° Aromatic amine gives brilliant orange-red β-naphthol azo dye at 0–5 °C.',
    observationHeat: '1° amines emit unmistakable foul carbylamine odour; Hinsberg distinguishes 1°/2°/3°.',
    flaskColorCold: '#DC2626',
    flaskColorHeat: '#FDE047',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Carbylamine (1° Amines Only)',
        detail: 'CHCl₃ + KOH forms :CCl₂ carbene captured only by primary R-NH₂.',
        equation: 'R-NH₂ + :CCl₂ → R-N⁺≡C⁻ + 2 HCl',
      },
      {
        title: '2. Hinsberg (PhSO₂Cl + KOH)',
        detail: '1° → sulfonamide soluble in KOH; 2° → insoluble in KOH; 3° → no reaction.',
        equation: 'R-NH-SO₂Ph + OH⁻ → [R-N-SO₂Ph]⁻ K⁺ (soluble)',
      },
      {
        title: '3. Azo Dye Coupling (1° Aromatic)',
        detail: 'Cold diazonium salt couples at α-position of alkaline β-naphthol.',
        equation: 'Ar-N₂⁺ + β-Naphthol → Scarlet-Red Dye',
      },
    ],
    trapNote: '1° amine gives a Hinsberg sulfonamide that DISSOLVES in excess KOH; 2° amine stays INSOLUBLE.',
  },
  {
    id: 'detect_nitro',
    expNo: '#47',
    title: 'Detection of Nitro –NO₂ Group (Mulliken–Barker · JEE Adv)',
    category: 'Analytical',
    summary: "Reduce Ar–NO₂ with Zn + NH₄Cl to phenylhydroxylamine, then reduce Tollens' reagent.",
    reagents: "Zn dust + NH₄Cl (50% EtOH, Δ) → Tollens' [Ag(NH₃)₂]⁺",
    equationCold: 'Ar-NO₂ + conc. HNO₃ / FeCl₃ → No direct reaction at RT',
    equationHeat: 'Ar-NO₂ + 4[H] —(Zn/NH₄Cl)→ Ar-NHOH —(Tollens)→ Ar-NO + 2 Ag↓ (Grey/Mirror)',
    observationCold: 'Yellowish aromatic nitro liquid/solid; higher density than water.',
    observationHeat: "After boiling with Zn + NH₄Cl and filtering, filtrate reduces Tollens' to grey-black Ag↓ / mirror!",
    flaskColorCold: '#FEF08A',
    flaskColorHeat: '#475569',
    hasPrecipitateHeat: true,
    mechanismSteps: [
      {
        title: '1. Neutral Zinc Reduction (Not Sn/HCl!)',
        detail: 'Zn + NH₄Cl stops reduction midway at phenylhydroxylamine Ar–NHOH instead of aniline.',
        equation: 'Ph-NO₂ + 4 H⁺ + 4 e⁻ —(Zn/NH₄Cl)→ Ph-NHOH + H₂O',
      },
      {
        title: '2. Silver Mirror Oxidation',
        detail: 'Phenylhydroxylamine is a strong mild reducer converting [Ag(NH₃)₂]⁺ to Ag(0) + nitrosobenzene.',
        equation: 'Ph-NHOH + 2 Ag⁺ + 2 OH⁻ → Ph-N=O + 2 Ag↓ + 2 H₂O',
      },
      {
        title: '3. Contrast vs Sn/HCl',
        detail: 'Acidic Sn/HCl reduces all the way to Ph-NH₂ (giving Azo dye test instead).',
        equation: 'Ph-NO₂ —(Sn/HCl)→ Ph-NH₃⁺Cl⁻',
      },
    ],
    trapNote: 'Use neutral Zn + NH₄Cl (NOT strong acid Sn/HCl) to stop at Ar-NHOH for the Mulliken–Barker test!',
  },
  {
    id: 'cannizzaro',
    expNo: 'ORG+',
    title: 'Cannizzaro Reaction (Self & Cross)',
    category: 'Organic',
    summary: 'Disproportionation of aldehydes lacking α-hydrogens in concentrated base.',
    reagents: '50% conc. NaOH / KOH (Δ) → H₃O⁺ workup',
    equationCold: '2 Ph-CHO + conc. NaOH (slow at low temp) → partial conversion',
    equationHeat: '2 Ph-CHO + conc. NaOH (Δ) → Ph-CH₂OH + Ph-COO⁻Na⁺',
    observationCold: 'Viscous pale mixture; hydride transfer step is slow without gentle warming.',
    observationHeat: 'Exothermic disproportionation: benzyl alcohol oil layer + benzoate salt.',
    flaskColorCold: '#FDE68A',
    flaskColorHeat: '#F59E0B',
    mechanismSteps: [
      {
        title: '1. Hydroxide Nucleophilic Attack',
        detail: 'OH⁻ attacks carbonyl carbon (in Cross-Cannizzaro, HCHO is attacked faster).',
        equation: 'H-CHO + OH⁻ ⇌ H-CH(O⁻)(OH) → H-C(O⁻)₂H',
      },
      {
        title: '2. Rate-Determining Hydride Transfer',
        detail: 'Hydride (H⁻) transfers directly from tetrahedral adduct to a second aldehyde.',
        equation: 'H-C(O⁻)₂H + Ph-CHO → H-COO⁻ + Ph-CH₂O⁻ (RDS)',
      },
      {
        title: '3. Rapid Proton Exchange',
        detail: 'Alkoxide abstracts a proton to give carboxylate salt and alcohol.',
        equation: 'Ph-CH₂O⁻ + H₂O → Ph-CH₂OH + OH⁻',
      },
    ],
    trapNote: 'In Cross-Cannizzaro (Ph-CHO + HCHO + conc. NaOH), HCHO ALWAYS oxidizes to HCOO⁻ and Ph-CHO reduces to Ph-CH₂OH.',
  },
];

export const ALDOL_STUDY_PRACTICE = [
  {
    id: 'p1',
    question:
      '1. How many structural (constitutional) aldol condensation products are formed when a mixture of acetaldehyde (CH₃CHO) and acetone (CH₃COCH₃) is heated with dilute NaOH?',
    options: ['(A) 2', '(B) 3', '(C) 4', '(D) 1'],
    answerIndex: 2,
    answerLabel: '(C) 4',
    solution:
      'Both acetaldehyde and acetone contain α-hydrogens, so both form enolates and both act as electrophiles: 2 self-condensation products + 2 cross-condensation products = 4 distinct structural α,β-unsaturated carbonyls.',
  },
  {
    id: 'p2',
    question:
      '2. When heptane-2,6-dione is treated with dilute NaOH and heated (Δ), what is the major intramolecular aldol condensation product?',
    options: [
      '(A) 3-methylcyclohex-2-en-1-one',
      '(B) 2-methylcyclohex-2-en-1-one',
      '(C) 1-acetyl-2-methylcyclobutene',
      '(D) cyclopent-1-enyl methyl ketone',
    ],
    answerIndex: 0,
    answerLabel: '(A) 3-methylcyclohex-2-en-1-one',
    solution:
      'Terminal C1 enolate attacks C6 to close an unstrained 6-membered ring (vs strained 4-membered ring from C3). Subsequent E1cb dehydration gives 3-methylcyclohex-2-en-1-one.',
  },
  {
    id: 'p3',
    question:
      '3. Which carbonyl pair yields a SINGLE major cross-aldol product (Claisen–Schmidt condensation) upon treatment with dil. NaOH followed by heating?',
    options: [
      '(A) Propanal + Butanal',
      '(B) Benzaldehyde + Acetophenone',
      '(C) Formaldehyde + Benzaldehyde',
      '(D) Acetone + Butan-2-one',
    ],
    answerIndex: 1,
    answerLabel: '(B) Benzaldehyde + Acetophenone',
    solution:
      'Benzaldehyde has NO α-H while acetophenone does, cleanly forming chalcone (Ph-CH=CH-CO-Ph). Pair (C) undergoes Cross-Cannizzaro because neither has α-H.',
  },
];
