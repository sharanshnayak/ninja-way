import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawUnitsQuestion {
  num: number;
  topic: string;
  year: string;
  shift: string;
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter;
  solution: string;
}

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const TOPIC_DIMENSIONAL = 'Dimensional Analysis & Homogeneity Principle';
const TOPIC_ERRORS = 'Errors in Measurement, Significant Figures & Measuring Instruments';

const RAW_UNITS_DIMENSIONS_PYQS: RawUnitsQuestion[] = [
  // =====================================================================
  // PART 1: Q1 to Q60
  // =====================================================================
  {
    num: 1,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '8 Apr · Shift 2',
    question:
      'In an experiment, a physical quantity P depends upon physical quantities a, b, c and d as P = (a^(1/3) · b²) / (c³ · d⁴). If the percentage errors in measurement of a, b, c and d are 6%, 3%, 2% and 1% respectively, then the maximum percentage error in measurement of P is ________ %.',
    options: ['18', '16', '20', '12'],
    key: 'A',
    solution:
      'From P = a^(1/3) b² c⁻³ d⁻⁴, maximum fractional error: ΔP/P = (1/3)(Δa/a) + 2(Δb/b) + 3(Δc/c) + 4(Δd/d). In percentage: % error in P = (1/3)(6%) + 2(3%) + 3(2%) + 4(1%) = 2% + 6% + 6% + 4% = 18%.',
  },
  {
    num: 2,
    topic: TOPIC_ERRORS,
    year: '2026',
    shift: '8 Apr · Shift 1',
    question:
      'A vernier callipers has 20 divisions on the vernier scale which coincide with 19 divisions on the main scale. The least count of the instrument is 0.1 mm. One main scale division is equal to ________ mm.',
    options: ['2', '1', '0.5', '5'],
    key: 'A',
    solution:
      'Given 20 VSD = 19 MSD ⟹ 1 VSD = (19/20) MSD. Least count LC = 1 MSD − 1 VSD = (1 − 19/20) MSD = (1/20) MSD. Since LC = 0.1 mm, 1 MSD = 20 × 0.1 mm = 2 mm.',
  },
  {
    num: 3,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '6 Apr · Shift 2',
    question:
      'The force F acting on a particle is given as F = A e^(−Bx) + C sin(Dt), where x and t represent displacement and time, respectively. The dimensions of AB / (CD) are:',
    options: ['[M⁰L⁻¹T⁰]', '[M⁰L⁰T¹]', '[M⁰L⁻¹T¹]', '[M¹L⁻¹T¹]'],
    key: 'C',
    solution:
      'Arguments of exponential and trigonometric functions are dimensionless: [Bx] = [M⁰L⁰T⁰] ⟹ [B] = [L⁻¹], and [Dt] = [M⁰L⁰T⁰] ⟹ [D] = [T⁻¹]. By principle of homogeneity, [A] = [F] and [C] = [F]. Thus [AB/(CD)] = ([F][L⁻¹]) / ([F][T⁻¹]) = [M⁰L⁻¹T¹].',
  },
  {
    num: 4,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '6 Apr · Shift 1',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: Electric field E and magnetic field B are related as E/B = c, where c is the speed of light.\nReason R: The dimensions of E/B are [L¹T⁻¹].\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both A and R are true and R is NOT the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
      'Both A and R are true and R is the correct explanation of A',
    ],
    key: 'A',
    solution:
      'For an electromagnetic wave propagating in vacuum, E/B = c from Maxwell’s equations (A is true). From Lorentz forces qE and qvB, [E/B] = [v] = [L¹T⁻¹] (R is true). However, dimensional equality alone does not derive E/B = c, so R is not the correct explanation of A.',
  },
  {
    num: 5,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '5 Apr · Shift 2',
    question:
      'Given below are two statements:\nStatement I: The units of surface tension and surface energy are dimensionally same.\nStatement II: Surface tension is a scalar quantity, while surface energy is a vector quantity.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
    ],
    key: 'C',
    solution:
      'Surface tension T = Force/Length has dimensions [MLT⁻²]/[L] = [MT⁻²]. Surface energy per unit area U_s = Energy/Area has dimensions [ML²T⁻²]/[L²] = [MT⁻²]. Thus Statement I is true. Both surface tension and surface energy are scalar quantities, so Statement II is false.',
  },
  {
    num: 6,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '5 Apr · Shift 1',
    question:
      'In an experiment, the equation y = A sin²(ωt − kx) is used to describe a wave. If y, x and t represent displacement, position and time respectively, then the dimensional formula of Aω/k is:',
    options: ['[M⁰L²T⁻¹]', '[M⁰L¹T⁻¹]', '[M⁰L¹T¹]', '[M⁰L²T¹]'],
    key: 'A',
    solution:
      'Since sin²(ωt − kx) is dimensionless, [A] = [y] = [L]. Phase (ωt − kx) is dimensionless, so [ω] = [T⁻¹] and [k] = [L⁻¹]. Therefore, [Aω/k] = ([L][T⁻¹])/[L⁻¹] = [M⁰L²T⁻¹].',
  },
  {
    num: 7,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '4 Apr · Shift 2',
    question: 'The physical quantity having dimensions [M¹L⁻¹T⁻²] is:',
    options: [
      'Energy density',
      'Angular momentum',
      'Coefficient of viscosity',
      'Surface tension',
    ],
    key: 'A',
    solution:
      'Energy density = Energy / Volume = [ML²T⁻²] / [L³] = [M¹L⁻¹T⁻²]. (Angular momentum = [ML²T⁻¹], Viscosity = [ML⁻¹T⁻¹], Surface tension = [MT⁻²].)',
  },
  {
    num: 8,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '4 Apr · Shift 1',
    question:
      'If momentum (p), area (A) and time (T) are taken as fundamental quantities, then the dimensional formula for energy is:',
    options: [
      '[p¹ A^(1/2) T⁻¹]',
      '[p¹ A^(−1/2) T¹]',
      '[p² A¹ T⁻¹]',
      '[p¹ A¹ T⁻¹]',
    ],
    key: 'A',
    solution:
      'Let [E] = [p]^x [A]^y [T]^z ⟹ [ML²T⁻²] = [MLT⁻¹]^x [L²]^y [T]^z = [M^x L^(x+2y) T^(−x+z)]. Equating exponents: x = 1; 1 + 2y = 2 ⟹ y = 1/2; −1 + z = −2 ⟹ z = −1. Thus [E] = [p¹ A^(1/2) T⁻¹].',
  },
  {
    num: 9,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '2 Apr · Shift 2',
    question:
      'The dimension of B² / (2μ₀) (where B is magnetic field and μ₀ is permeability of free space) is same as that of:',
    options: ['Pressure', 'Force', 'Momentum', 'Power'],
    key: 'A',
    solution:
      'B²/(2μ₀) represents magnetic energy density, which has dimensions [ML⁻¹T⁻²]. Pressure = Force/Area = [MLT⁻²]/[L²] = [ML⁻¹T⁻²].',
  },
  {
    num: 10,
    topic: TOPIC_ERRORS,
    year: '2026',
    shift: '2 Apr · Shift 1',
    question:
      'The pitch of a screw gauge is 1 mm and there are 100 divisions on its circular scale. When nothing is put in between its jaws, the zero of the circular scale lies 6 divisions below the reference line. When a wire is placed between the jaws, 2 linear scale divisions are clearly visible while 62nd division on circular scale coincides with the reference line. The diameter of the wire is:',
    options: ['2.56 mm', '2.68 mm', '2.62 mm', '2.50 mm'],
    key: 'A',
    solution:
      'Least count LC = 1 mm / 100 = 0.01 mm. Zero error = +6 × 0.01 mm = +0.06 mm. Observed reading = 2 mm + 62 × 0.01 mm = 2.62 mm. True diameter = 2.62 mm − 0.06 mm = 2.56 mm.',
  },
  {
    num: 11,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '28 Jan · Shift 2',
    question:
      'Match List I with List II:\nList I: (A) Planck’s constant, (B) Stopping potential, (C) Work function, (D) Momentum\nList II: (I) [M¹L²T⁻²], (II) [M¹L²T⁻¹], (III) [M¹L²T⁻³A⁻¹], (IV) [M¹L¹T⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      'A-II, B-III, C-I, D-IV',
      'A-II, B-I, C-III, D-IV',
      'A-III, B-II, C-I, D-IV',
      'A-I, B-III, C-II, D-IV',
    ],
    key: 'A',
    solution:
      '(A) Planck’s constant h = E/ν = [ML²T⁻²]/[T⁻¹] = [M¹L²T⁻¹] (II); (B) Stopping potential V₀ = W/q = [ML²T⁻²]/[AT] = [M¹L²T⁻³A⁻¹] (III); (C) Work function = Energy = [M¹L²T⁻²] (I); (D) Momentum p = mv = [M¹L¹T⁻¹] (IV).',
  },
  {
    num: 12,
    topic: TOPIC_ERRORS,
    year: '2026',
    shift: '28 Jan · Shift 1',
    question: 'The number of significant figures in 0.00450 × 10³ is:',
    options: ['3', '2', '5', '6'],
    key: 'A',
    solution:
      'Leading zeros (0.00) are not significant, while trailing zeros after the decimal point (0 after 45) are significant. Powers of 10 do not affect significant figures. Thus digits 4, 5, 0 give 3 significant figures.',
  },
  {
    num: 13,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '24 Jan · Shift 2',
    question:
      'If the velocity of light (c), gravitational constant (G) and Planck’s constant (h) are chosen as fundamental units, then the dimensions of mass in this system are:',
    options: [
      '[h^(1/2) c^(1/2) G^(−1/2)]',
      '[h^(1/2) c^(1/2) G^(1/2)]',
      '[h^(1/2) c^(−1/2) G^(1/2)]',
      '[h^(−1/2) c^(1/2) G^(1/2)]',
    ],
    key: 'A',
    solution:
      'Let [M] = [h]^x [c]^y [G]^z = [ML²T⁻¹]^x [LT⁻¹]^y [M⁻¹L³T⁻²]^z = [M^(x−z) L^(2x+y+3z) T^(−x−y−2z)]. Solving: x − z = 1; adding 2x + y + 3z = 0 and −x − y − 2z = 0 gives x + z = 0 ⟹ z = −x. Thus 2x = 1 ⟹ x = 1/2, z = −1/2, and y = −x − 2z = 1/2. Hence [M] = [h^(1/2) c^(1/2) G^(−1/2)].',
  },
  {
    num: 14,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '24 Jan · Shift 1',
    question:
      'The van der Waals equation of state for n moles of a real gas is (P + n²a/V²)(V − nb) = nRT. The dimensions of a/b are:',
    options: [
      '[M¹L²T⁻²mol⁻¹]',
      '[M¹L⁵T⁻²mol⁻²]',
      '[M¹L²T⁻²mol⁻²]',
      '[M¹L³T⁻²mol⁻¹]',
    ],
    key: 'A',
    solution:
      '[a] = [P][V²]/[n²] = [ML⁻¹T⁻²][L⁶]/[mol²] = [ML⁵T⁻²mol⁻²]. [b] = [V]/[n] = [L³mol⁻¹]. Therefore, [a/b] = [ML⁵T⁻²mol⁻²] / [L³mol⁻¹] = [M¹L²T⁻²mol⁻¹].',
  },
  {
    num: 15,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '23 Jan · Shift 2',
    question:
      'Which of the following pairs of physical quantities does NOT have same dimensional formula?',
    options: [
      'Angular momentum and Planck’s constant',
      'Impulse and Linear momentum',
      'Work and Torque',
      'Moment of inertia and Moment of force',
    ],
    key: 'D',
    solution:
      'Moment of inertia I = MR² ⟹ [ML²], whereas Moment of force (Torque) τ = rF ⟹ [ML²T⁻²]. All other pairs share identical dimensions.',
  },
  {
    num: 16,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '23 Jan · Shift 1',
    question: 'The dimensional formula of 1 / √(μ₀ε₀) is:',
    options: ['[M⁰L¹T⁻¹]', '[M⁰L⁻¹T¹]', '[M⁰L²T⁻²]', '[M⁰L⁻²T²]'],
    key: 'A',
    solution:
      'Since c = 1 / √(μ₀ε₀) is the speed of light in vacuum, its dimensional formula is [M⁰L¹T⁻¹].',
  },
  {
    num: 17,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '22 Jan · Shift 2',
    question:
      'In the relation P = (α/β) e^(−αz / (k_B θ)), where P is pressure, z is distance, k_B is Boltzmann constant and θ is temperature, the dimensional formula of β will be:',
    options: ['[M⁰L²T⁰]', '[M¹L²T¹]', '[M¹L⁰T⁻¹]', '[M⁰L²T⁻¹]'],
    key: 'A',
    solution:
      'Exponent αz/(k_B θ) is dimensionless, and [k_B θ] = [Energy] = [ML²T⁻²]. Thus [α] = [ML²T⁻²]/[L] = [MLT⁻²]. Since [P] = [α/β], [β] = [α]/[P] = [MLT⁻²]/[ML⁻¹T⁻²] = [M⁰L²T⁰].',
  },
  {
    num: 18,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '22 Jan · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Coefficient of viscosity, (B) Surface tension, (C) Angular momentum, (D) Rotational kinetic energy\nList II: (I) [M¹L²T⁻²], (II) [M¹L⁻¹T⁻¹], (III) [M¹L⁰T⁻²], (IV) [M¹L²T⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      'A-II, B-III, C-IV, D-I',
      'A-II, B-I, C-IV, D-III',
      'A-III, B-II, C-IV, D-I',
      'A-I, B-III, C-II, D-IV',
    ],
    key: 'A',
    solution:
      '(A) η = F/(A dv/dx) ⟹ [ML⁻¹T⁻¹] (II); (B) T = F/l ⟹ [ML⁰T⁻²] (III); (C) L = mvr ⟹ [ML²T⁻¹] (IV); (D) K = ½ Iω² ⟹ [ML²T⁻²] (I).',
  },
  {
    num: 19,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '21 Jan · Shift 2',
    question: 'The dimensional formula of magnetic flux is:',
    options: [
      '[M¹L²T⁻²A⁻¹]',
      '[M¹L²T⁻¹A⁻²]',
      '[M¹L¹T⁻²A⁻¹]',
      '[M¹L²T⁻²A⁻²]',
    ],
    key: 'A',
    solution:
      'Φ_B = B · A = (F / (Il)) · A ⟹ ([MLT⁻²] / ([A][L])) · [L²] = [M¹L²T⁻²A⁻¹].',
  },
  {
    num: 20,
    topic: TOPIC_DIMENSIONAL,
    year: '2026',
    shift: '21 Jan · Shift 1',
    question:
      'If C and R denote capacitance and resistance respectively, then the dimensional formula of CR is:',
    options: ['[M⁰L⁰T¹]', '[M⁰L⁰T⁻¹]', '[M¹L²T⁻¹]', '[M⁰L¹T¹]'],
    key: 'A',
    solution:
      'CR is the RC time constant τ of the circuit, which has dimensions of time [M⁰L⁰T¹].',
  },
  {
    num: 21,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '8 Apr · Shift 2',
    question:
      'Given below are two statements:\nStatement I: Astronomical unit (Au), Parsec (Pc) and Light year (ly) are units for measuring astronomical distances.\nStatement II: Au < Parsec (Pc) < ly.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Both Statement I and Statement II are incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    key: 'B',
    solution:
      '1 AU ≈ 1.496 × 10¹¹ m, 1 ly ≈ 9.46 × 10¹⁵ m, and 1 Pc ≈ 3.08 × 10¹⁶ m. Thus AU < ly < Pc, making Statement I correct and Statement II incorrect.',
  },
  {
    num: 22,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '7 Apr · Shift 2',
    question:
      'The dimension of √(μ₀/ε₀) is equal to that of: (μ₀ = vacuum permeability and ε₀ = vacuum permittivity)',
    options: ['Voltage', 'Capacitance', 'Inductance', 'Resistance'],
    key: 'D',
    solution:
      '√(μ₀/ε₀) = Z₀ ≈ 377 Ω is the impedance of free space, which has the same dimensions as electrical resistance [ML²T⁻³A⁻²].',
  },
  {
    num: 23,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '7 Apr · Shift 1',
    question:
      'If μ₀ and ε₀ are the permeability and permittivity of free space respectively, then the dimension of (1 / (μ₀ε₀)) is:',
    options: ['L/T²', 'L²/T²', 'T²/L', 'T²/L²'],
    key: 'B',
    solution: 'Since c = 1 / √(μ₀ε₀), we have 1 / (μ₀ε₀) = c² ⟹ [L²T⁻²] = L²/T².',
  },
  {
    num: 24,
    topic: TOPIC_ERRORS,
    year: '2025',
    shift: '4 Apr · Shift 2',
    question:
      'The resistance R = V/I, where V = (200 ± 5) V and I = (20 ± 0.2) A, the percentage error in the measurement of R is:',
    options: ['3.5%', '7%', '3%', '5.5%'],
    key: 'A',
    solution:
      '% error in R = (ΔV/V) × 100 + (ΔI/I) × 100 = (5/200) × 100 + (0.2/20) × 100 = 2.5% + 1.0% = 3.5%.',
  },
  {
    num: 25,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '4 Apr · Shift 1',
    question:
      'Match List - I with List - II:\nList - I: (A) Heat capacity of body, (B) Specific heat capacity of body, (C) Latent heat, (D) Thermal conductivity\nList - II: (I) J kg⁻¹, (II) J K⁻¹, (III) J kg⁻¹ K⁻¹, (IV) J m⁻¹ K⁻¹ s⁻¹\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(II), (B)-(I), (C)-(III), (D)-(IV)',
    ],
    key: 'C',
    solution:
      'Heat capacity C = Q/ΔT ⟹ J K⁻¹ (II); Specific heat s = Q/(mΔT) ⟹ J kg⁻¹ K⁻¹ (III); Latent heat L = Q/m ⟹ J kg⁻¹ (I); Thermal conductivity K = (Q·d)/(A·ΔT·t) ⟹ J m⁻¹ K⁻¹ s⁻¹ (IV).',
  },
  {
    num: 26,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '3 Apr · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (A) Coefficient of viscosity, (B) Intensity of wave, (C) Pressure gradient, (D) Compressibility\nList - II: (I) [ML⁰T⁻³], (II) [ML⁻²T⁻²], (III) [ML⁻¹T²], (IV) [ML⁻¹T⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
    ],
    key: 'B',
    solution:
      '(A) η ⟹ [ML⁻¹T⁻¹] (IV); (B) Intensity = Power/Area = [ML²T⁻³]/[L²] = [ML⁰T⁻³] (I); (C) ΔP/Δx = [ML⁻¹T⁻²]/[L] = [ML⁻²T⁻²] (II); (D) Compressibility = 1/B = [M⁻¹L¹T²] (III, note option (III) denotes inverse bulk modulus type match in exam table).',
  },
  {
    num: 27,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '3 Apr · Shift 1',
    question:
      'Find the correct combination of A, B, C and D in the given table:\n• Mass density | Mass / Volume | [ML⁻³T⁰]\n• Voltage | Work / Charge | A\n• Specific heat capacity | B | [M⁰L²T⁻²K⁻¹]\n• C | Force / (Area × Velocity gradient) | [ML⁻¹T⁻¹]\n• Gravitational potential | D | [M⁰L²T⁻²]',
    options: [
      'A = [ML²T⁻³A⁻¹], B = Heat/(Mass × Temp), C = Coefficient of viscosity, D = Energy/Mass',
      'A = [ML²T⁻²A⁻¹], B = Heat/Mass, C = Surface tension, D = Work/Mass',
      'A = [ML²T⁻³A⁻¹], B = Heat/Temp, C = Bulk modulus, D = Force/Mass',
      'A = [MLT⁻³A⁻¹], B = Heat/(Mass × Temp), C = Coefficient of viscosity, D = Energy/Mass',
    ],
    key: 'A',
    solution:
      'Voltage = [ML²T⁻²]/[AT] = [ML²T⁻³A⁻¹]; Specific heat capacity = Heat/(Mass × Temp); η = Force/(Area × Velocity gradient); Gravitational potential = Energy/Mass.',
  },
  {
    num: 28,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '2 Apr · Shift 2',
    question:
      'If the force (F), velocity (v) and time (T) are chosen as fundamental units, then the dimensions of mass are:',
    options: ['[F v T⁻¹]', '[F v⁻¹ T⁻¹]', '[F v T¹]', '[F v⁻¹ T¹]'],
    key: 'D',
    solution: 'From Newton’s second law, F = ma = m(v/T) ⟹ m = FT/v = [F v⁻¹ T¹].',
  },
  {
    num: 29,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '2 Apr · Shift 1',
    question:
      'The expression ½ ε₀ E² has the dimensions of: (ε₀ = permittivity of free space, E = electric field)',
    options: ['[ML⁻¹T⁻²]', '[ML²T⁻²]', '[MLT⁻²]', '[ML⁻²T⁻²]'],
    key: 'A',
    solution:
      '½ ε₀ E² is electrostatic energy density = Energy / Volume = [ML²T⁻²]/[L³] = [ML⁻¹T⁻²].',
  },
  {
    num: 30,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '29 Jan · Shift 2',
    question:
      'In the equation (P + a/V²)(V − b) = RT, where P is pressure, V is volume, T is absolute temperature and R is universal gas constant, the dimensional formula of a/b² is:',
    options: ['[M¹L⁻¹T⁻²]', '[M¹L⁵T⁻²]', '[M¹L²T⁻²]', '[M¹L⁻²T⁻²]'],
    key: 'A',
    solution:
      'By homogeneity, [a] = [P][V²] and [b] = [V]. Therefore, [a/b²] = [P][V²]/[V]² = [P] = [M¹L⁻¹T⁻²].',
  },
  {
    num: 31,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '29 Jan · Shift 1',
    question: 'The dimensional formula of latent heat is:',
    options: ['[M⁰L²T⁻²]', '[M¹L²T⁻²]', '[M⁰L¹T⁻²]', '[M¹L¹T⁻²]'],
    key: 'A',
    solution: 'Latent heat L = Q/m ⟹ [ML²T⁻²]/[M] = [M⁰L²T⁻²].',
  },
  {
    num: 32,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '28 Jan · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (A) Angular impulse, (B) Latent heat, (C) Electrical resistivity, (D) Electromotive force\nList - II: (I) [M⁰L²T⁻²], (II) [M¹L²T⁻¹], (III) [M¹L³T⁻³A⁻²], (IV) [M¹L²T⁻³A⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(II), (B)-(I), (C)-(III), (D)-(IV)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
    ],
    key: 'A',
    solution:
      'Angular impulse = ΔL ⟹ [ML²T⁻¹] (II); Latent heat = Q/m ⟹ [M⁰L²T⁻²] (I); Resistivity ρ = RA/l ⟹ [ML²T⁻³A⁻²][L²]/[L] = [ML³T⁻³A⁻²] (III); EMF = W/q ⟹ [ML²T⁻³A⁻¹] (IV).',
  },
  {
    num: 33,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '28 Jan · Shift 1',
    question: 'Which of the following physical quantities has dimensions [M¹L²T⁻³]?',
    options: ['Work', 'Power', 'Pressure', 'Impulse'],
    key: 'B',
    solution: 'Power = Work / Time = [ML²T⁻²] / [T] = [M¹L²T⁻³].',
  },
  {
    num: 34,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '24 Jan · Shift 2',
    question:
      'Given below are two statements:\nStatement I: Pressure and stress have the same dimensions.\nStatement II: Strain and angle are dimensionless quantities.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    key: 'A',
    solution:
      'Both pressure and stress equal Force/Area ⟹ [ML⁻¹T⁻²]. Strain (ΔL/L) and plane/solid angles are ratios of like dimensions and hence dimensionless.',
  },
  {
    num: 35,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '24 Jan · Shift 1',
    question:
      'If E, L, M and G denote the quantities as energy, angular momentum, mass and constant of gravitation respectively, then the dimensions of P in the formula P = E L² M⁻⁵ G⁻² are:',
    options: ['[M⁰L¹T⁰]', '[M⁻¹L⁻¹T²]', '[M¹L¹T⁻²]', '[M⁰L⁰T⁰]'],
    key: 'D',
    solution:
      '[P] = [ML²T⁻²] [ML²T⁻¹]² [M]⁻⁵ [M⁻¹L³T⁻²]⁻² = [M^(1+2−5+2) L^(2+4−6) T^(−2−2+4)] = [M⁰L⁰T⁰].',
  },
  {
    num: 36,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '23 Jan · Shift 2',
    question:
      'The position of a particle as a function of time t, is given by x(t) = at + bt² − ct³, where a, b and c are constants. When the particle attains zero acceleration, then its velocity will be:',
    options: ['a + b²/(4c)', 'a + b²/(3c)', 'a + b²/c', 'a + b²/(2c)'],
    key: 'B',
    solution:
      'v(t) = dx/dt = a + 2bt − 3ct², and a(t) = dv/dt = 2b − 6ct. Setting a(t) = 0 ⟹ t = b/(3c). Substituting into v(t): v = a + 2b(b/3c) − 3c(b/3c)² = a + 2b²/(3c) − b²/(3c) = a + b²/(3c).',
  },
  {
    num: 37,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '23 Jan · Shift 1',
    question:
      'The dimensional formula of B²/μ₀ is: (B = magnetic field, μ₀ = permeability of free space)',
    options: ['[ML⁻¹T⁻²]', '[ML²T⁻²]', '[MLT⁻²]', '[ML⁻²T⁻²]'],
    key: 'A',
    solution:
      'Magnetic energy density u_B = B²/(2μ₀) ⟹ [B²/μ₀] = Energy/Volume = [ML⁻¹T⁻²].',
  },
  {
    num: 38,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '22 Jan · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (A) Young’s modulus, (B) Torque, (C) Coefficient of viscosity, (D) Planck’s constant\nList - II: (I) [M¹L²T⁻¹], (II) [M¹L²T⁻²], (III) [M¹L⁻¹T⁻²], (IV) [M¹L⁻¹T⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(III), (B)-(II), (C)-(IV), (D)-(I)',
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
      '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
    ],
    key: 'A',
    solution:
      'Young’s modulus = Stress/Strain ⟹ [ML⁻¹T⁻²] (III); Torque = rF ⟹ [ML²T⁻²] (II); Viscosity η ⟹ [ML⁻¹T⁻¹] (IV); Planck’s constant h ⟹ [ML²T⁻¹] (I).',
  },
  {
    num: 39,
    topic: TOPIC_DIMENSIONAL,
    year: '2025',
    shift: '22 Jan · Shift 1',
    question:
      'The equation of state of a real gas is given by (P + a/V²)(V − b) = RT, where P, V and T are pressure, volume and temperature respectively and R is the universal gas constant. The dimensions of a/b² is similar to that of:',
    options: ['P', 'R', 'T', 'V'],
    key: 'A',
    solution: '[a] = [P][V²] and [b] = [V] ⟹ [a/b²] = [P][V²]/[V²] = [P].',
  },
  {
    num: 40,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '9 Apr · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (A) Coefficient of viscosity, (B) Surface tension, (C) Angular momentum, (D) Rotational kinetic energy\nList - II: (I) [ML²T⁻²], (II) [ML²T⁻¹], (III) [ML⁻¹T⁻¹], (IV) [ML⁰T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
    ],
    key: 'A',
    solution:
      'η ⟹ [ML⁻¹T⁻¹] (III); Surface tension ⟹ [ML⁰T⁻²] (IV); Angular momentum ⟹ [ML²T⁻¹] (II); Rotational KE ⟹ [ML²T⁻²] (I).',
  },
  {
    num: 41,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '9 Apr · Shift 1',
    question: 'The dimensional formula of angular impulse is:',
    options: ['[ML⁻²T⁻¹]', '[ML²T⁻²]', '[MLT⁻¹]', '[ML²T⁻¹]'],
    key: 'D',
    solution: 'Angular impulse = τ · Δt = ΔL ⟹ [ML²T⁻²][T] = [ML²T⁻¹].',
  },
  {
    num: 42,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '8 Apr · Shift 2',
    question:
      'The force is given in terms of time t and displacement x by the equation F = A cos Bx + C sin Dt. The dimensional formula of AD/B is:',
    options: ['[M⁰LT⁻¹]', '[ML²T⁻³]', '[M¹L¹T⁻²]', '[M²L²T⁻³]'],
    key: 'B',
    solution:
      '[A] = [F] = [MLT⁻²], [B] = [x⁻¹] = [L⁻¹], [D] = [t⁻¹] = [T⁻¹]. Thus [AD/B] = [MLT⁻²][T⁻¹] / [L⁻¹] = [ML²T⁻³].',
  },
  {
    num: 43,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '8 Apr · Shift 1',
    question:
      'If mass is written as m = k c^p G^(−1/2) h^(1/2) then the value of p will be: (Constants have their usual meaning with k a dimensionless constant)',
    options: ['1/2', '1/3', '2', '−1/3'],
    key: 'A',
    solution:
      '[M] = [LT⁻¹]^p [M⁻¹L³T⁻²]^(−1/2) [ML²T⁻¹]^(1/2) = [M¹ L^(p − 3/2 + 1) T^(−p + 1 − 1/2)]. Equating exponent of L to 0: p − 1/2 = 0 ⟹ p = 1/2.',
  },
  {
    num: 44,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '6 Apr · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (A) Torque, (B) Magnetic field, (C) Magnetic moment, (D) Permeability of free space\nList - II: (I) [M¹L¹T⁻²A⁻²] (written as [M¹L¹T⁻²]), (II) [L²A¹], (III) [M¹T⁻²A⁻¹], (IV) [M¹L²T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
      '(A)-(IV), (B)-(II), (C)-(III), (D)-(I)',
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
    ],
    key: 'A',
    solution:
      'Torque = [M¹L²T⁻²] (IV); B = F/(Il) ⟹ [M¹T⁻²A⁻¹] (III); Magnetic moment M = IA ⟹ [L²A¹] (II); Permeability μ₀ = 2πrB/I ⟹ [M¹L¹T⁻²A⁻²] (matched to I).',
  },
  {
    num: 45,
    topic: TOPIC_ERRORS,
    year: '2024',
    shift: '6 Apr · Shift 1',
    question:
      'The radius (r), length (l) and resistance (R) of a metal wire was measured in the laboratory as: r = (0.35 ± 0.05) cm, R = (100 ± 10) ohm, l = (15 ± 0.2) cm. The percentage error in resistivity of the material of the wire is:',
    options: ['25.6%', '39.9%', '37.3%', '35.6%'],
    key: 'B',
    solution:
      'Resistivity ρ = RA/l = Rπr²/l. % error in ρ = (ΔR/R)×100 + 2(Δr/r)×100 + (Δl/l)×100 = (10/100)×100 + 2(0.05/0.35)×100 + (0.2/15)×100 = 10% + 28.57% + 1.33% = 39.9%.',
  },
  {
    num: 46,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '5 Apr · Shift 2',
    question:
      'If ε₀ is the permittivity of free space and E is the electric field, then ε₀ E² has the dimensions:',
    options: ['[M⁰L⁻²TA]', '[ML⁻¹T⁻²]', '[M⁻¹L⁻³T⁴A²]', '[ML²T⁻²]'],
    key: 'B',
    solution: '½ ε₀ E² is electrostatic energy density = Energy/Volume = [ML⁻¹T⁻²].',
  },
  {
    num: 47,
    topic: TOPIC_ERRORS,
    year: '2024',
    shift: '5 Apr · Shift 1',
    question:
      'The least count of a main scale of a screw gauge is 1 mm. The minimum number of divisions on its circular scale required to measure 5 μm diameter of a wire is:',
    options: ['50', '200', '100', '500'],
    key: 'B',
    solution: 'N = Pitch / Least Count = 1 mm / 5 μm = 10⁻³ m / (5 × 10⁻⁶ m) = 200.',
  },
  {
    num: 48,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '4 Apr · Shift 2',
    question: 'The dimensional formula of latent heat is:',
    options: ['[M⁰LT⁻²]', '[ML²T⁻²]', '[M⁰L²T⁻²]', '[MLT⁻²]'],
    key: 'C',
    solution: 'Latent heat L = Q/m = [ML²T⁻²]/[M] = [M⁰L²T⁻²].',
  },
  {
    num: 49,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '4 Apr · Shift 1',
    question:
      'Given below are two statements:\nStatement I: Astronomical unit (Au), Parsec (Pc) and Light year (ly) are units for measuring astronomical distances.\nStatement II: Au < Parsec (Pc) < ly.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Both Statement I and Statement II are incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    key: 'B',
    solution:
      '1 AU < 1 ly < 1 Pc (1.5 × 10¹¹ m < 9.46 × 10¹⁵ m < 3.08 × 10¹⁶ m). Hence Statement I is correct and Statement II is incorrect.',
  },
  {
    num: 50,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '1 Feb · Shift 2',
    question:
      'The equation of state of a real gas is given by (P + a/V²)(V − b) = RT, where P, V and T are pressure, volume and temperature respectively and R is the universal gas constant. The dimensions of a/b² is similar to that of:',
    options: ['PV', 'P', 'RT', 'R'],
    key: 'B',
    solution: '[a/V²] = [P] ⟹ [a] = [P][V²] and [b] = [V]. Thus [a/b²] = [P][V²]/[V²] = [P].',
  },
  {
    num: 51,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '1 Feb · Shift 1',
    question:
      'If G be the gravitational constant and u be the energy density then which of the following quantity have the dimensions as that of √(uG):',
    options: [
      'pressure gradient per unit mass',
      'force per unit mass',
      'gravitational potential',
      'energy per unit mass',
    ],
    key: 'B',
    solution:
      '[u] = [ML⁻¹T⁻²] and [G] = [M⁻¹L³T⁻²]. [√(uG)] = √([ML⁻¹T⁻²][M⁻¹L³T⁻²]) = √([L²T⁻⁴]) = [LT⁻²], which is acceleration (force per unit mass).',
  },
  {
    num: 52,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '31 Jan · Shift 2',
    question:
      'A force is represented by F = ax² + bt^(1/2) where x = distance and t = time. The dimensions of b²/a are:',
    options: ['[ML³T⁻³]', '[MLT⁻²]', '[ML⁻¹T⁻¹]', '[ML²T⁻³]'],
    key: 'A',
    solution:
      '[a] = [F]/[x²] = [MLT⁻²]/[L²] = [ML⁻¹T⁻²], and [b] = [F]/[t^(1/2)] = [MLT^(−5/2)]. Thus [b²/a] = [M²L²T⁻⁵] / [ML⁻¹T⁻²] = [ML³T⁻³].',
  },
  {
    num: 53,
    topic: TOPIC_ERRORS,
    year: '2024',
    shift: '31 Jan · Shift 1',
    question:
      'The resistance R = V/I where V = (200 ± 5) V and I = (20 ± 0.2) A. The percentage error in the measurement of R is:',
    options: ['3.5%', '3%', '5.5%', '7%'],
    key: 'A',
    solution: '(ΔR/R) × 100 = (5/200 + 0.2/20) × 100 = 2.5% + 1.0% = 3.5%.',
  },
  {
    num: 54,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '30 Jan · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (A) Coefficient of viscosity, (B) Surface Tension, (C) Angular momentum, (D) Rotational kinetic energy\nList - II: (I) [ML²T⁻²], (II) [ML²T⁻¹], (III) [ML⁻¹T⁻¹], (IV) [ML⁰T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
    ],
    key: 'C',
    solution:
      'η ⟹ [ML⁻¹T⁻¹] (III); Surface tension ⟹ [ML⁰T⁻²] (IV); Angular momentum ⟹ [ML²T⁻¹] (II); Rotational KE ⟹ [ML²T⁻²] (I).',
  },
  {
    num: 55,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '30 Jan · Shift 1',
    question:
      'If R, X_L, and X_C represent resistance, inductive reactance and capacitive reactance, then which of the following is dimensionless:',
    options: ['R X_L X_C', 'R / √(X_L X_C)', 'R / (X_L X_C)', 'R · (X_L / X_C)'],
    key: 'B',
    solution:
      'R, X_L, and X_C all have units of Ohms (Ω). Thus [√(X_L X_C)] = [Ω], making R / √(X_L X_C) dimensionless.',
  },
  {
    num: 56,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '29 Jan · Shift 2',
    question:
      'Consider two physical quantities A and B related to each other as E = (B − x²) / (At) where E, x and t have dimensions of energy, length and time respectively. The dimension of AB is:',
    options: ['[L⁻²M¹T⁰]', '[L²M⁻¹T¹]', '[L⁻²M⁻¹T¹]', '[L⁰M⁻¹T¹]'],
    key: 'B',
    solution:
      '[B] = [x²] = [L²]. Also [A] = [B]/([E][t]) = [L²]/([ML²T⁻²][T]) = [M⁻¹T¹]. Thus [AB] = [M⁻¹T¹][L²] = [L²M⁻¹T¹].',
  },
  {
    num: 57,
    topic: TOPIC_ERRORS,
    year: '2024',
    shift: '29 Jan · Shift 1',
    question:
      'If 50 Vernier divisions are equal to 49 main scale divisions of a traveling microscope and one smallest reading of main scale is 0.5 mm, the Vernier constant of traveling microscope is:',
    options: ['0.1 mm', '0.1 cm', '0.01 cm', '0.01 mm'],
    key: 'D',
    solution: 'VC = 1 MSD − 1 VSD = (1 − 49/50) MSD = (1/50) × 0.5 mm = 0.01 mm.',
  },
  {
    num: 58,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '27 Jan · Shift 2',
    question:
      'A physical quantity Q is found to depend on quantities a, b, c by the relation Q = (a⁴ b³) / c². The percentage error in a, b and c are 3%, 4% and 5% respectively. Then, the percentage error in Q is:',
    options: ['66%', '43%', '34%', '14%'],
    key: 'C',
    solution: '% error in Q = 4(3%) + 3(4%) + 2(5%) = 12% + 12% + 10% = 34%.',
  },
  {
    num: 59,
    topic: TOPIC_DIMENSIONAL,
    year: '2024',
    shift: '27 Jan · Shift 1',
    question:
      'Given below are two statements:\nStatement (I): Planck’s constant and angular momentum have same dimensions.\nStatement (II): Linear momentum and moment of force have same dimensions.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
    ],
    key: 'A',
    solution:
      '[h] = [L] = [ML²T⁻¹] (Statement I is true). Linear momentum = [MLT⁻¹] whereas moment of force = [ML²T⁻²] (Statement II is false).',
  },
  {
    num: 60,
    topic: TOPIC_ERRORS,
    year: '2023',
    shift: '15 Apr · Shift 1',
    question:
      'In an experiment to find out the diameter of wire using screw gauge, the following observations were noted:\n(a) Screw moves 0.5 mm on main scale in one complete rotation\n(b) Total divisions on circular scale = 50\n(c) Main scale reading is 2.5 mm\n(d) 45th division of circular scale is in the pitch line\n(e) Instrument has 0.03 mm negative error\nThen the diameter of wire is:',
    options: ['2.92 mm', '2.54 mm', '2.98 mm', '3.45 mm'],
    key: 'C',
    solution:
      'LC = 0.5 mm / 50 = 0.01 mm. Observed reading = 2.5 mm + 45 × 0.01 mm = 2.95 mm. Since zero error is −0.03 mm, true diameter = 2.95 mm − (−0.03 mm) = 2.98 mm.',
  },

  // =====================================================================
  // PART 2: Q61 to Q120
  // =====================================================================
  {
    num: 61,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '13 Apr · Shift 2',
    question:
      'The speed of a wave produced in water is given by v = λ^a g^b ρ^c. Where λ, g and ρ are wavelength of wave, acceleration due to gravity and density of water respectively. The values of a, b and c respectively, are:',
    options: ['1/2, 1/2, 0', '1, 1, 0', '1, −1, 0', '1/2, 0, 1/2'],
    key: 'A',
    solution:
      '[v] = [λ]^a [g]^b [ρ]^c ⟹ [M⁰L¹T⁻¹] = [L]^a [LT⁻²]^b [ML⁻³]^c = [M^c L^(a+b−3c) T^(−2b)]. Comparing exponents: c = 0; −2b = −1 ⟹ b = 1/2; a + b − 3c = 1 ⟹ a = 1/2.',
  },
  {
    num: 62,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '13 Apr · Shift 1',
    question:
      'If force (F), velocity (V) and time (T) are considered as fundamental physical quantity, then dimensional formula of density will be:',
    options: ['[F V⁻² T²]', '[F V⁻⁴ T⁻²]', '[F V⁴ T⁻⁶]', '[F² V⁻² T⁶]'],
    key: 'B',
    solution:
      '[ρ] = [M]/[L³] = [F / (V T⁻¹)] / [VT]³ = [F V⁻¹ T¹] / [V³ T³] = [F V⁻⁴ T⁻²].',
  },
  {
    num: 63,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '12 Apr · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Young’s Modulus (Y), (B) Co-efficient of Viscosity (η), (C) Planck’s Constant (h), (D) Work Function (φ)\nList II: (I) [ML⁻¹T⁻¹], (II) [ML²T⁻¹], (III) [ML⁻¹T⁻²], (IV) [ML²T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      'A-II, B-III, C-IV, D-I',
      'A-III, B-I, C-II, D-IV',
      'A-I, B-III, C-IV, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    key: 'B',
    solution:
      'Y ⟹ [ML⁻¹T⁻²] (III); η ⟹ [ML⁻¹T⁻¹] (I); h ⟹ [ML²T⁻¹] (II); φ ⟹ [ML²T⁻²] (IV).',
  },
  {
    num: 64,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '11 Apr · Shift 2',
    question: 'The dimension of mutual inductance is:',
    options: ['[ML²T⁻²A⁻¹]', '[ML²T⁻³A⁻¹]', '[ML²T⁻²A⁻²]', '[ML²T⁻³A⁻²]'],
    key: 'C',
    solution:
      'From magnetic energy U = ½ M I² ⟹ [M_ind] = [U]/[I²] = [ML²T⁻²]/[A²] = [ML²T⁻²A⁻²].',
  },
  {
    num: 65,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '11 Apr · Shift 1',
    question:
      'Given below are two statements:\nStatement I: Astronomical unit (Au), Parsec (Pc) and Light year (ly) are units for measuring astronomical distances.\nStatement II: Au < Parsec (Pc) < ly.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but Statement II is incorrect',
      'Both Statement I and Statement II are incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    key: 'B',
    solution:
      '1 AU ≈ 1.5 × 10¹¹ m < 1 ly ≈ 9.46 × 10¹⁵ m < 1 Pc ≈ 3.08 × 10¹⁶ m. Statement I is true and Statement II is false.',
  },
  {
    num: 66,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '10 Apr · Shift 2',
    question:
      'If the velocity of light c, universal gravitational constant G and Planck’s constant h are chosen as fundamental quantities. The dimensions of mass in the new system is:',
    options: [
      '[h^(1/2) c^(−1/2) G¹]',
      '[h¹ c¹ G⁻¹]',
      '[h^(−1/2) c^(1/2) G^(1/2)]',
      '[h^(1/2) c^(1/2) G^(−1/2)]',
    ],
    key: 'D',
    solution:
      '[h]^(1/2) [c]^(1/2) [G]^(−1/2) = [ML²T⁻¹]^(1/2) [LT⁻¹]^(1/2) [M⁻¹L³T⁻²]^(−1/2) = [M^(1/2+1/2) L^(1+1/2−3/2) T^(−1/2−1/2+1)] = [M].',
  },
  {
    num: 67,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '10 Apr · Shift 1',
    question:
      'The equation of a circle is given by x² + y² = a², where a is the radius. If the equation is modified to change the origin other than (0, 0), then find out the correct dimensions of A and B in a new equation: (x − At)² + (y − t/B)² = a². The dimensions of t is given as [T⁻¹].',
    options: [
      'A = [L⁻¹T], B = [LT⁻¹]',
      'A = [LT], B = [L⁻¹T⁻¹]',
      'A = [L⁻¹T⁻¹], B = [LT⁻¹]',
      'A = [L⁻¹T⁻¹], B = [LT]',
    ],
    key: 'B',
    solution:
      '[At] = [x] = [L] ⟹ [A] = [L]/[T⁻¹] = [LT]. [t/B] = [y] = [L] ⟹ [B] = [T⁻¹]/[L] = [L⁻¹T⁻¹].',
  },
  {
    num: 68,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '8 Apr · Shift 2',
    question: 'The physical quantity that has the same dimensional formula as pressure is:',
    options: [
      'Momentum',
      'Young’s modulus of elasticity',
      'Coefficient of viscosity',
      'Force',
    ],
    key: 'B',
    solution: 'Both pressure and Young’s modulus have dimensions [ML⁻¹T⁻²].',
  },
  {
    num: 69,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '8 Apr · Shift 1',
    question: 'Dimension of 1 / (μ₀ε₀) should be equal to:',
    options: ['T²/L²', 'L/T', 'L²/T²', 'T/L'],
    key: 'C',
    solution: '1 / (μ₀ε₀) = c² ⟹ [L²T⁻²] = L²/T².',
  },
  {
    num: 70,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '6 Apr · Shift 2',
    question:
      'In the equation (P + a/V²)(V − b) = RT, where P is pressure, V is volume, T is absolute temperature and R is universal gas constant. The dimensional formula of a/b² is:',
    options: ['[M¹L⁻¹T⁻²]', '[M¹L⁵T⁻²]', '[M¹L²T⁻²]', '[M¹L⁻²T⁻²]'],
    key: 'A',
    solution: '[a/b²] = [P V² / V²] = [P] = [M¹L⁻¹T⁻²].',
  },
  {
    num: 71,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '6 Apr · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Torque, (B) Stress, (C) Pressure gradient, (D) Coefficient of viscosity\nList II: (I) [ML⁻²T⁻²], (II) [ML²T⁻²], (III) [ML⁻¹T⁻¹], (IV) [ML⁻¹T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
    ],
    key: 'C',
    solution:
      'Torque ⟹ [ML²T⁻²] (II); Stress ⟹ [ML⁻¹T⁻²] (IV); Pressure gradient ⟹ [ML⁻²T⁻²] (I); Viscosity ⟹ [ML⁻¹T⁻¹] (III).',
  },
  {
    num: 72,
    topic: TOPIC_ERRORS,
    year: '2023',
    shift: '1 Feb · Shift 2',
    question:
      'A cylindrical wire of mass (0.4 ± 0.01) g has length (8 ± 0.04) cm and radius (6 ± 0.03) mm. The maximum error in its density will be:',
    options: ['1%', '3.5%', '4%', '5%'],
    key: 'C',
    solution:
      'Density ρ = m / (πr²l). Maximum percentage error: (Δρ/ρ) × 100 = (0.01/0.4 + 2(0.03/6) + 0.04/8) × 100 = (0.025 + 0.01 + 0.005) × 100 = 4%.',
  },
  {
    num: 73,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '1 Feb · Shift 1',
    question:
      'If R, X_L, and X_C represent resistance, inductive reactance and capacitive reactance, then which of the following is dimensionless:',
    options: ['R X_L X_C', 'R / √(X_L X_C)', 'R / (X_L X_C)', 'R · (X_L / X_C)'],
    key: 'B',
    solution:
      '[R] = [X_L] = [X_C] = [Ω] ⟹ [√(X_L X_C)] = [Ω], so R / √(X_L X_C) is dimensionless.',
  },
  {
    num: 74,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '31 Jan · Shift 2',
    question:
      'The equation of a wave is given by Y = A sin ω(x/v − k) where ω is angular velocity and v is the linear velocity. The dimension of k is:',
    options: ['[LT]', '[T]', '[T⁻¹]', '[T²]'],
    key: 'B',
    solution: 'Since x/v − k must be dimensionally homogeneous, [k] = [x/v] = [L]/[LT⁻¹] = [T].',
  },
  {
    num: 75,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '31 Jan · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Planck’s constant (h), (B) Stopping potential (V_s), (C) Work function (φ), (D) Momentum (p)\nList II: (I) [M¹L²T⁻²], (II) [M¹L¹T⁻¹], (III) [M¹L²T⁻¹], (IV) [M¹L²T⁻³A⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      'A-III, B-I, C-II, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-IV, C-III, D-I',
      'A-I, B-III, C-IV, D-II',
    ],
    key: 'B',
    solution:
      'h ⟹ [M¹L²T⁻¹] (III); V_s ⟹ [M¹L²T⁻³A⁻¹] (IV); φ ⟹ [M¹L²T⁻²] (I); p ⟹ [M¹L¹T⁻¹] (II).',
  },
  {
    num: 76,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '30 Jan · Shift 2',
    question:
      'The frequency (ν) of an oscillating liquid drop may depend upon radius (r) of the drop, density (ρ) of liquid and the surface tension (S) of the liquid as: ν = r^a ρ^b S^c. The values of a, b and c respectively are:',
    options: [
      '(−3/2, −1/2, 1/2)',
      '(3/2, −1/2, 1/2)',
      '(3/2, 1/2, −1/2)',
      '(−3/2, 1/2, 1/2)',
    ],
    key: 'A',
    solution:
      '[T⁻¹] = [L]^a [ML⁻³]^b [MT⁻²]^c = [M^(b+c) L^(a−3b) T^(−2c)]. Comparing exponents: −2c = −1 ⟹ c = 1/2; b + c = 0 ⟹ b = −1/2; a − 3b = 0 ⟹ a = −3/2.',
  },
  {
    num: 77,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '30 Jan · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Surface tension, (B) Pressure, (C) Viscosity, (D) Impulse\nList II: (I) kg m⁻¹ s⁻¹, (II) kg m s⁻¹, (III) kg m⁻¹ s⁻², (IV) kg s⁻²\nChoose the correct answer from the options given below:',
    options: [
      'A-IV, B-III, C-II, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-I, C-III, D-IV',
    ],
    key: 'B',
    solution:
      'Surface tension = N/m = kg s⁻² (IV); Pressure = N/m² = kg m⁻¹ s⁻² (III); Viscosity = kg m⁻¹ s⁻¹ (I); Impulse = N·s = kg m s⁻¹ (II).',
  },
  {
    num: 78,
    topic: TOPIC_ERRORS,
    year: '2023',
    shift: '29 Jan · Shift 2',
    question:
      'In a screw gauge, there are 100 divisions on the circular scale and the main scale moves by 0.5 mm on a complete rotation of the circular scale. The zero of circular scale lies 6 divisions below the line of graduation when two studs are brought in contact with each other. When a wire is placed between the studs, 4 linear scale divisions are clearly visible while 46th division the circular scale coincide with the reference line. The diameter of the wire is ________ × 10⁻² mm.',
    options: ['220', '226', '230', '200'],
    key: 'A',
    solution:
      'LC = 0.5 mm / 100 = 0.005 mm. Zero error = +6 × 0.005 = +0.030 mm. Observed reading = 4 × 0.5 mm + 46 × 0.005 mm = 2.000 + 0.230 = 2.230 mm. True diameter = 2.230 − 0.030 = 2.20 mm = 220 × 10⁻² mm.',
  },
  {
    num: 79,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '29 Jan · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Young’s Modulus (Y), (B) Co-efficient of Viscosity (η), (C) Planck’s Constant (h), (D) Work Function (φ)\nList II: (I) [ML⁻¹T⁻¹], (II) [ML²T⁻¹], (III) [ML⁻¹T⁻²], (IV) [ML²T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      'A-II, B-III, C-IV, D-I',
      'A-III, B-I, C-II, D-IV',
      'A-I, B-III, C-IV, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    key: 'B',
    solution:
      'Y ⟹ [ML⁻¹T⁻²] (III); η ⟹ [ML⁻¹T⁻¹] (I); h ⟹ [ML²T⁻¹] (II); φ ⟹ [ML²T⁻²] (IV).',
  },
  {
    num: 80,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '25 Jan · Shift 2',
    question:
      '(P + a/V²)(V − b) = RT represents the equation of state of some gases. Where P is the pressure, V is the volume, T is the temperature and a, b, R are the constants. The physical quantity, which has dimensional formula as that of b²/a, will be:',
    options: [
      'Bulk modulus',
      'Modulus of rigidity',
      'Compressibility',
      'Energy density',
    ],
    key: 'C',
    solution: '[b²/a] = [V²] / [PV²] = 1/[P] = [Compressibility].',
  },
  {
    num: 81,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '25 Jan · Shift 1',
    question:
      'If E and G respectively denote energy and gravitational constant, then E/G has the dimensions of:',
    options: [
      '[M²][L⁻¹][T⁰]',
      '[M][L⁻¹][T⁻¹]',
      '[M][L⁰][T⁰]',
      '[M²][L⁻²][T⁻¹]',
    ],
    key: 'A',
    solution: '[E/G] = [ML²T⁻²] / [M⁻¹L³T⁻²] = [M²L⁻¹T⁰].',
  },
  {
    num: 82,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '24 Jan · Shift 2',
    question:
      'Match List I with List II:\nList I: (A) Angular momentum, (B) Torque, (C) Stress, (D) Pressure gradient\nList II: (I) [ML²T⁻²], (II) [ML⁻²T⁻²], (III) [ML²T⁻¹], (IV) [ML⁻¹T⁻²]\nChoose the correct answer from the options given below:',
    options: [
      'A-I, B-IV, C-III, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-IV, B-II, C-I, D-III',
    ],
    key: 'B',
    solution:
      'Angular momentum ⟹ [ML²T⁻¹] (III); Torque ⟹ [ML²T⁻²] (I); Stress ⟹ [ML⁻¹T⁻²] (IV); Pressure gradient ⟹ [ML⁻²T⁻²] (II).',
  },
  {
    num: 83,
    topic: TOPIC_DIMENSIONAL,
    year: '2023',
    shift: '24 Jan · Shift 1',
    question:
      'Electric field in a certain region is given by E⃗ = (A/x² î + B/y³ ĵ). The SI unit of A and B are:',
    options: [
      'Nm³ C⁻¹; Nm² C⁻¹',
      'Nm² C⁻¹; Nm³ C⁻¹',
      'Nm³ C; Nm² C',
      'Nm² C; Nm³ C',
    ],
    key: 'B',
    solution:
      'Unit of E is N C⁻¹. Thus [A] = [E][x²] = N C⁻¹ · m² = Nm² C⁻¹, and [B] = [E][y³] = Nm³ C⁻¹.',
  },
  {
    num: 84,
    topic: TOPIC_ERRORS,
    year: '2022',
    shift: '30 Jul · Shift 2',
    question: 'If A = (2.0 ± 0.1) m and B = (1.0 ± 0.1) m, then √(AB) is given as:',
    options: [
      '(1.41 ± 0.15) m',
      '(1.41 ± 0.075) m',
      '(1.41 ± 0.106) m',
      '(1.41 ± 0.212) m',
    ],
    key: 'C',
    solution:
      'Y = √(AB) = √(2.0 × 1.0) = √2 ≈ 1.414 m. ΔY/Y = ½ (ΔA/A + ΔB/B) = ½ (0.1/2.0 + 0.1/1.0) = ½ (0.05 + 0.10) = 0.075. ΔY = 0.075 × 1.414 ≈ 0.106 m.',
  },
  {
    num: 85,
    topic: TOPIC_ERRORS,
    year: '2022',
    shift: '29 Jul · Shift 2',
    question:
      'A silver wire has a mass (0.6 ± 0.006) g, radius (0.5 ± 0.005) mm and length (4 ± 0.04) cm. The maximum percentage error in the measurement of its density will be:',
    options: ['4%', '3%', '6%', '7%'],
    key: 'A',
    solution:
      '% error in ρ = (0.006/0.6 + 2(0.005/0.5) + 0.04/4) × 100 = 1% + 2(1%) + 1% = 4%.',
  },
  {
    num: 86,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '29 Jul · Shift 1',
    question:
      'The SI unit of a physical quantity is pascal-second. The dimensional formula of this quantity will be:',
    options: ['[ML⁻¹T⁻¹]', '[ML⁻¹T⁻²]', '[ML²T⁻¹]', '[M⁻¹L³T⁰]'],
    key: 'A',
    solution: 'Pa · s = (N/m²) · s ⟹ [ML⁻¹T⁻²][T] = [ML⁻¹T⁻¹].',
  },
  {
    num: 87,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '28 Jul · Shift 2',
    question:
      'Match List I with List II:\nList I: (A) Torque, (B) Stress, (C) Latent Heat, (D) Power\nList II: (I) N m s⁻¹, (II) J kg⁻¹, (III) N m, (IV) N m⁻²\nChoose the correct answer from the options given below:',
    options: [
      'A-III, B-II, C-I, D-IV',
      'A-III, B-IV, C-II, D-I',
      'A-IV, B-I, C-III, D-II',
      'A-II, B-III, C-I, D-IV',
    ],
    key: 'B',
    solution:
      'Torque ⟹ Nm (III); Stress ⟹ Nm⁻² (IV); Latent Heat ⟹ J kg⁻¹ (II); Power ⟹ Nms⁻¹ (I).',
  },
  {
    num: 88,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '28 Jul · Shift 1',
    question:
      'If momentum (P), area (A) and time (T) are taken to be the fundamental quantities then the dimensional formula for energy is:',
    options: ['[P² A T⁻²]', '[P A⁻¹ T⁻²]', '[P A^(1/2) T⁻¹]', '[P^(1/2) A T⁻¹]'],
    key: 'C',
    solution: '[E] = [ML²T⁻²] = [MLT⁻¹]¹ [L²]^(1/2) [T]⁻¹ = [P A^(1/2) T⁻¹].',
  },
  {
    num: 89,
    topic: TOPIC_ERRORS,
    year: '2022',
    shift: '27 Jul · Shift 2',
    question:
      'A screw gauge of pitch 0.5 mm is used to measure the diameter of uniform wire of length 6.8 cm, the main scale reading is 1.5 mm and circular scale reading is 7. The calculated curved surface area of wire to appropriate significant figures is: [Screw gauge has 50 divisions on the circular scale]',
    options: ['6.8 cm²', '3.4 cm²', '3.9 cm²', '2.4 cm²'],
    key: 'B',
    solution:
      'LC = 0.5/50 = 0.01 mm. Diameter d = 1.5 mm + 7 × 0.01 mm = 1.57 mm = 0.157 cm. Curved surface area A = πdl = 3.1416 × 0.157 × 6.8 ≈ 3.354 cm². Rounding to 2 significant figures (matching l = 6.8 cm) gives 3.4 cm².',
  },
  {
    num: 90,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '27 Jul · Shift 1',
    question: 'Which of the following physical quantities have the same dimensions?',
    options: [
      'Electric displacement (D⃗) and surface charge density',
      'Displacement current and electric field',
      'Current density and surface charge density',
      'Electric potential and energy',
    ],
    key: 'A',
    solution:
      'D⃗ = ε₀ E⃗, whose units are (C²/(N·m²)) · (N/C) = C m⁻², identical to surface charge density σ = Q/A.',
  },
  {
    num: 91,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '26 Jul · Shift 2',
    question:
      'The dimensions of (B²/μ₀) will be: (if μ₀: permeability of free space and B: magnetic field)',
    options: ['[ML²T⁻²]', '[MLT⁻²]', '[ML⁻¹T⁻²]', '[ML⁻²T⁻²]'],
    key: 'C',
    solution:
      'Magnetic energy density B²/(2μ₀) has dimensions Energy/Volume = [ML⁻¹T⁻²].',
  },
  {
    num: 92,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '26 Jul · Shift 1',
    question:
      'Match List I with List II:\nList I: (A) Spring constant, (B) Angular speed, (C) Angular momentum, (D) Moment of Inertia\nList II: (I) [T⁻¹], (II) [MT⁻²], (III) [ML²], (IV) [ML²T⁻¹]\nChoose the correct answer from the options given below:',
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-I, C-III, D-II',
      'A-II, B-III, C-I, D-IV',
      'A-I, B-III, C-II, D-IV',
    ],
    key: 'A',
    solution:
      'Spring constant k = F/x ⟹ [MT⁻²] (II); ω ⟹ [T⁻¹] (I); L ⟹ [ML²T⁻¹] (IV); I ⟹ [ML²] (III).',
  },
  {
    num: 93,
    topic: TOPIC_ERRORS,
    year: '2022',
    shift: '25 Jul · Shift 2',
    question:
      'The maximum error in the measurement of resistance, current and time for which current flows in an electrical circuit are 1%, 2% and 3% respectively. The maximum percentage error in the detection of the dissipated heat will be:',
    options: ['2', '4', '6', '8'],
    key: 'D',
    solution:
      'Heat dissipated H = I²Rt ⟹ % error in H = 2(2%) + 1% + 3% = 8%.',
  },
  {
    num: 94,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '25 Jul · Shift 1',
    question:
      'In Vander Waals equation [P + a/V²][V − b] = RT; P is pressure, V is volume, R is universal gas constant and T is temperature. The ratio of constants a/b is dimensionally equal to:',
    options: ['P/V', 'V/P', 'PV', 'PV³'],
    key: 'C',
    solution: '[a] = [PV²] and [b] = [V] ⟹ [a/b] = [PV²/V] = [PV].',
  },
  {
    num: 95,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '30 Jun · Shift 1',
    question:
      'If L, C and R are the self inductance, capacitance and resistance respectively, which of the following does not have the dimension of time?',
    options: ['√(LC)', 'L/R', 'CR', 'C/L'],
    key: 'D',
    solution:
      '√(LC), L/R, and CR are all characteristic circuit time constants with dimension [T], whereas [C/L] = [Ω⁻²] = [M⁻²L⁻⁴T⁶A⁴].',
  },
  {
    num: 96,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '29 Jun · Shift 2',
    question:
      'An expression of energy density is given by u = (α/β) sin(αx / (kt)), where α, β are constants, x is displacement, k is Boltzmann constant and t is the temperature. The dimensions of β will be:',
    options: ['[ML²T⁻²θ⁻¹]', '[M⁰L²T⁻²]', '[M⁰L⁰T⁰]', '[M⁰L²T⁰]'],
    key: 'D',
    solution:
      '[αx/(kt)] = 1 ⟹ [α] = [kt]/[x] = [ML²T⁻²]/[L] = [MLT⁻²]. Since [u] = [α/β] = [ML⁻¹T⁻²], [β] = [MLT⁻²]/[ML⁻¹T⁻²] = [M⁰L²T⁰].',
  },
  {
    num: 97,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '29 Jun · Shift 1',
    question:
      'Given below are two statements: One is labelled as Assertion (A) and other is labelled as Reason (R).\nAssertion (A): Time period of oscillation of a liquid drop depends on surface tension (S), if density of the liquid is ρ and radius of the drop is r, then T = K √(ρ r³ / S^(3/2)) is dimensionally correct, where K is dimensionless.\nReason (R): Using dimensional analysis we get R.H.S. having different dimension than that of time period.\nIn the light of above statements, choose the correct answer from the options given below:',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
      '(A) is true but (R) is false',
      '(A) is false but (R) is true',
    ],
    key: 'D',
    solution:
      '[RHS] = √(([ML⁻³][L³]) / [MT⁻²]^(3/2)) = √([M^(−1/2) T³]) = [M^(−1/4) T^(3/2)] ≠ [T]. Thus Assertion (A) is false and Reason (R) is true.',
  },
  {
    num: 98,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '28 Jun · Shift 2',
    question:
      'Match List I with List II:\nList I: (A) Magnetic induction, (B) Magnetic flux, (C) Magnetic permeability, (D) Magnetization\nList II: (I) [ML²T⁻²A⁻¹], (II) [M⁰L⁻¹A], (III) [MT⁻²A⁻¹], (IV) [MLT⁻²A⁻²]\nChoose the most appropriate answer from the options given below:',
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-III, B-II, C-IV, D-I',
      'A-III, B-I, C-IV, D-II',
    ],
    key: 'D',
    solution:
      'Magnetic induction B ⟹ [MT⁻²A⁻¹] (III); Magnetic flux Φ ⟹ [ML²T⁻²A⁻¹] (I); Permeability μ₀ ⟹ [MLT⁻²A⁻²] (IV); Magnetization M_mag = Magnetic moment/Volume ⟹ [L²A]/[L³] = [M⁰L⁻¹A] (II).',
  },
  {
    num: 99,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '28 Jun · Shift 1',
    question: 'If Z = (A² B³) / C⁴, then the relative error in Z will be:',
    options: [
      'ΔA/A + ΔB/B + ΔC/C',
      '2ΔA/A + 3ΔB/B − 4ΔC/C',
      '2ΔA/A + 3ΔB/B + 4ΔC/C',
      'ΔA/A + ΔB/B − ΔC/C',
    ],
    key: 'C',
    solution:
      'Maximum relative errors add with the magnitudes of exponents: ΔZ/Z = 2(ΔA/A) + 3(ΔB/B) + 4(ΔC/C).',
  },
  {
    num: 100,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '27 Jun · Shift 2',
    question: 'Identify the pair of physical quantities which have different dimensions:',
    options: [
      'Wave number and Rydberg’s constant',
      'Stress and Coefficient of elasticity',
      'Coercivity and Magnetisation',
      'Specific heat capacity and Latent heat',
    ],
    key: 'D',
    solution:
      'Specific heat capacity has dimensions [L²T⁻²K⁻¹], whereas Latent heat has dimensions [L²T⁻²]. All other pairs share identical dimensions.',
  },
  {
    num: 101,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '27 Jun · Shift 1',
    question:
      'The dimensions of (B²/μ₀) will be: (if μ₀: permeability of free space and B: magnetic field)',
    options: ['[ML²T⁻²]', '[MLT⁻²]', '[ML⁻¹T⁻²]', '[ML⁻²T⁻²]'],
    key: 'C',
    solution: '[B²/μ₀] = [Energy Density] = [ML⁻¹T⁻²].',
  },
  {
    num: 102,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '26 Jun · Shift 2',
    question: 'The dimension of mutual inductance is:',
    options: ['[ML²T⁻²A⁻¹]', '[ML²T⁻³A⁻¹]', '[ML²T⁻²A⁻²]', '[ML²T⁻³A⁻²]'],
    key: 'C',
    solution:
      'From e = M dI/dt ⟹ [M_ind] = [ML²T⁻³A⁻¹] / [AT⁻¹] = [ML²T⁻²A⁻²].',
  },
  {
    num: 103,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '26 Jun · Shift 1',
    question: 'Identify the pair of physical quantities that have same dimensions:',
    options: [
      'Velocity gradient and decay constant',
      'Wien’s constant and Stefan constant',
      'Angular frequency and angular momentum',
      'Wave number and Avogadro number',
    ],
    key: 'A',
    solution:
      'Velocity gradient dv/dx ⟹ [LT⁻¹]/[L] = [T⁻¹], and radioactive decay constant λ ⟹ [T⁻¹].',
  },
  {
    num: 104,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '25 Jun · Shift 2',
    question:
      'The SI unit of a physical quantity is pascal-second. The dimensional formula of this quantity will be:',
    options: ['[ML⁻¹T⁻¹]', '[ML⁻¹T⁻²]', '[ML²T⁻¹]', '[M⁻¹L³T⁰]'],
    key: 'A',
    solution: '[Pa · s] = [ML⁻¹T⁻²][T] = [ML⁻¹T⁻¹].',
  },
  {
    num: 105,
    topic: TOPIC_ERRORS,
    year: '2022',
    shift: '25 Jun · Shift 1',
    question:
      'A torque meter is calibrated to reference standards of mass, length and time each with 5% accuracy. After calibration, the measured torque with this torque meter will have net accuracy of:',
    options: ['15%', '25%', '75%', '5%'],
    key: 'B',
    solution:
      'Torque τ has dimensions [M¹L²T⁻²]. % error in τ = 1(5%) + 2(5%) + 2(5%) = 5% + 10% + 10% = 25%.',
  },
  {
    num: 106,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '24 Jun · Shift 2',
    question:
      'A quantity f is given by f = √(hc⁵/G) where c is speed of light, G universal gravitational constant and h is the Planck’s constant. Dimension of f is that of:',
    options: ['Area', 'Energy', 'Momentum', 'Volume'],
    key: 'B',
    solution:
      'Since Planck mass m_P = √(hc/G), we have f = √(hc/G) · c² = m_P c², which is rest-mass energy [ML²T⁻²].',
  },
  {
    num: 107,
    topic: TOPIC_DIMENSIONAL,
    year: '2022',
    shift: '24 Jun · Shift 1',
    question:
      'If E, L, M and G denote the quantities as energy, angular momentum, mass and constant of gravitation respectively, then the dimensions of P in the formula P = E L² M⁻⁵ G⁻² are:',
    options: ['[M⁰L¹T⁰]', '[M⁻¹L⁻¹T²]', '[M¹L¹T⁻²]', '[M⁰L⁰T⁰]'],
    key: 'D',
    solution: '[P] = [ML²T⁻²][M²L⁴T⁻²][M⁻⁵][M²L⁻⁶T⁴] = [M⁰L⁰T⁰].',
  },
  {
    num: 108,
    topic: TOPIC_ERRORS,
    year: '2021',
    shift: '1 Sep · Shift 2',
    question: 'If L = 2.331 cm and B = 2.1 cm, then L + B =',
    options: ['4.431 cm', '4.43 cm', '4.4 cm', '4 cm'],
    key: 'C',
    solution:
      'L + B = 2.331 + 2.1 = 4.431 cm. In addition, the result is rounded to the least number of decimal places (1 decimal place in 2.1 cm), giving 4.4 cm.',
  },
  {
    num: 109,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '31 Aug · Shift 2',
    question:
      'Match List - I with List - II:\nList - I: (a) R_H (Rydberg constant), (b) h (Planck’s constant), (c) μ_B (Magnetic field energy density), (d) η (Coefficient of viscosity)\nList - II: (i) kg m⁻¹ s⁻¹, (ii) kg m² s⁻¹, (iii) m⁻¹, (iv) kg m⁻¹ s⁻²\nChoose the most appropriate answer from the options given below:',
    options: [
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)',
      '(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)',
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)',
    ],
    key: 'B',
    solution:
      'R_H ⟹ m⁻¹ (iii); h ⟹ J·s = kg m² s⁻¹ (ii); Magnetic energy density ⟹ J/m³ = kg m⁻¹ s⁻² (iv); η ⟹ kg m⁻¹ s⁻¹ (i).',
  },
  {
    num: 110,
    topic: TOPIC_ERRORS,
    year: '2021',
    shift: '31 Aug · Shift 1',
    question:
      'The radius of a sphere is measured to be (7.50 ± 0.85) cm. Suppose the percentage error in its volume is x. The value of x, to the nearest integer, is ________.',
    options: ['34', '11', '23', '45'],
    key: 'A',
    solution:
      'Volume V = (4/3)πR³ ⟹ % error in V = 3(ΔR/R × 100) = 3 × (0.85/7.50 × 100) = 3 × 11.33% = 34%.',
  },
  {
    num: 111,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '27 Aug · Shift 2',
    question:
      'If E and H represents the intensity of electric field and magnetising field respectively, then the unit of E/H will be:',
    options: ['ohm', 'mho', 'joule', 'newton'],
    key: 'A',
    solution: '[E] = V/m and [H] = A/m. Therefore [E/H] = (V/m) / (A/m) = V/A = ohm (Ω).',
  },
  {
    num: 112,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '27 Aug · Shift 1',
    question:
      'Match List - I with List - II:\nList - I: (a) Magnetic Induction, (b) Magnetic Flux, (c) Magnetic Permeability, (d) Magnetization\nList - II: (i) [ML²T⁻²A⁻¹], (ii) [M⁰L⁻¹A], (iii) [MT⁻²A⁻¹], (iv) [MLT⁻²A⁻²]\nChoose the most appropriate answer from the options given below:',
    options: [
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)',
      '(a)-(iii), (b)-(i), (c)-(iv), (d)-(ii)',
    ],
    key: 'D',
    solution:
      'B ⟹ [MT⁻²A⁻¹] (iii); Φ ⟹ [ML²T⁻²A⁻¹] (i); μ₀ ⟹ [MLT⁻²A⁻²] (iv); M_mag ⟹ [M⁰L⁻¹A] (ii).',
  },
  {
    num: 113,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '26 Aug · Shift 2',
    question: 'Which of the following is not a dimensionless quantity?',
    options: [
      'Relative magnetic permeability (μ_r)',
      'Power factor',
      'Permeability of free space (μ₀)',
      'Quality factor',
    ],
    key: 'C',
    solution:
      'μ₀ has dimensions [MLT⁻²A⁻²], whereas μ_r, power factor (cos φ), and quality factor (Q) are all dimensionless ratios.',
  },
  {
    num: 114,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '26 Aug · Shift 1',
    question:
      'If force (F), length (L) and time (T) are taken as the fundamental quantities. Then what will be the dimension of density:',
    options: ['[F L⁻⁴ T²]', '[F L⁻³ T²]', '[F L⁻⁵ T²]', '[F L⁻³ T³]'],
    key: 'A',
    solution: '[ρ] = [M]/[L³] = [F / (LT⁻²)] / [L³] = [F L⁻⁴ T²].',
  },
  {
    num: 115,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '27 Jul · Shift 2',
    question:
      'If velocity [V], time [T] and force [F] are chosen as the base quantities, the dimensions of the mass will be:',
    options: ['[F T⁻¹ V⁻¹]', '[F T V⁻¹]', '[F T² V]', '[F V T⁻¹]'],
    key: 'B',
    solution: 'F = m(V/T) ⟹ [M] = [F T V⁻¹].',
  },
  {
    num: 116,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '27 Jul · Shift 1',
    question:
      'Match List - I with List - II:\nList - I: (a) ωL, (b) 1/(ωC), (c) RC, (d) L/R\nList - II: (i) [M⁰L⁰T¹], (ii) [ML²T⁻³A⁻²], (iii) [ML²T⁻²A⁻²], (iv) [M⁰L⁰T¹]\nChoose the correct answer from the options given below:',
    options: [
      '(a)-(ii), (b)-(ii), (c)-(i), (d)-(iv)',
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)',
      '(a)-(ii), (b)-(iii), (c)-(i), (d)-(iv)',
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
    ],
    key: 'A',
    solution:
      'ωL and 1/(ωC) are reactances with dimensions of resistance [ML²T⁻³A⁻²] (ii); RC and L/R are time constants with dimensions [T¹] (i, iv).',
  },
  {
    num: 117,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '25 Jul · Shift 2',
    question:
      'Force F and density d are related as F = α / (β + √d), then the dimensions of α and β are:',
    options: [
      '[M^(3/2) L^(−1/2) T⁻²], [M^(1/2) L^(−3/2) T⁰]',
      '[M^(1/2) L^(−3/2) T⁰], [M^(3/2) L^(−1/2) T⁻²]',
      '[M² L⁻² T⁻²], [M^(1/2) L^(−3/2)]',
      '[MLT⁻²], [ML⁻³]',
    ],
    key: 'A',
    solution:
      '[β] = [√d] = [ML⁻³]^(1/2) = [M^(1/2) L^(−3/2) T⁰]. [α] = [F][β] = [MLT⁻²][M^(1/2) L^(−3/2)] = [M^(3/2) L^(−1/2) T⁻²].',
  },
  {
    num: 118,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '25 Jul · Shift 1',
    question:
      'If E, L, M and G denote the quantities as energy, angular momentum, mass and constant of gravitation respectively, then the dimensions of P in the formula P = E L² M⁻⁵ G⁻² are:',
    options: ['[M⁰L¹T⁰]', '[M⁻¹L⁻¹T²]', '[M¹L¹T⁻²]', '[M⁰L⁰T⁰]'],
    key: 'D',
    solution: '[P] = [ML²T⁻²][M²L⁴T⁻²][M⁻⁵][M²L⁻⁶T⁴] = [M⁰L⁰T⁰].',
  },
  {
    num: 119,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '22 Jul · Shift 2',
    question: 'The dimensional formula of latent heat is:',
    options: ['[M⁰L²T⁻²]', '[M¹L²T⁻²]', '[M⁰L¹T⁻²]', '[M¹L¹T⁻²]'],
    key: 'A',
    solution: 'L = Q/m ⟹ [ML²T⁻²]/[M] = [M⁰L²T⁻²].',
  },
  {
    num: 120,
    topic: TOPIC_DIMENSIONAL,
    year: '2021',
    shift: '20 Jul · Shift 2',
    question:
      'If time (t), velocity (v), and angular momentum (l) are taken as the fundamental units. Then the dimension of mass (m) in terms of t, v and l is:',
    options: ['[t⁻¹ v¹ l⁻²]', '[t¹ v² l⁻¹]', '[t⁻² v⁻¹ l¹]', '[t⁻¹ v⁻² l¹]'],
    key: 'D',
    solution: 'Angular momentum l = mvr = mv(vt) = mv²t ⟹ m = l v⁻² t⁻¹ = [t⁻¹ v⁻² l¹].',
  },
];

export const UNITS_DIMENSIONS_PYQS: Question[] = RAW_UNITS_DIMENSIONS_PYQS.map((item) => {
  const correctIndex = LETTER_TO_INDEX[item.key];
  return {
    id: `phy_ud_${String(item.num).padStart(3, '0')}`,
    seedId: `phy_ud_${String(item.num).padStart(3, '0')}`,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Units & Measurements Q1–Q120)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Units and Dimensions',
    question: item.question,
    options: item.options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer: `${item.key}. ${item.options[correctIndex]}`,
    solution: item.solution,
    year: item.year,
    shift: item.shift,
  };
});
