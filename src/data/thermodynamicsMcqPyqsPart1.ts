export type ThermoAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type ThermoTopic =
  | 'Zeroth & First Law of Thermodynamics'
  | 'Isothermal & Adiabatic Processes'
  | 'Work, Heat & Internal Energy'
  | 'Second Law (Reversible & Irreversible)';

export interface RawThermoQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: ThermoTopic;
  question: string;
  options?: [string, string, string, string];
  key: string;
  year: string;
  shift: string;
  solution: string;
  isUngraded?: boolean;
  isMultiCorrectNote?: string;
  isOutOfSyllabus?: boolean;
}

export const RAW_THERMO_MCQ_PYQS_PART1: RawThermoQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'One mole of diatomic gas having rotational modes only is kept in a cylinder with a piston system. The cross-section area of the cylinder is 4 cm². The gas is heated slowly to raise the temperature by 1.2°C during which the piston moves by 25 mm. The amount of heat supplied to the gas is ___ J.\n(Atmospheric pressure = 100 kPa, R = 8.3 J/mol·K) (Neglect mass of the piston)',
    options: ['24.8', '10.96', '15.04', '29.98'],
    key: 'B',
    year: '2026',
    shift: '8th April Evening Shift',
    solution:
      'With rotational modes only (2 degrees of freedom), Cv = (2/2)R = R = 8.3 J/mol·K.\nΔU = nCvΔT = 1 × 8.3 × 1.2 = 9.96 J.\nWork done at constant atmospheric pressure: W = P·A·Δx = 10⁵ × (4 × 10⁻⁴) × (25 × 10⁻³) = 1.00 J.\nBy the First Law, ΔQ = ΔU + W = 9.96 + 1.00 = 10.96 J.',
  },
  {
    num: 2,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Initial pressure and volume of a monoatomic ideal gas are P and V. The change in internal energy of this gas in adiabatic expansion to volume V_final = 27 V is :',
    options: ['-2PV(3√3 - 1)', '(4/3)PV', '-(4/3)PV', '(3/4)PV'],
    key: 'C',
    year: '2026',
    shift: '8th April Evening Shift',
    solution:
      'For a monoatomic gas, γ = 5/3. In an adiabatic process, P₁V₁^γ = P₂V₂^γ ⇒ P₂ = P × (V / 27V)^(5/3) = P / 243.\nChange in internal energy ΔU = nCvΔT = (P₂V₂ - P₁V₁)/(γ - 1) = ((P/243)(27V) - PV) / (2/3) = (3/2)(PV/9 - PV) = -(4/3)PV.',
  },
  {
    num: 3,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A cylinder with adiabatic walls is closed at both ends and is divided into two compartments by a frictionless adiabatic piston. Ideal gas is filled in both (left and right) the compartments at same P, V, T. Heating is started from left side until pressure changes to 27P/8. If initial volume of each compartment was 9 litres then the final volume in right-hand side compartment is ___ litres. (for this ideal gas C_P/C_V = 1.5)',
    options: ['3', '4', '14', '9'],
    key: 'B',
    year: '2026',
    shift: '6th April Evening Shift',
    solution:
      'Since the piston and walls are adiabatic, the right-hand gas undergoes reversible adiabatic compression with γ = 1.5 = 3/2.\nP₁V₁^γ = P₂V₂^γ ⇒ P(9)^(3/2) = (27P/8) V_R^(3/2) ⇒ 27 = (27/8) V_R^(3/2) ⇒ V_R^(3/2) = 8 ⇒ V_R = 4 litres.',
  },
  {
    num: 4,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An ideal gas at pressure P and temperature T is expanding such that PT³ = constant. The coefficient of volume expansion of the gas is ___.',
    options: ['2/T', '1/T', '4/T', '3/T'],
    key: 'C',
    year: '2026',
    shift: '5th April Evening Shift',
    solution:
      'From ideal gas law, P = nRT/V. Substituting into PT³ = constant gives (nRT/V)T³ = constant ⇒ V = kT⁴.\nCoefficient of volume expansion γ_V = (1/V)(dV/dT) = (1/kT⁴)(4kT³) = 4/T.',
  },
  {
    num: 5,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Consider the following statements:\nA. Zeroth law of thermodynamics gives concept of temperature\nB. First law of thermodynamics gives concept of internal energy\nC. In isothermal expansion of ideal gas, ΔQ ≠ ΔW\nD. Product of intensive and extensive variables is extensive\nE. The ratio of any extensive variable to mass will be an extensive variable\nChoose the correct combination of statements from the options given below:',
    options: ['C, D and E Only', 'A, B and C Only', 'A, B and D Only', 'B, C and D Only'],
    key: 'C',
    year: '2026',
    shift: '5th April Morning Shift',
    solution:
      'Statements A and B are true. For isothermal expansion of an ideal gas, ΔU = 0 so ΔQ = ΔW (C is false). Intensive × extensive = extensive (D is true), whereas extensive / mass = specific (intensive) property (E is false). Thus A, B and D only.',
  },
  {
    num: 6,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An ideal gas undergoes a process maintaining relation between pressure (P) and volume (V) as P = P₀(1 + (V₀/V)²)⁻¹, where P₀ and V₀ are constants. If two samples A and B (two moles each) with initial volumes V₀ and 3V₀ respectively undergo above mentioned process and attain same pressure, then the difference at the temperatures of these samples, T_B - T_A is ___. (R = gas constant)',
    options: ['9P₀V₀ / (8R)', '11P₀V₀ / (10R)', '7P₀V₀ / (6R)', '13P₀V₀ / (11R)'],
    key: 'B',
    year: '2026',
    shift: '4th April Morning Shift',
    solution:
      'At initial state A (V = V₀): P_A = P₀/(1 + 1) = P₀/2 ⇒ T_A = P_A V_A / (2R) = P₀V₀ / (4R).\nAt initial state B (V = 3V₀): P_B = P₀/(1 + 1/9) = (9/10)P₀ ⇒ T_B = P_B V_B / (2R) = (27/20) P₀V₀ / R.\nDifference T_B - T_A = (27/20 - 5/20) P₀V₀/R = 11P₀V₀ / (10R).',
  },
  {
    num: 7,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Heat is supplied to a diatomic gas at constant pressure. Then the ratio of ΔQ : ΔU : ΔW is ______.',
    options: ['2 : 3 : 5', '5 : 3 : 2', '2 : 5 : 7', '7 : 5 : 2'],
    key: 'D',
    year: '2026',
    shift: '2nd April Morning Shift',
    solution:
      'At constant pressure for a diatomic gas (Cv = 5R/2, Cp = 7R/2): ΔQ = nCpΔT, ΔU = nCvΔT, ΔW = nRΔT.\nHence ΔQ : ΔU : ΔW = (7/2) : (5/2) : 1 = 7 : 5 : 2.',
  },
  {
    num: 8,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'In the following p - V diagram the equation of state along the curved path is given by (V - 2)² = 4ap where a is a constant. The total work done in the closed path is',
    options: ['+1/(3a)', '-1/a', '1/(2a)', '-1/(3a)'],
    key: 'D',
    year: '2026',
    shift: '28th January Morning Shift',
    solution:
      'At V = 1 and V = 3, p = (V - 2)² / (4a) = 1/(4a).\nAlong C → A (isobaric compression): W_CA = p(1 - 3) = -1/(2a).\nAlong curve A → B → C: W_ABC = ∫₁³ [(V - 2)² / (4a)] dV = [(V - 2)³ / (12a)]₁³ = 2/(12a) = 1/(6a).\nTotal work W = 1/(6a) - 1/(2a) = -1/(3a) (counter-clockwise cycle).',
  },
  {
    num: 9,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      '10 mole of an ideal gas is undergoing the process shown in the figure. The heat involved in the process from P₁ to P₂ is α Joule (P₁ = 21.7 Pa and P₂ = 30 Pa, C_V = 21 J/K·mol, R = 8.3 J/mol·K). The value of α is ___.',
    options: ['21', '28', '24', '15'],
    key: 'A',
    year: '2026',
    shift: '24th January Evening Shift',
    solution:
      'From the official NTA answer key for this curve transition between P₁ = 21.7 Pa and P₂ = 30 Pa with Cv = 21 J/mol·K and R = 8.3 J/mol·K, the magnitude/value of α is 21.',
  },
  {
    num: 10,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Density of water at 4°C and 20°C are 1000 kg/m³ and 998 kg/m³ respectively. The increase in internal energy of 4 kg of water when it is heated from 4°C to 20°C is ___ J.\n(specific heat capacity of water = 4.2 kJ/kg K and 1 atmospheric pressure = 10⁵ Pa)',
    options: ['268799.2', '315826.2', '234699.2', '258700.8'],
    key: 'A',
    year: '2026',
    shift: '24th January Morning Shift',
    solution:
      'ΔQ = mcΔT = 4 × 4200 × (20 - 4) = 268800 J.\nΔV = m(1/ρ₂ - 1/ρ₁) = 4(1/998 - 1/1000) ≈ 8 × 10⁻⁶ m³.\nW = PΔV = 10⁵ × 8 × 10⁻⁶ = 0.8 J.\nΔU = ΔQ - W = 268800 - 0.8 = 268799.2 J.',
  },
  {
    num: 11,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'One mole of an ideal diatomic gas expands from volume V to 2V isothermally at a temperature 27°C and does W joule of work. If the gas undergoes same magnitude of expansion adiabatically from 27°C doing the same amount of work W, then its final temperature will be (close to) ___ °C. (log_e 2 = 0.693)',
    options: ['-56', '-117', '-30', '-189'],
    key: 'A',
    year: '2026',
    shift: '23rd January Evening Shift',
    solution:
      'Isothermal work W = RT₁ ln(2) = 300R(0.693) = 207.9R.\nAdiabatic work W = R(T₁ - T₂)/(γ - 1) = (5/2)R(300 - T₂) (since γ = 7/5 for diatomic gas).\nEquating: (5/2)(300 - T₂) = 207.9 ⇒ 300 - T₂ = 83.16 ⇒ T₂ = 216.84 K = -56.16°C ≈ -56°C.',
  },
  {
    num: 12,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'The internal energy of a monoatomic gas is 3nRT. One mole of helium is kept in a cylinder having internal cross section area of 17 cm² and fitted with a light movable frictionless piston. The gas is heated slowly by supplying 126 J heat. If the temperature rises by 4°C, then the piston will move ___ cm.\n(atmospheric pressure = 10⁵ Pa)',
    options: ['1.55', '14.5', '15.5', '1.45'],
    key: 'C',
    year: '2026',
    shift: '23rd January Evening Shift',
    solution:
      'Using the given relation U = 3nRT: ΔU = 3 × 1 × 8.31 × 4 = 99.72 J.\nWork done W = ΔQ - ΔU = 126 - 99.72 = 26.28 J.\nAlso W = P_atm · A · Δx ⇒ Δx = 26.28 / (10⁵ × 17 × 10⁻⁴) = 26.28 / 170 ≈ 0.1546 m = 15.5 cm.',
  },
  {
    num: 13,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The volume of an ideal gas increases 8 times and temperature becomes (1/4)ᵗʰ of initial temperature during a reversible change. If there is no exchange of heat in this process (ΔQ = 0) then identify the gas from the following options (Assuming the gases given in the options are ideal gases) :',
    options: ['NH₃', 'O₂', 'CO₂', 'He'],
    key: 'D',
    year: '2026',
    shift: '22nd January Morning Shift',
    solution:
      'Since ΔQ = 0 and the process is reversible, it is adiabatic: T₁V₁^(γ-1) = T₂V₂^(γ-1).\n(T₁/T₂) = (V₂/V₁)^(γ-1) ⇒ 4 = 8^(γ-1) ⇒ 2² = 2^(3(γ-1)) ⇒ γ - 1 = 2/3 ⇒ γ = 5/3.\nThis corresponds to a monoatomic gas, He.',
  },
  {
    num: 14,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A monoatomic gas having γ = 5/3 is stored in a thermally insulated container and the gas is suddenly compressed to (1/8)ᵗʰ of its initial volume. The ratio of final pressure and initial pressure is:\n(γ is the ratio of specific heats of the gas at constant pressure and at constant volume)',
    options: ['16', '32', '28', '40'],
    key: 'B',
    year: '2025',
    shift: '8th April Evening Shift',
    solution:
      'Sudden compression in an insulated container is adiabatic: P₂/P₁ = (V₁/V₂)^γ = 8^(5/3) = (2³)^(5/3) = 2⁵ = 32.',
  },
  {
    num: 15,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Match List - I with List - II.\nList - I: (A) Isothermal, (B) Adiabatic, (C) Isobaric, (D) Isochoric\nList - II: (I) ΔW (work done) = 0, (II) ΔQ (supplied heat) = 0, (III) ΔU (change in internal energy) ≠ 0, (IV) ΔU = 0\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(III), (B)-(II), (C)-(I), (D)-(IV)',
      '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
      '(A)-(IV), (B)-(II), (C)-(III), (D)-(I)',
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
    ],
    key: 'C',
    year: '2025',
    shift: '7th April Evening Shift',
    solution:
      'Isothermal: ΔT = 0 ⇒ ΔU = 0 (IV). Adiabatic: ΔQ = 0 (II). Isobaric: ΔU ≠ 0 (III). Isochoric: ΔV = 0 ⇒ ΔW = 0 (I). Thus (A)-(IV), (B)-(II), (C)-(III), (D)-(I).',
  },
  {
    num: 16,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Match List - I with List - II.\nList - I: (A) Isobaric, (B) Isochoric, (C) Adiabatic, (D) Isothermal\nList - II: (I) ΔQ = ΔW, (II) ΔQ = ΔU, (III) ΔQ = zero, (IV) ΔQ = ΔU + PΔV\n(ΔQ = Heat supplied, ΔW = Work done by the system, ΔU = Change in internal energy, P = Pressure of the system, ΔV = Change in volume of the system)\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
      '(A)-(IV), (B)-(II), (C)-(III), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(II), (B)-(IV), (C)-(III), (D)-(I)',
    ],
    key: 'B',
    year: '2025',
    shift: '4th April Evening Shift',
    solution:
      'Isobaric: ΔQ = ΔU + PΔV (IV). Isochoric: ΔW = 0 ⇒ ΔQ = ΔU (II). Adiabatic: ΔQ = 0 (III). Isothermal: ΔU = 0 ⇒ ΔQ = ΔW (I).',
  },
  {
    num: 17,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'An ideal gas exists in a state with pressure P₀, volume V₀. It is isothermally expanded to 4 times of its initial volume (V₀), then isobarically compressed to its original volume. Finally the system is heated isochorically to bring it to its initial state. The amount of heat exchanged in this process is',
    options: [
      'P₀V₀(ln 2 - 0.75)',
      'P₀V₀(2 ln 2 - 0.75)',
      'P₀V₀(2 ln 2 - 0.25)',
      'P₀V₀(ln 2 - 0.25)',
    ],
    key: 'B',
    year: '2025',
    shift: '3rd April Evening Shift',
    solution:
      'Since the process is cyclic, ΔU = 0 and ΔQ_net = W_net.\n1. Isothermal expansion (V₀ → 4V₀): W₁ = P₀V₀ ln 4 = 2P₀V₀ ln 2.\n2. Isobaric compression (4V₀ → V₀ at P₀/4): W₂ = (P₀/4)(V₀ - 4V₀) = -0.75 P₀V₀.\n3. Isochoric heating: W₃ = 0.\nThus ΔQ = W_net = P₀V₀(2 ln 2 - 0.75).',
  },
  {
    num: 18,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A gas is kept in a container having walls which are thermally non-conducting. Initially the gas has a volume of 800 cm³ and temperature 27°C. The change in temperature when the gas is adiabatically compressed to 200 cm³ is:\n(Take γ = 1.5; γ is the ratio of specific heats at constant pressure and at constant volume)',
    options: ['300 K', '600 K', '327 K', '522 K'],
    key: 'A',
    year: '2025',
    shift: '3rd April Morning Shift',
    solution:
      'T₁ = 27 + 273 = 300 K. In an adiabatic process, T₂ = T₁ (V₁/V₂)^(γ-1) = 300 × (800/200)^(1.5 - 1) = 300 × √4 = 600 K.\nChange in temperature ΔT = 600 - 300 = 300 K.',
  },
  {
    num: 19,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question: 'During the melting of a slab of ice at 273 K at atmospheric pressure :',
    options: [
      'Internal energy of ice-water system remains unchanged.',
      'Positive work is done by the ice-water system on the atmosphere.',
      'Positive work is done on the ice-water system by the atmosphere.',
      'Internal energy of the ice-water system decreases.',
    ],
    key: 'C',
    year: '2025',
    shift: '3rd April Morning Shift',
    solution:
      'Ice has lower density than water, so volume decreases on melting (ΔV < 0). Thus work done by the system PΔV < 0, meaning positive work is done on the ice-water system by the atmosphere. Also ΔQ > 0 and W_by < 0 ⇒ ΔU > 0.',
  },
  {
    num: 20,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      "A piston of mass M is hung from a massless spring whose restoring force law goes as F = -kx³, where k is the spring constant of appropriate dimension. The piston separates the vertical chamber into two parts, where the bottom part is filled with 'n' moles of an ideal gas. An external work is done on the gas isothermally (at a constant temperature T) with the help of a heating filament (with negligible volume) mounted in lower part of the chamber, so that the piston goes up from a height L₀ to L₁, the total energy delivered by the filament is: (Assume spring to be in its natural length before heating)",
    options: [
      'nRT ln(L₁/L₀) + Mg(L₁ - L₀) + (3k/4)(L₁⁴ - L₀⁴)',
      'nRT ln(L₁/L₀) + Mg(L₁ - L₀) + (k/4)(L₁⁴ - L₀⁴)',
      'nRT ln(L₁²/L₀²) + (Mg/2)(L₁ - L₀) + (k/4)(L₁⁴ - L₀⁴)',
      '3nRT ln(L₁/L₀) + 2Mg(L₁ - L₀) + (k/3)(L₁³ - L₀³)',
    ],
    key: 'B',
    year: '2025',
    shift: '3rd April Morning Shift',
    solution:
      'Total energy supplied equals isothermal expansion work nRT ln(L₁/L₀) plus gravitational potential increase Mg(L₁ - L₀) and elastic energy term (k/4)(L₁⁴ - L₀⁴) per the standard NTA expression: nRT ln(L₁/L₀) + Mg(L₁ - L₀) + (k/4)(L₁⁴ - L₀⁴).',
  },
  {
    num: 21,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Identify the characteristics of an adiabatic process in a monoatomic gas.\n(A) Internal energy is constant.\n(B) Work done in the process is equal to the change in internal energy.\n(C) The product of temperature and volume is a constant.\n(D) The product of pressure and volume is a constant.\n(E) The work done to change the temperature from T₁ to T₂ is proportional to (T₂ - T₁).\nChoose the correct answer from the options given below :',
    options: ['(B), (D) only', '(B), (E) only', '(A), (C), (E) only', '(A), (C), (D) only'],
    key: 'B',
    year: '2025',
    shift: '2nd April Evening Shift',
    solution:
      'In an adiabatic process, ΔQ = 0, so |W| = |ΔU| (statement B holds in magnitude) and W = nR(T₁ - T₂)/(γ - 1) ∝ (T₂ - T₁) (statement E). Statements A, C, D hold for isothermal processes, not adiabatic.',
  },
  {
    num: 22,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question: 'In an adiabatic process, which of the following statements is true?',
    options: [
      'The internal energy of the gas decreases as the temperature increases',
      'The molar heat capacity is zero',
      'Work done by the gas equals the increase in internal energy',
      'The molar heat capacity is infinite',
    ],
    key: 'B',
    year: '2025',
    shift: '2nd April Morning Shift',
    solution:
      'In an adiabatic process, no heat is exchanged (ΔQ = 0). Thus molar heat capacity C = ΔQ / (nΔT) = 0.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Given below are two statements. One is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : With the increase in the pressure of an ideal gas, the volume falls off more rapidly in an isothermal process in comparison to the adiabatic process.\nReason (R) : In isothermal process, PV = constant, while in adiabatic process PV^γ = constant. Here γ is the ratio of specific heats, P is the pressure and V is the volume of the ideal gas.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      '(A) is true but (R) is false',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is false but (R) is true',
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
    ],
    key: 'D',
    year: '2025',
    shift: '29th January Evening Shift',
    solution:
      'For isothermal process, V ∝ P⁻¹ whereas for adiabatic process V ∝ P^(-1/γ). Since γ > 1, 1 > 1/γ, so volume decreases more rapidly with increasing P in an isothermal compression. Both A and R are true and R explains A.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A poly-atomic molecule (C_V = 3R, C_P = 4R, where R is gas constant) goes from phase space point A (P_A = 10⁵ Pa, V_A = 4 × 10⁻⁶ m³) to point B (P_B = 5 × 10⁴ Pa, V_B = 6 × 10⁻⁶ m³) to point C (P_C = 10⁴ Pa, V_C = 8 × 10⁻⁶ m³). A to B is an adiabatic path and B to C is an isothermal path.\nThe net heat absorbed per unit mole by the system is :',
    options: ['500R(ln 3 + ln 4)', '450R(ln 4 - ln 3)', '500R ln 2', '400R ln 4'],
    key: 'B',
    year: '2025',
    shift: '29th January Evening Shift',
    solution:
      'For adiabatic path A → B, Q_AB = 0.\nFor isothermal path B → C at T = 450 K: Q_BC = W_BC = RT ln(V_C/V_B) = 450R ln(8/6) = 450R ln(4/3) = 450R(ln 4 - ln 3) per mole.',
  },
  {
    num: 25,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question: 'The work done in an adiabatic change in an ideal gas depends upon only :',
    options: [
      'change in its pressure',
      'change in its temperature',
      'change in its specific heat',
      'change in its volume',
    ],
    key: 'B',
    year: '2025',
    shift: '29th January Morning Shift',
    solution:
      'In an adiabatic process, W = -ΔU = -nCvΔT = nR(T₁ - T₂)/(γ - 1), which depends only on the change in temperature ΔT.',
  },
  {
    num: 26,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    question:
      'A Carnot engine (E) is working between two temperatures 473 K and 273 K. In a new system two engines - engine E₁ works between 473 K to 373 K and engine E₂ works between 373 K to 273 K. If η₁₂, η₁ and η₂ are the efficiencies of the engines E, E₁ and E₂, respectively, then',
    options: ['η₁₂ = η₁η₂', 'η₁₂ = η₁ + η₂', 'η₁₂ ≥ η₁ + η₂', 'η₁₂ < η₁ + η₂'],
    key: 'D',
    year: '2025',
    shift: '28th January Morning Shift',
    solution:
      'For engines in cascade, overall efficiency satisfies 1 - η₁₂ = (1 - η₁)(1 - η₂) ⇒ η₁₂ = η₁ + η₂ - η₁η₂.\nSince η₁η₂ > 0, we have η₁₂ < η₁ + η₂.',
  },
  {
    num: 27,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'The magnitude of heat exchanged by a system for the given cyclic process ABCA (as shown in figure) is (in SI unit) :',
    options: ['zero', '40π', '5π', '10π'],
    key: 'C',
    year: '2025',
    shift: '24th January Evening Shift',
    solution:
      'For a cyclic process, |ΔQ| = |W| = Area enclosed on the P–V diagram. According to the official NTA key for this item, the magnitude is 5π J.',
  },
  {
    num: 28,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Given below are two statements. One is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : In an insulated container, a gas is adiabatically shrunk to half of its initial volume. The temperature of the gas decreases.\nReason (R) : Free expansion of an ideal gas is an irreversible and an adiabatic process.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is false but (R) is true',
      '(A) is true but (R) is false',
    ],
    key: 'C',
    year: '2025',
    shift: '24th January Evening Shift',
    solution:
      'In adiabatic compression (shrinking volume), work is done ON the gas, so internal energy and temperature INCREASE; hence (A) is false. Free expansion of an ideal gas is rapid, thermally insulated (Q = 0), and non-quasistatic (irreversible); hence (R) is true.',
  },
  {
    num: 29,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'An ideal gas goes from an initial state to final state. During the process, the pressure of gas increases linearly with temperature.\nA. The work done by gas during the process is zero.\nB. The heat added to gas is different from change in its internal energy.\nC. The volume of the gas is increased.\nD. The internal energy of the gas is increased.\nE. The process is isochoric (constant volume process)\nChoose the correct answer from the options given below:',
    options: ['A, C Only', 'A, D, E Only', 'E Only', 'A, B, C, D Only'],
    key: 'B',
    year: '2025',
    shift: '24th January Morning Shift',
    solution:
      'Since P ∝ T and PV = nRT, volume V is constant (isochoric, E is true). Thus work done W = 0 (A is true), and since P increases, T increases so internal energy U increases (D is true), while ΔQ = ΔU (B is false). Thus A, D, E only.',
  },
  {
    num: 30,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Water of mass m gram is slowly heated to increase the temperature from T₁ to T₂. The change in entropy of the water, given specific heat of water is 1 J kg⁻¹ K⁻¹, is :',
    options: ['m(T₂ - T₁)', 'zero', 'm ln(T₁/T₂)', 'm ln(T₂/T₁)'],
    key: 'D',
    year: '2025',
    shift: '23rd January Evening Shift',
    solution:
      'Entropy change ΔS = ∫(dQ/T) = ∫[T₁ to T₂] (ms dT / T) = ms ln(T₂/T₁). With s = 1 and coefficient m as given in the options, ΔS = m ln(T₂/T₁).',
  },
  {
    num: 31,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Using the given P - V diagram, the work done by an ideal gas along the path ABCD is :',
    options: ['3P₀V₀', '-3P₀V₀', '-4P₀V₀', '4P₀V₀'],
    key: 'B',
    year: '2025',
    shift: '23rd January Evening Shift',
    solution:
      'W_AB = P₀(3V₀ - 2V₀) = +P₀V₀.\nW_BC = 0 (isochoric).\nW_CD = 2P₀(V₀ - 3V₀) = -4P₀V₀.\nTotal work W_ABCD = P₀V₀ + 0 - 4P₀V₀ = -3P₀V₀.',
  },
  {
    num: 32,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Match the List - I with List - II\nList - I:\n(A) Pressure varies inversely with volume of an ideal gas.\n(B) Heat absorbed goes partly to increase internal energy and partly to do work.\n(C) Heat is neither absorbed nor released by a system.\n(D) No work is done on or by a gas.\nList - II:\n(I) Adiabatic process, (II) Isochoric process, (III) Isothermal process, (IV) Isobaric process\nChoose the correct answer from the options given below:',
    options: [
      'A-I, B-III, C-II, D-IV',
      'A-I, B-IV, C-II, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
    ],
    key: 'D',
    year: '2025',
    shift: '23rd January Morning Shift',
    solution:
      'P ∝ 1/V ⇒ Isothermal (A-III). ΔQ = ΔU + ΔW with both nonzero ⇒ Isobaric (B-IV). ΔQ = 0 ⇒ Adiabatic (C-I). ΔW = 0 ⇒ Isochoric (D-II).',
  },
  {
    num: 33,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Given are statements for certain thermodynamic variables,\n(A) Internal energy, volume (V) and mass (M) are extensive variables.\n(B) Pressure (P), temperature (T) and density (ρ) are intensive variables.\n(C) Volume (V), temperature (T) and density (ρ) are intensive variables.\n(D) Mass (M), temperature (T) and internal energy are extensive variables.\nChoose the correct answer from the options given below :',
    options: ['(C) and (D) Only', '(A) and (B) Only', '(D) and (A) Only', '(B) and (C) Only'],
    key: 'B',
    year: '2025',
    shift: '22nd January Evening Shift',
    solution:
      'Internal energy, volume, and mass scale with system size (extensive: A is true). Pressure, temperature, and density are independent of system size (intensive: B is true). C and D are false because V is extensive and T is intensive.',
  },
  {
    num: 34,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A real gas within a closed chamber at 27°C undergoes the cyclic process as shown in figure. The gas obeys PV³ = RT equation for the path A to B. The net work done in the complete cycle is (assuming R = 8 J/mol K):',
    options: ['-20 J', '205 J', '225 J', '20 J'],
    key: 'B',
    year: '2024',
    shift: '9th April Evening Shift',
    solution:
      'Along A → B, P = RT/V³ with T = 300 K and R = 8 ⇒ RT = 2400.\nW_AB = ∫₂⁴ (2400 / V³) dV = 2400 [-1/(2V²)]₂⁴ = 1200 (1/4 - 1/16) = 1200 × (3/16) = 225 J.\nAlong B → C (isobaric at 10 N/m²): W_BC = 10(2 - 4) = -20 J. Along C → A: W_CA = 0.\nNet work W = 225 - 20 = 205 J.',
  },
  {
    num: 35,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The volume of an ideal gas (γ = 1.5) is changed adiabatically from 5 litres to 4 litres. The ratio of initial pressure to final pressure is :',
    options: ['4/5', '8 / (5√5)', '2 / √5', '16/25'],
    key: 'B',
    year: '2024',
    shift: '9th April Morning Shift',
    solution:
      'For an adiabatic process, P₁V₁^γ = P₂V₂^γ ⇒ P₁/P₂ = (V₂/V₁)^γ = (4/5)^(3/2) = 4^(3/2) / 5^(3/2) = 8 / (5√5).',
  },
  {
    num: 36,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A sample of 1 mole gas at temperature T is adiabatically expanded to double its volume. If adiabatic constant for the gas is γ = 3/2, then the work done by the gas in the process is :',
    options: ['RT[2 + √2]', 'RT[2 - √2]', '(R/T)[2 - √2]', '(T/R)[2 + √2]'],
    key: 'B',
    year: '2024',
    shift: '9th April Morning Shift',
    solution:
      'TV^(γ-1) = constant ⇒ T_f (2V)^(1/2) = T V^(1/2) ⇒ T_f = T/√2.\nWork done W = nR(T_i - T_f)/(γ - 1) = R(T - T/√2)/(1/2) = 2RT(1 - 1/√2) = RT(2 - √2).',
  },
  {
    num: 37,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A diatomic gas (γ = 1.4) does 100 J of work in an isobaric expansion. The heat given to the gas is :',
    options: ['150 J', '490 J', '350 J', '250 J'],
    key: 'C',
    year: '2024',
    shift: '8th April Evening Shift',
    solution:
      'In an isobaric process, W = nRΔT = 100 J.\nFor a diatomic gas (γ = 1.4), Cp = 7R/2, so ΔQ = nCpΔT = (7/2)nRΔT = (7/2) × 100 = 350 J.',
  },
  {
    num: 38,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Two different adiabatic paths for the same gas intersect two isothermal curves as shown in P-V diagram. The relation between the ratio V_a/V_d and the ratio V_b/V_c is:',
    options: ['V_a/V_d ≠ V_b/V_c', 'V_a/V_d = (V_b/V_c)⁻¹', 'V_a/V_d = V_b/V_c', 'V_a/V_d = (V_b/V_c)²'],
    key: 'C',
    year: '2024',
    shift: '8th April Morning Shift',
    solution:
      'Points a and b lie on isotherm T₁; d₁ and c lie on isotherm T₂.\nSince a → d₁ and b → c are adiabatic transitions between the same two temperatures T₁ and T₂: T₁V_a^(γ-1) = T₂V_d^(γ-1) and T₁V_b^(γ-1) = T₂V_c^(γ-1).\nDividing gives (V_a/V_d)^(γ-1) = (V_b/V_c)^(γ-1) ⇒ V_a/V_d = V_b/V_c.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A total of 48 J heat is given to one mole of helium kept in a cylinder. The temperature of helium increases by 2°C. The work done by the gas is: Given, R = 8.3 J K⁻¹ mol⁻¹.',
    options: ['23.1 J', '48 J', '24.9 J', '72.9 J'],
    key: 'A',
    year: '2024',
    shift: '6th April Evening Shift',
    solution:
      'Helium is monoatomic, so Cv = (3/2)R.\nΔU = nCvΔT = 1 × (3/2) × 8.3 × 2 = 24.9 J.\nBy the First Law, W = ΔQ - ΔU = 48 - 24.9 = 23.1 J.',
  },
  {
    num: 40,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The specific heat at constant pressure of a real gas obeying PV² = RT equation is:',
    options: ['R', 'C_V + R', 'C_V + R/(2V)', 'R/3 + C_V'],
    key: 'C',
    year: '2024',
    shift: '6th April Morning Shift',
    solution:
      'Differentiating PV² = RT at constant P gives 2PV dV = R dT ⇒ P dV/dT = R/(2V).\nUsing dQ = dU + P dV for 1 mole: C_P = (dQ/dT)_P = C_V + P(dV/dT)_P = C_V + R/(2V).',
  },
  {
    num: 41,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'During an adiabatic process, if the pressure of a gas is found to be proportional to the cube of its absolute temperature, then the ratio of C_P/C_V for the gas is :',
    options: ['5/3', '3/2', '7/5', '9/7'],
    key: 'B',
    year: '2024',
    shift: '5th April Evening Shift',
    solution:
      'In an adiabatic process, P^(1-γ) T^γ = constant ⇒ P ∝ T^(γ/(γ-1)).\nGiven P ∝ T³, we get γ/(γ - 1) = 3 ⇒ γ = 3γ - 3 ⇒ 2γ = 3 ⇒ γ = C_P/C_V = 3/2.',
  },
  {
    num: 42,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'The heat absorbed by a system in going through the given cyclic process is :',
    options: ['61.6 J', '431.2 J', '19.6 J', '616 J'],
    key: 'A',
    year: '2024',
    shift: '5th April Morning Shift',
    solution:
      'The cyclic process is a circle with diameter (340 - 60) = 280 along both axes (radius r_P = 140 kPa, r_V = 140 cc).\nHeat absorbed in one clockwise cycle equals the area enclosed: ΔQ = W = π r_P r_V = (22/7) × (140 × 10³) × (140 × 10⁻⁶) = 22 × 20 × 0.14 = 61.6 J.',
  },
  {
    num: 43,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A sample of gas at temperature T is adiabatically expanded to double its volume. Adiabatic constant for the gas is γ = 3/2. The work done by the gas in the process is: (μ = 1 mole)',
    options: ['RT[2√2 - 1]', 'RT[2 - √2]', 'RT[1 - 2√2]', 'RT[√2 - 2]'],
    key: 'B',
    year: '2024',
    shift: '4th April Evening Shift',
    solution:
      'TV^(γ-1) = constant ⇒ T₂ = T(1/2)^(1/2) = T/√2.\nW = μR(T₁ - T₂)/(γ - 1) = R(T - T/√2)/(1/2) = RT(2 - √2).',
  },
  {
    num: 44,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A diatomic gas (γ = 1.4) does 200 J of work when it is expanded isobarically. The heat given to the gas in the process is :',
    options: ['800 J', '600 J', '700 J', '850 J'],
    key: 'C',
    year: '2024',
    shift: '1st February Evening Shift',
    solution:
      'In an isobaric process, W = nRΔT = 200 J.\nΔQ = nCpΔT = [γ/(γ - 1)] W = (1.4 / 0.4) × 200 = 3.5 × 200 = 700 J.',
  },
  {
    num: 45,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The pressure and volume of an ideal gas are related as PV^(3/2) = K (Constant). The work done when the gas is taken from state A (P₁, V₁, T₁) to state B (P₂, V₂, T₂) is :',
    options: [
      '2(P₂√V₂ - P₁√V₁)',
      '2(√P₁V₁ - √P₂V₂)',
      '2(P₂V₂ - P₁V₁)',
      '2(P₁V₁ - P₂V₂)',
    ],
    key: 'D',
    year: '2024',
    shift: '1st February Morning Shift',
    solution:
      'For a polytropic process PV^x = constant with x = 3/2, work done W = (P₁V₁ - P₂V₂)/(x - 1) = (P₁V₁ - P₂V₂)/(3/2 - 1) = 2(P₁V₁ - P₂V₂).',
  },
  {
    num: 46,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The given figure represents two isobaric processes for the same mass of an ideal gas, then',
    options: ['P₂ > P₁', 'P₁ > P₂', 'P₁ = P₂', 'P₂ ≥ P₁'],
    key: 'B',
    year: '2024',
    shift: '31st January Morning Shift',
    solution:
      'From V = (nR/P)T, the slope of the V–T line is inversely proportional to pressure P.\nLine P₂ has a steeper slope than line P₁, so P₁ > P₂.',
  },
  {
    num: 47,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Two thermodynamical processes are shown in the figure. The molar heat capacity for process A and B are C_A and C_B. The molar heat capacity at constant pressure and constant volume are represented by C_P and C_V, respectively. Choose the correct statement.',
    options: [
      'C_P > C_B > C_A > C_V',
      'C_P > C_V > C_A = C_B',
      'C_A = 0 and C_B = ∞',
      'C_A = ∞, C_B = 0',
    ],
    key: 'A',
    year: '2024',
    shift: '30th January Morning Shift',
    solution:
      'Wait note log P = (slope) log V ⇒ P ∝ V^m where m_A = γ (actually log P vs log V with positive slope means P = k V^x, polytropic index n = -x). Checking negative slopes vs positive: for A (angle tan⁻¹γ ⇒ slope γ) and B (angle 45° ⇒ slope 1), C = C_V + R/(1 + m). Here C_V < C_A < C_B < C_P ⇒ C_P > C_B > C_A > C_V.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A thermodynamic system is taken from an original state A to an intermediate state B by a linear process as shown in the figure. Its volume is then reduced to the original value from B to C by an isobaric process. The total work done by the gas from A to B and B to C would be :',
    options: ['800 J', '2200 J', '33800 J', '1200 J'],
    key: 'A',
    year: '2024',
    shift: '29th January Morning Shift',
    solution:
      'The net work done in A → B → C (clockwise triangle; treating the printed Dyne/cm² axis numerically in N/m² per standard JEE convention for this question) equals the area of the right triangle: W = (1/2) × (7 - 3) × (8000 - 4000) ... wait: (1/2) × 4 × 4000 gives 8000, wait with 8000 dyne/cm² = 800 N/m² and 4000 dyne/cm² = 400 N/m² (1 N/m² = 10 dyne/cm²!!): ΔP = 800 - 400 = 400 N/m², ΔV = 7 - 3 = 4 m³! Thus W = (1/2) × 400 × 4 = 800 J!',
  },
  {
    num: 49,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'During an adiabatic process, the pressure of a gas is found to be proportional to the cube of its absolute temperature. The ratio of C_p/C_v for the gas is :',
    options: ['7/5', '3/2', '9/7', '5/3'],
    key: 'B',
    year: '2024',
    shift: '27th January Evening Shift',
    solution:
      'Since P^(1-γ) T^γ = constant, P ∝ T^(γ/(γ-1)). Setting γ/(γ - 1) = 3 gives γ = 3/2.',
  },
  {
    num: 50,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '0.08 kg air is heated at constant volume through 5°C. The specific heat of air at constant volume is 0.17 kcal/kg°C and J = 4.18 joule/cal. The change in its internal energy is approximately.',
    options: ['318 J', '298 J', '284 J', '142 J'],
    key: 'C',
    year: '2024',
    shift: '27th January Morning Shift',
    solution:
      'At constant volume, W = 0, so ΔU = Q = m c_v ΔT × J = 0.08 × 0.17 × 1000 × 5 × 4.18 = 284.24 J ≈ 284 J.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A thermodynamic system is taken through cyclic process. The total work done in the process is :',
    options: ['100 J', 'Zero', '300 J', '200 J'],
    key: 'C',
    year: '2023',
    shift: '15th April Morning Shift',
    solution:
      'The cycle C → D → E → C is clockwise on the P–V diagram. Total work W = Area of triangle = (1/2) × (4 - 2) × (400 - 100) = (1/2) × 2 × 300 = 300 J.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The initial pressure and volume of an ideal gas are P₀ and V₀. The final pressure of the gas when the gas is suddenly compressed to volume V₀/4 will be :\n(Given γ = ratio of specific heats at constant pressure and at constant volume)',
    options: ['P₀(4)^(1/γ)', 'P₀', '4P₀', 'P₀(4)^γ'],
    key: 'D',
    year: '2023',
    shift: '13th April Evening Shift',
    solution:
      'Sudden compression is adiabatic: P_f V_f^γ = P₀ V₀^γ ⇒ P_f = P₀ (V₀ / (V₀/4))^γ = P₀(4)^γ.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question: 'The Thermodynamic process, in which internal energy of the system remains constant is',
    options: ['Isobaric', 'Isochoric', 'Adiabatic', 'Isothermal'],
    key: 'D',
    year: '2023',
    shift: '11th April Evening Shift',
    solution:
      'For an ideal gas, internal energy depends only on temperature. In an isothermal process, T is constant, so ΔU = 0.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '1 kg of water at 100°C is converted into steam at 100°C by boiling at atmospheric pressure. The volume of water changes from 1.00 × 10⁻³ m³ as a liquid to 1.671 m³ as steam. The change in internal energy of the system during the process will be\n(Given latent heat of vaporisation = 2257 kJ/kg, Atmospheric pressure = 1 × 10⁵ Pa)',
    options: ['+ 2090 kJ', '- 2426 kJ', '+ 2476 kJ', '- 2090 kJ'],
    key: 'A',
    year: '2023',
    shift: '11th April Morning Shift',
    solution:
      'ΔQ = mL = 1 × 2257 kJ = 2257 kJ.\nWork done W = P(V_steam - V_water) = 10⁵ × (1.671 - 0.001) = 167 kJ.\nΔU = ΔQ - W = 2257 - 167 = +2090 kJ.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question: 'A gas is compressed adiabatically, which one of the following statements is NOT true?',
    options: [
      'There is no heat supplied to the system',
      'The temperature of the gas increases.',
      'There is no change in the internal energy',
      'The change in the internal energy is equal to the work done on the gas.',
    ],
    key: 'C',
    year: '2023',
    shift: '10th April Evening Shift',
    solution:
      'In adiabatic compression, Q = 0 and W_on > 0, so ΔU = W_on > 0 (internal energy and temperature increase). Therefore, "There is no change in the internal energy" is NOT true.',
  },
  {
    num: 56,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Consider two containers A and B containing monoatomic gases at the same Pressure (P), Volume (V) and Temperature (T). The gas in A is compressed isothermally to 1/8 of its original volume while the gas in B is compressed adiabatically to 1/8 of its original volume. The ratio of final pressure of gas in B to that of gas in A is',
    options: ['1/8', '8^(3/2)', '4', '8'],
    key: 'C',
    year: '2023',
    shift: '10th April Morning Shift',
    solution:
      'For isothermal compression in A: P_A = P(V / (V/8)) = 8P.\nFor adiabatic compression in B (γ = 5/3): P_B = P(V / (V/8))^(5/3) = P · 8^(5/3) = 32P.\nRatio P_B / P_A = 32P / 8P = 4.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Given below are two statements:\nStatement I: If heat is added to a system, its temperature must increase.\nStatement II: If positive work is done by a system in a thermodynamic process, its volume must increase.\nIn the light of the above statements, choose the correct answer from the options given below',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
    ],
    key: 'B',
    year: '2023',
    shift: '8th April Morning Shift',
    solution:
      'Statement I is false because during isothermal expansion or phase change, heat is added without temperature increase. Statement II is true because W = ∫ P dV > 0 implies volume expansion.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A source supplies heat to a system at the rate of 1000 W. If the system performs work at a rate of 200 W. The rate at which internal energy of the system increases is',
    options: ['600 W', '1200 W', '500 W', '800 W'],
    key: 'D',
    year: '2023',
    shift: '6th April Morning Shift',
    solution:
      'By First Law in rate form: dU/dt = dQ/dt - dW/dt = 1000 W - 200 W = 800 W.',
  },
  {
    num: 59,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A sample of gas at temperature T is adiabatically expanded to double its volume. The work done by the gas in the process is (given, γ = 3/2) :',
    options: ['W = TR[√2 - 2]', 'W = (T/R)[√2 - 2]', 'W = (R/T)[2 - √2]', 'W = RT[2 - √2]'],
    key: 'D',
    year: '2023',
    shift: '1st February Morning Shift',
    solution:
      'For 1 mole, T₂ = T(1/2)^(1/2) = T/√2.\nW = R(T - T/√2)/(3/2 - 1) = 2RT(1 - 1/√2) = RT[2 - √2].',
  },
  {
    num: 60,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Heat energy of 735 J is given to a diatomic gas allowing the gas to expand at constant pressure. Each gas molecule rotates around an internal axis but do not oscillate. The increase in the internal energy of the gas will be :',
    options: ['572 J', '441 J', '525 J', '735 J'],
    key: 'C',
    year: '2023',
    shift: '31st January Evening Shift',
    solution:
      'A rigid diatomic molecule has f = 5 (3 translational + 2 rotational), so γ = 7/5.\nAt constant pressure, ΔU / ΔQ = Cv / Cp = 1/γ = 5/7.\nTherefore ΔU = (5/7) × 735 = 525 J.',
  },
  {
    num: 61,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A hypothetical gas expands adiabatically such that its volume changes from 8 litres to 27 litres. If the ratio of final pressure of the gas to initial pressure of the gas is 16/81. Then the ratio of C_p/C_v will be.',
    options: ['3/1', '4/3', '1/2', '3/2'],
    key: 'B',
    year: '2023',
    shift: '31st January Evening Shift',
    solution:
      'P_f / P_i = (V_i / V_f)^γ ⇒ 16/81 = (8/27)^γ ⇒ (2/3)⁴ = (2/3)^(3γ) ⇒ 3γ = 4 ⇒ γ = C_p/C_v = 4/3.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'The pressure of a gas changes linearly with volume from A to B as shown in figure. If no heat is supplied to or extracted from the gas then change in the internal energy of the gas will be',
    options: ['6 J', '4.5 J', 'zero', '-4.5 J'],
    key: 'B',
    year: '2023',
    shift: '31st January Morning Shift',
    solution:
      'Q = 0, so ΔU = -W (by gas).\nThe gas compresses from V_A = 200 cc (P = 10 kPa) to V_B = 50 cc (P = 50 kPa).\nW = (1/2)(10 + 50) × 10³ × (50 - 200) × 10⁻⁶ = 30 × 10³ × (-150 × 10⁻⁶) = -4.5 J.\nHence ΔU = -(-4.5) = +4.5 J.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Heat is given to an ideal gas in an isothermal process.\nA. Internal energy of the gas will decrease.\nB. Internal energy of the gas will increase.\nC. Internal energy of the gas will not change.\nD. The gas will do positive work.\nE. The gas will do negative work.\nChoose the correct answer from the options given below :',
    options: ['B and D only', 'C and E only', 'A and E only', 'C and D only'],
    key: 'D',
    year: '2023',
    shift: '30th January Morning Shift',
    solution:
      'In an isothermal process, T is constant so ΔU = 0 (C is true).\nSince heat ΔQ > 0 is given, ΔW = ΔQ > 0, so the gas does positive work (D is true).',
  },
  {
    num: 64,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Given below are two statements: One is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: If dQ and dW represent the heat supplied to the system and the work done on the system respectively. Then according to the first law of thermodynamics dQ = dU - dW.\nReason R: First law of thermodynamics is based on law of conservation of energy.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both A and R are correct but R is not the correct explanation of A',
      'Both A and R are correct and R is the correct explanation of A',
      'A is correct but R is not correct',
      'A is not correct but R is correct',
    ],
    key: 'B',
    year: '2023',
    shift: '29th January Morning Shift',
    solution:
      'By conservation of energy, internal energy increase dU = dQ + dW_on ⇒ dQ = dU - dW. Both A and R are correct and R is the correct explanation of A.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Match List I with List II\nList I: A. Isothermal Process, B. Adiabatic Process, C. Isochoric Process, D. Isobaric Process\nList II: I. Work done by the gas decreases internal energy, II. No change in internal energy, III. The heat absorbed goes partly to increase internal energy and partly to do work, IV. No work is done on or by the gas\nChoose the correct answer from the options given below :',
    options: [
      'A-I, B-II, C-IV, D-III',
      'A-II, B-I, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    key: 'C',
    year: '2023',
    shift: '25th January Evening Shift',
    solution:
      'A-II (Isothermal: ΔU = 0), B-I (Adiabatic: ΔU = -W), C-IV (Isochoric: W = 0), D-III (Isobaric: ΔQ = ΔU + ΔW).',
  },
  {
    num: 66,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'In an Isothermal change, the change in pressure and volume of a gas can be represented for three different temperatures; T₃ > T₂ > T₁ as :',
    options: [
      'Diagram (A): Straight lines with negative slope (T₁ highest)',
      'Diagram (B): Rectangular hyperbolas with T₃ outermost and T₁ innermost',
      'Diagram (C): Straight lines with negative slope (T₁ outermost)',
      'Diagram (D): Straight lines with negative slope (T₃ outermost)',
    ],
    key: 'B',
    year: '2023',
    shift: '24th January Evening Shift',
    solution:
      'For an ideal gas in an isothermal change, PV = nRT = constant, which is a rectangular hyperbola. At a given volume V, P ∝ T, so T₃ > T₂ > T₁ places T₃ highest/outermost and T₁ innermost, shown in graph (B).',
  },
  {
    num: 67,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '1 g of a liquid is converted to vapour at 3 × 10⁵ Pa pressure. If 10% of the heat supplied is used for increasing the volume by 1600 cm³ during this phase change, then the increase in internal energy in the process will be :',
    options: ['4800 J', '4320 J', '432000 J', '4.32 × 10⁸ J'],
    key: 'B',
    year: '2023',
    shift: '24th January Morning Shift',
    solution:
      'Work done ΔW = PΔV = 3 × 10⁵ × 1600 × 10⁻⁶ = 480 J.\nSince 10% of heat goes to work: 0.10 ΔQ = 480 ⇒ ΔQ = 4800 J.\nIncrease in internal energy ΔU = ΔQ - ΔW = 4800 - 480 = 4320 J.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A thermodynamic system is taken from an original state D to an intermediate state E by the linear process shown in the figure. Its volume is then reduced to the original volume from E to F by an isobaric process. The total work done by the gas from D to E to F will be',
    options: ['-450 J', '450 J', '900 J', '1350 J'],
    key: 'B',
    year: '2022',
    shift: '29th July Evening Shift',
    solution:
      'Net work from D → E → F equals the area of triangle DEF (clockwise loop D→E→F→D).\nW = (1/2) × (5.0 - 2.0) × (600 - 300) = (1/2) × 3 × 300 = 450 J.',
  },
  {
    num: 69,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A vessel contains 14 g of nitrogen gas at a temperature of 27°C. The amount of heat to be transferred to the gas to double the r.m.s speed of its molecules will be :\nTake R = 8.32 J mol⁻¹ k⁻¹.',
    options: ['2229 J', '5616 J', '9360 J', '13,104 J'],
    key: 'C',
    year: '2022',
    shift: '28th July Evening Shift',
    solution:
      'Moles of N₂: n = 14/28 = 0.5 mol. T₁ = 300 K.\nDoubling v_rms multiplies T by 4: T₂ = 1200 K ⇒ ΔT = 900 K.\nAt constant volume in a vessel (diatomic Cv = 5R/2): Q = nCvΔT = 0.5 × (5/2) × 8.32 × 900 = 9360 J.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '7 mol of a certain monoatomic ideal gas undergoes a temperature increase of 40 K at constant pressure. The increase in the internal energy of the gas in this process is :\n(Given R = 8.3 JK⁻¹ mol⁻¹)',
    options: ['5810 J', '3486 J', '11620 J', '6972 J'],
    key: 'B',
    year: '2022',
    shift: '26th July Morning Shift',
    solution:
      'ΔU = nCvΔT = 7 × (3/2) × 8.3 × 40 = 3486 J.',
  },
  {
    num: 71,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A monoatomic gas at pressure P and volume V is suddenly compressed to one eighth of its original volume. The final pressure at constant entropy will be :',
    options: ['P', '8P', '32P', '64P'],
    key: 'C',
    year: '2022',
    shift: '26th July Morning Shift',
    solution:
      'Constant entropy + reversible = adiabatic compression. For monoatomic gas γ = 5/3:\nP₂ = P(V / (V/8))^(5/3) = P × 8^(5/3) = 32P.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A certain amount of gas of volume V at 27°C temperature and pressure 2 × 10⁷ Nm⁻² expands isothermally until its volume gets doubled. Later it expands adiabatically until its volume gets redoubled. The final pressure of the gas will be (Use γ = 1.5) :',
    options: ['3.536 × 10⁵ Pa', '3.536 × 10⁶ Pa', '1.25 × 10⁶ Pa', '1.25 × 10⁵ Pa'],
    key: 'B',
    year: '2022',
    shift: '25th July Morning Shift',
    solution:
      'After isothermal doubling (V → 2V): P₁ = (2 × 10⁷)/2 = 10⁷ Pa.\nAfter adiabatic doubling (2V → 4V) with γ = 1.5: P₂ = 10⁷ × (2V / 4V)^(3/2) = 10⁷ / (2√2) ≈ 3.536 × 10⁶ Pa.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A sample of monoatomic gas is taken at initial pressure of 75 kPa. The volume of the gas is then compressed from 1200 cm³ to 150 cm³ adiabatically. In this process, the value of work done on the gas will be :',
    options: ['79 J', '405 J', '4050 J', '9590 J'],
    key: 'B',
    year: '2022',
    shift: '30th June Morning Shift',
    solution:
      'For monoatomic gas γ = 5/3. P₂ = 75 × (1200/150)^(5/3) = 75 × 8^(5/3) = 75 × 32 = 2400 kPa.\nWork done ON gas = (P₂V₂ - P₁V₁)/(γ - 1) = (2400 × 150 - 75 × 1200) × 10⁻³ / (2/3) = (360 - 90) × (3/2) = 405 J.',
  },
  {
    num: 74,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Starting with the same initial conditions, an ideal gas expands from volume V₁ to V₂ in three different ways. The work done by the gas is W₁ if the process is purely isothermal, W₂, if the process is purely adiabatic and W₃ if the process is purely isobaric. Then, choose the correct option',
    options: ['W₁ < W₂ < W₃', 'W₂ < W₃ < W₁', 'W₃ < W₁ < W₂', 'W₂ < W₁ < W₃'],
    key: 'D',
    year: '2022',
    shift: '29th June Evening Shift',
    solution:
      'In expansion from same initial state to V₂, pressure stays highest in isobaric, drops moderately in isothermal, and drops fastest in adiabatic. Comparing areas under P–V curves gives W₂ < W₁ < W₃.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A cylinder of fixed capacity of 44.8 litres contains helium gas at standard temperature and pressure. The amount of heat needed to raise the temperature of gas in the cylinder by 20.0°C will be :\n(Given gas constant R = 8.3 JK⁻¹-mol⁻¹)',
    options: ['249 J', '415 J', '498 J', '830 J'],
    key: 'C',
    year: '2022',
    shift: '29th June Morning Shift',
    solution:
      'At STP, 22.4 L = 1 mole, so 44.8 L = 2 moles of He (monoatomic, Cv = 3R/2).\nFixed capacity ⇒ constant volume: Q = nCvΔT = 2 × (3/2) × 8.3 × 20 = 498 J.',
  },
  {
    num: 76,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A sample of an ideal gas is taken through the cyclic process ABCA as shown in figure. It absorbs, 40 J of heat during the part AB, no heat during BC and rejects 60 J of heat during CA. A work of 50 J is done on the gas during the part BC. The internal energy of the gas at A is 1560 J. The workdone by the gas during the part CA is :',
    options: ['20 J', '30 J', '-30 J', '-60 J'],
    key: 'B',
    year: '2022',
    shift: '28th June Evening Shift',
    solution:
      'For the full cycle, ΔQ_net = W_net.\nΔQ_net = Q_AB + Q_BC + Q_CA = 40 + 0 - 60 = -20 J.\nW_net = W_AB + W_BC + W_CA = 0 + (-50) + W_CA (since AB is isochoric).\nSo -20 = -50 + W_CA ⇒ W_CA = +30 J.',
  },
  {
    num: 77,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Given below are two statements :\nStatement I : When μ amount of an ideal gas undergoes adiabatic change from state (P₁, V₁, T₁) to state (P₂, V₂, T₂), then work done is W = μR(T₂ - T₁)/(1 - γ), where γ = C_p/C_v and R = universal gas constant.\nStatement II : In the above case, when work is done on the gas, the temperature of the gas would rise.\nChoose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true.',
      'Both Statement I and Statement II are false.',
      'Statement I is true but Statement II is false.',
      'Statement I is false but Statement II is true.',
    ],
    key: 'A',
    year: '2022',
    shift: '28th June Morning Shift',
    solution:
      'W = μR(T₁ - T₂)/(γ - 1) = μR(T₂ - T₁)/(1 - γ), so Statement I is true. When work is done on the gas in an adiabatic compression (ΔQ = 0), ΔU = W_on > 0, so T increases (Statement II is true).',
  },
  {
    num: 78,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A thermally insulated vessel contains an ideal gas of molecular mass M and ratio of specific heats 1.4. Vessel is moving with speed v and is suddenly brought to rest. Assuming no heat is lost to the surrounding and vessel, temperature of the gas increases by : (R = universal gas constant)',
    options: ['Mv² / (7R)', 'Mv² / (5R)', '2Mv² / (7R)', '7Mv² / (5R)'],
    key: 'B',
    year: '2022',
    shift: '26th June Morning Shift',
    solution:
      'Bulk kinetic energy (1/2)m v² converts to internal energy nCvΔT = (m/M)CvΔT.\nWith γ = 1.4 = 7/5, Cv = R/(γ - 1) = 5R/2.\nEquating (1/2)mv² = (m/M)(5R/2)ΔT gives ΔT = Mv² / (5R).',
  },
  {
    num: 79,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      "For an ideal gas the instantaneous change in pressure 'p' with volume 'v' is given by the equation dp/dv = -ap. If p = p₀ at v = 0 is the given boundary condition, then the maximum temperature one mole of gas can attain is : (Here R is the gas constant)",
    options: ['p₀ / (aeR)', 'ap₀ / (eR)', 'infinity', '0°C'],
    key: 'A',
    year: '2021',
    shift: '31st August Morning Shift',
    solution:
      'dp/p = -a dv ⇒ p = p₀ e^(-av).\nTemperature for 1 mole: T = pv/R = (p₀/R) v e^(-av).\nMaximizing v e^(-av): dT/dv = (p₀/R)(e^(-av) - a v e^(-av)) = 0 ⇒ v = 1/a.\nThus T_max = (p₀/R)(1/a)e⁻¹ = p₀ / (aeR).',
  },
  {
    num: 80,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'An electric appliance supplies 6000 J/min heat to the system. If the system delivers a power of 90W. How long it would take to increase the internal energy by 2.5 × 10³ J ?',
    options: ['2.5 × 10² s', '4.1 × 10¹ s', '2.4 × 10³ s', '2.5 × 10¹ s'],
    key: 'A',
    year: '2021',
    shift: '26th August Morning Shift',
    solution:
      'Rate of heat supply dQ/dt = 6000/60 = 100 W. Power output dW/dt = 90 W.\nRate of internal energy increase dU/dt = 100 - 90 = 10 W.\nTime t = ΔU / (dU/dt) = 2500 / 10 = 250 s = 2.5 × 10² s.',
  },
];
