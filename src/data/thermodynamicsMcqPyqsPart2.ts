import type { RawThermoQuestion } from './thermodynamicsMcqPyqsPart1';

export const RAW_THERMO_MCQ_PYQS_PART2: RawThermoQuestion[] = [
  {
    num: 81,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'One mole of an ideal gas is taken through an adiabatic process where the temperature rises from 27°C to 37°C. If the ideal gas is composed of polyatomic molecule that has 4 vibrational modes, which of the following is true? [R = 8.314 J mol⁻¹ K⁻¹]',
    options: [
      'work done by the gas is close to 332 J',
      'work done on the gas is close to 582 J',
      'work done by the gas is close to 582 J',
      'work done on the gas is close to 332 J',
    ],
    key: 'B',
    year: '2021',
    shift: '27th July Evening Shift',
    solution:
      'A non-linear polyatomic molecule has 3 translational + 3 rotational + 2 × 4 vibrational = 14 degrees of freedom, so Cv = (f/2)R = 7R.\nSince temperature increases (ΔT = +10 K) adiabatically, work is done ON the gas: W_on = ΔU = nCvΔT = 1 × 7 × 8.314 × 10 ≈ 582 J.',
  },
  {
    num: 82,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'In the reported figure, there is a cyclic process ABCDA on a sample of 1 mol of a diatomic gas. The temperature of the gas during the process A → B and C → D are T₁ and T₂ (T₁ > T₂) respectively.\nChoose the correct option out of the following for work done if processes BC and DA are adiabatic.',
    options: ['W_AB = W_DC', 'W_AD = W_BC', 'W_BC + W_DA > 0', 'W_AB < W_CD'],
    key: 'B',
    year: '2021',
    shift: '27th July Morning Shift',
    solution:
      'Processes B → C and D → A are adiabatic transitions between the same two isothermal temperatures T₁ and T₂.\nThus W_BC = R(T₁ - T₂)/(γ - 1) and W_AD = -W_DA = R(T₁ - T₂)/(γ - 1), giving W_AD = W_BC.',
  },
  {
    num: 83,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'For a gas C_P - C_V = R in a state P and C_P - C_V = 1.10 R in a state Q, T_P and T_Q are the temperatures in two different states P and Q respectively. Then',
    options: ['T_P = T_Q', 'T_P < T_Q', 'T_P = 0.9 T_Q', 'T_P > T_Q'],
    key: 'D',
    year: '2021',
    shift: '25th July Morning Shift',
    solution:
      'A gas approaches ideal-gas behaviour (where Mayer’s relation C_P - C_V = R holds accurately) at higher temperatures (low intermolecular interaction regime). Hence T_P > T_Q.',
  },
  {
    num: 84,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A monoatomic ideal gas, initially at temperature T₁ is enclosed in a cylinder fitted with a frictionless piston. The gas is allowed to expand adiabatically to a temperature T₂ by releasing the piston suddenly. If l₁ and l₂ are the lengths of the gas column, before and after the expansion respectively, then the value of T₁/T₂ will be :',
    options: ['(l₁/l₂)^(2/3)', '(l₂/l₁)^(2/3)', 'l₂/l₁', 'l₁/l₂'],
    key: 'B',
    year: '2021',
    shift: '25th July Morning Shift',
    solution:
      'Volume V = A·l. For an adiabatic expansion of a monoatomic gas (γ = 5/3), T V^(γ-1) = constant.\nHence T₁/T₂ = (V₂/V₁)^(γ-1) = (l₂/l₁)^(5/3 - 1) = (l₂/l₁)^(2/3).',
  },
  {
    num: 85,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'The amount of heat needed to raise the temperature of 4 moles of rigid diatomic gas from 0°C to 50°C when no work is done is ___________. (R is the universal gas constant).',
    options: ['500 R', '250 R', '750 R', '175 R'],
    key: 'A',
    year: '2021',
    shift: '20th July Morning Shift',
    solution:
      'Since W = 0 (constant volume) and rigid diatomic gas has Cv = 5R/2:\nQ = nCvΔT = 4 × (5R/2) × (50 - 0) = 500 R.',
  },
  {
    num: 86,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'For an adiabatic expansion of an ideal gas, the fractional change in its pressure is equal to (where γ is the ratio of specific heats) :',
    options: ['-(1/γ) (dV/V)', '-γ (V/dV)', '-γ (dV/V)', 'dV/V'],
    key: 'C',
    year: '2021',
    shift: '18th March Evening Shift',
    solution:
      'Taking log and differentiating PV^γ = constant gives ln P + γ ln V = constant ⇒ dP/P = -γ (dV/V).',
  },
  {
    num: 87,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'An ideal gas in a cylinder is separated by a piston in such a way that the entropy of one part is S₁ and that of the other part is S₂. Given that S₁ > S₂. If the piston is removed then the total entropy of the system will be :',
    options: ['S₁ - S₂', 'S₁/S₂', 'S₁ × S₂', 'S₁ + S₂'],
    key: 'D',
    year: '2021',
    shift: '18th March Evening Shift',
    solution:
      'Entropy is an extensive additive property. When two parts with identical state conditions are combined, the total entropy is S₁ + S₂.',
  },
  {
    num: 88,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'The P-V diagram of a diatomic ideal gas system going under cyclic process as shown in figure. The work done during an adiabatic process CD is (use γ = 1.4) :',
    options: ['-500 J', '-400 J', '400 J', '200 J'],
    key: 'A',
    year: '2021',
    shift: '18th March Morning Shift',
    solution:
      'Along adiabatic C → D, P_C = 100 N/m², V_C = 4 m³ and P_D = 200 N/m², V_D = 3 m³.\nWork done W_CD = (P_C V_C - P_D V_D)/(γ - 1) = (100×4 - 200×3)/(1.4 - 1) = (400 - 600)/0.4 = -200 / 0.4 = -500 J.',
  },
  {
    num: 89,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question: 'Which one is the correct option for the two different thermodynamic processes?',
    options: ['(a) only', '(c) and (d)', '(b) and (c)', '(c) and (a)'],
    key: 'B',
    year: '2021',
    shift: '17th March Evening Shift',
    solution:
      'In (c), V–T shows vertical T = constant (isothermal) and decreasing V with rising T (possible adiabatic compression). In (d), P–T shows vertical T = constant (isothermal) and P rising faster than linearly with T (adiabatic compression P ∝ T^(γ/(γ-1))). Thus (c) and (d) are valid.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question: 'In thermodynamics, heat and work are :',
    options: [
      'Path functions',
      'Point functions',
      'Extensive thermodynamics state variables',
      'Intensive thermodynamic state variables',
    ],
    key: 'A',
    year: '2021',
    shift: '16th March Morning Shift',
    solution:
      'Both heat (Q) and work (W) depend on the thermodynamic path taken between initial and final states, so they are path functions.',
  },
  {
    num: 91,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Thermodynamic process is shown below on a P-V diagram for one mole of an ideal gas. If V₂ = 2V₁ then the ratio of temperature T₂/T₁ is :',
    options: ['√2', '1/√2', '1/2', '2'],
    key: 'A',
    year: '2021',
    shift: '25th February Evening Shift',
    solution:
      'Given PV^(1/2) = constant and PV = RT ⇒ (RT/V)V^(1/2) = constant ⇒ T V^(-1/2) = constant.\nHence T₂/T₁ = (V₂/V₁)^(1/2) = √2.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A diatomic gas, having C_p = (7/2)R and C_v = (5/2)R, is heated at constant pressure. The ratio dU : dQ : dW :',
    options: ['5 : 7 : 3', '3 : 7 : 2', '5 : 7 : 2', '3 : 5 : 2'],
    key: 'C',
    year: '2021',
    shift: '25th February Morning Shift',
    solution:
      'At constant pressure, dU = nCv dT = (5/2)nR dT, dQ = nCp dT = (7/2)nR dT, dW = nR dT.\nRatio dU : dQ : dW = 5 : 7 : 2.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'If one mole of an ideal gas at (P₁, V₁) is allowed to expand reversibly and isothermally (A to B) its pressure is reduced to one-half of the original pressure (see figure). This is followed by a constant volume cooling till its pressure is reduced to one-fourth of the initial value (B → C). Then it is restored to its initial state by a reversible adiabatic compression (C to A). The net work done by the gas is equal to :',
    options: ['-RT / [2(γ - 1)]', 'RT(ln 2 - 1/[2(γ - 1)])', 'RT ln 2', '0'],
    key: 'B',
    year: '2021',
    shift: '24th February Evening Shift',
    solution:
      '1. Isothermal expansion A → B (V₁ → 2V₁ at T): W_AB = RT ln 2.\n2. Isochoric B → C (T → T/2 since pressure drops from p₁/2 to p₁/4 at constant V = 2V₁): W_BC = 0.\n3. Adiabatic compression C → A (T/2 → T): W_CA = R(T/2 - T)/(γ - 1) = -RT / [2(γ - 1)].\nNet work W = RT(ln 2 - 1/[2(γ - 1)]).',
  },
  {
    num: 94,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Match List I with List II.\nList I: (a) Isothermal, (b) Isochoric, (c) Adiabatic, (d) Isobaric\nList II: (i) Pressure constant, (ii) Temperature constant, (iii) Volume constant, (iv) Heat content is constant\nChoose the correct answer from the options given below :',
    options: [
      '(a) - (ii), (b) - (iii), (c) - (iv), (d) - (i)',
      '(a) - (ii), (b) - (iv), (c) - (iii), (d) - (i)',
      '(a) - (iii), (b) - (ii), (c) - (i), (d) - (iv)',
      '(a) - (i), (b) - (iii), (c) - (ii), (d) - (iv)',
    ],
    key: 'A',
    year: '2021',
    shift: '24th February Morning Shift',
    solution:
      'Isothermal ↔ Temperature constant (a-ii), Isochoric ↔ Volume constant (b-iii), Adiabatic ↔ Heat content constant (c-iv), Isobaric ↔ Pressure constant (d-i). Matches option (1) / (A).',
  },
  {
    num: 95,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'n mole of a perfect gas undergoes a cyclic process ABCA (see figure) consisting of the following processes.\nA → B : Isothermal expansion at temperature T so that the volume is doubled from V₁ to V₂ = 2V₁ and pressure changes from P₁ to P₂.\nB → C : Isobaric compression at pressure P₂ to initial volume V₁.\nC → A : Isochoric change leading to change of pressure from P₂ to P₁.\nTotal work done in the complete cycle ABCA is :',
    options: ['nRT ln 2', '0', 'nRT (ln 2 - 1/2)', 'nRT (ln 2 + 1/2)'],
    key: 'C',
    year: '2021',
    shift: '24th February Morning Shift',
    solution:
      'W_AB = nRT ln(2V₁/V₁) = nRT ln 2.\nW_BC = P₂(V₁ - 2V₁) = -P₂V₁. Since P₂(2V₁) = nRT, P₂V₁ = nRT/2 ⇒ W_BC = -nRT/2.\nW_CA = 0.\nTotal work W = nRT(ln 2 - 1/2).',
  },
  {
    num: 96,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'In an adiabatic process, the density of a diatomic gas becomes 32 times its initial value. The final pressure of the gas is found to be n times the initial pressure. The value of n is :',
    options: ['128', '32', '326', '1/32'],
    key: 'A',
    year: '2020',
    shift: '5th September Evening Slot',
    solution:
      'Since ρ = m/V, P ∝ ρ^γ for an adiabatic process.\nFor a diatomic gas, γ = 7/5.\nn = P₂/P₁ = (ρ₂/ρ₁)^γ = 32^(7/5) = (2⁵)^(7/5) = 2⁷ = 128.',
  },
  {
    num: 97,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Three different processes that can occur in an ideal monoatomic gas are shown in the P vs V diagram. The paths are labelled as A → B, A → C and A → D. The change in internal energies during these process are taken as E_AB, E_AC and E_AD and the work done as W_AB, W_AC and W_AD.\nThe correct relation between these parameters are :',
    options: [
      'E_AB < E_AC < E_AD, W_AB > 0, W_AC > W_AD',
      'E_AB = E_AC = E_AD, W_AB > 0, W_AC = 0, W_AD < 0',
      'E_AB > E_AC > E_AD, W_AB < W_AC < W_AD',
      'E_AB = E_AC < E_AD, W_AB > 0, W_AC = 0, W_AD < 0',
    ],
    key: 'B',
    year: '2020',
    shift: '5th September Morning Slot',
    solution:
      'All three paths start on isotherm T₂ (point A) and end on isotherm T₁ (points B, C, D). Thus ΔT = T₁ - T₂ is the same for all three, so E_AB = E_AC = E_AD.\nAlong A → B, V increases ⇒ W_AB > 0. Along A → C, V is constant ⇒ W_AC = 0. Along A → D, V decreases ⇒ W_AD < 0.',
  },
  {
    num: 98,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Match the thermodynamic processes taking place in a system with the correct conditions. In the table : ΔQ is the heat supplied, ΔW is the work done and ΔU is change in internal energy of the system.\nProcess: (I) Adiabatic, (II) Isothermal, (III) Isochoric, (IV) Isobaric\nCondition: (1) ΔW = 0, (2) ΔQ = 0, (3) ΔU ≠ 0, ΔW ≠ 0, ΔQ ≠ 0, (4) ΔU = 0',
    options: [
      '(I) - (1), (II) - (1), (III) - (2), (IV) - (3)',
      '(I) - (2), (II) - (4), (III) - (1), (IV) - (3)',
      '(I) - (1), (II) - (2), (III) - (4), (IV) - (4)',
      '(I) - (2), (II) - (1), (III) - (4), (IV) - (3)',
    ],
    key: 'B',
    year: '2020',
    shift: '4th September Evening Slot',
    solution:
      'Adiabatic: ΔQ = 0 (2); Isothermal: ΔU = 0 (4); Isochoric: ΔW = 0 (1); Isobaric: ΔU ≠ 0, ΔW ≠ 0, ΔQ ≠ 0 (3). Thus (I)-(2), (II)-(4), (III)-(1), (IV)-(3).',
  },
  {
    num: 99,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A balloon filled with helium (32°C and 1.7 atm.) bursts. Immediately afterwards the expansion of helium can be considered as',
    options: [
      'Irreversible adiabatic',
      'Reversible adiabatic',
      'Irreversible isothermal',
      'Reversible isothermal',
    ],
    key: 'A',
    year: '2020',
    shift: '3rd September Morning Slot',
    solution:
      'Bursting of a balloon is very sudden (practically zero time for heat exchange ⇒ adiabatic) and non-equilibrium/non-quasistatic (irreversible). Hence irreversible adiabatic.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Which of the following is an equivalent cyclic process corresponding to the thermodynamic cycle given in the figure ? where, 1 → 2 is adiabatic. (Graphs are schematic and are not to scale)',
    options: [
      'Diagram (A): V-T triangle with curved 1→2 and bottom-left vertex 3',
      'Diagram (B): V-T cycle with 3→1 horizontal right (constant V), 1→2 straight line up-left, 2→3 straight line through origin down-left',
      'Diagram (C): V-T cycle with 3→2 horizontal right and curved 2→1',
      'Diagram (D): V-T triangle with 2→1 going down-right and 1→3 left',
    ],
    key: 'B',
    year: '2020',
    shift: '9th January Morning Slot',
    solution:
      'From the P–V diagram: 3 → 1 is isochoric heating (V constant, T increases → horizontal right on V–T), 1 → 2 is adiabatic expansion (V increases, T decreases → up-left), and 2 → 3 is isobaric compression (V ∝ T → straight line down-left toward origin). This matches diagram (B).',
  },
  {
    num: 101,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A thermodynamic cycle xyzx is shown on a V-T diagram. The P-V diagram that best describes this cycle is : (Diagrams are schematic and not to scale)',
    options: [
      'Diagram (A): P-V cycle with x→y isobar right, y→z isochore down, z→x isothermal curve up-left',
      'Diagram (B): P-V cycle with x→z isobar right, z→y isochore down, y→x curve',
      'Diagram (C): P-V right triangle with z→x vertical up, x→y straight slope down-right, y→z horizontal left',
      'Diagram (D): P-V triangle with x→z straight slope and z→y horizontal left',
    ],
    key: 'A',
    year: '2020',
    shift: '8th January Morning Slot',
    solution:
      'On V–T: x → y passes through origin (V ∝ T ⇒ isobaric expansion, P constant while V increases); y → z has constant V while T drops (isochoric cooling ⇒ vertical drop in P); z → x has constant T while V drops (isothermal compression ⇒ hyperbola up-left). This matches (A).',
  },
  {
    num: 102,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A litre of dry air at STP expands adiabatically to a volume of 3 litres. If γ = 1.40, the work done by air is : (3^(1.4) = 4.6555) [Take air to be an ideal gas]',
    options: ['60.7 J', '100.8 J', '90.5 J', '48 J'],
    key: 'C',
    year: '2020',
    shift: '7th January Morning Slot',
    solution:
      'At STP, P₁ ≈ 1.013 × 10⁵ Pa, V₁ = 1 L = 10⁻³ m³, V₂ = 3 × 10⁻³ m³.\nP₂ = P₁(1/3)^(1.4) = P₁ / 4.6555.\nW = (P₁V₁ - P₂V₂)/(γ - 1) = (1.013 × 10⁵ × 10⁻³)(1 - 3/4.6555) / 0.4 = 101.3 × (1.6555/4.6555) / 0.4 ≈ 90.1 J ≈ 90.5 J.',
  },
  {
    num: 103,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A diatomic gas with rigid molecules does 10 J of work when expanded at constant pressure. What would be the heat energy absorbed by the gas, in this process ?',
    options: ['35 J', '30 J', '25 J', '40 J'],
    key: 'A',
    year: '2019',
    shift: '12th April Evening Slot',
    solution:
      'For rigid diatomic molecules, γ = 7/5. At constant pressure, Q = [γ/(γ - 1)] W = (7/2) × 10 = 35 J.',
  },
  {
    num: 104,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A sample of an ideal gas is taken through the cyclic process abca as shown in the figure. The change in the internal energy of the gas along the path ca is –180 J. The gas absorbs 250 J of heat along the path ab and 60 J along the path bc. The work done by the gas along the path abc is:',
    options: ['120 J', '130 J', '100 J', '140 J'],
    key: 'B',
    year: '2019',
    shift: '12th April Morning Slot',
    solution:
      'Since it is a cycle, ΔU_abc = -ΔU_ca = +180 J.\nHeat absorbed along abc: Q_abc = Q_ab + Q_bc = 250 + 60 = 310 J.\nBy the First Law, W_abc = Q_abc - ΔU_abc = 310 - 180 = 130 J.',
  },
  {
    num: 105,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'One mole of ideal gas passes through a process where pressure and volume obey the relation P = P₀[1 - (1/2)(V₀/V)²]. Here P₀ and V₀ are constants. Calculate the change in the temperature of the gas if its volume changes from V₀ to 2V₀',
    options: ['(3/4)(P₀V₀/R)', '(1/2)(P₀V₀/R)', '(5/4)(P₀V₀/R)', '(1/4)(P₀V₀/R)'],
    key: 'C',
    year: '2019',
    shift: '10th April Evening Slot',
    solution:
      'At V₁ = V₀: P₁ = P₀(1 - 1/2) = P₀/2 ⇒ T₁ = P₁V₁/R = P₀V₀/(2R).\nAt V₂ = 2V₀: P₂ = P₀(1 - 1/8) = (7/8)P₀ ⇒ T₂ = P₂V₂/R = (7/4) P₀V₀/R.\nΔT = T₂ - T₁ = (7/4 - 1/2) P₀V₀/R = (5/4) P₀V₀/R.',
  },
  {
    num: 106,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'When heat Q is supplied to a diatomic gas of rigid molecules, at constant volume its temperature increases by ΔT. The heat required to produce the same change in temperature, at a constant pressure is :',
    options: ['(7/5)Q', '(3/2)Q', '(2/3)Q', '(5/3)Q'],
    key: 'A',
    year: '2019',
    shift: '10th April Evening Slot',
    solution:
      'Q = nCvΔT and Q_P = nCpΔT ⇒ Q_P / Q = Cp / Cv = γ = 7/5 (for rigid diatomic gas). Hence Q_P = (7/5)Q.',
  },
  {
    num: 107,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A cylinder with fixed capacity of 67.2 lit contains helium gas at STP. The amount of heat needed to raise the temperature of the gas by 20°C is : [Given that R = 8.31 J mol⁻¹ K⁻¹]',
    options: ['374 J', '700 J', '748 J', '350 J'],
    key: 'C',
    year: '2019',
    shift: '10th April Morning Slot',
    solution:
      'At STP, n = 67.2 / 22.4 = 3 moles. Helium is monoatomic (Cv = 3R/2).\nFixed capacity ⇒ isochoric: Q = nCvΔT = 3 × (3/2) × 8.31 × 20 = 747.9 J ≈ 748 J.',
  },
  {
    num: 108,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'n moles of an ideal gas with constant volume heat capacity C_V undergo an isobaric expansion by certain volume. The ratio of the work done in the process, to the heat supplied is :',
    options: ['nR / (C_V - nR)', '4nR / (C_V - nR)', '4nR / (C_V + nR)', 'nR / (C_V + nR)'],
    key: 'D',
    year: '2019',
    shift: '10th April Morning Slot',
    solution:
      'Note C_V here is the total heat capacity (or molar: nC_V vs C_V as total capacity where C_P - C_V = nR): W = nRΔT and Q = C_P ΔT = (C_V + nR)ΔT, so W/Q = nR / (C_V + nR).',
  },
  {
    num: 109,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Following figure shows two processes A and B for a gas. If ΔQ_A and ΔQ_B are the amount of heat absorbed by the system in two cases, and ΔU_A and ΔU_B are changes in internal energies, respectively, then :',
    options: [
      'ΔQ_A > ΔQ_B ; ΔU_A > ΔU_B',
      'ΔQ_A < ΔQ_B ; ΔU_A < ΔU_B',
      'ΔQ_A > ΔQ_B ; ΔU_A = ΔU_B',
      'ΔQ_A = ΔQ_B ; ΔU_A = ΔU_B',
    ],
    key: 'C',
    year: '2019',
    shift: '9th April Morning Slot',
    solution:
      'Internal energy is a state function, and both paths connect the same states i and f, so ΔU_A = ΔU_B.\nThe area under curve A on the P–V diagram is larger than under B, so W_A > W_B ⇒ ΔQ_A > ΔQ_B.',
  },
  {
    num: 110,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The given diagram shows four processes i.e., isochoric, isobaric, isothermal and adiabatic. The correct assignment of the processes, in the same order is given by :-',
    options: ['d a b c', 'a d b c', 'd a c b', 'a d c b'],
    key: 'A',
    year: '2019',
    shift: '8th April Evening Slot',
    solution:
      'Isochoric (constant V, vertical line): d. Isobaric (constant P, horizontal line): a. Isothermal (less steep curve): b. Adiabatic (steeper curve): c.\nIn the requested order (isochoric, isobaric, isothermal, adiabatic): d a b c.',
  },
  {
    num: 111,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question: 'For the given cyclic process CAB as shown for a gas, the work done is :',
    options: ['1 J', '10 J', '5 J', '30 J'],
    key: 'B',
    year: '2019',
    shift: '12th January Morning Slot',
    solution:
      'The cycle C → A → B → C is clockwise, forming a right triangle with base ΔV = 5 - 1 = 4 m³ and height ΔP = 6 - 1 = 5 Pa.\nWork done = Area = (1/2) × 4 × 5 = 10 J.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'In a process, temperature and volume of one mole of an ideal monoatomic gas are varied according to the relation VT = K, where K is a constant. In this process the temperature of the gas is increased by ΔT. The amount of heat absorbed by gas is (R is gas constant) :',
    options: ['(1/2) KRΔT', '(1/2) RΔT', '(3/2) RΔT', '(2K/3) ΔT'],
    key: 'B',
    year: '2019',
    shift: '11th January Evening Slot',
    solution:
      'VT = K ⇒ V(PV/R) = K ⇒ PV² = constant (polytropic index x = 2).\nMolar heat capacity C = Cv + R/(1 - x) = (3/2)R + R/(1 - 2) = (3/2)R - R = R/2.\nHence heat absorbed Q = nCΔT = (1/2)RΔT.',
  },
  {
    num: 113,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A rigid diatomic ideal gas undergoes an adiabatic process at room temperature. The relation between temperature and volume for this process is TV^x = constant, then x is :',
    options: ['5/3', '2/5', '3/5', '2/3'],
    key: 'B',
    year: '2019',
    shift: '11th January Morning Slot',
    solution:
      'For a rigid diatomic gas, γ = 7/5.\nIn an adiabatic process, TV^(γ-1) = constant, so x = γ - 1 = 7/5 - 1 = 2/5.',
  },
  {
    num: 114,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Half mole of an ideal monoatomic gas is heated at constant pressure of 1 atm from 20°C to 90°C. Work done by gas is close to – (Gas constant R = 8.31 J/mol.K)',
    options: ['581 J', '73 J', '146 J', '291 J'],
    key: 'D',
    year: '2019',
    shift: '10th January Evening Slot',
    solution:
      'At constant pressure, W = nRΔT = 0.5 × 8.31 × (90 - 20) = 0.5 × 8.31 × 70 = 290.85 J ≈ 291 J.',
  },
  {
    num: 115,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A 15 g mass of nitrogen gas is enclosed in a vessel at a temperature 27°C. Amount of heat transferred to the gas, so that rms velocity of molecules is doubled, is about : [Take R = 8.3 J/K mole]',
    options: ['0.9 kJ', '6 kJ', '10 kJ', '14 kJ'],
    key: 'C',
    year: '2019',
    shift: '9th January Evening Slot',
    solution:
      'Moles n = 15/28. Doubling v_rms multiplies T by 4: T₁ = 300 K, T₂ = 1200 K ⇒ ΔT = 900 K.\nAt constant volume (diatomic Cv = 5R/2): Q = (15/28) × (5/2) × 8.3 × 900 ≈ 10004 J ≈ 10 kJ.',
  },
  {
    num: 116,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A gas can be taken from A to B via two different processes ACB and ADB.\nWhen path ACB is used 60 J of heat flows into the system and 30 J of work is done by the system. If path ADB is used work done by the system is 10 J. The heat flow into the system in path ADB is :',
    options: ['40 J', '80 J', '100 J', '20 J'],
    key: 'A',
    year: '2019',
    shift: '9th January Morning Slot',
    solution:
      'Along path ACB: ΔU = Q - W = 60 - 30 = 30 J.\nSince ΔU depends only on endpoints A and B, along path ADB: Q_ADB = ΔU + W_ADB = 30 + 10 = 40 J.',
  },
  {
    num: 117,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'One mole of an ideal monoatomic gas is taken along the path ABCA as shown in the PV diagram. The maximum temperature attained by the gas along the path BC is given by :',
    options: [
      '(25/16) (P₀V₀/R)',
      '(25/8) (P₀V₀/R)',
      '(25/4) (P₀V₀/R)',
      '(5/8) (P₀V₀/R)',
    ],
    key: 'B',
    year: '2018',
    shift: '16th April Morning Slot',
    solution:
      'Line BC joins (V₀, 3P₀) and (2V₀, P₀): P(V) = 3P₀ - (2P₀/V₀)(V - V₀) = 5P₀ - (2P₀/V₀)V.\nFor 1 mole, RT = PV = 5P₀V - (2P₀/V₀)V².\nMaximizing T: d(RT)/dV = 5P₀ - (4P₀/V₀)V = 0 ⇒ V = 5V₀/4, P = 5P₀/2.\nThus T_max = PV/R = (5P₀/2)(5V₀/4)/R = (25/8)(P₀V₀/R).',
  },
  {
    num: 118,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Two moles of an ideal monatomic gas occupies a volume V at 27°C. The gas expands adiabatically to a volume 2 V. Calculate (a) the final temperature of the gas and (b) change in its internal energy.',
    options: [
      '(a) 195 K (b) 2.7 kJ',
      '(a) 189 K (b) 2.7 kJ',
      '(a) 195 K (b) -2.7 kJ',
      '(a) 189 K (b) -2.7 kJ',
    ],
    key: 'D',
    year: '2018',
    shift: 'Offline',
    solution:
      'For monoatomic gas γ = 5/3 and T₁ = 300 K.\n(a) T₂ = T₁ (V/2V)^(2/3) = 300 / 2^(2/3) ≈ 300 / 1.5874 ≈ 189 K.\n(b) ΔU = nCv(T₂ - T₁) = 2 × (3/2) × 8.31 × (189 - 300) ≈ -2767 J ≈ -2.7 kJ.',
  },
  {
    num: 119,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'One mole of an ideal monoatomic gas is compressed isothermally in a rigid vessel to double its pressure at room temperature, 27°C. The work done on the gas will be :',
    options: ['300 R', '300 R ln 6', '300 R ln 2', '300 R ln 7'],
    key: 'C',
    year: '2018',
    shift: '15th April Morning Slot',
    solution:
      'For isothermal compression of 1 mole from P to 2P at T = 300 K, work done on the gas is W = nRT ln(P_f/P_i) = 1 × R × 300 ln 2 = 300 R ln 2.',
  },
  {
    num: 120,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'For the P-V diagram given for an ideal gas (P = Constant/V from 1 to 2), out of the following which one correctly represents the T-P diagram ?',
    options: [
      'Diagram (A): T increases linearly with P from 1 to 2',
      'Diagram (B): Vertical line at constant P with 1 at bottom and 2 at top',
      'Diagram (C): Horizontal line at constant T with 2 on the left (low P) and 1 on the right (high P)',
      'Diagram (D): Horizontal line at constant T with 1 on the left and 2 on the right',
    ],
    key: 'C',
    year: '2017',
    shift: '9th April Morning Slot',
    solution:
      'PV = constant implies an isothermal process (T = constant, horizontal line on T–P diagram). From state 1 to state 2, V increases so pressure P decreases (1 is at higher P on the right, 2 is at lower P on the left). This matches graph (C).',
  },
  {
    num: 121,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'C_P and C_V are specific heats at constant pressure and constant volume respectively. It is observed that\nC_P - C_V = a for hydrogen gas\nC_P - C_V = b for nitrogen gas\nThe correct relation between a and b is',
    options: ['a = 28 b', 'a = 1/14 b', 'a = b', 'a = 14 b'],
    key: 'D',
    year: '2017',
    shift: 'Offline',
    solution:
      'Here C_P and C_V are specific heats per unit mass, so c_p - c_v = R / M.\nFor H₂ (M = 2): a = R/2. For N₂ (M = 28): b = R/28.\nTherefore a/b = 28/2 = 14 ⇒ a = 14 b.',
  },
  {
    num: 122,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'The ratio of work done by an ideal monoatomic gas to the heat supplied to it in an isobaric process is :',
    options: ['3/5', '2/3', '3/2', '2/5'],
    key: 'D',
    year: '2016',
    shift: '9th April Morning Slot',
    solution:
      'For an isobaric process of a monoatomic gas (Cp = 5R/2): W/Q = nRΔT / (nCpΔT) = R / (5R/2) = 2/5.',
  },
  {
    num: 123,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An ideal gas undergoes a quasi static, reversible process in which its molar heat capacity C remains constant. If during this process the relation of pressure P and volume V is given by PV^n = constant, then n is given by (Here C_p and C_v are molar specific heat at constant pressure and constant volume, respectively):',
    options: [
      'n = (C_p - C)/(C - C_v)',
      'n = (C - C_v)/(C - C_p)',
      'n = C_p/C_v',
      'n = (C - C_p)/(C - C_v)',
    ],
    key: 'D',
    year: '2016',
    shift: 'Offline',
    solution:
      'For polytropic process PV^n = constant, molar heat capacity C = C_v + R/(1 - n) = C_v + (C_p - C_v)/(1 - n).\nSolving for 1 - n: C - C_v = (C_p - C_v)/(1 - n) ⇒ n = 1 - (C_p - C_v)/(C - C_v) = (C - C_p)/(C - C_v).',
  },
  {
    num: 124,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      "'n' moles of an ideal gas undergoes a process A → B as shown in the figure. The maximum temperature of the gas during the process will be :",
    options: [
      '9P₀V₀ / (2nR)',
      '9P₀V₀ / (nR)',
      '9P₀V₀ / (4nR)',
      '3P₀V₀ / (2nR)',
    ],
    key: 'C',
    year: '2016',
    shift: 'Offline',
    solution:
      'Line AB connects (V₀, 2P₀) and (2V₀, P₀): P = 3P₀ - (P₀/V₀)V.\nThen nRT = PV = 3P₀V - (P₀/V₀)V², which attains its maximum at V = 3V₀/2, P = 3P₀/2.\nThus T_max = (3P₀/2)(3V₀/2)/(nR) = 9P₀V₀ / (4nR).',
  },
  {
    num: 125,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An ideal gas goes through a reversible cycle a → b → c → d which has the V - T diagram shown below. Process d → a and b → c are adiabatic.\nThe corresponding P - V diagram for the process is (all figures are schematic and not drawn to scale) :',
    options: [
      'Diagram (A): P-V cycle clockwise a (top-left) → b (top-right) horizontal, b→c down-right, c→d horizontal left, d→a up-left',
      'Diagram (B): P-V cycle d (top-left) → c (top-right) horizontal, c→b down-right, b→a horizontal left, a→d up-left',
      'Diagram (C): P-V cycle a→b→c→d with c→d slanted',
      'Diagram (D): P-V cycle d→c→b→a with opposite arrows',
    ],
    key: 'A',
    year: '2015',
    shift: '10th April Morning Slot',
    solution:
      'On V–T: a → b has V/T constant (line toward origin ⇒ isobaric expansion at high pressure P_ab), b → c is adiabatic expansion (P drops, V increases), c → d is isobaric compression at lower pressure, and d → a is adiabatic compression (P rises, V decreases). This corresponds to P–V diagram (A).',
  },
  {
    num: 126,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '[Official Key: Dropped / Bonus] A solid body of constant heat capacity 1 J/°C is being heated by keeping it in contact with reservoirs in two ways:\n(i) Sequentially keeping in contact with 2 reservoirs such that each reservoir supplies same amount of heat.\n(ii) Sequentially keeping in contact with 8 reservoirs such that each reservoir supplies same amount of heat.\nIn both the cases body is brought from initial temperature 100°C to final temperature 200°C. Entropy change of the body in the two cases respectively is :',
    options: ['ln 2, 2 ln 2', '2 ln 2, 8 ln 2', 'ln 2, 4 ln 2', 'ln 2, ln 2'],
    key: 'D',
    isUngraded: true,
    isMultiCorrectNote:
      'Official Key: Dropped / Bonus (Entropy is a state function ⇒ equal in both cases; intended key D: ln 2, ln 2, though using Kelvin gives ln(473/373))',
    year: '2015',
    shift: 'Offline',
    solution:
      'Since entropy is a state function, ΔS of the body depends only on its initial and final temperatures, not on the number of reservoirs (so both cases give the same value).\nIntended key in JEE Main 2015 was (D) ln 2, ln 2 (by writing ln(200/100)), though converting temperatures strictly to Kelvin gives ln(473/373), which led ExamGOAL/NTA to mark this question as Bonus / Scan QR.',
  },
  {
    num: 127,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Consider a spherical shell of radius R at temperature T. The black body radiation inside it can be considered as an ideal gas of photons with internal energy per unit volume u = U/V ∝ T⁴ and pressure p = (1/3)(U/V). If the shell now undergoes an adiabatic expansion the relation between T and R is:',
    options: ['T ∝ 1/R', 'T ∝ 1/R³', 'T ∝ e^(-R)', 'T ∝ e^(-3R)'],
    key: 'A',
    year: '2015',
    shift: 'Offline',
    solution:
      'For photon gas, U = a V T⁴ and p = U/(3V) = a T⁴/3. In an adiabatic expansion, dU + p dV = 0:\nd(V T⁴) + (1/3)T⁴ dV = 0 ⇒ (4/3) T⁴ dV + 4 V T³ dT = 0 ⇒ dV/(3V) + dT/T = 0.\nThus V T³ = constant. Since V ∝ R³, R³ T³ = constant ⇒ T ∝ 1/R.',
  },
  {
    num: 128,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A gas is compressed from a volume of 2 m³ to a volume of 1 m³ at a constant pressure of 100 N/m². Then it is heated at constant volume by supplying 150 J of energy. As a result, the internal energy of the gas :',
    options: [
      'Increases by 250 J',
      'Decreases by 250 J',
      'Increases by 50 J',
      'Decreases by 50 J',
    ],
    key: 'A',
    year: '2014',
    shift: '19th April Morning Slot',
    solution:
      'Isobaric compression work done by gas: W₁ = 100(1 - 2) = -100 J.\nTotal heat Q = 150 J (if step 1 is thermally insulated/work energy change + step 2 constant-volume heating): ΔU = Q - W = 150 - (-100) = +250 J.',
  },
  {
    num: 129,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'During an adiabatic compression, 830 J of work is done on 2 moles of a diatomic ideal gas to reduce its volume by 50%. The change in its temperature is nearly : (R = 8.3 JK⁻¹ mol⁻¹)',
    options: ['40 K', '33 K', '20 K', '14 K'],
    key: 'C',
    year: '2014',
    shift: '11th April Morning Slot',
    solution:
      'In an adiabatic compression, ΔQ = 0, so ΔU = W_on = 830 J.\nFor 2 moles of a diatomic gas (Cv = 5R/2): nCvΔT = 830 ⇒ 2 × (5/2) × 8.3 × ΔT = 830 ⇒ 41.5 ΔT = 830 ⇒ ΔT = 20 K.',
  },
  {
    num: 130,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The equation of state for a gas is given by PV = nRT + αV, where n is the number of moles and α is a positive constant. The initial temperature and pressure of one mole of the gas contained in a cylinder are T₀ and P₀ respectively. The work done by the gas when its temperature doubles isobarically will be :',
    options: ['(P₀T₀R)/(P₀ - α)', '(P₀T₀R)/(P₀ + α)', 'P₀T₀R ln 2', 'P₀T₀R'],
    key: 'A',
    year: '2014',
    shift: '9th April Morning Slot',
    solution:
      'For 1 mole at constant pressure P₀: (P₀ - α)V = RT ⇒ ΔV = RΔT / (P₀ - α).\nWhen T doubles from T₀ to 2T₀ (ΔT = T₀), work done is W = P₀ΔV = P₀T₀R / (P₀ - α).',
  },
  {
    num: 131,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'One mole of a diatomic ideal gas undergoes a cyclic process ABC as shown in figure. The process BC is adiabatic. The temperatures at A, B and C are 400 K, 800 K and 600 K respectively. Choose the correct statement :',
    options: [
      'The change in internal energy in whole cyclic process is 250 R.',
      'The change in internal energy in the process CA is 700 R.',
      'The change in internal energy in the process AB is -350 R.',
      'The change in internal energy in the process BC is -500 R.',
    ],
    key: 'D',
    year: '2014',
    shift: 'Offline',
    solution:
      'For 1 mole of a diatomic gas, Cv = 5R/2.\nIn process B → C: ΔU_BC = 1 × (5R/2) × (T_C - T_B) = (5R/2)(600 - 800) = -500 R.',
  },
  {
    num: 132,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A sample of gas expands from V₁ to V₂. In which of the following, the work done will be greatest?',
    options: [
      'Same in all processes',
      'Isobaric process',
      'Isothermal process',
      'Adiabatic process',
    ],
    key: 'B',
    year: '2013',
    shift: '25th April Morning Slot',
    solution:
      'Work done is the area under the P–V curve from V₁ to V₂. As seen in the diagram, the isobaric curve encloses the maximum area.',
  },
  {
    num: 133,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'This question has Statement-1 and Statement-2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement 1: The internal energy of a perfect gas is entirely kinetic and depends only on absolute temperature of the gas and not on its pressure or volume.\nStatement 2: A perfect gas is heated keeping pressure constant and later at constant volume. For the same amount of heat the temperature of the gas at constant pressure is lower than that at constant volume.',
    options: [
      'Statement-1 is true, Statement-2 is true and Statement-2 is the correct explanation of Statement-1.',
      'Statement-1 is true, Statement-2 is false.',
      'Statement-1 is true, Statement-2 is true but Statement-2 is not the correct explanation of Statement-1.',
      'Statement-1 is false, Statement-2 is true.',
    ],
    key: 'C',
    year: '2013',
    shift: '23rd April Morning Slot',
    solution:
      'Both statements are individually true (Statement 2 follows because part of heat at constant P goes into expansion work since Cp > Cv), but Statement 2 does not explain why internal energy of a perfect gas is purely kinetic.',
  },
  {
    num: 134,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Given that 1 g of water in liquid phase has volume 1 cm³ and in vapour phase 1671 cm³ at atmospheric pressure and the latent heat of vaporization of water is 2256 J/g; the change in the internal energy in joules for 1 g of water at 373 K when it changes from liquid phase to vapour phase at the same temperature is :',
    options: ['2256', '167', '2089', '1'],
    key: 'C',
    year: '2013',
    shift: '22nd April Morning Slot',
    solution:
      'Q = 1 × 2256 = 2256 J. Work done W = PΔV = 1.013 × 10⁵ × (1671 - 1) × 10⁻⁶ ≈ 167 J.\nΔU = Q - W = 2256 - 167 = 2089 J.',
  },
  {
    num: 135,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      "An ideal gas at atmospheric pressure is adiabatically compressed so that its density becomes 32 times of its initial value. If the final pressure of gas is 128 atmospheres, the value of 'γ' of the gas is :",
    options: ['1.5', '1.4', '1.3', '1.6'],
    key: 'B',
    year: '2013',
    shift: '22nd April Morning Slot',
    solution:
      'Since P ∝ ρ^γ in an adiabatic process: 128 = 32^γ ⇒ 2⁷ = 2^(5γ) ⇒ γ = 7/5 = 1.4.',
  },
  {
    num: 136,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A certain amount of gas is taken through a cyclic process (A B C D A) that has two isobars, one isochore and one isothermal. The cycle can be represented on a P - V indicator diagram as :',
    options: [
      'Diagram (A): A→B isochore, B→C isobar, C→D tilted straight line, D→A isobar',
      'Diagram (B): A→B isochore, B→C isobar, C→D curved downward-left, D→A isobar',
      'Diagram (C): A→B vertical isochore up, B→C horizontal isobar right, C→D isothermal hyperbola down-right, D→A horizontal isobar left',
      'Diagram (D): A→B isochore, B→C isobar, C→D concave-upward curve, D→A isobar',
    ],
    key: 'C',
    year: '2013',
    shift: '22nd April Morning Slot',
    solution:
      'On a P–V diagram: two isobars are horizontal lines (B→C and D→A), one isochore is a vertical line (A→B), and one isothermal is a smooth rectangular hyperbola bowing toward the origin (C→D with V_D > V_C and P_D < P_C), which matches (C).',
  },
  {
    num: 137,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'There are two identical chambers, completely thermally insulated from surroundings. Both chambers have a partition wall dividing the chambers in two compartments. Compartment 1 is filled with an ideal gas and Compartment 3 is filled with a real gas. Compartments 2 and 4 are vacuum. A small hole (orifice) is made in the partition walls and the gases are allowed to expand in vacuum.\nStatement - 1 : No change in the temperature of the gas takes place when ideal gas expands in vacuum. However, the temperature of real gas goes down (cooling) when it expands in vacuum.\nStatement - 2 : The internal energy of an ideal gas is only kinetic. The internal energy of a real gas is kinetic as well as potential.',
    options: [
      'Statement-1 is false and Statement-2 is true.',
      'Statement-1 and Statement-2 both are true. Statement-2 is the correct explanation of Statement-1.',
      'Statement-1 is true and Statement-2 is false.',
      'Statement-1 and Statement-2 both are true. Statement-2 is not correct explanation of Statement-1.',
    ],
    key: 'B',
    year: '2013',
    shift: '9th April Morning Slot',
    solution:
      'During adiabatic free expansion into vacuum, Q = 0 and W = 0 ⇒ U_total = constant. For an ideal gas, U depends only on T (purely kinetic), so T stays constant. For a real gas, expanding increases separation against intermolecular attraction, increasing PE and decreasing KE (cooling). Thus both are true and Statement-2 explains Statement-1.',
  },
  {
    num: 138,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'The above p-v diagram represents the thermodynamic cycle of an engine, operating with an ideal monatomic gas. The amount of heat, extracted from the source in a single cycle is',
    options: ['p₀v₀', '(13/2)p₀v₀', '(11/2)p₀v₀', '4p₀v₀'],
    key: 'B',
    year: '2013',
    shift: 'Offline',
    solution:
      'Heat is absorbed along D → A (isochoric heating: P₀→2P₀ at V₀) and A → B (isobaric expansion: V₀→2V₀ at 2P₀).\nFor monoatomic gas (Cv = 3R/2, Cp = 5R/2):\nQ_DA = (3/2) V₀ (2P₀ - P₀) = (3/2) P₀V₀.\nQ_AB = (5/2) (2P₀) (2V₀ - V₀) = 5 P₀V₀.\nTotal heat extracted Q_in = (3/2 + 5) P₀V₀ = (13/2) p₀v₀.',
  },
  {
    num: 139,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An ideal monatomic gas with pressure P, volume V and temperature T is expanded isothermally to a volume 2V and a final pressure P_i. If the same gas is expanded adiabatically to a volume 2V, the final pressure is P_a. The ratio P_a/P_i is',
    options: ['2^(-1/3)', '2^(1/3)', '2^(2/3)', '2^(-2/3)'],
    key: 'D',
    year: '2012',
    shift: '26th May',
    solution:
      'Isothermal: P_i = P/2. Adiabatic (γ = 5/3): P_a = P / 2^(5/3).\nRatio P_a / P_i = (P / 2^(5/3)) / (P / 2) = 2^(1 - 5/3) = 2^(-2/3).',
  },
  {
    num: 140,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      "The pressure of an ideal gas varies with volume as P = αV, where α is a constant. One mole of the gas is allowed to undergo expansion such that its volume becomes 'm' times its initial volume. The work done by the gas in the process is",
    options: [
      '(αV/2)(m² - 1)',
      '(α²V²/2)(m² - 1)',
      '(α/2)(m² - 1)',
      '(αV²/2)(m² - 1)',
    ],
    key: 'D',
    year: '2012',
    shift: '19th May',
    solution:
      'W = ∫[V to mV] αV dV = (α/2)[(mV)² - V²] = (αV²/2)(m² - 1).',
  },
  {
    num: 141,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A given ideal gas with γ = C_p/C_v = 1.5 at a temperature T. If the gas is compressed adiabatically to one-fourth of its initial volume, the final temperature will be',
    options: ['2√2 T', '4 T', '2 T', '8 T'],
    key: 'C',
    year: '2012',
    shift: '12th May',
    solution:
      'T_f = T (V_i / V_f)^(γ-1) = T × 4^(1.5 - 1) = T × 4^(1/2) = 2T.',
  },
  {
    num: 142,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'n moles of an ideal gas undergo a process A → B as shown in the figure. Maximum temperature of the gas during the process is',
    options: ['9P₀V₀ / (nR)', '3P₀V₀ / (2nR)', '9P₀V₀ / (2nR)', '9P₀V₀ / (4nR)'],
    key: 'D',
    year: '2012',
    shift: '12th May',
    solution:
      'Along the straight line from (V₀, 2P₀) to (2V₀, P₀), P = 3P₀ - (P₀/V₀)V, so nRT = 3P₀V - (P₀/V₀)V².\nMaximizing gives V = 3V₀/2, P = 3P₀/2 ⇒ T_max = 9P₀V₀ / (4nR).',
  },
  {
    num: 143,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement 1: In an adiabatic process, change in internal energy of a gas is equal to work done on/by the gas in the process.\nStatement 2: The temperature of a gas remains constant in an adiabatic process.',
    options: [
      'Statement 1 is true, Statement 2 is true, Statement 2 is a correct explanation of Statement 1.',
      'Statement 1 is true, Statement 2 is false.',
      'Statement 1 is false, Statement 2 is true.',
      'Statement 1 is false, Statement 2 is true, Statement 2 is not a correct explanation of Statement 1.',
    ],
    key: 'B',
    year: '2012',
    shift: '7th May',
    solution:
      'In an adiabatic process, ΔQ = 0, so |ΔU| = |W| (Statement 1 is true), whereas temperature generally changes because internal energy changes (Statement 2 is false; temperature is constant in an isothermal process).',
  },
  {
    num: 144,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Helium gas goes through a cycle ABCD (consisting of two isochoric and isobaric lines) as shown in figure. Efficiency of this cycle is nearly : (Assume the gas to be close to ideal gas)',
    options: ['15.4%', '9.1%', '10.5%', '12.5%'],
    key: 'A',
    year: '2012',
    shift: 'Offline',
    solution:
      'Net work W = (2P₀ - P₀)(2V₀ - V₀) = P₀V₀.\nHeat absorbed occurs along A → B (isochoric heating) and B → C (isobaric expansion). For He (Cv = 3R/2, Cp = 5R/2):\nQ_in = (3/2)V₀(2P₀ - P₀) + (5/2)(2P₀)(2V₀ - V₀) = (13/2)P₀V₀.\nEfficiency η = W/Q_in = 2/13 ≈ 15.38% ≈ 15.4%.',
  },
  {
    num: 145,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      "A thermally insulated vessel contains an ideal gas of molecular mass M and ratio of specific heats γ. It is moving with speed v and it's suddenly brought to rest. Assuming no heat is lost to the surroundings, its temperature increases by:",
    options: [
      '[(γ - 1)/(2γR)] Mv² K',
      '[γ M v² / (2R)] K',
      '[(γ - 1)/(2R)] Mv² K',
      '[(γ - 1)/(2(γ + 1)R)] Mv² K',
    ],
    key: 'C',
    year: '2011',
    shift: 'Offline',
    solution:
      'Kinetic energy (1/2)m v² = nCvΔT = (m/M)[R/(γ - 1)]ΔT ⇒ ΔT = [(γ - 1)/(2R)] Mv² K.',
  },
  {
    num: 146,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Two moles of helium gas are taken over the cycle ABCD, as shown in the P-T diagram.\nAssuming the gas to be ideal the work done on the gas in taking it from A to B is :',
    options: ['300 R', '400 R', '500 R', '200 R'],
    key: 'B',
    year: '2009',
    shift: 'Offline',
    solution:
      'Process A → B is isobaric expansion from 300 K to 500 K for n = 2 moles.\nMagnitude of work W = nRΔT = 2 × R × (500 - 300) = 400 R.',
  },
  {
    num: 147,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Two moles of helium gas are taken over the cycle ABCD, as shown in the P-T diagram.\nThe work done on the gas in taking it from D to A is :',
    options: ['+414 R', '-690 R', '+690 R', '-414 R'],
    key: 'A',
    year: '2009',
    shift: 'Offline',
    solution:
      'D → A is isothermal compression at T = 300 K from P_D = 1×10⁵ Pa to P_A = 2×10⁵ Pa.\nWork done ON the gas = +nRT ln(P_A/P_D) = 2 × R × 300 × ln 2 ≈ 600 × 0.693 R ≈ +414 R.',
  },
  {
    num: 148,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'Two moles of helium gas are taken over the cycle ABCD, as shown in the P-T diagram.\nThe net work done on the gas in the cycle ABCDA is:',
    options: ['276 R', '1076 R', '1904 R', 'zero'],
    key: 'A',
    year: '2009',
    shift: 'Offline',
    solution:
      'W_AB = -400 R (expansion), W_BC = -2R(500) ln 2 = -693 R, W_CD = +400 R (compression), W_DA = +414 R.\nNet magnitude |W| = |-400 - 690 + 400 + 414|R = 276 R.',
  },
  {
    num: 149,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'An insulated container of gas has two chambers separated by an insulating partition. One of the chambers has volume V₁ and contains ideal gas at pressure P₁ and temperature T₁. The other chamber has volume V₂ and contains ideal gas at pressure P₂ and temperature T₂. If the partition is removed without doing any work on the gas, the final equilibrium temperature of the gas in the container will be',
    options: [
      'T₁T₂(P₁V₁ + P₂V₂) / (P₁V₁T₂ + P₂V₂T₁)',
      '(P₁V₁T₁ + P₂V₂T₂) / (P₁V₁ + P₂V₂)',
      '(P₁V₁T₂ + P₂V₂T₁) / (P₁V₁ + P₂V₂)',
      'T₁T₂(P₁V₁ + P₂V₂) / (P₁V₁T₁ + P₂V₂T₂)',
    ],
    key: 'A',
    year: '2008',
    shift: 'Offline',
    solution:
      'Since container is insulated and W = 0, total internal energy is conserved: (n₁ + n₂)Cv T = n₁Cv T₁ + n₂Cv T₂.\nSubstituting n₁ = P₁V₁/(RT₁) and n₂ = P₂V₂/(RT₂) gives:\nT = (P₁V₁ + P₂V₂) / (P₁V₁/T₁ + P₂V₂/T₂) = T₁T₂(P₁V₁ + P₂V₂) / (P₁V₁T₂ + P₂V₂T₁).',
  },
  {
    num: 150,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'If C_p and C_v denote the specific heats of nitrogen per unit mass at constant pressure and constant volume respectively, then',
    options: ['C_p - C_v = 28R', 'C_p - C_v = R/28', 'C_p - C_v = R/14', 'C_p - C_v = R'],
    key: 'B',
    year: '2007',
    shift: 'Offline',
    solution:
      'Specific heat per unit mass obeys c_p - c_v = R/M. For nitrogen (N₂, M = 28 g/mol), C_p - C_v = R/28.',
  },
  {
    num: 151,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'When a system is taken from state i to state f along the path iaf, it is found that Q = 50 cal and W = 20 cal. Along the path ibf Q = 36 cal. W along the path ibf is',
    options: ['14 cal', '6 cal', '16 cal', '66 cal'],
    key: 'B',
    year: '2007',
    shift: 'Offline',
    solution:
      'ΔU = Q_iaf - W_iaf = 50 - 20 = 30 cal.\nSince ΔU is path-independent, along ibf: W_ibf = Q_ibf - ΔU = 36 - 30 = 6 cal.',
  },
  {
    num: 152,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The work of 146 kJ is performed in order to compress one kilo mole of gas adiabatically and in this process the temperature of the gas increases by 7°C. The gas is (R = 8.3 J mol⁻¹ K⁻¹)',
    options: ['diatomic', 'triatomic', 'a mixture of monoatomic and diatomic', 'monoatomic'],
    key: 'A',
    year: '2006',
    shift: 'Offline',
    solution:
      '1 kmol = 1000 mol. ΔU = W_on = nCvΔT ⇒ 146000 = 1000 × [R/(γ - 1)] × 7.\nR/(γ - 1) = 146/7 = 20.86 ⇒ γ - 1 = 8.3 / 20.86 ≈ 0.398 ≈ 0.4 ⇒ γ ≈ 1.4 (diatomic).',
  },
  {
    num: 153,
    type: 'mcq',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A system goes from A to B via two processes I and II as shown in figure. If ΔU₁ and ΔU₂ are the changes in internal energies in the processes I and II respectively, then',
    options: [
      'relation between ΔU₁ and ΔU₂ can not be determined',
      'ΔU₁ = ΔU₂',
      'ΔU₂ < ΔU₁',
      'ΔU₂ > ΔU₁',
    ],
    key: 'B',
    year: '2005',
    shift: 'Offline',
    solution:
      'Internal energy is a state function, so its change depends only on initial state A and final state B, not on the path: ΔU₁ = ΔU₂.',
  },
  {
    num: 154,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    question:
      'The temperature-entropy diagram of a reversible engine cycle is given in the figure. Its efficiency is',
    options: ['1/4', '1/2', '2/3', '1/3'],
    key: 'D',
    year: '2005',
    shift: 'Offline',
    solution:
      'Net work W = Area enclosed on T–S diagram = (1/2)(2S₀ - S₀)(2T₀ - T₀) = (1/2) T₀S₀.\nHeat is absorbed along the slanted edge from (S₀, 2T₀) to (2S₀, T₀): Q_in = (1/2)(2T₀ + T₀)(2S₀ - S₀) = (3/2) T₀S₀.\nEfficiency η = W / Q_in = (1/2) / (3/2) = 1/3.',
  },
  {
    num: 155,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question: 'Which of the following statements is correct for any thermodynamic system ?',
    options: [
      'The change in entropy can never be zero',
      'Internal energy and entropy are state functions',
      'The internal energy changes in all processes',
      'The work done in an adiabatic process is always zero',
    ],
    key: 'B',
    year: '2004',
    shift: 'Offline',
    solution:
      'Both internal energy (U) and entropy (S) depend only on the thermodynamic state of the system, so both are state functions.',
  },
  {
    num: 156,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Two thermally insulated vessels 1 and 2 are filled with air at temperatures (T₁, T₂), volume (V₁, V₂) and pressure (P₁, P₂) respectively. If the valve joining the two vessels is opened, the temperature inside the vessel at equilibrium will be',
    options: [
      'T₁T₂(P₁V₁ + P₂V₂) / (P₁V₁T₂ + P₂V₂T₁)',
      '(T₁ + T₂)/2',
      'T₁ + T₂',
      'T₁T₂(P₁V₁ + P₂V₂) / (P₁V₁T₁ + P₂V₂T₂)',
    ],
    key: 'A',
    year: '2004',
    shift: 'Offline',
    solution:
      'Since the vessels are insulated and no external work is done, total internal energy is conserved: (n₁ + n₂)Cv T = n₁Cv T₁ + n₂Cv T₂ ⇒ T = T₁T₂(P₁V₁ + P₂V₂)/(P₁V₁T₂ + P₂V₂T₁).',
  },
  {
    num: 157,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    question:
      '"Heat cannot by itself flow from a body at lower temperature to a body at higher temperature" is a statement or consequence of :',
    options: [
      'second law of thermodynamics',
      'conservation of momentum',
      'conservation of mass',
      'first law of thermodynamics',
    ],
    key: 'A',
    year: '2003',
    shift: 'Offline',
    solution:
      'This is the Clausius statement of the Second Law of Thermodynamics.',
  },
  {
    num: 158,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'During an adiabatic process, the pressure of a gas is found to be proportional to the cube of its absolute temperature. The ratio C_p/C_V for the gas is',
    options: ['4/3', '2', '5/3', '3/2'],
    key: 'D',
    year: '2003',
    shift: 'Offline',
    solution:
      'Since P^(1-γ) T^γ = constant, P ∝ T^(γ/(γ-1)). Equating γ/(γ - 1) = 3 yields γ = C_p/C_V = 3/2.',
  },
  {
    num: 159,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'Which of the following parameters does not characterize the thermodynamic state of matter?',
    options: ['Temperature', 'Pressure', 'Work', 'Volume'],
    key: 'C',
    year: '2003',
    shift: 'Offline',
    solution:
      'Temperature, pressure, and volume are thermodynamic state variables, whereas work is a path function and does not characterize a thermodynamic state.',
  },
];
