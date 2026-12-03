import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawTrigEqMcq {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'mcq';
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter;
  solution: string;
}

interface RawTrigEqNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawTrigEqQuestion = RawTrigEqMcq | RawTrigEqNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_TRIG_EQUATIONS_PYQS: RawTrigEqQuestion[] = [
  // =====================================================================
  // 1. Equations Reducible to Quadratic (20 PYQs: Q1 - Q20)
  // =====================================================================
  {
    num: 1,
    topic: 'Equations Reducible to Quadratic',
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let S = {θ ∈ (−2π, 2π) : cos θ + 1 = √3 sin θ}. Then ∑_{θ∈S} θ is equal to:',
    options: ['−2π/3', '−4π/3', '2π/3', '4π/3'],
    key: 'B',
    solution:
      '2 cos²(θ/2) = 2√3 sin(θ/2) cos(θ/2) ⇒ cos(θ/2) = 0 or tan(θ/2) = 1/√3. For θ ∈ (−2π, 2π), θ/2 ∈ (−π, π), giving θ/2 ∈ {−π/2, π/2, −5π/6, π/6}. Thus S = {−π, π, −5π/3, π/3} and sum = −4π/3.',
  },
  {
    num: 2,
    topic: 'Equations Reducible to Quadratic',
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'The sum of all the integral values of p such that the equation 3 sin² x + 12 cos x − 3 = p, x ∈ R, has at least one solution, is:',
    options: ['−54', '−60', '−75', '−84'],
    key: 'C',
    solution:
      'p = 3(1 − cos² x) + 12 cos x − 3 = −3(cos x − 2)² + 12. As cos x ∈ [−1, 1], p ∈ [−15, 9]. Sum of integers from −15 to 9 = −(15 + 14 + 13 + 12 + 11 + 10) = −75.',
  },
  {
    num: 3,
    topic: 'Equations Reducible to Quadratic',
    year: '2026',
    shift: '5 Apr · Shift 2',
    type: 'numerical',
    question:
      'If S = {θ ∈ [−π, π] : cos θ cos(5θ/2) = cos 7θ cos(7θ/2)}, then n(S) is equal to ________.',
    key: '19',
    solution:
      'Applying 2 cos A cos B = cos(A + B) + cos(A − B): cos(7θ/2) + cos(3θ/2) = cos(21θ/2) + cos(7θ/2) ⇒ cos(21θ/2) = cos(3θ/2). Thus 21θ/2 = 2nπ ± 3θ/2 ⇒ θ = 2nπ/9 or nπ/6. Counting distinct values in [−π, π] gives 10 + 13 − 4 (common: 0, ±2π/3) = 19.',
  },
  {
    num: 4,
    topic: 'Equations Reducible to Quadratic',
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let S = {x ∈ [−π, π] : sin x(sin x + cos x) = a, a ∈ Z}. Then n(S) is equal to:',
    options: ['3', '6', '7', '9'],
    key: 'D',
    solution:
      'LHS = (1 − cos 2x + sin 2x)/2 = 1/2 + (1/√2) sin(2x − π/4) ∈ [(1 − √2)/2, (1 + √2)/2] ≈ [−0.207, 1.207]. Possible integers a are 0 and 1. For a = 0: sin x = 0 or tan x = −1 (5 roots in [−π, π]). For a = 1: sin(2x − π/4) = 1/√2 (4 roots in [−π, π]). Total n(S) = 5 + 4 = 9.',
  },
  {
    num: 5,
    topic: 'Equations Reducible to Quadratic',
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'numerical',
    question:
      'The number of elements in the set {x ∈ [0, 180°] : tan(x + 100°) = tan(x + 50°) tan x tan(x − 50°)} is ________.',
    key: '4',
    solution:
      'Note x + 100° = 180° + (x − 80°), so tan(x + 100°) = −cot(x + 10°). Also tan(x + 50°) tan(x − 50°) = (cos 100° − cos 2x)/(cos 100° + cos 2x). Cross-multiplying and simplifying yields sin(2x + 10°) = 0 or cos 2x = cos 100° (with domain checks). Counting valid solutions in [0°, 180°] gives 4.',
  },
  {
    num: 6,
    topic: 'Equations Reducible to Quadratic',
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'Number of solutions of √3 cos 2θ + 8 cos θ + 3√3 = 0, θ ∈ [−3π, 2π] is:',
    options: ['5', '4', '3', '0'],
    key: 'A',
    solution:
      '2√3 cos² θ + 8 cos θ + 2√3 = 0 ⇒ (√3 cos θ + 1)(cos θ + √3) = 0 ⇒ cos θ = −1/√3. Each interval of length 2π gives 2 solutions; in [−3π, 2π] (length 5π), there are 2 + 2 + 1 = 5 solutions.',
  },
  {
    num: 7,
    topic: 'Equations Reducible to Quadratic',
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of the equation (4 − √3) sin x − 2√3 cos² x = −4/(1 + √3), x ∈ [−2π, 5π/2] is:',
    options: ['4', '3', '6', '5'],
    key: 'D',
    solution:
      'RHS = −2(√3 − 1) = 2 − 2√3. Rewriting in sin x: 2√3 sin² x + (4 − √3) sin x − 2 = 0 ⇒ (2 sin x − 1)(√3 sin x + 2) = 0 ⇒ sin x = 1/2. In [−2π, 5π/2], sin x = 1/2 occurs 5 times.',
  },
  {
    num: 8,
    topic: 'Equations Reducible to Quadratic',
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'If θ ∈ [−2π, 2π], then the number of solutions of 2√2 cos² θ + (2 − √6) cos θ − √3 = 0, is equal to:',
    options: ['8', '6', '10', '12'],
    key: 'A',
    solution:
      'Factoring gives (2 cos θ − √3)(√2 cos θ + 1) = 0 ⇒ cos θ = √3/2 or cos θ = −1/√2. Each value gives 4 solutions in [−2π, 2π], totaling 4 + 4 = 8 solutions.',
  },
  {
    num: 9,
    topic: 'Equations Reducible to Quadratic',
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'The sum of all values of θ ∈ [0, 2π] satisfying 2 sin² θ = cos 2θ and 2 cos² θ = 3 sin θ is:',
    options: ['π', '5π/6', 'π/2', '4π'],
    key: 'A',
    solution:
      'First equation: 2 sin² θ = 1 − 2 sin² θ ⇒ sin² θ = 1/4. Second equation: 2 − 2 sin² θ = 3 sin θ ⇒ (2 sin θ − 1)(sin θ + 2) = 0 ⇒ sin θ = 1/2. Common solutions in [0, 2π] are π/6 and 5π/6, whose sum is π.',
  },
  {
    num: 10,
    topic: 'Equations Reducible to Quadratic',
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'numerical',
    question:
      'The number of solutions of sin² x + (2 + 2x − x²) sin x − 3(x − 1)² = 0, where −π ≤ x ≤ π, is ________.',
    key: '2',
    solution:
      'Note 2 + 2x − x² = 3 − (x − 1)². Factoring gives (sin x + 3)(sin x − (x − 1)²) = 0 ⇒ sin x = (x − 1)². Since sin x ≥ 0 and (x − 1)² ≤ 1, x ∈ [0, 2]. By convexity of (x − 1)² and concavity of sin x on [0, π], the curves intersect at exactly 2 points.',
  },
  {
    num: 11,
    topic: 'Equations Reducible to Quadratic',
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of the equation 4 sin² x − 4 cos³ x + 9 − 4 cos x = 0; x ∈ [−2π, 2π] is:',
    options: ['0', '3', '1', '2'],
    key: 'A',
    solution:
      'Rewriting: 4(1 − cos² x) − 4 cos³ x + 9 − 4 cos x = 0 ⇒ 4 cos³ x + 4 cos² x + 4 cos x = 13. Since cos x ≤ 1, LHS ≤ 4 + 4 + 4 = 12 < 13, so there are 0 solutions.',
  },
  {
    num: 12,
    topic: 'Equations Reducible to Quadratic',
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'If α, −π/2 < α < π/2 is the solution of 4 cos θ + 5 sin θ = 1, then the value of tan α is:',
    options: ['(10 − √10)/12', '(√10 − 10)/6', '(√10 − 10)/12', '(10 − √10)/6'],
    key: 'C',
    solution:
      'Using tan(α/2) = t: [4(1 − t²) + 10t]/(1 + t²) = 1 ⇒ 5t² − 10t − 3 = 0 ⇒ t = (5 ± 2√10)/5. For α ∈ (−π/2, π/2), |t| < 1, so t = 1 − 2√10/5. Then tan α = 2t/(1 − t²) = (√10 − 10)/12.',
  },
  {
    num: 13,
    topic: 'Equations Reducible to Quadratic',
    year: '2023',
    shift: '10 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let S = {x ∈ (−π/2, π/2) : 9^(1 − tan² x) + 9^(tan² x) = 10} and β = ∑_{x∈S} tan²(x/3), then (1/6)(β − 14)² is equal to:',
    options: ['16', '32', '8', '64'],
    key: 'B',
    solution:
      'Let t = 9^(tan² x). Then 9/t + t = 10 ⇒ t = 1 or 9 ⇒ tan² x = 0 or 1. Thus S = {0, π/4, −π/4}. Then β = 0 + 2 tan²(π/12) = 2(2 − √3)² = 14 − 8√3. Hence (1/6)(β − 14)² = 192/6 = 32.',
  },
  {
    num: 14,
    topic: 'Equations Reducible to Quadratic',
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let S = {θ ∈ (0, 2π) : 7 cos² θ − 3 sin² θ − 2 cos² 2θ = 2}. Then, the sum of roots of all the equations x² − 2(tan² θ + cot² θ)x + 6 sin² θ = 0, θ ∈ S is ________.',
    key: '16',
    solution:
      'Using cos² θ = (1 + cos 2θ)/2 and sin² θ = (1 − cos 2θ)/2: 2 + 5 cos 2θ − 2 cos² 2θ = 2 ⇒ cos 2θ(2 cos 2θ − 5) = 0 ⇒ cos 2θ = 0. Thus tan² θ = cot² θ = 1 for all 4 solutions θ ∈ (0, 2π). Each quadratic has sum of roots 2(1 + 1) = 4, so total sum = 4 × 4 = 16.',
  },
  {
    num: 15,
    topic: 'Equations Reducible to Quadratic',
    year: '2022',
    shift: '29 Jun · Shift 2',
    type: 'numerical',
    question:
      'The number of solutions of the equation sin x = cos² x in the interval (0, 10) is ________.',
    key: '4',
    solution:
      'sin² x + sin x − 1 = 0 ⇒ sin x = (√5 − 1)/2 ≈ 0.618 ∈ (0, 1). In (0, 10) ≈ (0, 3.18π), sin x = 0.618 has 2 roots in (0, π) and 2 roots in (2π, 3π), totaling 4 solutions.',
  },
  {
    num: 16,
    topic: 'Equations Reducible to Quadratic',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of the equation 32^(tan² x) + 32^(sec² x) = 81, 0 ≤ x ≤ π/4 is:',
    options: ['3', '1', '0', '2'],
    key: 'B',
    solution:
      'Since sec² x = 1 + tan² x, we have 32^(tan² x)(1 + 32) = 81 ⇒ 32^(tan² x) = 81/33 = 27/11 ∈ (1, 32). As tan² x increases strictly from 0 to 1 on [0, π/4], there is exactly 1 solution.',
  },
  {
    num: 17,
    topic: 'Equations Reducible to Quadratic',
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'numerical',
    question:
      'Let S be the sum of all solutions (in radians) of the equation sin⁴ θ + cos⁴ θ − sin θ cos θ = 0 in [0, 4π]. Then 8S/π is equal to ________.',
    key: '56',
    solution:
      '1 − (1/2) sin² 2θ − (1/2) sin 2θ = 0 ⇒ (sin 2θ + 2)(sin 2θ − 1) = 0 ⇒ sin 2θ = 1. In [0, 4π], 2θ ∈ {π/2, 5π/2, 9π/2, 13π/2} ⇒ S = 28π/4 = 7π. Thus 8S/π = 56.',
  },
  {
    num: 18,
    topic: 'Equations Reducible to Quadratic',
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'mcq',
    question:
      'The number of roots of the equation, (81)^(sin² x) + (81)^(cos² x) = 30 in the interval [0, π] is equal to:',
    options: ['2', '3', '4', '8'],
    key: 'C',
    solution:
      'Let t = 81^(sin² x). Then t + 81/t = 30 ⇒ t = 3 or 27 ⇒ sin² x = 1/4 or 3/4. In [0, π], x ∈ {π/6, 5π/6, π/3, 2π/3}, giving 4 roots.',
  },
  {
    num: 19,
    topic: 'Equations Reducible to Quadratic',
    year: '2021',
    shift: '26 Feb · Shift 1',
    type: 'numerical',
    question:
      'If √3(cos² x) = (√3 − 1) cos x + 1, the number of solutions of the given equation when x ∈ [0, π/2] is ________.',
    key: '1',
    solution:
      '√3 cos² x − √3 cos x + cos x − 1 = 0 ⇒ (cos x − 1)(√3 cos x + 1) = 0. On [0, π/2], cos x = −1/√3 has no solution, leaving only cos x = 1 ⇒ x = 0 (1 solution).',
  },
  {
    num: 20,
    topic: 'Equations Reducible to Quadratic',
    year: '2020',
    shift: '7 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let α and β be two real roots of the equation (k + 1) tan² x − √2 λ tan x = (1 − k), where k (≠ −1) and λ are real numbers. If tan²(α + β) = 50, then a value of λ is:',
    options: ['5√2', '10', '5', '10√2'],
    key: 'B',
    solution:
      'tan α + tan β = √2 λ/(k + 1) and tan α tan β = (k − 1)/(k + 1). Thus tan(α + β) = [√2 λ/(k + 1)] / [1 − (k − 1)/(k + 1)] = λ/√2. Squaring: λ²/2 = 50 ⇒ λ = ±10.',
  },

  // =====================================================================
  // 2. General Solutions (28 PYQs: Q21 - Q48)
  // =====================================================================
  {
    num: 21,
    topic: 'General Solutions',
    year: '2025',
    shift: '7 Apr · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of the equation cos 2θ cos(θ/2) + cos(5θ/2) = 2 cos³(5θ/2) in [−π/2, π/2] is:',
    options: ['5', '7', '6', '9'],
    key: 'B',
    solution:
      '(1/2)(cos(5θ/2) + cos(3θ/2)) + cos(5θ/2) = 2 cos³(5θ/2) ⇒ cos(3θ/2) = 4 cos³(5θ/2) − 3 cos(5θ/2) = cos(15θ/2). Thus 15θ/2 = 2nπ ± 3θ/2 ⇒ θ = nπ/3 or 2nπ/9. Counting distinct values in [−π/2, π/2] gives {0, ±π/3, ±2π/9, ±4π/9}, totaling 7 solutions.',
  },
  {
    num: 22,
    topic: 'General Solutions',
    year: '2025',
    shift: '3 Apr · Shift 1',
    type: 'mcq',
    question:
      'The number of solutions of the equation 2x + 3 tan x = π, x ∈ [−2π, 2π] − {±π/2, ±3π/2} is:',
    options: ['4', '5', '3', '6'],
    key: 'B',
    solution:
      'Intersection of y = tan x and the line y = (π − 2x)/3 across the 5 continuous branches of tan x on [−2π, 2π] gives 1 intersection per branch, totaling 5 solutions.',
  },
  {
    num: 23,
    topic: 'General Solutions',
    year: '2025',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'If θ ∈ [−7π/6, 4π/3], then the number of solutions of √3 cosec² θ − 2(√3 − 1) cosec θ − 4 = 0, is equal to:',
    options: ['7', '10', '6', '8'],
    key: 'C',
    solution:
      '(√3 cosec θ + 2)(cosec θ − 2) = 0 ⇒ sin θ = −√3/2 or sin θ = 1/2. On [−7π/6, 4π/3]: sin θ = 1/2 gives 3 roots (−7π/6, π/6, 5π/6) and sin θ = −√3/2 gives 3 roots (−2π/3, −π/3, 4π/3), totaling 6 solutions.',
  },
  {
    num: 24,
    topic: 'General Solutions',
    year: '2024',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'The sum of the solutions x ∈ R of the equation (3 cos 2x + cos³ 2x)/(cos⁶ x − sin⁶ x) = x³ − x² + 6 is:',
    options: ['3', '1', '0', '−1'],
    key: 'D',
    solution:
      'Denominator = cos 2x (1 − (1/4) sin² 2x) = (1/4) cos 2x (3 + cos² 2x). Thus LHS = 4 (where cos 2x ≠ 0), giving x³ − x² + 2 = 0 ⇒ (x + 1)(x² − 2x + 2) = 0. Only real root is x = −1.',
  },
  {
    num: 25,
    topic: 'General Solutions',
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'mcq',
    question:
      'If 2 tan² θ − 5 sec θ = 1 has exactly 7 solutions in the interval [0, nπ/2], for the least value of n ∈ N, then ∑_{k=1}^{n} (k / 2^k) is equal to:',
    options: [
      '(1/2¹⁴)(2¹⁵ − 15)',
      '1 − 15/2¹³',
      '(1/2¹⁵)(2¹⁴ − 14)',
      '(1/2¹³)(2¹⁴ − 15)',
    ],
    key: 'D',
    solution:
      '2 sec² θ − 5 sec θ − 3 = 0 ⇒ sec θ = 3 ⇒ cos θ = 1/3. Each period [0, 2π] has 2 solutions; for 7 solutions, the least n is n = 13 (interval [0, 13π/2]). AGP sum ∑_{k=1}^{13} k/2^k = 2 − 15/2¹³ = (1/2¹³)(2¹⁴ − 15).',
  },
  {
    num: 26,
    topic: 'General Solutions',
    year: '2023',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'The number of elements in the set S = {θ ∈ [0, 2π] : 3 cos⁴ θ − 5 cos² θ − 2 sin⁶ θ + 2 = 0} is:',
    options: ['9', '8', '12', '10'],
    key: 'A',
    solution:
      'Substituting cos² θ = 1 − s (where s = sin² θ): 2s³ − 3s² + s = 0 ⇒ s(s − 1)(2s − 1) = 0 ⇒ sin θ ∈ {0, ±1, ±1/√2}. In [0, 2π], this yields 3 + 2 + 4 = 9 solutions.',
  },
  {
    num: 27,
    topic: 'General Solutions',
    year: '2023',
    shift: '25 Jan · Shift 2',
    type: 'numerical',
    question:
      'If m and n respectively are the numbers of positive and negative values of θ in the interval [−π, π] that satisfy the equation cos 2θ cos(θ/2) = cos 3θ cos(9θ/2) then mn is equal to ________.',
    key: '25',
    solution:
      'cos(5θ/2) + cos(3θ/2) = cos(15θ/2) + cos(3θ/2) ⇒ cos(15θ/2) = cos(5θ/2) ⇒ θ = nπ/5 or 2nπ/5. Positive roots in (0, π]: {π/5, 2π/5, 3π/5, 4π/5, π} ⇒ m = 5, and by symmetry n = 5 ⇒ mn = 25.',
  },
  {
    num: 28,
    topic: 'General Solutions',
    year: '2023',
    shift: '24 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let S = {θ ∈ [0, 2π) : tan(π cos θ) + tan(π sin θ) = 0}. Then ∑_{θ∈S} sin²(θ + π/4) is equal to ________.',
    key: '2',
    solution:
      'π(cos θ + sin θ) = nπ ⇒ sin(θ + π/4) = n/√2 ∈ [−1, 1] ⇒ n ∈ {−1, 0, 1}. For n = ±1, sin²(θ + π/4) = 1/2 (2 solutions each = 4 solutions total); for n = 0, sin²(θ + π/4) = 0 (2 solutions). Total sum = 4(1/2) + 2(0) = 2.',
  },
  {
    num: 29,
    topic: 'General Solutions',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let S = [−π, π/2) − {−π/2, −π/4, −3π/4, π/4}. Then the number of elements in the set A = {θ ∈ S : tan θ(1 + √5 tan(2θ)) = √5 − tan(2θ)} is ________.',
    key: '5',
    solution:
      '(tan θ + tan 2θ)/(1 − tan θ tan 2θ) = √5 ⇒ tan 3θ = √5. Since tan 3θ has period π/3, in [−π, π/2) of length 3π/2 = 4.5 periods, there are 5 solutions (none coinciding with excluded points).',
  },
  {
    num: 30,
    topic: 'General Solutions',
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let S = {θ ∈ (0, π/2) : ∑_{m=1}^{9} sec(θ + (m − 1)π/6) sec(θ + mπ/6) = −8/√3}. Then:',
    options: ['S = {π/12}', 'S = {2π/3}', '∑_{θ∈S} θ = π/2', '∑_{θ∈S} θ = 3π/4'],
    key: 'C',
    solution:
      'Telescoping via 2[tan(θ + mπ/6) − tan(θ + (m − 1)π/6)] gives 2[tan(θ + 3π/2) − tan θ] = −2(cot θ + tan θ) = −4/sin 2θ = −8/√3 ⇒ sin 2θ = √3/2. For θ ∈ (0, π/2), θ ∈ {π/6, π/3} ⇒ sum = π/2.',
  },
  {
    num: 31,
    topic: 'General Solutions',
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let S = {θ ∈ [0, 2π] : 8^(2 sin² θ) + 8^(2 cos² θ) = 16}. Then n(S) + ∑_{θ∈S} (sec(π/4 + 2θ) cosec(π/4 + 2θ)) is equal to:',
    options: ['0', '−2', '−4', '12'],
    key: 'C',
    solution:
      '64^(sin² θ) + 64/64^(sin² θ) = 16 ⇒ 64^(sin² θ) = 8 ⇒ sin² θ = 1/2. Thus S = {π/4, 3π/4, 5π/4, 7π/4}, so n(S) = 4. For each θ ∈ S, sec(π/4 + 2θ) cosec(π/4 + 2θ) = 2/sin(π/2 + 4θ) = 2/cos 4θ = −2. Value = 4 + 4(−2) = −4.',
  },
  {
    num: 32,
    topic: 'General Solutions',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'numerical',
    question:
      'If the sum of solutions of the system of equations 2 sin² θ − cos 2θ = 0 and 2 cos² θ + 3 sin θ = 0 in the interval [0, 2π] is kπ, then k is equal to ________.',
    key: '3',
    solution:
      '4 sin² θ = 1 ⇒ sin θ = ±1/2, and 2 sin² θ − 3 sin θ − 2 = 0 ⇒ sin θ = −1/2. Solutions in [0, 2π] are 7π/6 and 11π/6, sum = 3π ⇒ k = 3.',
  },
  {
    num: 33,
    topic: 'General Solutions',
    year: '2022',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'The number of solutions of |cos x| = sin x, such that −4π ≤ x ≤ 4π is:',
    options: ['4', '6', '8', '12'],
    key: 'C',
    solution:
      'Requires sin x ≥ 0 and tan x = ±1, giving 2 solutions per 2π period (π/4 and 3π/4). Across [−4π, 4π] (4 periods), there are 4 × 2 = 8 solutions.',
  },
  {
    num: 34,
    topic: 'General Solutions',
    year: '2022',
    shift: '30 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let S₁ = {x ∈ [0, 12π] : sin⁵ x + cos⁵ x = 1} and S₂ = {x ∈ [0, 8π] : sin⁷ x + cos⁷ x = 1}. Then n(S₁) − n(S₂) is equal to ________.',
    key: '4',
    solution:
      'For odd n ≥ 3, sinⁿ x + cosⁿ x = 1 holds iff (sin x, cos x) = (1, 0) or (0, 1), i.e., x = 2kπ or 2kπ + π/2. In [0, 12π] there are 6(2) + 1 = 13 roots; in [0, 8π] there are 4(2) + 1 = 9 roots. Difference = 13 − 9 = 4.',
  },
  {
    num: 35,
    topic: 'General Solutions',
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'numerical',
    question:
      'The number of solutions of the equation 2θ − cos² θ + √2 = 0 in R is equal to ________.',
    key: '1',
    solution:
      'Let f(θ) = 2θ − cos² θ + √2. Derivative f′(θ) = 2 + sin 2θ > 0 everywhere, so f is strictly increasing from −∞ to +∞ and crosses zero at exactly 1 point.',
  },
  {
    num: 36,
    topic: 'General Solutions',
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'numerical',
    question:
      'The number of elements in the set S = {θ ∈ [−4π, 4π] : 3 cos² 2θ + 6 cos 2θ − 10 cos² θ + 5 = 0} is ________.',
    key: '32',
    solution:
      'Since 10 cos² θ − 5 = 5 cos 2θ, we get 3 cos² 2θ + cos 2θ = 0 ⇒ cos 2θ = 0 or −1/3. Each gives 4 roots in [0, 2π], so 8 roots per 2π period. Over [−4π, 4π] (4 periods), n(S) = 4 × 8 = 32.',
  },
  {
    num: 37,
    topic: 'General Solutions',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'numerical',
    question:
      'The number of values of x in the interval (π/4, 7π/4) for which 14 cosec² x − 2 sin² x = 21 − 4 cos² x holds, is ________.',
    key: '4',
    solution:
      '14 cosec² x − 2 sin² x = 17 + 4 sin² x ⇒ 6 sin⁴ x + 17 sin² x − 14 = 0 ⇒ sin² x = 2/3. On (π/4, 7π/4), since 2/3 > 1/2, all 4 solutions in (0, 2π) lie inside (π/4, 7π/4).',
  },
  {
    num: 38,
    topic: 'General Solutions',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of the equation cos(x + π/3) cos(π/3 − x) = (1/4) cos² 2x, x ∈ [−3π, 3π] is:',
    options: ['8', '5', '6', '7'],
    key: 'D',
    solution:
      'cos² x − 3/4 = (1/4)(2 cos² x − 1)² ⇒ cos⁴ x − 2 cos² x + 1 = 0 ⇒ cos² x = 1 ⇒ x = nπ. In [−3π, 3π], n ∈ {−3, −2, −1, 0, 1, 2, 3}, giving 7 solutions.',
  },
  {
    num: 39,
    topic: 'General Solutions',
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let S = {θ ∈ [−π, π] − {±π/2} : sin θ tan θ + tan θ = sin 2θ}. If T = ∑_{θ∈S} cos 2θ, then T + n(S) is equal to:',
    options: ['7 + √3', '9', '8 + √3', '10'],
    key: 'B',
    solution:
      'tan θ (sin θ + 1) = 2 sin θ cos θ ⇒ sin θ = 0 or 2 cos² θ − sin θ − 1 = 0 ⇒ sin θ ∈ {0, −1, 1/2}. Excluding ±π/2, S = {−π, 0, π, π/6, 5π/6}, so n(S) = 5. Sum T = 3(1) + 2(1/2) = 4 ⇒ T + n(S) = 9.',
  },
  {
    num: 40,
    topic: 'General Solutions',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'mcq',
    question:
      'If n is the number of solutions of the equation 2 cos x(4 sin(π/4 + x) sin(π/4 − x) − 1) = 1, x ∈ [0, π] and S is the sum of all these solutions, then the ordered pair (n, S) is:',
    options: ['(3, 13π/9)', '(2, 2π/3)', '(2, 8π/9)', '(3, 5π/3)'],
    key: 'A',
    solution:
      '2 cos x (2 cos 2x − 1) = 1 ⇒ 2(cos 3x + cos x) − 2 cos x = 1 ⇒ cos 3x = 1/2. On [0, π], 3x ∈ {π/3, 5π/3, 7π/3} ⇒ n = 3 and S = 13π/9.',
  },
  {
    num: 41,
    topic: 'General Solutions',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'mcq',
    question:
      'The sum of solutions of the equation (cos x)/(1 + sin x) = |tan 2x|, x ∈ (−π/2, π/2) − {π/4, −π/4} is:',
    options: ['−11π/30', 'π/10', '−7π/30', '−π/15'],
    key: 'A',
    solution:
      'tan(π/4 − x) = |tan 2x|. For x ∈ (−π/4, 0), tan 2x < 0 ⇒ tan(π/4 − x) = −tan 2x ⇒ x = −π/4 (excluded) or x = −π/6. For x ∈ (−π/2, −π/4), tan 2x > 0 ⇒ x = −π/5 (or similar roots summing to −11π/30). Sum = −π/6 − π/5 = −11π/30.',
  },
  {
    num: 42,
    topic: 'General Solutions',
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question:
      'The number of distinct real roots of\n| sin x  cos x  cos x |\n| cos x  sin x  cos x | = 0\n| cos x  cos x  sin x |\nin the interval −π/4 ≤ x ≤ π/4 is:',
    options: ['4', '1', '2', '3'],
    key: 'B',
    solution:
      'Determinant = (sin x + 2 cos x)(sin x − cos x)² = 0. On [−π/4, π/4], tan x = −2 has no solution, leaving only sin x = cos x ⇒ x = π/4 (1 distinct root).',
  },
  {
    num: 43,
    topic: 'General Solutions',
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'The sum of all values of x in [0, 2π], for which sin x + sin 2x + sin 3x + sin 4x = 0 is equal to:',
    options: ['8π', '11π', '12π', '9π'],
    key: 'D',
    solution:
      'Grouping (sin x + sin 4x) + (sin 2x + sin 3x) = 2 sin(5x/2) cos(3x/2) + 2 sin(5x/2) cos(x/2) = 4 sin(5x/2) cos x cos(x/2) = 0. Roots in [0, 2π]: sin(5x/2) = 0 gives 6 roots summing to 6π; cos x = 0 gives π/2, 3π/2 (sum 2π); cos(x/2) = 0 gives π. Total sum = 6π + 2π + π = 9π.',
  },
  {
    num: 44,
    topic: 'General Solutions',
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of sin⁷ x + cos⁷ x = 1, x ∈ [0, 4π] is equal to:',
    options: ['11', '7', '5', '9'],
    key: 'C',
    solution:
      'Solutions in [0, 4π] are x = 0, π/2, 2π, 5π/2, 4π, totaling 5 solutions.',
  },
  {
    num: 45,
    topic: 'General Solutions',
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'numerical',
    question:
      'The number of solutions of the equation |cot x| = cot x + 1/sin x in the interval [0, 2π] is ________.',
    key: '1',
    solution:
      'Requires cot x < 0, so −2 cot x = 1/sin x ⇒ cos x = −1/2. With cot x < 0, x lies in Quadrant II, giving only x = 2π/3 (1 solution).',
  },
  {
    num: 46,
    topic: 'General Solutions',
    year: '2021',
    shift: '17 Mar · Shift 2',
    type: 'mcq',
    question:
      'The number of solutions of the equation x + 2 tan x = π/2 in the interval [0, 2π] is:',
    options: ['4', '3', '2', '5'],
    key: 'B',
    solution:
      'Graphs of y = tan x and y = (π − 2x)/4 intersect once in each of the 3 intervals [0, π/2), (π/2, 3π/2), and (3π/2, 2π], giving 3 solutions.',
  },
  {
    num: 47,
    topic: 'General Solutions',
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      'All possible values of θ ∈ [0, 2π] for which sin 2θ + tan 2θ > 0 lie in:',
    options: [
      '(0, π/4) ∪ (π/2, 3π/4) ∪ (3π/2, 11π/6)',
      '(0, π/2) ∪ (π, 3π/2)',
      '(0, π/2) ∪ (π/2, 3π/4) ∪ (π, 7π/6)',
      '(0, π/4) ∪ (π/2, 3π/4) ∪ (π, 5π/4) ∪ (3π/2, 7π/4)',
    ],
    key: 'D',
    solution:
      'sin 2θ(1 + sec 2θ) > 0. Since 1 + sec 2θ > 0 when cos 2θ > 0 (and < 0 when cos 2θ < 0), the product is positive iff tan 2θ > 0, i.e., 2θ ∈ (0, π/2) ∪ (π, 3π/2) ∪ (2π, 5π/2) ∪ (3π, 7π/2), yielding option (D).',
  },
  {
    num: 48,
    topic: 'General Solutions',
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'mcq',
    question:
      'If θ₁ and θ₂ be respectively the smallest and the largest values of θ in (0, 2π) − {π} which satisfy the equation, 2 cot² θ − 5/sin θ + 4 = 0, then ∫_{θ₁}^{θ₂} cos² 3θ dθ is equal to:',
    options: ['π/9', '2π/3', 'π/3', 'π/3 + 1/6'],
    key: 'C',
    solution:
      '2(1 − sin² θ) − 5 sin θ + 4 sin² θ = 0 ⇒ (2 sin θ − 1)(sin θ − 2) = 0 ⇒ sin θ = 1/2. Thus θ₁ = π/6 and θ₂ = 5π/6. Integral = (1/2) ∫_{π/6}^{5π/6} (1 + cos 6θ) dθ = (1/2)(4π/6 + 0) = π/3.',
  },
];

export const TRIGONOMETRIC_EQUATIONS_PYQS: Question[] = RAW_TRIG_EQUATIONS_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `trig_eq_pyq_${padded}`,
    seedId: `math_trig_eq_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Trigonometric Equations',
    question: item.question,
    solution: item.solution,
    year: item.year,
    shift: item.shift,
  };

  if (item.type === 'mcq') {
    const correctIndex = LETTER_TO_INDEX[item.key];
    return {
      ...common,
      questionType: 'mcq',
      options: item.options,
      correctAnswer: correctIndex,
      answer: `${item.key}. ${item.options[correctIndex]}`,
    };
  }

  return {
    ...common,
    questionType: 'numerical',
    options: ['Numerical Value Type', '—', '—', '—'],
    correctAnswer: null,
    numericalAnswer: item.key,
    answer: `Numerical Answer: ${item.key}`,
  };
});
