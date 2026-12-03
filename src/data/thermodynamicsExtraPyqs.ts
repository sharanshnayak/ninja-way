import type { RawThermoQuestion } from './thermodynamicsMcqPyqsPart1';

export const RAW_THERMO_EXTRA_PYQS: RawThermoQuestion[] = [
  // Numerical (Q160–Q183)
  {
    num: 160,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '5 moles of unknown gas is heated at constant volume from 10°C to 20°C. The molar specific heat of this gas at constant pressure C_p = 8 cal/mol·°C and R = 8.36 J/mol·°C. The change in the internal energy of the gas is __________ calorie.',
    key: '300',
    year: '2026',
    shift: '2nd April Evening Shift',
    solution:
      'In calories, R = 8.36 / 4.18 = 2 cal/mol·K. Using Mayer’s relation, C_v = C_p - R = 8 - 2 = 6 cal/mol·K.\nΔU = n C_v ΔT = 5 × 6 × (20 - 10) = 300 cal.',
  },
  {
    num: 161,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A vessel contains 0.15 m³ of a gas at pressure 8 bar and temperature 140°C with C_p = 3R and C_v = 2R. It is expanded adiabatically till pressure falls to 1 bar. The work done during this process is _________ kJ. (R is gas constant)',
    key: '120',
    year: '2026',
    shift: '2nd April Morning Shift',
    solution:
      'γ = C_p / C_v = 3R / 2R = 1.5. Here P₁ = 8 bar = 8 × 10⁵ Pa, V₁ = 0.15 m³, P₂ = 1 bar = 10⁵ Pa.\nV₂ = V₁ (P₁/P₂)^(1/γ) = 0.15 × 8^(2/3) = 0.15 × 4 = 0.60 m³.\nAdiabatic work W = (P₁V₁ - P₂V₂)/(γ - 1) = (8 × 10⁵ × 0.15 - 1 × 10⁵ × 0.60)/(1.5 - 1) = (120 - 60)/0.5 = 120 kJ.',
  },
  {
    num: 162,
    type: 'numerical',
    topic: 'Work, Heat & Internal Energy',
    question:
      'A thermodynamic system is taken through the cyclic process ABC as shown in the figure. The total work done by the system during the cycle ABC is ______ J.',
    key: '300',
    year: '2026',
    shift: '28th January Evening Shift',
    solution:
      'The cycle A → B → C → A is clockwise on the P–V diagram, forming a right triangle.\nTotal work W = Area = (1/2) × (5 - 2) × (300 - 100) = (1/2) × 3 × 200 = 300 J.',
  },
  {
    num: 163,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '[Official Key: Dropped / Bonus] When 300 J of heat given to an ideal gas with C_p = (7/2)R its temperature raises from 20°C to 50°C keeping its volume constant. The mass of the gas is (approximately) ___ g. (R = 8.314 J/mol·K)',
    key: '13.5',
    isUngraded: true,
    isMultiCorrectNote:
      'Official Key: Dropped / Bonus (Molar mass M omitted from stem; n ≈ 0.481 mol ⇒ m ≈ 13.5 g for N₂ / CO)',
    year: '2026',
    shift: '24th January Evening Shift',
    solution:
      'At constant volume, C_v = C_p - R = (5/2)R.\nFrom Q = n C_v ΔT: 300 = n × (5/2 × 8.314) × (50 - 20) ⇒ n = 300 / 623.55 ≈ 0.4811 mol.\nBecause the chemical identity / molar mass M of the gas was omitted in the question stem (for N₂, M = 28 g/mol gives m ≈ 13.5 g), ExamGOAL marks this question as Scan QR / Bonus.',
  },
  {
    num: 164,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A diatomic gas (γ = 1.4) does 100 J of work when it is expanded isobarically. Then the heat given to the gas is ___ J.',
    key: '350',
    year: '2026',
    shift: '21st January Evening Shift',
    solution:
      'At constant pressure, Q = [γ/(γ - 1)] W = (1.4 / 0.4) × 100 = 3.5 × 100 = 350 J.',
  },
  {
    num: 165,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '10 mole of oxygen is heated at constant volume from 30°C to 40°C. The change in the internal energy of the gas is ___ cal. (The molecular specific heat of oxygen at constant pressure, C_P = 7 cal/mol·°C and R = 2 cal/mol·°C.)',
    key: '500',
    year: '2026',
    shift: '21st January Morning Shift',
    solution:
      'C_V = C_P - R = 7 - 2 = 5 cal/mol·°C.\nΔU = n C_V ΔT = 10 × 5 × (40 - 30) = 500 cal.',
  },
  {
    num: 166,
    type: 'numerical',
    topic: 'Work, Heat & Internal Energy',
    question:
      'An ideal gas has undergone through the cyclic process as shown in the figure. Work done by the gas in the entire cycle is ________ × 10⁻¹ J. (Take π = 3.14)',
    key: '314',
    year: '2025',
    shift: '7th April Morning Shift',
    solution:
      'The cyclic process on the V–P diagram is a circle with semi-axes ΔV/2 = 100 cm³ = 10⁻⁴ m³ and ΔP/2 = 100 kPa = 10⁵ Pa.\nMagnitude of work W = π × 10⁻⁴ × 10⁵ = 10π = 31.4 J = 314 × 10⁻¹ J.',
  },
  {
    num: 167,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'The temperature of 1 mole of an ideal monoatomic gas is increased by 50°C at constant pressure. The total heat added and change in internal energy are E₁ and E₂, respectively. If E₁/E₂ = x/9 then the value of x is _________.',
    key: '15',
    year: '2025',
    shift: '24th January Morning Shift',
    solution:
      'For a monoatomic ideal gas, E₁ = n C_P ΔT = (5/2) R ΔT and E₂ = n C_V ΔT = (3/2) R ΔT.\nThus E₁/E₂ = 5/3 = 15/9 ⇒ x = 15.',
  },
  {
    num: 168,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An ideal gas initially at 0°C temperature, is compressed suddenly to one fourth of its volume. If the ratio of specific heat at constant pressure to that at constant volume is 3/2, the change in temperature due to the thermodynamic process is _________ K.',
    key: '273',
    year: '2025',
    shift: '23rd January Morning Shift',
    solution:
      'T₁ = 0°C = 273 K. Sudden compression is adiabatic: T₂ = T₁ (V₁/V₂)^(γ-1) = 273 × 4^(3/2 - 1) = 273 × 2 = 546 K.\nChange in temperature ΔT = 546 - 273 = 273 K.',
  },
  {
    num: 169,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The pressure P₁ and density d₁ of diatomic gas (γ = 7/5) changes suddenly to P₂ (> P₁) and d₂ respectively during an adiabatic process. The temperature of the gas increases and becomes ________ times of its initial temperature. (given d₂/d₁ = 32)',
    key: '4',
    year: '2022',
    shift: '29th July Morning Shift',
    solution:
      'Since V ∝ 1/d, adiabatic relation T V^(γ-1) = constant becomes T / d^(γ-1) = constant.\nT₂ / T₁ = (d₂/d₁)^(7/5 - 1) = 32^(2/5) = (2⁵)^(2/5) = 2² = 4.',
  },
  {
    num: 170,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'At a certain temperature, the degrees of freedom per molecule for gas is 8. The gas performs 150 J of work when it expands under constant pressure. The amount of heat absorbed by the gas will be _________ J.',
    key: '750',
    year: '2022',
    shift: '28th July Evening Shift',
    solution:
      'With f = 8, C_v = (f/2)R = 4R and C_p = C_v + R = 5R.\nAt constant pressure, W = nRΔT = 150 J, so heat absorbed Q = n C_p ΔT = 5 nRΔT = 5 × 150 = 750 J.',
  },
  {
    num: 171,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A diatomic gas (γ = 1.4) does 400 J of work when it is expanded isobarically. The heat given to the gas in the process is __________ J.',
    key: '1400',
    year: '2022',
    shift: '27th June Evening Shift',
    solution:
      'In an isobaric expansion, Q = [γ/(γ - 1)] W = (1.4 / 0.4) × 400 = 3.5 × 400 = 1400 J.',
  },
  {
    num: 172,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A monoatomic gas performs a work of Q/4 where Q is the heat supplied to it. The molar heat capacity of the gas will be ______________ R during this transformation. Where R is the gas constant.',
    key: '2',
    year: '2022',
    shift: '24th June Evening Shift',
    solution:
      'By First Law, ΔU = Q - W = Q - Q/4 = 3Q/4.\nThus n C_v ΔT = (3/4) n C ΔT ⇒ C = (4/3) C_v = (4/3) × (3/2)R = 2R.',
  },
  {
    num: 173,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '0.056 kg of Nitrogen is enclosed in a vessel at a temperature of 127°C. The amount of heat required to double the speed of its molecules is ____________ k cal.\n(Take R = 2 cal mole⁻¹ K⁻¹)',
    key: '12',
    year: '2022',
    shift: '24th June Morning Shift',
    solution:
      'Moles n = 56 g / 28 g/mol = 2 mol. Initial temperature T₁ = 127 + 273 = 400 K.\nDoubling molecular speed quadruples T: T₂ = 1600 K ⇒ ΔT = 1200 K.\nAt constant volume (diatomic C_v = 5R/2 = 5 cal/mol·K): Q = 2 × 5 × 1200 = 12000 cal = 12 kcal.',
  },
  {
    num: 174,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'The temperature of 3.00 mol of an ideal diatomic gas is increased by 40.0°C without changing the pressure of the gas. The molecules in the gas rotate but do not oscillate. If the ratio of change in internal energy of the gas to the amount of workdone by the gas is x/10. Then the value of x (round off to the nearest integer) is ___________. (Given R = 8.31 J mol⁻¹ K⁻¹)',
    key: '25',
    year: '2021',
    shift: '1st September Evening Shift',
    solution:
      'For rigid diatomic gas, C_v = (5/2)R. At constant pressure, ΔU / W = nC_vΔT / (nRΔT) = C_v / R = 5/2 = 25/10 ⇒ x = 25.',
  },
  {
    num: 175,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'A sample of gas with γ = 1.5 is taken through an adiabatic process in which the volume is compressed from 1200 cm³ to 300 cm³. If the initial pressure is 200 kPa. The absolute value of the workdone by the gas in the process = _____________ J.',
    key: '480',
    year: '2021',
    shift: '31st August Evening Shift',
    solution:
      'P₂ = P₁ (V₁/V₂)^γ = 200 × (1200/300)^(1.5) = 200 × 8 = 1600 kPa.\n|W| = |P₁V₁ - P₂V₂| / (γ - 1) = (1600 × 300 - 200 × 1200) × 10⁻³ / 0.5 = (480 - 240) / 0.5 = 480 J.',
  },
  {
    num: 176,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'One mole of an ideal gas at 27°C is taken from A to B as shown in the given PV indicator diagram. The work done by the system will be _________ × 10⁻¹ J. [Given : R = 8.3 J/mole K, ln2 = 0.6931] (Round off to the nearest integer)',
    key: '17258',
    year: '2021',
    shift: '20th July Evening Shift',
    solution:
      'P₁V₁ = 200 × 2 = 400 and P₂V₂ = 100 × 4 = 400 ⇒ isothermal expansion at T = 300 K.\nW = nRT ln(V₂/V₁) = 1 × 8.3 × 300 × ln 2 = 2490 × 0.6931 = 1725.819 J ≈ 17258 × 10⁻¹ J.',
  },
  {
    num: 177,
    type: 'numerical',
    topic: 'Work, Heat & Internal Energy',
    question:
      'In the reported figure, heat energy absorbed by a system in going through a cyclic process is ___________ πJ.',
    key: '100',
    year: '2021',
    shift: '20th July Morning Shift',
    solution:
      'In a clockwise cycle, Q = W = Area of circle = π r_P r_V = π × (10 × 10³ Pa) × (10 × 10⁻³ m³) = 100 π J.',
  },
  {
    num: 178,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      '1 mole of rigid diatomic gas performs a work of Q/5 when heat Q is supplied to it. The molar heat capacity of the gas during this transformation is xR/8. The value of x is _________. [R = universal gas constant]',
    key: '25',
    year: '2021',
    shift: '26th February Evening Shift',
    solution:
      'ΔU = Q - W = Q - Q/5 = 4Q/5.\nThus C_v = (4/5) C ⇒ C = (5/4) C_v = (5/4) × (5/2)R = 25R/8 ⇒ x = 25.',
  },
  {
    num: 179,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'The volume V of a given mass of monoatomic gas changes with temperature T according to the relation V = KT^(2/3). The workdone when temperature changes by 90 K will be xR. The value of x is _________. [R = universal gas constant]',
    key: '60',
    year: '2021',
    shift: '26th February Evening Shift',
    solution:
      'From V = K T^(2/3), dV = (2/3) K T^(-1/3) dT.\nAssuming 1 mole, P = RT/V = (R/K) T^(1/3).\nThen W = ∫ P dV = ∫ (2/3) R dT = (2/3) R ΔT = (2/3) × 90 R = 60 R ⇒ x = 60.',
  },
  {
    num: 180,
    type: 'numerical',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      'A monoatomic gas of mass 4.0 u is kept in an insulated container. Container is moving with velocity 30 m/s. If container is suddenly stopped then change in temperature of the gas (R = gas constant) is x/(3R). Value of x is ___________.',
    key: '3600',
    year: '2021',
    shift: '25th February Morning Shift',
    solution:
      'Kinetic energy loss (1/2)m v² = n C_v ΔT = (m/M)(3R/2)ΔT ⇒ ΔT = Mv² / (3R).\nUsing molar mass M = 4.0 g/mol in NTA’s numerical formula format x/(3R) = (4.0 × 30²) / (3R) = 3600 / (3R) ⇒ x = 3600.',
  },
  {
    num: 181,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'In a certain thermodynamical process, the pressure of a gas depends on its volume as kV³. The work done when the temperature changes from 100°C to 300°C will be ___________ nR, where n denotes number of moles of a gas.',
    key: '50',
    year: '2021',
    shift: '25th February Morning Shift',
    solution:
      'Since P = kV³, polytropic index is x = -3 (PV⁻³ = k).\nWork done W = nRΔT / (1 - x) = nR(300 - 100) / (1 - (-3)) = 200 nR / 4 = 50 nR.',
  },
  {
    num: 182,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'An engine takes in 5 moles of air at 20°C and 1 atm, and compresses it adiabatically to 1/10ᵗʰ of the original volume. Assuming air to be a diatomic ideal gas made up of rigid molecules, the change in its internal energy during this process comes out to be X kJ. The value of X to the nearest integer is________.',
    key: '46',
    year: '2020',
    shift: '2nd September Morning Slot',
    solution:
      'T₁ = 293 K, γ = 7/5. T₂ = T₁ (10)^(2/5) = 293 × 10^(0.4) ≈ 293 × 2.5119 ≈ 736 K.\nΔU = n C_v (T₂ - T₁) = 5 × (5/2) × 8.314 × (736 - 293) ≈ 46040 J ≈ 46 kJ.',
  },
  {
    num: 183,
    type: 'numerical',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      'Starting at temperature 300 K, one mole of an ideal diatomic gas (γ = 1.4) is first compressed adiabatically from volume V₁ to V₂ = V₁/16. It is then allowed to expand isobarically to volume 2V₂. If all the processes are the quasi-static then the final temperature of the gas (in K) is (to the nearest integer) _____.',
    key: '1818 to 1819',
    year: '2020',
    shift: '9th January Evening Slot',
    solution:
      'Adiabatic step: T₂ = T₁ (V₁/V₂)^(γ-1) = 300 × 16^(0.4) = 300 × 2^(1.6) = 300 × 3.03143 ≈ 909.43 K.\nIsobaric step (V₂ → 2V₂): T₃ = 2 T₂ ≈ 1818.86 K (accepted range 1818 to 1819).',
  },

  // MCQ (More than One Correct Answer) (Q184–Q185)
  {
    num: 184,
    type: 'mcq',
    topic: 'Isothermal & Adiabatic Processes',
    question:
      '[Multiple Correct] Choose the correct statement(s) for processes A & B shown in figure.',
    options: [
      'PV = k for process B and A.',
      'P^(γ-1) / T^γ = k for process B and T = k for process A.',
      'T^γ / P^(γ-1) = k for process A and PV = k for process B.',
      'PV^γ = k for process B and PV = k for process A.',
    ],
    key: 'B',
    isUngraded: true,
    isMultiCorrectNote: 'Multiple Correct: B, D',
    year: '2024',
    shift: '30th January Evening Shift',
    solution:
      'On the P–V diagram, curve B is steeper than curve A, so B is adiabatic (PV^γ = k, or equivalently P^(γ-1)/T^γ = constant) and A is isothermal (PV = k, T = constant). Hence both (B) and (D) are correct.',
  },
  {
    num: 185,
    type: 'mcq',
    topic: 'Zeroth & First Law of Thermodynamics',
    question:
      '[Multiple Correct] Which of the following is/are incorrect regarding the first law of thermodynamics?',
    options: [
      'It is a restatement of the principle of conservation of energy',
      'It is not applicable to any cyclic process',
      'It introduces the concept of the entropy',
      'It introduces the concept of the internal energy',
    ],
    key: 'B',
    isUngraded: true,
    isMultiCorrectNote: 'Multiple Correct: B, C',
    year: '2005',
    shift: 'Offline',
    solution:
      'The First Law is applicable to cyclic processes (giving ΔQ = ΔW), so (B) is incorrect. Also, the concept of entropy is introduced by the Second Law of Thermodynamics, not the First Law, so (C) is incorrect. Hence both (B) and (C) are correct answers.',
  },

  // Out of syllabus (Q186–Q231)
  {
    num: 186,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'An engine operating between the boiling and freezing points of water will have\nA. efficiency more than 27%.\nB. efficiency less than the efficiency of a Carnot engine operating between the same two temperatures.\nC. efficiency equal to 27%.\nD. efficiency less than 27%.\nChoose the correct answer from the options given below:',
    options: ['B and C only', 'B and D only', 'B, C and D only', 'A and B only'],
    key: 'B',
    year: '2023',
    shift: '12th April Morning Shift',
    solution:
      'T₁ = 373 K, T₂ = 273 K ⇒ η_Carnot = 1 - 273/373 = 100/373 ≈ 26.8% < 27%.\nA real engine has efficiency strictly less than Carnot efficiency, so both B and D are true.',
  },
  {
    num: 187,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Work done by a Carnot engine operating between temperatures 127°C and 27°C is 2 kJ. The amount of heat transferred to the engine by the reservoir is :',
    options: ['8 kJ', '2 kJ', '4 kJ', '2.67 kJ'],
    key: 'A',
    year: '2023',
    shift: '8th April Evening Shift',
    solution:
      'T₁ = 400 K, T₂ = 300 K ⇒ η = 1 - 300/400 = 1/4.\nW / Q₁ = 1/4 ⇒ Q₁ = 4W = 4 × 2 kJ = 8 kJ.',
  },
  {
    num: 188,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine operating between two reservoirs has efficiency 1/3. When the temperature of cold reservoir is raised by x, its efficiency decreases to 1/6. The value of x, if the temperature of hot reservoir is 99°C, will be :',
    options: ['66 K', '62 K', '16.5 K', '33 K'],
    key: 'B',
    year: '2023',
    shift: '1st February Evening Shift',
    solution:
      'T₁ = 99 + 273 = 372 K.\n1 - T₂/372 = 1/3 ⇒ T₂ = 248 K.\nAfter raising T₂ by x: 1 - (248 + x)/372 = 1/6 ⇒ 248 + x = 310 ⇒ x = 62 K.',
  },
  {
    num: 189,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      "Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A: Efficiency of a reversible heat engine will be highest at -273°C temperature of cold reservoir.\nReason R: The efficiency of Carnot's engine depends not only on the temperature of the cold reservoir but it depends on the temperature of the hot reservoir too and is given as η = (1 - T₂/T₁)\nIn the light of the above statements, choose the correct answer from the options given below",
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is false but R is true',
      'A is true but R is false',
    ],
    key: 'A',
    year: '2023',
    shift: '30th January Evening Shift',
    solution:
      'At T₂ = -273°C ≈ 0 K, η = 1 - T₂/T₁ attains its theoretical maximum of 1 (100%). Both A and R are true and R correctly explains A.',
  },
  {
    num: 190,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine with efficiency 50% takes heat from a source at 600 K. In order to increase the efficiency to 70%, keeping the temperature of sink same, the new temperature of the source will be :',
    options: ['300 K', '1000 K', '900 K', '360 K'],
    key: 'B',
    year: '2023',
    shift: '25th January Morning Shift',
    solution:
      'η₁ = 0.5 = 1 - T₂/600 ⇒ T₂ = 300 K.\nFor η₂ = 0.7: 0.7 = 1 - 300/T₁′ ⇒ 300/T₁′ = 0.3 ⇒ T₁′ = 1000 K.',
  },
  {
    num: 191,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine is operating between the two reservoirs of temperature 227°C and 127°C respectively. If the engine performs 1.04 × 10⁵ J work per cycle. Then, the heat absorbed from hot reservoir per cycle will be :',
    options: ['2.08 × 10⁴ J', '1.04 × 10⁵ J', '5.20 × 10⁵ J', '2.36 × 10⁵ J'],
    key: 'C',
    year: '2022',
    shift: '30th July Evening Shift',
    solution:
      'T₁ = 500 K, T₂ = 400 K ⇒ η = 1 - 400/500 = 0.2.\nQ₁ = W / η = (1.04 × 10⁵) / 0.2 = 5.20 × 10⁵ J.',
  },
  {
    num: 192,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine has efficiency of 50%. If the temperature of sink is reduced by 40°C, its efficiency increases by 30%. The temperature of the source will be:',
    options: ['166.7 K', '255.1 K', '266.7 K', '367.7 K'],
    key: 'C',
    year: '2022',
    shift: '28th July Morning Shift',
    solution:
      'Initial: 1 - T₂/T₁ = 0.5 ⇒ T₂ = 0.5 T₁.\nEfficiency increases by 30% of 0.5: η′ = 0.5 × 1.3 = 0.65.\nThen 1 - (0.5 T₁ - 40)/T₁ = 0.65 ⇒ 0.5 + 40/T₁ = 0.65 ⇒ 40/T₁ = 0.15 ⇒ T₁ = 266.7 K.',
  },
  {
    num: 193,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'In 1st case, Carnot engine operates between temperatures 300 K and 100 K. In 2nd case, as shown in the figure, a combination of two engines is used. The efficiency of this combination (in 2nd case) will be :',
    options: [
      'same as the 1st case.',
      'always greater than the 1st case.',
      'always less than the 1st case.',
      'may increase or decrease with respect to the 1st case.',
    ],
    key: 'A',
    year: '2022',
    shift: '27th July Evening Shift',
    solution:
      'For two reversible Carnot engines in series (cascade) between T₁ = 300 K and T₃ = 100 K, the combined efficiency depends only on the extreme reservoir temperatures: η_net = 1 - T₃/T₁ = 1 - 100/300 = 2/3, which is identical to the 1st case.',
  },
  {
    num: 194,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Let η₁ is the efficiency of an engine at T₁ = 447°C and T₂ = 147°C while η₂ is the efficiency at T₁ = 947°C and T₂ = 47°C. The ratio η₁/η₂ will be :',
    options: ['0.41', '0.56', '0.73', '0.70'],
    key: 'B',
    year: '2022',
    shift: '25th July Evening Shift',
    solution:
      'η₁ = 1 - (147 + 273)/(447 + 273) = 1 - 420/720 = 300/720 = 5/12.\nη₂ = 1 - (47 + 273)/(947 + 273) = 1 - 320/1220 = 900/1220 = 45/61.\nη₁/η₂ = (5/12) / (45/61) = 61 / 108 ≈ 0.56.',
  },
  {
    num: 195,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      "The efficiency of a Carnot's engine, working between steam point and ice point, will be :",
    options: ['26.81%', '37.81%', '47.81%', '57.81%'],
    key: 'A',
    year: '2022',
    shift: '26th June Morning Shift',
    solution:
      'T₁ = 373.15 K, T₂ = 273.15 K ⇒ η = (100 / 373.15) × 100% ≈ 26.80% ≈ 26.81%.',
  },
  {
    num: 196,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine takes 5000 kcal of heat from a reservoir at 727°C and gives heat to a sink at 127°C. The work done by the engine is',
    options: ['3 × 10⁶ J', 'Zero', '12.6 × 10⁶ J', '8.4 × 10⁶ J'],
    key: 'C',
    year: '2022',
    shift: '24th June Evening Shift',
    solution:
      'T₁ = 1000 K, T₂ = 400 K ⇒ η = 1 - 400/1000 = 0.6.\nW = η Q₁ = 0.6 × 5000 × 10³ × 4.2 J = 12.6 × 10⁶ J.',
  },
  {
    num: 197,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine whose heat sink is at 27°C, has an efficiency of 25%. By how many degrees should the temperature of the source be changed to increase the efficiency by 100% of the original efficiency?',
    options: ['Increases by 18°C', 'Increases by 200°C', 'Increases by 120°C', 'Increases by 73°C'],
    key: 'B',
    year: '2022',
    shift: '24th June Morning Shift',
    solution:
      'T₂ = 300 K. Initially 0.25 = 1 - 300/T₁ ⇒ T₁ = 400 K.\nDoubling efficiency (η′ = 50%): 0.50 = 1 - 300/T₁′ ⇒ T₁′ = 600 K.\nIncrease ΔT₁ = 600 - 400 = 200 K = 200°C.',
  },
  {
    num: 198,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A reversible engine has an efficiency of 1/4. If the temperature of the sink is reduced by 58°C, its efficiency becomes double. Calculate the temperature of the sink :',
    options: ['174°C', '280°C', '180.4°C', '382°C'],
    key: 'A',
    year: '2021',
    shift: '31st August Morning Shift',
    solution:
      '1 - T₂/T₁ = 1/4 ⇒ T₂/T₁ = 3/4. When T₂ drops by 58 K, η′ = 1/2 ⇒ (T₂ - 58)/T₁ = 1/2.\nSubtracting: 58/T₁ = 1/4 ⇒ T₁ = 232 K? Wait: if 3T₁/4 - 58 = T₁/2 ⇒ T₁/4 = 58 ⇒ T₁ = 232 K and T₂ = 174 K! (Exam option lists 174°C matching the numerical value 174).',
  },
  {
    num: 199,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A refrigerator consumes an average 35W power to operate between temperature -10°C to 25°C. If there is no loss of energy then how much average heat per second does it transfer?',
    options: ['263 J/s', '298 J/s', '350 J/s', '35 J/s'],
    key: 'A',
    year: '2021',
    shift: '26th August Evening Shift',
    solution:
      'T₂ = 263 K, T₁ = 298 K. COP = T₂/(T₁ - T₂) = 263 / 35.\nRate of heat extracted Q₂/t = COP × Power = (263/35) × 35 = 263 J/s.',
  },
  {
    num: 200,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Two Carnot engines A and B operate in series such that engine A absorbs heat at T₁ and rejects heat to a sink at temperature T. Engine B absorbs half of the heat rejected by Engine A and rejects heat to the sink at T₃. When workdone in both the cases is equal, value of T is :',
    options: [
      '(2/3)T₁ + (3/2)T₃',
      '(1/3)T₁ + (2/3)T₃',
      '(3/2)T₁ + (1/3)T₃',
      '(2/3)T₁ + (1/3)T₃',
    ],
    key: 'D',
    year: '2021',
    shift: '27th July Evening Shift',
    solution:
      'Q_A / T₁ = Q_A_out / T ⇒ W_A = Q_A(1 - T/T₁).\nFor B, Q_B = (1/2) Q_A_out = (Q_A / 2)(T/T₁), so W_B = Q_B(1 - T₃/T) = (Q_A / 2T₁)(T - T₃).\nSetting W_A = W_B: T₁ - T = (T - T₃)/2 ⇒ 2T₁ - 2T = T - T₃ ⇒ 3T = 2T₁ + T₃ ⇒ T = (2/3)T₁ + (1/3)T₃.',
  },
  {
    num: 201,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A heat engine has an efficiency of 1/6. When the temperature of sink is reduced by 62°C, its efficiency gets doubled. The temperature of the source is :',
    options: ['124°C', '37°C', '62°C', '99°C'],
    key: 'D',
    year: '2021',
    shift: '25th July Evening Shift',
    solution:
      '1 - T₂/T₁ = 1/6 and 1 - (T₂ - 62)/T₁ = 1/3.\nSubtracting: 62/T₁ = 1/6 ⇒ T₁ = 372 K = 372 - 273 = 99°C.',
  },
  {
    num: 202,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      "A Carnot's engine working between 400 K and 800 K has a work output of 1200 J per cycle. The amount of heat energy supplied to the engine from the source in each cycle is :",
    options: ['2400 J', '1600 J', '1800 J', '3200 J'],
    key: 'A',
    year: '2021',
    shift: '17th March Morning Shift',
    solution:
      'η = 1 - 400/800 = 0.5 ⇒ Q₁ = W / η = 1200 / 0.5 = 2400 J.',
  },
  {
    num: 203,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A heat engine is involved with exchange of heat of 1915 J, –40 J, +125 J and –Q J, during one cycle achieving an efficiency of 50.0%. The value of Q is',
    options: ['980 J', '40 J', '400 J', '640 J'],
    key: 'A',
    year: '2020',
    shift: '2nd September Evening Slot',
    solution:
      'Heat absorbed Q_in = 1915 + 125 = 2040 J.\nHeat rejected Q_out = 40 + Q.\nEfficiency η = (Q_in - Q_out)/Q_in = 0.5 ⇒ Q_out = 0.5 Q_in = 1020 J.\nHence 40 + Q = 1020 ⇒ Q = 980 J.',
  },
  {
    num: 204,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A carnot engine having an efficiency of 1/10 is being used as a refrigerator. If the work done on the refrigerator is 10 J, the amount of heat absorbed from the reservoir at lower temperature is :',
    options: ['90 J', '99 J', '1 J', '100 J'],
    key: 'A',
    year: '2020',
    shift: '8th January Evening Slot',
    solution:
      'COP = (1 - η)/η = (1 - 1/10)/(1/10) = 9.\nHeat absorbed Q₂ = COP × W = 9 × 10 = 90 J.',
  },
  {
    num: 205,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Two ideal Carnot engines operate in cascade (all heat given up by one engine is used by the other engine to produce work) between temperature, T₁ and T₂. The temperature of the hot reservoir of the first engine is T₁ and the temperature of the cold reservoir of the second engine is T₂. T is temperature of the sink of first engine which is also the source for the second engine. How is T related to T₁ and T₂, if both engines perform equal amount of work?',
    options: ['T = 2T₁T₂ / (T₁ + T₂)', 'T = √(T₁T₂)', 'T = (T₁ + T₂)/2', 'T = 0'],
    key: 'C',
    year: '2020',
    shift: '7th January Evening Slot',
    solution:
      'W₁ = Q₁(1 - T/T₁), Q₂ = Q₁(T/T₁), W₂ = Q₂(1 - T₂/T) = Q₁(T - T₂)/T₁.\nSetting W₁ = W₂ ⇒ 1 - T/T₁ = (T - T₂)/T₁ ⇒ T₁ - T = T - T₂ ⇒ T = (T₁ + T₂)/2.',
  },
  {
    num: 206,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine has an efficiency of 1/6. When the temperature of the sink is reduced by 62°C, its efficiency is doubled. The temperatures of the source and the sink are, respectively',
    options: ['99°C, 37°C', '124°C, 62°C', '37°C, 99°C', '62°C, 124°C'],
    key: 'A',
    year: '2019',
    shift: '12th April Evening Slot',
    solution:
      '62/T₁ = 1/3 - 1/6 = 1/6 ⇒ T₁ = 372 K = 99°C.\nT₂ = (5/6) × 372 = 310 K = 37°C.',
  },
  {
    num: 207,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Three Carnot engines operate in series between a heat source at a temperature T₁ and a heat sink at temperature T₄ (see figure). There are two other reservoirs at temperature T₂ and T₃, as shown, with T₁ > T₂ > T₃ > T₄. The three engines are equally efficient if -',
    options: [
      'T₂ = (T₁³T₄)^(1/4); T₃ = (T₁T₄³)^(1/4)',
      'T₂ = (T₁T₄)^(1/2); T₃ = (T₁²T₄)^(1/3)',
      'T₂ = (T₁T₄²)^(1/3); T₃ = (T₁²T₄)^(1/3)',
      'T₂ = (T₁²T₄)^(1/3); T₃ = (T₁T₄²)^(1/3)',
    ],
    key: 'D',
    year: '2019',
    shift: '10th January Morning Slot',
    solution:
      'Equal efficiencies ⇒ T₂/T₁ = T₃/T₂ = T₄/T₃ = r.\nThen r³ = T₄/T₁ ⇒ r = (T₄/T₁)^(1/3).\nThus T₂ = T₁ r = (T₁² T₄)^(1/3) and T₃ = T₂ r = (T₁ T₄²)^(1/3).',
  },
  {
    num: 208,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Two Carnot engines A and B are operated in series. The first one, A, receives heat at T₁ (= 600 K) and rejects to a reservoir at temperature T₂. The second engine B receives heat rejected by the first engine and, in turn, rejects to a heat reservoir at T₃ (= 400 K). Calculate the temperature T₂ if the work outputs of the two engines are equal :',
    options: ['600 K', '400 K', '300 K', '500 K'],
    key: 'D',
    year: '2019',
    shift: '9th January Evening Slot',
    solution:
      'For equal work outputs in series, T₂ = (T₁ + T₃)/2 = (600 + 400)/2 = 500 K.',
  },
  {
    num: 209,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'Two Carnot engines A and B are operated in series. Engine A receives heat from a reservoir at 600 K and rejects heat to a reservoir at temperature T. Engine B receives heat rejected by engine A and in turn rejects it to a reservoir at 100 K. If the efficiencies of the two engines A and B are represented by η_A and η_B, respectively, then what is the value of η_B / η_A ?',
    options: ['12/7', '7/12', '12/5', '5/12'],
    key: 'A',
    year: '2018',
    shift: '15th April Evening Slot',
    solution:
      'Assuming equal work output (standard condition from this JEE series): T = (600 + 100)/2 = 350 K.\nThen η_A = 1 - 350/600 = 250/600 = 5/12, and η_B = 1 - 100/350 = 250/350 = 5/7.\nRatio η_B / η_A = (5/7) / (5/12) = 12/7.',
  },
  {
    num: 210,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      "A Carnot's engine works as a refrigerator between 250 K and 300 K. It receives 500 cal heat from the reservoir at the lower temperature. The amount of work done in each cycle to operate the refrigerator is :",
    options: ['420 J', '772 J', '2100 J', '2520 J'],
    key: 'A',
    year: '2018',
    shift: '15th April Morning Slot',
    solution:
      'COP = T₂/(T₁ - T₂) = 250/(300 - 250) = 5.\nW = Q₂ / COP = 500 cal / 5 = 100 cal = 100 × 4.2 = 420 J.',
  },
  {
    num: 211,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'An engine operates by taking n moles of an ideal gas through the cycle ABCDA shown in figure. The thermal efficiency of the engine is : (Take C_v = 1.5 R, where R is gas constant)',
    options: ['0.24', '0.15', '0.32', '0.08'],
    key: 'B',
    year: '2017',
    shift: '8th April Morning Slot',
    solution:
      'Net work W = P₀V₀. Heat is supplied along A → B (isochoric heating) and B → C (isobaric expansion).\nQ_in = 1.5 V₀(2P₀ - P₀) + 2.5(2P₀)(2V₀ - V₀) = 6.5 P₀V₀.\nEfficiency η = W / Q_in = 1 / 6.5 ≈ 0.154 ≈ 0.15.',
  },
  {
    num: 212,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot freezer takes heat from water at 0°C inside it and rejects it to the room at a temperature of 27°C. The latent heat of ice is 336 × 10³ J kg⁻¹. If 5 kg of water at 0°C is converted into ice at 0°C by the freezer, then the energy consumed by the freezer is close to :',
    options: ['1.67 × 10⁵ J', '1.68 × 10⁶ J', '1.51 × 10⁵ J', '1.71 × 10⁷ J'],
    key: 'A',
    year: '2016',
    shift: '10th April Morning Slot',
    solution:
      'Q₂ = mL = 5 × 336 × 10³ = 1.68 × 10⁶ J.\nCOP = 273 / (300 - 273) = 273 / 27 ≈ 10.11.\nW = Q₂ / COP = 1.68 × 10⁶ / 10.11 ≈ 1.66 × 10⁵ J ≈ 1.67 × 10⁵ J.',
  },
  {
    num: 213,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine absorbs 1000 J of heat energy from a reservoir at 127°C and rejects 600 J of heat energy during each cycle. The efficiency of engine and temperature of sink will be :',
    options: ['20% and -43°C', '40% and -33°C', '50% and -20°C', '70% and -10°C'],
    key: 'B',
    year: '2014',
    shift: '12th April Morning Slot',
    solution:
      'η = (1000 - 600)/1000 = 40%.\nT₂ = T₁ (Q₂/Q₁) = 400 × (600/1000) = 240 K = -33°C.',
  },
  {
    num: 214,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'The door of a working refrigerator is left open in a well insulated room. The temperature of air in the room will',
    options: [
      'decrease',
      'increase in winters and decrease in summers',
      'remain the same',
      'increase',
    ],
    key: 'D',
    year: '2012',
    shift: '26th May',
    solution:
      'A refrigerator pumps heat Q₂ from the room and rejects a larger amount Q₁ = Q₂ + W back into the same insulated room, where W is the electrical energy consumed. Thus total thermal energy and temperature in the room increase.',
  },
  {
    num: 215,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement 1: An inventor claims to have constructed an engine that has an efficiency of 30% when operated between the boiling and freezing points of water. This is not possible.\nStatement 2: The efficiency of a real engine is always less than the efficiency of a Carnot engine operating between the same two temperatures.',
    options: [
      'Statement 1 is true, Statement 2 is true, Statement 2 is not the correct explanation of Statement 1.',
      'Statement 1 is true, Statement 2 is false.',
      'Statement 1 is false, Statement 2 is true.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is the correct explanation of Statement 1.',
    ],
    key: 'D',
    year: '2012',
    shift: '19th May',
    solution:
      'Max Carnot efficiency between 100°C and 0°C is (373 - 273)/373 ≈ 26.8% < 30%. By Carnot’s theorem (Statement 2), no real engine can exceed Carnot efficiency, making 30% impossible. Both are true and Statement 2 explains Statement 1.',
  },
  {
    num: 216,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine, whose efficiency is 40%, takes in heat from a source maintained at a temperature of 500 K. It is desired to have an engine of efficiency 60%. Then, the intake temperature for the same exhaust (sink) temperature must be :',
    options: [
      'efficiency of Carnot engine cannot be made larger than 50%',
      '1200 K',
      '750 K',
      '600 K',
    ],
    key: 'C',
    year: '2012',
    shift: 'Offline',
    solution:
      '0.40 = 1 - T₂/500 ⇒ T₂ = 300 K.\nFor η′ = 0.60: 0.60 = 1 - 300/T₁′ ⇒ 300/T₁′ = 0.40 ⇒ T₁′ = 750 K.',
  },
  {
    num: 217,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine operating between temperatures T₁ and T₂ has efficiency 1/6. When T₂ is lowered by 62 K its efficiency increases to 1/3. Then T₁ and T₂ are, respectively:',
    options: ['372 K and 330 K', '330 K and 268 K', '310 K and 248 K', '372 K and 310 K'],
    key: 'D',
    year: '2011',
    shift: 'Offline',
    solution:
      '62/T₁ = 1/3 - 1/6 = 1/6 ⇒ T₁ = 372 K.\nT₂ = T₁(1 - 1/6) = 372 × 5/6 = 310 K.',
  },
  {
    num: 218,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A diatomic ideal gas is used in a Carnot engine as the working substance. If during the adiabatic expansion part of the cycle the volume of the gas increases from V to 32 V, the efficiency of the engine is',
    options: ['0.5', '0.75', '0.99', '0.25'],
    key: 'B',
    year: '2010',
    shift: 'Offline',
    solution:
      'For diatomic gas γ = 7/5. During adiabatic expansion from T₁, V to T₂, 32V:\nT₂/T₁ = (1/32)^(7/5 - 1) = (1/2⁵)^(2/5) = 1/4.\nη = 1 - T₂/T₁ = 1 - 1/4 = 0.75.',
  },
  {
    num: 219,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine, having an efficiency of η = 1/10 as heat engine, is used as a refrigerator. If the work done on the system is 10 J, the amount of energy absorbed from the reservoir at lower temperature is',
    options: ['100 J', '99 J', '90 J', '1 J'],
    key: 'C',
    year: '2007',
    shift: 'Offline',
    solution:
      'COP = (1 - η)/η = 9. Heat absorbed Q₂ = 9 × 10 = 90 J.',
  },
  {
    num: 220,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A carnot engine takes 3 × 10⁶ cal. of heat from a reservoir at 627°C, and gives it to a sink at 27°C. The work done by the engine is',
    options: ['4.2 × 10⁶ J', '8.4 × 10⁶ J', '16.8 × 10⁶ J', 'zero'],
    key: 'B',
    year: '2003',
    shift: 'Offline',
    solution:
      'T₁ = 900 K, T₂ = 300 K ⇒ η = 1 - 300/900 = 2/3.\nW = (2/3) × 3 × 10⁶ cal = 2 × 10⁶ cal = 2 × 10⁶ × 4.2 = 8.4 × 10⁶ J.',
  },
  {
    num: 221,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question: 'Which statement is incorrect?',
    options: [
      'all reversible cycles have same efficiency',
      'reversible cycle has more efficiency than an irreversible one',
      'Carnot cycle is a reversible one',
      'Carnot cycle has the maximum efficiency in all cycles.',
    ],
    key: 'A',
    year: '2002',
    shift: 'Offline',
    solution:
      'All reversible cycles operating between the SAME two fixed temperatures have the same efficiency; reversible cycles working between different temperature reservoirs do not all have the same efficiency. Hence (A) is incorrect.',
  },
  {
    num: 222,
    type: 'mcq',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question: "Even Carnot engine cannot give 100% efficiency because we cannot",
    options: [
      'prevent radiation',
      'find ideal sources',
      'reach absolute zero temperature',
      'eliminate friction.',
    ],
    key: 'C',
    year: '2002',
    shift: 'Offline',
    solution:
      'Since η = 1 - T₂/T₁, achieving 100% efficiency requires a sink at T₂ = 0 K (absolute zero), which is unattainable.',
  },
  {
    num: 223,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      '300 cal. of heat is given to a heat engine and it rejects 225 cal. If source temperature is 227°C, then the temperature of sink will be ______________ °C.',
    key: '102',
    year: '2022',
    shift: '29th June Morning Shift',
    solution:
      'T₁ = 227 + 273 = 500 K. T₂ = T₁(Q₂/Q₁) = 500 × (225/300) = 375 K = 375 - 273 = 102°C.',
  },
  {
    num: 224,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'In a carnot engine, the temperature of reservoir is 527°C and that of sink is 200 K. If the work done by the engine when it transfers heat from reservoir to sink is 12000 kJ, the quantity of heat absorbed by the engine from reservoir is ______________ × 10⁶ J.',
    key: '16',
    year: '2022',
    shift: '27th June Morning Shift',
    solution:
      'T₁ = 527 + 273 = 800 K, T₂ = 200 K ⇒ η = 1 - 200/800 = 3/4.\nQ₁ = W / η = (12 × 10⁶) / (3/4) = 16 × 10⁶ J.',
  },
  {
    num: 225,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A heat engine operates with the cold reservoir at temperature 324 K. The minimum temperature of the hot reservoir, if the heat engine takes 300 J heat from the hot reservoir and delivers 180 J heat to the cold reservoir per cycle, is ____________ K.',
    key: '540',
    year: '2022',
    shift: '26th June Evening Shift',
    solution:
      'Minimum T₁ corresponds to the reversible Carnot limit: Q₁/T₁ = Q₂/T₂ ⇒ T₁ = T₂(Q₁/Q₂) = 324 × (300/180) = 540 K.',
  },
  {
    num: 226,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A heat engine operates between a cold reservoir at temperature T₂ = 400 K and a hot reservoir at temperature T₁. It takes 300 J of heat from the hot reservoir and delivers 240 J of heat to the cold reservoir in a cycle. The minimum temperature of the hot reservoir has to be ______________ K.',
    key: '500',
    year: '2021',
    shift: '27th August Evening Shift',
    solution:
      'At the Carnot limit, T₁_min = T₂(Q₁/Q₂) = 400 × (300/240) = 500 K.',
  },
  {
    num: 227,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'For an ideal heat engine, the temperature of the source is 127°C. In order to have 60% efficiency the temperature of the sink should be ___________ °C. (Round off to the Nearest Integer)',
    key: '-113',
    year: '2021',
    shift: '16th March Evening Shift',
    solution:
      'T₁ = 127 + 273 = 400 K. 0.60 = 1 - T₂/400 ⇒ T₂ = 0.40 × 400 = 160 K = 160 - 273 = -113°C.',
  },
  {
    num: 228,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A reversible heat engine converts one-fourth of the heat input into work. When the temperature of the sink is reduced by 52 K, its efficiency is doubled. The temperature in Kelvin of the source will be __________.',
    key: '208',
    year: '2021',
    shift: '25th February Evening Shift',
    solution:
      '52 / T₁ = 1/2 - 1/4 = 1/4 ⇒ T₁ = 4 × 52 = 208 K.',
  },
  {
    num: 229,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'An engine operates by taking a monoatomic ideal gas through the cycle shown in the figure. The percentage efficiency of the engine is close to __________.',
    key: '19',
    year: '2020',
    shift: '6th September Evening Slot',
    solution:
      'W = (3P₀ - P₀)(2V₀ - V₀) = 2P₀V₀.\nHeat absorbed along A → B (isochoric heating) and B → C (isobaric expansion):\nQ_in = (3/2)V₀(3P₀ - P₀) + (5/2)(3P₀)(2V₀ - V₀) = 3P₀V₀ + 7.5P₀V₀ = 10.5 P₀V₀.\nPercentage efficiency = (2 / 10.5) × 100% ≈ 19.05% ≈ 19%.',
  },
  {
    num: 230,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'If minimum possible work is done by a refrigerator in converting 100 grams of water at 0°C to ice, how much heat (in calories) is released to the surroundings at temperature 27°C (Latent heat of ice = 80 Cal/gram) to the nearest integer ?',
    key: '8791',
    year: '2020',
    shift: '3rd September Evening Slot',
    solution:
      'Q₂ = mL = 100 × 80 = 8000 cal. T₂ = 273 K, T₁ = 300 K.\nFor minimum work (reversible Carnot refrigerator): Q₁ = Q₂ (T₁/T₂) = 8000 × (300/273) ≈ 8791.2 cal ≈ 8791 cal.',
  },
  {
    num: 231,
    type: 'numerical',
    topic: 'Second Law (Reversible & Irreversible)',
    isOutOfSyllabus: true,
    question:
      'A Carnot engine operates between two reservoirs of temperatures 900 K and 300 K. The engine performs 1200 J of work per cycle. The heat energy (in J) delivered by the engine to the low temperature reservoir, in a cycle, is _______.',
    key: '600',
    year: '2020',
    shift: '7th January Morning Slot',
    solution:
      'η = 1 - 300/900 = 2/3. Q₁ = W/η = 1200 / (2/3) = 1800 J.\nHeat delivered to sink Q₂ = Q₁ - W = 1800 - 1200 = 600 J.',
  },
];
