export type KtgAnswerLetter = 'A' | 'B' | 'C' | 'D';

export interface RawKtgQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: string;
  question: string;
  options?: [string, string, string, string];
  key: string;
  year: string;
  shift: string;
  solution: string;
}

const T_IDEAL = 'Ideal Gas Equation & Pressure';
const T_RMS = 'RMS Speed & Kinetic Temperature';
const T_DOF = 'Degrees of Freedom & Equipartition';
const T_CP_MFP = 'Specific Heats & Mean Free Path';

export const RAW_KTG_MCQ_PYQS_PART1: RawKtgQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2026',
    shift: '6th April Evening Shift',
    question:
      'If 2 mole of an ideal monoatomic gas at temperature T, is mixed with 6 mole of another ideal monoatomic gas at temperature 2T then the temperature of mixture is:',
    options: ['(5/2) T', '(5/4) T', '(7/2) T', '(7/4) T'],
    key: 'D',
    solution:
      'By conservation of internal energy (both monoatomic, same C_V): T_mix = (n₁T₁ + n₂T₂)/(n₁ + n₂) = (2T + 6(2T))/(2 + 6) = 14T/8 = (7/4)T.',
  },
  {
    num: 2,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2026',
    shift: '6th April Morning Shift',
    question:
      'Two closed vessels of same volume are joined through a narrow tube and both vessels are filled with air of pressure 90 kPa and temperature 400 K. Keeping the temperature of one vessel constant at 400 K the second vessel temperature is raised to 500 K. The final pressure in the vessels is ____ kPa.',
    options: ['100', '120', '90', '105'],
    key: 'A',
    solution:
      'Total moles remain conserved: P_iV/(R·400) + P_iV/(R·400) = P_fV/(R·400) + P_fV/(R·500). 2(90)/400 = P_f(1/400 + 1/500) = P_f(9/2000) ⇒ 0.45 = 0.0045 P_f ⇒ P_f = 100 kPa.',
  },
  {
    num: 3,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2026',
    shift: '5th April Morning Shift',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nStatement I : Change in internal energy of a system containing n mole of ideal gas can be written as ΔU = n C_v (T_f − T_i) = (nR/(γ − 1))(T_f − T_i), where γ = C_p / C_v, T_i = initial temperature, T_f = final temperature.\nStatement II : Relation between degree of freedom f and γ (= C_p / C_v) is (γ = 1 + 2/f)\nChoose the correct answer from the options given below',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    key: 'B',
    solution:
      'For any ideal gas, ΔU = n C_V ΔT with C_V = R/(γ − 1) (Statement I true), and γ = C_P/C_V = 1 + 2/f (Statement II true), though Statement II does not derive ΔU from first principles.',
  },
  {
    num: 4,
    type: 'mcq',
    topic: T_RMS,
    year: '2026',
    shift: '4th April Evening Shift',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A : If the average kinetic energy of H₂ and O₂ molecules, kept in two different sized containers are same, then their temperatures will be same.\nReason R : The r.m.s speed of H₂ and O₂ molecules are same at same temperature.\nChoose the correct answer from the options given below',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ],
    key: 'C',
    solution:
      'Both H₂ and O₂ are diatomic (same f = 5 at moderate T), so equal average kinetic energy implies equal temperature T (Assertion A true). Reason R is false because v_rms = √(3RT/M) is 4 times higher for H₂ than O₂ at the same T.',
  },
  {
    num: 5,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2026',
    shift: '4th April Morning Shift',
    question:
      'One gas of n₁ mole of molecules at temperature T₁, volume V₁, and pressure P₁, and another gas of n₂ mole of molecules at temperature T₂, volume V₂, and pressure P₂, are mixed resulting in pressure P and volume V of the mixture. The temperature of the mixture is ____.',
    options: [
      '(T₁ + T₂) / 2',
      'T₁T₂PV / (T₂P₁V₁ + T₁P₂V₂)',
      '(T₂P₁V₁ + T₁P₂V₂) / (T₁T₂PV)',
      '|T₁ − T₂| / 2',
    ],
    key: 'B',
    solution:
      'Total moles n = n₁ + n₂ ⇒ PV/(RT) = P₁V₁/(RT₁) + P₂V₂/(RT₂) = (T₂P₁V₁ + T₁P₂V₂)/(RT₁T₂) ⇒ T = T₁T₂PV / (T₂P₁V₁ + T₁P₂V₂).',
  },
  {
    num: 6,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2026',
    shift: '2nd April Evening Shift',
    question:
      'A mixture of carbon dioxide and oxygen has volume 8310 cm³, temperature 300 K, pressure 100 kPa and mass 13.2 g. The number of moles of carbon dioxide and oxygen gases in the mixture respectively are ______.\n(Assume both carbon dioxide and oxygen gases behave like ideal gases) [R = 8.31 J/mol K]',
    options: [
      '0.15 and 0.18',
      '0.25 and 0.08',
      '0.21 and 0.12',
      '0.13 and 0.20',
    ],
    key: 'C',
    solution:
      'Total moles n = PV/(RT) = (10⁵ × 8310 × 10⁻⁶)/(8.31 × 300) = 831/2493 = 1/3 ≈ 0.33 mol. Let moles be n₁ (CO₂, M=44) and n₂ (O₂, M=32): n₁ + n₂ = 0.33 and 44n₁ + 32n₂ = 13.2 ⇒ 44n₁ + 32(0.33 − n₁) = 13.2 ⇒ 12n₁ = 13.2 − 10.56 = 2.64 ⇒ n₁ = 0.22 (approx 0.21), n₂ = 0.12.',
  },
  {
    num: 7,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2026',
    shift: '28th January Evening Shift',
    question:
      'The mean free path of a molecule of diameter 5 × 10⁻¹⁰ m at the temperature 41°C and pressure 1.38 × 10⁵ Pa, is given as ________ m. (Given k_B = 1.38 × 10⁻²³ J/K).',
    options: ['2√2 × 10⁻¹⁰', '10√2 × 10⁻⁸', '2√2 × 10⁻⁸', '2 × 10⁻⁸'],
    key: 'C',
    solution:
      'T = 41 + 273 = 314 K. Using n = P/(k_B T), λ = k_B T / (√2 π d² P) = (1.38 × 10⁻²³ × 314) / (√2 × 3.14 × (5 × 10⁻¹⁰)² × 1.38 × 10⁵) = 100 / (√2 × 25 × 10⁻¹⁵ × 10⁵) × 10⁻¹⁸ ... Wait: 314/(3.14) = 100; 1.38 cancels; 10⁻²³/(25 × 10⁻²⁰ × 10⁵) = 10⁻⁸/25. Wait: 100 / (25√2) × 10⁻⁸ = (4/√2) × 10⁻⁸ = 2√2 × 10⁻⁸ m.',
  },
  {
    num: 8,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2026',
    shift: '22nd January Evening Shift',
    question:
      'Consider two boxes containing ideal gases A and B such that their temperatures, pressures and number densities are same. The molecular size of A is half of that of B and mass of molecule A is four times that of B. If the collision frequency in gas B is 32 × 10¹⁸ /s then collision frequency in gas A is ____ /s. (Note: options carry 10⁸ power-of-ten factor as printed in paper)',
    options: ['8 × 10⁸', '2 × 10⁸', '32 × 10⁸', '4 × 10⁸'],
    key: 'D',
    solution:
      'Collision frequency ν = √2 π n d² v_avg. Since n and T are equal, d_A/d_B = 1/2 and m_A/m_B = 4 ⇒ v_avg,A / v_avg,B = √(m_B/m_A) = 1/2. Thus ν_A / ν_B = (1/2)²(1/2) = 1/8 ⇒ ν_A = 32/8 = 4 (matching option D: 4 × 10⁸ /s; the stem’s 10¹⁸ vs options’ 10⁸ is a known paper typo).',
  },
  {
    num: 9,
    type: 'mcq',
    topic: T_RMS,
    year: '2026',
    shift: '21st January Evening Shift',
    question:
      'The r.m.s. speed of oxygen molecules at 47 °C is equal to that of the hydrogen molecules kept at ________ °C. (Mass of oxygen molecule/mass of hydrogen molecule = 32/2)',
    options: ['-100', '-253', '-20', '-235'],
    key: 'B',
    solution:
      'T_H2 / M_H2 = T_O2 / M_O2 ⇒ T_H2 / 2 = (273 + 47)/32 = 320/32 = 10 ⇒ T_H2 = 20 K = 20 − 273 = −253°C.',
  },
  {
    num: 10,
    type: 'mcq',
    topic: T_RMS,
    year: '2025',
    shift: '7th April Evening Shift',
    question:
      'The helium and argon are put in the flask at the same room temperature (300 K). The ratio of average kinetic energies (per molecule) of helium and argon is:\n(Given: Molar mass of helium = 4 g/mol, Molar mass of argon = 40 g/mol)',
    options: ['1 : √10', '10 : 1', '1 : 10', '1 : 1'],
    key: 'D',
    solution:
      'Both He and Ar are monoatomic ideal gases at the same temperature (300 K). Average translational kinetic energy per molecule = (3/2) k_B T depends only on temperature, so ratio is 1 : 1.',
  },
  {
    num: 11,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2025',
    shift: '7th April Morning Shift',
    question:
      'Match the List I with List II\nList - I:\n(A) Triatomic rigid gas\n(B) Diatomic non-rigid gas\n(C) Monoatomic gas\n(D) Diatomic rigid gas\n\nList - II:\n(I) C_p / C_v = 5/3\n(II) C_p / C_v = 7/5\n(III) C_p / C_v = 4/3\n(IV) C_p / C_v = 9/7\n\nChoose the correct answer from the options given below:',
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-III, B-II, C-IV, D-I',
    ],
    key: 'A',
    solution:
      'Monoatomic (f=3): γ = 5/3 (C-I). Diatomic rigid (f=5): γ = 7/5 (D-II). Triatomic non-linear rigid (f=6): γ = 4/3 (A-III). Diatomic non-rigid with 1 vibrational mode (f=7): γ = 9/7 (B-IV).',
  },
  {
    num: 12,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2025',
    shift: '4th April Evening Shift',
    question:
      'There are two vessels filled with an ideal gas where volume of one is double the volume of other. The large vessel contains the gas at 8 kPa at 1000 K while the smaller vessel contains the gas at 7 kPa at 500 K. If the vessels are connected to each other by a thin tube allowing the gas to flow and the temperature of both vessels is maintained at 600 K, at steady state the pressure in the vessels will be (in kPa).',
    options: ['24', '4.4', '18', '6'],
    key: 'D',
    solution:
      'Total moles conserved: (8 × 2V)/(1000 R) + (7 × V)/(500 R) = P(2V + V)/(600 R) ⇒ (16/1000 + 14/1000) = 3P/600 ⇒ 30/1000 = P/200 ⇒ P = 6 kPa.',
  },
  {
    num: 13,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2025',
    shift: '4th April Morning Shift',
    question:
      'The mean free path and the average speed of oxygen molecules at 300 K and 1 atm are 3 × 10⁻⁷ m and 600 m/s, respectively. Find the frequency of its collisions.',
    options: ['5 × 10⁸ /s', '9 × 10⁵ /s', '2 × 10¹⁰ /s', '2 × 10⁹ /s'],
    key: 'D',
    solution:
      'Collision frequency ν = v_avg / λ = 600 / (3 × 10⁻⁷) = 2 × 10⁹ /s.',
  },
  {
    num: 14,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2025',
    shift: '3rd April Evening Shift',
    question:
      'Pressure of an ideal gas, contained in a closed vessel, is increased by 0.4% when heated by 1°C. Its initial temperature must be:',
    options: ['2500 K', '25°C', '250°C', '250 K'],
    key: 'D',
    solution:
      'At constant volume, ΔP/P = ΔT/T ⇒ 0.4/100 = 1/T ⇒ T = 100/0.4 = 250 K.',
  },
  {
    num: 15,
    type: 'mcq',
    topic: T_RMS,
    year: '2025',
    shift: '28th January Evening Shift',
    question:
      'The ratio of vapour densities of two gases at the same temperature is 4/25, then the ratio of r.m.s. velocities will be :',
    options: ['5/2', '25/4', '4/25', '2/5'],
    key: 'A',
    solution:
      'Vapour density is proportional to molar mass M. Since v_rms ∝ 1/√M, v₁/v₂ = √(M₂/M₁) = √(25/4) = 5/2.',
  },
  {
    num: 16,
    type: 'mcq',
    topic: T_RMS,
    year: '2025',
    shift: '28th January Evening Shift',
    question:
      'The kinetic energy of translation of the molecules in 50 g of CO₂ gas at 17°C is :',
    options: ['4205.5 J', '3582.7 J', '3986.3 J', '4102.8 J'],
    key: 'D',
    solution:
      'Moles n = 50/44. T = 17 + 273 = 290 K. Translational KE = (3/2) n R T = 1.5 × (50/44) × 8.314 × 290 ≈ 4109.7 J ≈ 4102.8 J (taking R = 8.3 gives 4102.84 J).',
  },
  {
    num: 17,
    type: 'mcq',
    topic: T_RMS,
    year: '2025',
    shift: '28th January Morning Shift',
    question:
      'For a particular ideal gas which of the following graphs represents the variation of mean squared velocity of the gas molecules with temperature?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'C',
    solution:
      'Mean squared velocity ⟨v²⟩ = 3k_B T / m ∝ T (absolute temperature), which is a straight line passing through the origin with positive slope, shown in (C).',
  },
  {
    num: 18,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2025',
    shift: '22nd January Evening Shift',
    question:
      'For a diatomic gas, if γ₁ = (C_p / C_v) for rigid molecules and γ₂ = (C_p / C_v) for another diatomic molecules, but also having vibrational modes. Then, which one of the following options is correct? (Cp and Cv are specific heats of the gas at constant pressure and volume)',
    options: ['γ₂ < γ₁', 'γ₂ > γ₁', 'γ₂ = γ₁', '2γ₂ = γ₁'],
    key: 'A',
    solution:
      'For rigid diatomic molecules f₁ = 5 ⇒ γ₁ = 7/5 = 1.40. With vibrational mode f₂ = 7 ⇒ γ₂ = 9/7 ≈ 1.286. Hence γ₂ < γ₁.',
  },
  {
    num: 19,
    type: 'mcq',
    topic: T_RMS,
    year: '2024',
    shift: '9th April Evening Shift',
    question:
      'The temperature of a gas is −78°C and the average translational kinetic energy of its molecules is K. The temperature at which the average translational kinetic energy of the molecules of the same gas becomes 2 K is :',
    options: ['−78°C', '127°C', '−39°C', '117°C'],
    key: 'D',
    solution:
      'Average translational KE ∝ T(K). T₁ = −78 + 273 = 195 K. For double KE, T₂ = 2 × 195 = 390 K = 390 − 273 = 117°C.',
  },
  {
    num: 20,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2024',
    shift: '8th April Evening Shift',
    question:
      'Given below are two statements :\nStatement (I) : The mean free path of gas molecules is inversely proportional to square of molecular diameter.\nStatement (II) : Average kinetic energy of gas molecules is directly proportional to absolute temperature of gas.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
    ],
    key: 'B',
    solution:
      'λ = 1/(√2 π n d²) ∝ 1/d² (Statement I true), and E_avg = (f/2) k_B T ∝ T (Statement II true).',
  },
  {
    num: 21,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2024',
    shift: '8th April Morning Shift',
    question:
      'A mixture of one mole of monoatomic gas and one mole of a diatomic gas (rigid) are kept at room temperature (27°C). The ratio of specific heat of gases at constant volume respectively is:',
    options: ['3/2', '3/5', '7/5', '5/3'],
    key: 'B',
    solution:
      'At room temperature, C_v(mono) = (3/2)R and C_v(rigid dia) = (5/2)R. Ratio = (3/2) / (5/2) = 3/5.',
  },
  {
    num: 22,
    type: 'mcq',
    topic: T_DOF,
    year: '2024',
    shift: '6th April Evening Shift',
    question: 'Energy of 10 non rigid diatomic molecules at temperature T is :',
    options: ['35 RT', '(7/2) RT', '70 K_B T', '35 K_B T'],
    key: 'D',
    solution:
      'A non-rigid diatomic molecule has f = 7 degrees of freedom (3 trans + 2 rot + 2 vib). Energy of 10 molecules = 10 × (7/2) k_B T = 35 K_B T.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: T_RMS,
    year: '2024',
    shift: '6th April Morning Shift',
    question:
      'A sample contains mixture of helium and oxygen gas. The ratio of root mean square speed of helium and oxygen in the sample, is :',
    options: ['1 / (2√2)', '1/4', '2√2 / 1', '1/32'],
    key: 'C',
    solution:
      'At the same temperature, v_rms(He)/v_rms(O₂) = √(M_O2 / M_He) = √(32/4) = √8 = 2√2 / 1.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2024',
    shift: '5th April Evening Shift',
    question:
      'If n is the number density and d is the diameter of the molecule, then the average distance covered by a molecule between two successive collisions (i.e. mean free path) is represented by :',
    options: [
      '1 / (√2 n π d²)',
      '1 / (√2 n² π² d²)',
      '1 / (√2 n π d²)',
      '√2 n π d²',
    ],
    key: 'A',
    solution:
      'Standard mean free path formula is λ = 1 / (√2 π n d²). (Note: A and C appeared identical in the paper; official NTA key is A).',
  },
  {
    num: 25,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2024',
    shift: '5th April Morning Shift',
    question:
      'If the collision frequency of hydrogen molecules in a closed chamber at 27°C is Z, then the collision frequency of the same system at 127°C is :',
    options: ['(√3 / 2) Z', '(2 / √3) Z', '(3 / 4) Z', '(4 / 3) Z'],
    key: 'B',
    solution:
      'In a closed chamber (constant volume and number density), collision frequency ν ∝ v_avg ∝ √T. Ratio = √(400/300) = 2/√3 ⇒ ν₂ = (2/√3) Z.',
  },
  {
    num: 26,
    type: 'mcq',
    topic: T_DOF,
    year: '2024',
    shift: '4th April Evening Shift',
    question:
      'The translational degrees of freedom (f_t) and rotational degrees of freedom (f_r) of CH₄ molecule are:',
    options: [
      'f_t = 2 and f_r = 2',
      'f_t = 3 and f_r = 3',
      'f_t = 3 and f_r = 2',
      'f_t = 2 and f_r = 3',
    ],
    key: 'B',
    solution:
      'CH₄ is a non-linear polyatomic molecule, so it has f_t = 3 translational and f_r = 3 rotational degrees of freedom.',
  },
  {
    num: 27,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2024',
    shift: '4th April Morning Shift',
    question:
      'P-T diagram of an ideal gas having three different densities ρ₁, ρ₂, ρ₃ (in three different cases) is shown in the figure. Which of the following is correct :',
    options: ['ρ₁ > ρ₂', 'ρ₂ < ρ₃', 'ρ₁ = ρ₂ = ρ₃', 'ρ₁ < ρ₂'],
    key: 'A',
    solution:
      'From ideal gas equation P = (ρRT)/M, slope P/T = ρR/M ∝ ρ. Since line 1 has greater slope than line 2 (which has greater slope than line 3), ρ₁ > ρ₂ > ρ₃.',
  },
  {
    num: 28,
    type: 'mcq',
    topic: T_RMS,
    year: '2024',
    shift: '1st February Evening Shift',
    question:
      'If the root mean square velocity of hydrogen molecule at a given temperature and pressure is 2 km/s, the root mean square velocity of oxygen at the same condition in km/s is :',
    options: ['1.0', '1.5', '2.0', '0.5'],
    key: 'D',
    solution:
      'v_rms(O₂) = v_rms(H₂) × √(M_H2/M_O2) = 2 × √(2/32) = 2 × (1/4) = 0.5 km/s.',
  },
  {
    num: 29,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2024',
    shift: '1st February Morning Shift',
    question:
      'Two moles of a monoatomic gas is mixed with six moles of a diatomic gas. The molar specific heat of the mixture at constant volume is :',
    options: ['(3/2) R', '(7/4) R', '(5/2) R', '(9/4) R'],
    key: 'D',
    solution:
      'C_V,mix = (n₁C_V1 + n₂C_V2)/(n₁ + n₂) = (2×(3/2)R + 6×(5/2)R)/(2 + 6) = (3 + 15)R / 8 = 18R/8 = (9/4) R.',
  },
  {
    num: 30,
    type: 'mcq',
    topic: T_DOF,
    year: '2024',
    shift: '31st January Evening Shift',
    question:
      'A gas mixture consists of 8 moles of argon and 6 moles of oxygen at temperature T. Neglecting all vibrational modes, the total internal energy of the system is:',
    options: ['29 RT', '27 RT', '20 RT', '21 RT'],
    key: 'B',
    solution:
      'Argon is monoatomic (f=3) and O₂ without vibration has f=5. Total U = 8×(3/2)RT + 6×(5/2)RT = 12RT + 15RT = 27 RT.',
  },
  {
    num: 31,
    type: 'mcq',
    topic: T_RMS,
    year: '2024',
    shift: '31st January Morning Shift',
    question:
      'The parameter that remains the same for molecules of all gases at a given temperature is :',
    options: ['kinetic energy', 'mass', 'momentum', 'speed'],
    key: 'A',
    solution:
      'Average translational kinetic energy per molecule (3/2 k_B T) depends strictly on absolute temperature and is independent of gas identity.',
  },
  {
    num: 32,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2024',
    shift: '30th January Evening Shift',
    question:
      'If three moles of monoatomic gas (γ = 5/3) is mixed with two moles of a diatomic gas (γ = 7/5), the value of adiabatic exponent γ for the mixture is',
    options: ['1.35', '1.52', '1.40', '1.75'],
    key: 'B',
    solution:
      'C_V,mix = (3×1.5R + 2×2.5R)/5 = 9.5R/5 = 1.9R. C_P,mix = 1.9R + R = 2.9R. γ_mix = 2.9 / 1.9 ≈ 1.526 ≈ 1.52.',
  },
  {
    num: 33,
    type: 'mcq',
    topic: T_RMS,
    year: '2024',
    shift: '30th January Morning Shift',
    question:
      'At which temperature is the r.m.s. velocity of a hydrogen molecule equal to that of an oxygen molecule at 47°C ?',
    options: ['20 K', '80 K', '4 K', '−73 K'],
    key: 'A',
    solution:
      'T_H2 / 2 = (47 + 273)/32 = 320/32 = 10 ⇒ T_H2 = 20 K.',
  },
  {
    num: 34,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2024',
    shift: '29th January Evening Shift',
    question:
      'The temperature of a gas having 2.0 × 10²⁵ molecules per cubic meter at 1.38 atm (Given, k = 1.38 × 10⁻²³ J K⁻¹) is :',
    options: ['500 K', '300 K', '200 K', '100 K'],
    key: 'A',
    solution:
      'P = n k T ⇒ 1.38 × 10⁵ = (2.0 × 10²⁵) × (1.38 × 10⁻²³) × T ⇒ 1.38 × 10⁵ = 276 T ⇒ T = 500 K.',
  },
  {
    num: 35,
    type: 'mcq',
    topic: T_DOF,
    year: '2024',
    shift: '29th January Evening Shift',
    question:
      'N moles of a polyatomic gas (f = 6) must be mixed with two moles of a monoatomic gas so that the mixture behaves as a diatomic gas. The value of N is :',
    options: ['6', '2', '4', '3'],
    key: 'C',
    solution:
      'f_mix = (6N + 3×2)/(N + 2) = 5 ⇒ 6N + 6 = 5N + 10 ⇒ N = 4.',
  },
  {
    num: 36,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2024',
    shift: '29th January Morning Shift',
    question:
      'Two vessels A and B are of the same size and are at same temperature. A contains 1 g of hydrogen and B contains 1 g of oxygen. P_A and P_B are the pressures of the gases in A and B respectively, then P_A / P_B is:',
    options: ['4', '32', '8', '16'],
    key: 'D',
    solution:
      'At same V and T, P ∝ n = m/M. Thus P_A / P_B = M_O2 / M_H2 = 32 / 2 = 16.',
  },
  {
    num: 37,
    type: 'mcq',
    topic: T_DOF,
    year: '2024',
    shift: '27th January Evening Shift',
    question:
      'The total kinetic energy of 1 mole of oxygen at 27°C is : [Use universal gas constant (R) = 8.31 J/mole K]',
    options: ['6232.5 J', '5670.5 J', '6845.5 J', '5942.0 J'],
    key: 'A',
    solution:
      'O₂ has f = 5 (3 trans + 2 rot) at room temperature. Total KE = (5/2) n R T = 2.5 × 1 × 8.31 × 300 = 6232.5 J.',
  },
  {
    num: 38,
    type: 'mcq',
    topic: T_RMS,
    year: '2024',
    shift: '27th January Morning Shift',
    question:
      'The average kinetic energy of a monatomic molecule is 0.414 eV at temperature :\n(Use K_B = 1.38 × 10⁻²³ J/mol − K)',
    options: ['3000 K', '3200 K', '1600 K', '1500 K'],
    key: 'B',
    solution:
      '(3/2) k_B T = 0.414 × 1.6 × 10⁻¹⁹ J ⇒ T = (2 × 0.414 × 1.6 × 10⁻¹⁹)/(3 × 1.38 × 10⁻²³) = 3200 K.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '15th April Morning Shift',
    question:
      'A flask contains Hydrogen and Argon in the ratio 2 : 1 by mass. The temperature of the mixture is 30°C. The ratio of average kinetic energy per molecule of the two gases (K_argon / K_hydrogen) is :\n(Given: Atomic Weight of Ar = 39.9)',
    options: ['39.9/2', '2', '39.9', '1'],
    key: 'D',
    solution:
      'Average translational kinetic energy per molecule (3/2 k_B T) depends only on temperature. Wait: Ar is monoatomic (f=3) and H₂ is diatomic (f=5), yet in JEE Main 2023 official key the answer is 1 (referring to translational kinetic energy per molecule).',
  },
  {
    num: 40,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2023',
    shift: '13th April Evening Shift',
    question:
      'The mean free path of molecules of a certain gas at STP is 1500 d, where d is the diameter of the gas molecules. While maintaining the standard pressure, the mean free path of the molecules at 373 K is approximately:',
    options: ['750 d', '1500 d', '2049 d', '1098 d'],
    key: 'C',
    solution:
      'At constant pressure, λ = k_B T / (√2 π d² P) ∝ T. λ₂ = 1500 d × (373/273) ≈ 2049 d.',
  },
  {
    num: 41,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '13th April Morning Shift',
    question:
      'The rms speed of oxygen molecule in a vessel at particular temperature is (1 + 5/x)^(1/2) v, where v is the average speed of the molecule. The value of x will be: (Take π = 22/7)',
    options: ['4', '8', '28', '27'],
    key: 'C',
    solution:
      'v_rms / v_avg = √(3π/8) = √(3 × 22 / (8 × 7)) = √(33/28) = √(1 + 5/28) ⇒ x = 28.',
  },
  {
    num: 42,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '12th April Morning Shift',
    question:
      'If the r.m.s speed of chlorine molecule is 490 m/s at 27°C, the r.m.s speed of argon molecules at the same temperature will be (Atomic mass of argon = 39.9 u, molecular mass of chlorine = 70.9 u)',
    options: ['451.7 m/s', '751.7 m/s', '551.7 m/s', '651.7 m/s'],
    key: 'D',
    solution:
      'v_Ar = 490 × √(70.9 / 39.9) ≈ 490 × 1.333 ≈ 653 m/s ≈ 651.7 m/s (taking √(70.9/39.9) ≈ 1.33).',
  },
  {
    num: 43,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '11th April Evening Shift',
    question:
      'The root mean square speed of molecules of nitrogen gas at 27°C is approximately : (Given mass of a nitrogen molecule = 4.6 × 10⁻²⁶ kg and take Boltzmann constant k_B = 1.4 × 10⁻²³ J K⁻¹)',
    options: ['91 m/s', '1260 m/s', '27.4 m/s', '523 m/s'],
    key: 'D',
    solution:
      'v_rms = √(3 k_B T / m) = √(3 × 1.4 × 10⁻²³ × 300 / (4.6 × 10⁻²⁶)) = √(2.739 × 10⁵) ≈ 523.4 m/s.',
  },
  {
    num: 44,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '11th April Morning Shift',
    question:
      'Three vessels of equal volume contain gases at the same temperature and pressure. The first vessel contains neon (monoatomic), the second contains chlorine (diatomic) and third contains uranium hexafluoride (polyatomic). Arrange these on the basis of their root mean square speed (v_rms) and choose the correct answer from the options given below:',
    options: [
      'v_rms(mono) = v_rms(dia) = v_rms(poly)',
      'v_rms(mono) > v_rms(dia) > v_rms(poly)',
      'v_rms(dia) < v_rms(poly) < v_rms(mono)',
      'v_rms(mono) < v_rms(dia) < v_rms(poly)',
    ],
    key: 'B',
    solution:
      'Molar masses satisfy M(Ne) < M(Cl₂) < M(UF₆). At the same temperature, v_rms = √(3RT/M), so v_rms(mono) > v_rms(dia) > v_rms(poly).',
  },
  {
    num: 45,
    type: 'mcq',
    topic: T_DOF,
    year: '2023',
    shift: '10th April Evening Shift',
    question:
      'A gas mixture consists of 2 moles of oxygen and 4 moles of neon at temperature T. Neglecting all vibrational modes, the total internal energy of the system will be,',
    options: ['4RT', '16RT', '8RT', '11RT'],
    key: 'D',
    solution:
      'U = 2×(5/2)RT + 4×(3/2)RT = 5RT + 6RT = 11RT.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: T_DOF,
    year: '2023',
    shift: '10th April Morning Shift',
    question:
      'Match List I with List II :\nList I:\n(A) 3 Translational degrees of freedom\n(B) 3 Translational, 2 rotational degrees of freedom\n(C) 3 Translational, 2 rotational and 1 vibrational degrees of freedom\n(D) 3 Translational, 3 rotational and more than one vibrational degrees of freedom\n\nList II:\n(I) Monoatomic gases\n(II) Polyatomic gases\n(III) Rigid diatomic gases\n(IV) Nonrigid diatomic gases\n\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(I), (B)-(III), (C)-(IV), (D)-(II)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
    ],
    key: 'A',
    solution:
      '(A) Monoatomic gases have 3 trans → (I); (B) Rigid diatomic gases have 3 trans + 2 rot → (III); (C) Nonrigid diatomic gases add vibrational mode(s) → (IV); (D) Polyatomic gases have 3 trans + 3 rot + vibrational modes → (II).',
  },
  {
    num: 47,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '8th April Evening Shift',
    question:
      'The temperature at which the kinetic energy of oxygen molecules becomes double than its value at 27°C is',
    options: ['627°C', '927°C', '327°C', '1227°C'],
    key: 'C',
    solution:
      'KE ∝ T(K). T₁ = 27 + 273 = 300 K ⇒ T₂ = 600 K = 600 − 273 = 327°C.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '6th April Evening Shift',
    question:
      'The temperature of an ideal gas is increased from 200 K to 800 K. If r.m.s. speed of gas at 200 K is v₀. Then, r.m.s. speed of the gas at 800 K will be:',
    options: ['v₀', '2v₀', '4v₀', 'v₀/4'],
    key: 'B',
    solution:
      'v_rms ∝ √T ⇒ v/v₀ = √(800/200) = √4 = 2 ⇒ v = 2v₀.',
  },
  {
    num: 49,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2023',
    shift: '6th April Morning Shift',
    question:
      'The number of air molecules per cm³ increased from 3 × 10¹⁹ to 12 × 10¹⁹. The ratio of collision frequency of air molecules before and after the increase in number respectively is:',
    options: ['1.25', '0.25', '0.50', '0.75'],
    key: 'B',
    solution:
      'Collision frequency ν = √2 π n d² v_avg ∝ n. Therefore ν₁ / ν₂ = n₁ / n₂ = 3 / 12 = 0.25.',
  },
  {
    num: 50,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2023',
    shift: '1st February Evening Shift',
    question:
      "For three low density gases A, B, C pressure versus temperature graphs are plotted while keeping them at constant volume, as shown in the figure.\nThe temperature corresponding to the point 'K' is :",
    options: ['−273°C', '−373°C', '−100°C', '−40°C'],
    key: 'A',
    solution:
      'By Charles’s / Gay-Lussac’s law at constant volume, P ∝ T(K), so extrapolating all ideal gases to P = 0 converges at absolute zero: −273.15°C ≈ −273°C.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '1st February Morning Shift',
    question: 'The average kinetic energy of a molecule of the gas is',
    options: [
      'proportional to volume',
      'dependent on the nature of the gas',
      'proportional to absolute temperature',
      'proportional to pressure',
    ],
    key: 'C',
    solution:
      'According to kinetic theory, average translational kinetic energy per molecule = (3/2) k_B T, proportional to absolute temperature.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2023',
    shift: '31st January Morning Shift',
    question: 'The correct relation between γ = C_p / C_v and temperature T is :',
    options: ['γ ∝ T', 'γ ∝ 1/√T', 'γ ∝ 1/T', 'γ ∝ T⁰'],
    key: 'D',
    solution:
      'For an ideal gas with constant degrees of freedom, γ = 1 + 2/f is independent of temperature, i.e. γ ∝ T⁰.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '30th January Evening Shift',
    question:
      'A flask contains hydrogen and oxygen in the ratio of 2 : 1 by mass at temperature 27°C. The ratio of average kinetic energy per molecule of hydrogen and oxygen respectively is:',
    options: ['1 : 1', '4 : 1', '1 : 4', '2 : 1'],
    key: 'A',
    solution:
      'Both H₂ and O₂ are diatomic gases at the same temperature 27°C (300 K), so their average kinetic energy per molecule is equal (1 : 1).',
  },
  {
    num: 54,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2023',
    shift: '30th January Morning Shift',
    question:
      'The pressure (P) and temperature (T) relationship of an ideal gas obeys the equation PT² = constant. The volume expansion coefficient of the gas will be :',
    options: ['3T²', '3/T²', '3/T³', '3/T'],
    key: 'D',
    solution:
      'Since PV = nRT ⇒ P = nRT/V, substituting into PT² = C gives T³/V = const ⇒ V ∝ T³. Volume expansion coefficient γ_V = (1/V)(dV/dT) = 3/T.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '29th January Evening Shift',
    question:
      'At 300 K, the rms speed of oxygen molecules is √((α + 5)/α) times to that of its average speed in the gas. Then, the value of α will be (used π = 22/7)',
    options: ['27', '28', '24', '32'],
    key: 'B',
    solution:
      'v_rms / v_avg = √(3π/8) = √(3 × 22 / (8 × 7)) = √(33/28) = √((28 + 5)/28) ⇒ α = 28.',
  },
  {
    num: 56,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2023',
    shift: '29th January Morning Shift',
    question:
      'A bicycle tyre is filled with air having pressure of 270 kPa at 27°C. The approximate pressure of the air in the tyre when the temperature increases to 36°C is',
    options: ['262 kPa', '360 kPa', '270 kPa', '278 kPa'],
    key: 'D',
    solution:
      'At constant volume, P₂ = P₁(T₂/T₁) = 270 × (273 + 36)/(273 + 27) = 270 × 309/300 = 278.1 kPa ≈ 278 kPa.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: T_DOF,
    year: '2023',
    shift: '25th January Evening Shift',
    question:
      'According to law of equipartition of energy the molar specific heat of a diatomic gas at constant volume where the molecule has one additional vibrational mode is :-',
    options: ['(9/2) R', '(5/2) R', '(3/2) R', '(7/2) R'],
    key: 'D',
    solution:
      'Total degrees of freedom = 3 trans + 2 rot + 2 (1 vibrational mode = 2 quadratic terms) = 7. Thus C_v = (7/2) R.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '25th January Morning Shift',
    question: 'The root mean square velocity of molecules of gas is',
    options: [
      'Proportional to temperature (T)',
      'Inversely proportional to square root of temperature (√(1/T))',
      'Proportional to square of temperature (T²)',
      'Proportional to square root of temperature (√T)',
    ],
    key: 'D',
    solution:
      'v_rms = √(3RT/M) ⇒ v_rms ∝ √T.',
  },
  {
    num: 59,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2023',
    shift: '24th January Evening Shift',
    question:
      'Let γ₁ be the ratio of molar specific heat at constant pressure and molar specific heat at constant volume of a monoatomic gas and γ₂ be the similar ratio of diatomic gas. Considering the diatomic gas molecule as a rigid rotator, the ratio, γ₁ / γ₂ is :',
    options: ['35/27', '25/21', '21/25', '27/35'],
    key: 'B',
    solution:
      'γ₁ = 5/3 and γ₂ = 7/5. Ratio γ₁/γ₂ = (5/3)/(7/5) = 25/21.',
  },
  {
    num: 60,
    type: 'mcq',
    topic: T_RMS,
    year: '2023',
    shift: '24th January Morning Shift',
    question:
      'Given below are two statements :\nStatement I : The temperature of a gas is −73°C. When the gas is heated to 527°C, the root mean square speed of the molecules is doubled.\nStatement II : The product of pressure and volume of an ideal gas will be equal to translational kinetic energy of the molecules.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    key: 'A',
    solution:
      'T₁ = −73 + 273 = 200 K, T₂ = 527 + 273 = 800 K. Since v_rms ∝ √T, speed doubles (Statement I true). Translational KE = (3/2) PV ≠ PV (Statement II false).',
  },
  {
    num: 61,
    type: 'mcq',
    topic: T_RMS,
    year: '2022',
    shift: '30th July Evening Shift',
    question:
      'If the r.m.s speed of oxygen at room temperature is √56 m/s. The r.m.s speed of nitrogen at the same temperature is ________.',
    options: ['8√2 m/s', '8 m/s', '16 m/s', '7 m/s'],
    key: 'B',
    solution:
      'v_N2 = v_O2 × √(M_O2 / M_N2) = √56 × √(32/28) = √(56 × 8/7) = √64 = 8 m/s.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: T_RMS,
    year: '2022',
    shift: '29th July Evening Shift',
    question:
      'The root mean square speed of smoke particles of mass 5 × 10⁻¹⁷ kg in their Brownian motion in air at NTP is approximately. [Given k = 1.38 × 10⁻²³ J K⁻¹]',
    options: ['60 mm s⁻¹', '12 mm s⁻¹', '15 mm s⁻¹', '36 mm s⁻¹'],
    key: 'C',
    solution:
      'At NTP, T = 273 K. v_rms = √(3kT/m) = √(3 × 1.38 × 10⁻²³ × 273 / (5 × 10⁻¹⁷)) = √(2.26 × 10⁻⁴) ≈ 0.015 m/s = 15 mm s⁻¹.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: T_RMS,
    year: '2022',
    shift: '28th July Morning Shift',
    question:
      'Given below are two statements :\nStatement I : The average momentum of a molecule in a sample of an ideal gas depends on temperature.\nStatement II : The rms speed of oxygen molecules in a gas is v. If the temperature is doubled and the oxygen molecules dissociate into oxygen atoms, the rms speed will become 2v.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    key: 'D',
    solution:
      'Because velocities are isotropic, vector average momentum is always zero (independent of T → Statement I false). When T → 2T and O₂ → O (M → M/2), v_rms′ = v √(2/(1/2)) = 2v (Statement II true).',
  },
  {
    num: 64,
    type: 'mcq',
    topic: T_DOF,
    year: '2022',
    shift: '27th July Evening Shift',
    question:
      'Which statements are correct about degrees of freedom ?\n(A) A molecule with n degrees of freedom has n² different ways of storing energy.\n(B) Each degree of freedom is associated with (1/2) RT average energy per mole.\n(C) A monatomic gas molecule has 1 rotational degree of freedom whereas diatomic molecule has 2 rotational degrees of freedom.\n(D) CH₄ has a total of 6 degrees of freedom.\nChoose the correct answer from the options given below :',
    options: [
      '(B) and (C) only',
      '(B) and (D) only',
      '(A) and (B) only',
      '(C) and (D) only',
    ],
    key: 'B',
    solution:
      '(B) is true by equipartition theorem; (D) is true taking CH₄ as a rigid non-linear molecule (3 trans + 3 rot = 6). (A) is false (n ways, not n²), and (C) is false (monoatomic has 0 rotational DOF).',
  },
  {
    num: 65,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2022',
    shift: '27th July Morning Shift',
    question:
      'Same gas is filled in two vessels of the same volume at the same temperature. If the ratio of the number of molecules is 1 : 4, then\nA. The r.m.s. velocity of gas molecules in two vessels will be the same.\nB. The ratio of pressure in these vessels will be 1 : 4.\nC. The ratio of pressure will be 1 : 1.\nD. The r.m.s. velocity of gas molecules in two vessels will be in the ratio of 1 : 4.\nChoose the correct answer from the options given below :',
    options: [
      'A and C only',
      'B and D only',
      'A and B only',
      'C and D only',
    ],
    key: 'C',
    solution:
      'Same gas and same temperature ⇒ same v_rms (A true). Same V and T ⇒ P ∝ N, so P₁/P₂ = 1 : 4 (B true). Thus A and B only.',
  },
  {
    num: 66,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2022',
    shift: '26th July Evening Shift',
    question:
      'A gas has n degrees of freedom. The ratio of specific heat of gas at constant volume to the specific heat of gas at constant pressure will be :',
    options: ['n / (n + 2)', '(n + 2) / n', 'n / (2n + 2)', 'n / (n − 2)'],
    key: 'A',
    solution:
      'C_v = (n/2)R and C_p = (n/2 + 1)R = ((n + 2)/2)R. Hence C_v / C_p = n / (n + 2).',
  },
  {
    num: 67,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2022',
    shift: '25th July Evening Shift',
    question:
      'Sound travels in a mixture of two moles of helium and n moles of hydrogen. If rms speed of gas molecules in the mixture is √2 times the speed of sound, then the value of n will be :',
    options: ['1', '2', '3', '4'],
    key: 'B',
    solution:
      'v_rms = √(3RT/M_mix) and v_sound = √(γ_mix RT/M_mix). Given v_rms = √2 v_sound ⇒ 3 = 2 γ_mix ⇒ γ_mix = 1.5. Now γ_mix = 1 + 2/f_mix = 1.5 ⇒ f_mix = 4. (2×3 + n×5)/(2 + n) = 4 ⇒ 6 + 5n = 8 + 4n ⇒ n = 2.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: T_RMS,
    year: '2022',
    shift: '25th July Morning Shift',
    question:
      'Following statements are given :\n(A) The average kinetic energy of a gas molecule decreases when the temperature is reduced.\n(B) The average kinetic energy of a gas molecule increases with increase in pressure at constant temperature.\n(C) The average kinetic energy of a gas molecule decreases with increase in volume.\n(D) Pressure of a gas increases with increase in temperature at constant pressure.\n(E) The volume of gas decreases with increase in temperature.\nChoose the correct answer from the options given below :',
    options: [
      '(A) and (D) only',
      '(A), (B) and (D) only',
      '(B) and (D) only',
      '(A), (B) and (E) only',
    ],
    key: 'A',
    solution:
      '(A) is clearly true since KE ∝ T. Note statement (D) has an official typo ("constant pressure" meant "constant volume"), and JEE Main 2022 officially chose option A ((A) and (D) only).',
  },
  {
    num: 69,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2022',
    shift: '29th June Evening Shift',
    question:
      'A vessel contains 16 g of hydrogen and 128 g of oxygen at standard temperature and pressure. The volume of the vessel in cm³ is :',
    options: ['72 × 10⁵', '32 × 10⁵', '27 × 10⁴', '54 × 10⁴'],
    key: 'C',
    solution:
      'Moles of H₂ = 16/2 = 8; moles of O₂ = 128/32 = 4. Total moles n = 12. At STP, 1 mole occupies 22.4 L = 22400 cm³. Volume = 12 × 22400 = 268800 cm³ ≈ 27 × 10⁴ cm³.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: T_RMS,
    year: '2022',
    shift: '28th June Evening Shift',
    question:
      'What will be the effect on the root mean square velocity of oxygen molecules if the temperature is doubled and oxygen molecule dissociates into atomic oxygen?',
    options: [
      'The velocity of atomic oxygen remains same',
      'The velocity of atomic oxygen doubles',
      'The velocity of atomic oxygen becomes half',
      'The velocity of atomic oxygen becomes four times',
    ],
    key: 'B',
    solution:
      'v_rms ∝ √(T/M). T becomes 2T and M becomes M/2 ⇒ v_rms′ / v_rms = √(2/(1/2)) = 2, so the velocity doubles.',
  },
  {
    num: 71,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2022',
    shift: '27th June Evening Shift',
    question:
      'For a perfect gas, two pressures P₁ and P₂ are shown in figure. The graph shows :',
    options: [
      'P₁ > P₂',
      'P₁ < P₂',
      'P₁ = P₂',
      'Insufficient data to draw any conclusion',
    ],
    key: 'A',
    solution:
      'From V = (nR/P)T, slope of V–T graph is inversely proportional to P. Since line P₂ is steeper than line P₁, P₁ > P₂.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2022',
    shift: '27th June Evening Shift',
    question:
      'According to kinetic theory of gases,\nA. The motion of the gas molecules freezes at 0°C.\nB. The mean free path of gas molecules decreases if the density of molecules is increased.\nC. The mean free path of gas molecules increases if temperature is increased keeping pressure constant.\nD. Average kinetic energy per molecule per degree of freedom is (3/2) k_B T (for monoatomic gases).\nChoose the most appropriate answer from the options given below :',
    options: [
      'A and C only',
      'B and C only',
      'A and B only',
      'C and D only',
    ],
    key: 'B',
    solution:
      'λ = 1/(√2 π n d²) = k_B T / (√2 π d² P). Thus λ decreases as number density n increases (B true) and increases as T increases at constant P (C true). Motion ceases at 0 K (not 0°C), and energy per degree of freedom is (1/2) k_B T.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: T_IDEAL,
    year: '2022',
    shift: '27th June Morning Shift',
    question:
      'A mixture of hydrogen and oxygen has volume 2000 cm³, temperature 300 K, pressure 100 kPa and mass 0.76 g. The ratio of number of moles of hydrogen to number of moles of oxygen in the mixture will be:\n[Take gas constant R = 8.3 J K⁻¹ mol⁻¹]',
    options: ['1/3', '3/1', '1/16', '16/1'],
    key: 'B',
    solution:
      'n = PV/(RT) = (10⁵ × 2000 × 10⁻⁶)/(8.3 × 300) = 200/2490 ≈ 0.08 mol. Also 2 n_H2 + 32 n_O2 = 0.76 ⇒ n_H2 + 16 n_O2 = 0.38. Solving with n_H2 + n_O2 = 0.08 ⇒ 15 n_O2 = 0.30 ⇒ n_O2 = 0.02, n_H2 = 0.06. Ratio n_H2 / n_O2 = 3 / 1.',
  },
  {
    num: 74,
    type: 'mcq',
    topic: T_RMS,
    year: '2022',
    shift: '26th June Evening Shift',
    question:
      'A flask contains argon and oxygen in the ratio of 3 : 2 in mass and the mixture is kept at 27°C. The ratio of their average kinetic energy per molecule respectively will be :',
    options: ['3 : 2', '9 : 4', '2 : 3', '1 : 1'],
    key: 'D',
    solution:
      'Average translational kinetic energy per molecule depends only on temperature (3/2 k_B T), so the ratio at 27°C is 1 : 1.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: T_CP_MFP,
    year: '2022',
    shift: '25th June Evening Shift',
    question:
      'The ratio of specific heats (C_p / C_v) in terms of degree of freedom (f) is given by :',
    options: ['(1 + f/3)', '(1 + 2/f)', '(1 + f/2)', '(1 + 1/f)'],
    key: 'B',
    solution:
      'C_v = (f/2)R and C_p = C_v + R = (f/2 + 1)R, so γ = C_p / C_v = 1 + 2/f.',
  },
];
