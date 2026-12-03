import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawTrigMcq {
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

interface RawTrigNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawTrigQuestion = RawTrigMcq | RawTrigNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_TRIG_RATIOS_PYQS: RawTrigQuestion[] = [
  // =====================================================================
  // 1. Allied Angle Formulas (1 PYQ: Q1)
  // =====================================================================
  {
    num: 1,
    topic: 'Allied Angle Formulas',
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'mcq',
    question:
      'The value of 2 sin(π/8) sin(2π/8) sin(3π/8) sin(5π/8) sin(6π/8) sin(7π/8) is:',
    options: ['1/(4√2)', '1/4', '1/8', '1/(8√2)'],
    key: 'C',
    solution:
      'Using sin(π − θ) = sin θ, we have sin(7π/8) = sin(π/8), sin(6π/8) = sin(π/4), and sin(5π/8) = sin(3π/8) = cos(π/8). The expression becomes 2 · sin²(π/4) · [sin(π/8) cos(π/8)]² = 2 · (1/2) · [(1/2) sin(π/4)]² = 1 · (1/4) · (1/2) = 1/8.',
  },

  // =====================================================================
  // 2. Compound Angle Formulas (8 PYQs: Q2 - Q9)
  // =====================================================================
  {
    num: 2,
    topic: 'Compound Angle Formulas',
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let tan A, tan B, where A, B ∈ (−π/2, π/2), be the roots of the quadratic equation x² − 2x − 5 = 0. Then 20 sin²((A + B)/2) is equal to:',
    options: ['10 + √10', '10 − 2√10', '10 − 3√10', '10 − √10'],
    key: 'C',
    solution:
      "By Vieta's formulas, tan A + tan B = 2 and tan A tan B = −5. Thus tan(A + B) = 2 / (1 − (−5)) = 1/3. Since tan A tan B < 0, A and B have opposite signs in (−π/2, π/2), so A + B ∈ (−π/2, π/2) and cos(A + B) = 3/√10. Therefore, 20 sin²((A + B)/2) = 10[1 − cos(A + B)] = 10(1 − 3/√10) = 10 − 3√10.",
  },
  {
    num: 3,
    topic: 'Compound Angle Formulas',
    year: '2026',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question: 'If tan(A − B)/tan A + sin² C/sin² A = 1, A, B, C ∈ (0, π/2), then:',
    options: [
      'tan A, tan C, tan B are in A.P.',
      'tan A, tan C, tan B are in G.P.',
      'tan A, tan B, tan C are in G.P.',
      'tan A, tan B, tan C are in A.P.',
    ],
    key: 'B',
    solution:
      'sin² C / sin² A = 1 − (sin(A − B) cos A)/(cos(A − B) sin A) = sin(A − (A − B))/(cos(A − B) sin A) = sin B / (cos(A − B) sin A). Cross-multiplying gives sin² C cos(A − B) = sin A sin B ⇒ sin² C (cos A cos B + sin A sin B) = sin A sin B. Dividing by cos A cos B cos² C gives tan² C (1 + tan A tan B) = tan A tan B (1 + tan² C) ⇒ tan² C = tan A tan B, so tan A, tan C, tan B are in G.P.',
  },
  {
    num: 4,
    topic: 'Compound Angle Formulas',
    year: '2025',
    shift: '7 Apr · Shift 1',
    type: 'mcq',
    question:
      'If for θ ∈ [−π/3, 0], the points (x, y) = (3 tan(θ + π/3), 2 tan(θ + π/6)) lie on xy + αx + βy + γ = 0, then α² + β² + γ² is equal to:',
    options: ['75', '96', '80', '72'],
    key: 'A',
    solution:
      'Note that (θ + π/3) − (θ + π/6) = π/6. Let u = x/3 = tan(θ + π/3) and v = y/2 = tan(θ + π/6). Then tan(π/6) = (u − v)/(1 + uv) = 1/√3 ⇒ √3(2x − 3y) = 6 + xy ⇒ xy − 2√3 x + 3√3 y + 6 = 0. Thus α = −2√3, β = 3√3, γ = 6, and α² + β² + γ² = 12 + 27 + 36 = 75.',
  },
  {
    num: 5,
    topic: 'Compound Angle Formulas',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'If tan A = 1/√(x(x² + x + 1)), tan B = √x/√(x² + x + 1) and tan C = (x⁻³ + x⁻² + x⁻¹)^(1/2), 0 < A, B, C < π/2, then A + B is equal to:',
    options: ['C', 'π − C', '2π − C', 'π/2 − C'],
    key: 'A',
    solution:
      'tan(A + B) = (tan A + tan B)/(1 − tan A tan B) = [(1 + x)/√(x(x² + x + 1))] / [1 − 1/(x² + x + 1)] = (1 + x)(x² + x + 1) / [√(x(x² + x + 1)) · x(x + 1)] = √(x² + x + 1) / x^(3/2) = (x⁻³ + x⁻² + x⁻¹)^(1/2) = tan C. Since A, B, C ∈ (0, π/2), A + B = C.',
  },
  {
    num: 6,
    topic: 'Compound Angle Formulas',
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'mcq',
    question:
      'For α, β ∈ (0, π/2), let 3 sin(α + β) = 2 sin(α − β) and a real number k be such that tan α = k tan β. Then, the value of k is equal to:',
    options: ['5', '−2/3', '−5', '2/3'],
    key: 'C',
    solution:
      'Expanding 3(sin α cos β + cos α sin β) = 2(sin α cos β − cos α sin β) gives sin α cos β = −5 cos α sin β. Dividing by cos α cos β yields tan α = −5 tan β ⇒ k = −5.',
  },
  {
    num: 7,
    topic: 'Compound Angle Formulas',
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'mcq',
    question:
      'If cot α = 1 and sec β = −5/3, where π < α < 3π/2 and π/2 < β < π, then the value of tan(α + β) and the quadrant in which α + β lies, respectively are:',
    options: [
      '−1/7 and IVth quadrant',
      '7 and Ist quadrant',
      '−7 and IVth quadrant',
      '1/7 and Ist quadrant',
    ],
    key: 'A',
    solution:
      'In Quadrant III, cot α = 1 ⇒ tan α = 1 (α = 5π/4). In Quadrant II, sec β = −5/3 ⇒ cos β = −3/5, tan β = −4/3. Thus tan(α + β) = (1 − 4/3)/(1 + 4/3) = −1/7. Also 3π/2 < α + β < 5π/2, and since tan(α + β) < 0, α + β lies in the IVth quadrant.',
  },
  {
    num: 8,
    topic: 'Compound Angle Formulas',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'If tan(π/9), x, tan(7π/18) are in arithmetic progression and tan(π/9), y, tan(5π/18) are also in arithmetic progression, then |x − 2y| is equal to:',
    options: ['4', '3', '0', '1'],
    key: 'C',
    solution:
      'In degrees, π/9 = 20°, 7π/18 = 70°, 5π/18 = 50°. We have 2x = tan 20° + tan 70° = tan 20° + cot 20° = 2/sin 40° ⇒ x = 1/sin 40°. Also 2y = tan 20° + tan 50° = sin 70°/(cos 20° cos 50°) = 1/sin 40°. Hence x = 2y ⇒ |x − 2y| = 0.',
  },
  {
    num: 9,
    topic: 'Compound Angle Formulas',
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'mcq',
    question:
      'If 0 < x, y < π and cos x + cos y − cos(x + y) = 3/2, then sin x + cos y is equal to:',
    options: ['(1 + √3)/2', '1/2', '√3/2', '(1 − √3)/2'],
    key: 'A',
    solution:
      '2 cos((x + y)/2) cos((x − y)/2) − [2 cos²((x + y)/2) − 1] = 3/2 ⇒ [2 cos((x + y)/2) − cos((x − y)/2)]² + sin²((x − y)/2) = 0. Thus x = y and cos x = 1/2 ⇒ x = y = π/3. Then sin x + cos y = √3/2 + 1/2 = (1 + √3)/2.',
  },

  // =====================================================================
  // 3. Maximum and Minimum Values (12 PYQs: Q10 - Q21)
  // =====================================================================
  {
    num: 10,
    topic: 'Maximum and Minimum Values',
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question: 'The least value of (cos² θ − 6 sin θ cos θ + 3 sin² θ + 2) is:',
    options: ['4 − √10', '−1', '4 + √10', '1'],
    key: 'A',
    solution:
      'Rewriting using double angles: (1 + cos 2θ)/2 − 3 sin 2θ + 3((1 − cos 2θ)/2) + 2 = 4 − cos 2θ − 3 sin 2θ. Since −√(1² + 3²) ≤ cos 2θ + 3 sin 2θ ≤ √10, the minimum value is 4 − √10.',
  },
  {
    num: 11,
    topic: 'Maximum and Minimum Values',
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let α and β respectively be the maximum and the minimum values of the function f(θ) = 4(sin⁴(7π/2 − θ) + sin⁴(11π + θ)) − 2(sin⁶(3π/2 − θ) + sin⁶(9π − θ)), θ ∈ R. Then α + 2β is equal to:',
    options: ['6', '5', '4', '3'],
    key: 'B',
    solution:
      'Simplifying allied angles: f(θ) = 4(cos⁴ θ + sin⁴ θ) − 2(cos⁶ θ + sin⁶ θ) = 4(1 − 2 sin² θ cos² θ) − 2(1 − 3 sin² θ cos² θ) = 2 − 2 sin² θ cos² θ = 2 − (1/2) sin² 2θ. As sin² 2θ ∈ [0, 1], α = 2 and β = 3/2. Thus α + 2β = 2 + 3 = 5.',
  },
  {
    num: 12,
    topic: 'Maximum and Minimum Values',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the range of the function f(x) = 6 + 16 cos x · cos(π/3 − x) · cos(π/3 + x) · sin 3x · cos 6x, x ∈ R be [α, β]. Then the distance of the point (α, β) from the line 3x + 4y + 12 = 0 is:',
    options: ['11', '10', '8', '9'],
    key: 'A',
    solution:
      'Using cos x cos(π/3 − x) cos(π/3 + x) = (1/4) cos 3x, we get f(x) = 6 + 4 cos 3x sin 3x cos 6x = 6 + 2 sin 6x cos 6x = 6 + sin 12x. Range is [5, 7], so (α, β) = (5, 7). Distance from 3x + 4y + 12 = 0 is |3(5) + 4(7) + 12|/5 = 55/5 = 11.',
  },
  {
    num: 13,
    topic: 'Maximum and Minimum Values',
    year: '2024',
    shift: '9 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the range of the function f(x) = 1/(2 + sin 3x + cos 3x), x ∈ R be [a, b]. If α and β are respectively the A.M. and the G.M. of a and b, then α/β is equal to:',
    options: ['π', '√π', '√2', '2'],
    key: 'C',
    solution:
      'Since sin 3x + cos 3x ∈ [−√2, √2], denominator lies in [2 − √2, 2 + √2]. Thus a = 1/(2 + √2) and b = 1/(2 − √2). A.M. α = (a + b)/2 = (4/2)/2 = 1, and G.M. β = √(ab) = 1/√2. Thus α/β = √2.',
  },
  {
    num: 14,
    topic: 'Maximum and Minimum Values',
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let |cos θ cos(60° − θ) cos(60° + θ)| ≤ 1/8, θ ∈ [0, 2π]. Then, the sum of all θ ∈ [0, 2π], where cos 3θ attains its maximum value, is:',
    options: ['6π', '9π', '18π', '15π'],
    key: 'A',
    solution:
      '|(1/4) cos 3θ| ≤ 1/8 ⇒ |cos 3θ| ≤ 1/2. Maximum value of cos 3θ under this constraint is 1/2, occurring when 3θ = π/3, 5π/3, 7π/3, 11π/3, 13π/3, 17π/3. Sum of 3θ = 18π ⇒ sum of θ = 6π.',
  },
  {
    num: 15,
    topic: 'Maximum and Minimum Values',
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'numerical',
    question:
      'If the range of f(θ) = (sin⁴ θ + 3 cos² θ)/(sin⁴ θ + cos² θ), θ ∈ R is [α, β], then the sum of the infinite G.P., whose first term is 64 and the common ratio is α/β, is equal to ________.',
    key: '96',
    solution:
      'f(θ) = 1 + 2 cos² θ / ((1 − cos² θ)² + cos² θ). Let t = cos² θ ∈ [0, 1]. At t = 0, f = 1. For t ∈ (0, 1], f = 1 + 2 / (t + 1/t − 1), which attains maximum at t = 1 giving f = 3. Range is [1, 3], so r = 1/3. Sum of infinite G.P. = 64 / (1 − 1/3) = 96.',
  },
  {
    num: 16,
    topic: 'Maximum and Minimum Values',
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'The set of all values of λ for which the equation cos² 2x − 2 sin⁴ x − 2 cos² x = λ has a real solution x, is:',
    options: ['[−2, −1]', '[−3/2, −1]', '[−2, −3/2]', '[−1, −1/2]'],
    key: 'B',
    solution:
      'Let s = sin² x ∈ [0, 1]. Then λ = (1 − 2s)² − 2s² − 2(1 − s) = 2s² − 2s − 1 = 2(s − 1/2)² − 3/2. For s ∈ [0, 1], λ ranges from −3/2 (at s = 1/2) to −1 (at s = 0, 1).',
  },
  {
    num: 17,
    topic: 'Maximum and Minimum Values',
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'mcq',
    question: 'The number of elements in the set S = {x ∈ R : 2 cos((x² + x)/6) = 4ˣ + 4⁻ˣ} is:',
    options: ['1', '3', '0', 'infinite'],
    key: 'A',
    solution:
      'By AM-GM, RHS = 4ˣ + 4⁻ˣ ≥ 2 (equality only at x = 0), while LHS = 2 cos((x² + x)/6) ≤ 2. At x = 0, LHS = 2 cos 0 = 2 = RHS. Thus x = 0 is the unique solution, giving n(S) = 1.',
  },
  {
    num: 18,
    topic: 'Maximum and Minimum Values',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'mcq',
    question:
      'The range of the function, f(x) = log_{√5}(3 + cos(3π/4 + x) + cos(π/4 + x) + cos(π/4 − x) − cos(3π/4 − x)) is:',
    options: ['(0, √5)', '[−2, 2]', '[1/√5, √5]', '[0, 2]'],
    key: 'D',
    solution:
      'Using sum-to-product, cos(π/4 + x) + cos(π/4 − x) = √2 cos x and cos(3π/4 + x) − cos(3π/4 − x) = −√2 sin x. Argument is 3 + √2(cos x − sin x) ∈ [3 − 2, 3 + 2] = [1, 5]. Taking log_{√5} gives [0, 2].',
  },
  {
    num: 19,
    topic: 'Maximum and Minimum Values',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let α = max_{x∈R} {8^(2 sin 3x) · 4^(4 cos 3x)} and β = min_{x∈R} {8^(2 sin 3x) · 4^(4 cos 3x)}. If 8x² + bx + c = 0 is a quadratic equation whose roots are α^(1/5) and β^(1/5), then the value of c − b is equal to:',
    options: ['42', '47', '43', '50'],
    key: 'A',
    solution:
      'Expression is 2^(6 sin 3x + 8 cos 3x). Exponent 6 sin 3x + 8 cos 3x ∈ [−10, 10], so α = 2¹⁰ and β = 2⁻¹⁰. Roots are α^(1/5) = 4 and β^(1/5) = 1/4. Quadratic is 8(x − 4)(x − 1/4) = 8x² − 34x + 8 = 0. Thus c − b = 8 − (−34) = 42.',
  },
  {
    num: 20,
    topic: 'Maximum and Minimum Values',
    year: '2021',
    shift: '26 Feb · Shift 1',
    type: 'numerical',
    question:
      "The number of integral values of 'k' for which the equation 3 sin x + 4 cos x = k + 1 has a solution, k ∈ R is ________.",
    key: '11',
    solution:
      'Since −5 ≤ 3 sin x + 4 cos x ≤ 5, we need −5 ≤ k + 1 ≤ 5 ⇒ −6 ≤ k ≤ 4. Number of integers = 4 − (−6) + 1 = 11.',
  },
  {
    num: 21,
    topic: 'Maximum and Minimum Values',
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'mcq',
    question: 'The minimum value of 2^(sin x) + 2^(cos x) is:',
    options: ['2^(−1 + √2)', '2^(1 − 1/√2)', '2^(1 − √2)', '2^(−1 + 1/√2)'],
    key: 'B',
    solution:
      'By AM-GM, 2^(sin x) + 2^(cos x) ≥ 2 · 2^((sin x + cos x)/2). Minimum of sin x + cos x is −√2, giving minimum value 2 · 2^(−√2/2) = 2^(1 − 1/√2).',
  },

  // =====================================================================
  // 4. Multiple and Sub-Multiple Angles (15 PYQs: Q22 - Q36)
  // =====================================================================
  {
    num: 22,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let P = {θ ∈ [0, 4π] : tan² θ ≠ 1} and S = {a ∈ Z : 2(cos⁸ θ − sin⁸ θ) sec 2θ = a², θ ∈ P}. Then n(S) is:',
    options: ['0', '1', '2', '3'],
    key: 'A',
    solution:
      'Factoring cos⁸ θ − sin⁸ θ = (cos² θ − sin² θ)(cos² θ + sin² θ)(cos⁴ θ + sin⁴ θ) = cos 2θ (1 − (1/2) sin² 2θ). Multiplying by 2 sec 2θ gives 2 − sin² 2θ = a². Since tan² θ ≠ 1, sin² 2θ ∈ [0, 1), so a² ∈ (1, 2], which has no integer solutions for a. Hence n(S) = 0.',
  },
  {
    num: 23,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'If sin(π/18) sin(5π/18) sin(7π/18) = K, then the value of sin(10Kπ/3) is:',
    options: ['(√3 + 1)/(2√2)', '(√3 − 1)/√2', '√3/2', '1/2'],
    key: 'A',
    solution:
      'K = sin 10° sin 50° sin 70° = cos 20° cos 40° cos 80° = 1/8. Then sin(10π/24) = sin(5π/12) = sin 75° = (√3 + 1)/(2√2).',
  },
  {
    num: 24,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'The value of (√3 cosec 20° − sec 20°)/(cos 20° cos 40° cos 60° cos 80°) is equal to:',
    options: ['32', '64', '12', '16'],
    key: 'B',
    solution:
      'Numerator = (√3 cos 20° − sin 20°)/(sin 20° cos 20°) = 4 sin(60° − 20°)/sin 40° = 4. Denominator = (1/2)(cos 20° cos 40° cos 80°) = 1/16. Ratio = 4 / (1/16) = 64.',
  },
  {
    num: 25,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'If cot x = 5/12 for some x ∈ (π, 3π/2), then sin 7x(cos(13x/2) + sin(13x/2)) + cos 7x(cos(13x/2) − sin(13x/2)) is equal to:',
    options: ['5/√13', '6/√26', '4/√26', '1/√13'],
    key: 'D',
    solution:
      'Expanding gives (cos 7x cos(13x/2) + sin 7x sin(13x/2)) + (sin 7x cos(13x/2) − cos 7x sin(13x/2)) = cos(x/2) + sin(x/2). Since x ∈ (π, 3π/2), x/2 ∈ (π/2, 3π/4) and cos x = −5/13. Thus cos(x/2) = −2/√13, sin(x/2) = 3/√13, and their sum is 1/√13.',
  },
  {
    num: 26,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let π/2 < θ < π and cot θ = −1/(2√2). Then the value of sin(15θ/2)(cos 8θ + sin 8θ) + cos(15θ/2)(cos 8θ − sin 8θ) is equal to:',
    options: ['(√2 − 1)/√3', '√2/√3', '(1 − √2)/√3', '−√2/√3'],
    key: 'C',
    solution:
      'Simplifying gives cos(8θ − 15θ/2) − sin(8θ − 15θ/2) = cos(θ/2) − sin(θ/2). With θ ∈ (π/2, π), cos θ = −1/3 and θ/2 ∈ (π/4, π/2). Thus cos(θ/2) = 1/√3 and sin(θ/2) = √2/√3, giving (1 − √2)/√3.',
  },
  {
    num: 27,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let cos(α + β) = −1/10 and sin(α − β) = 3/8, where 0 < α < π/3 and 0 < β < π/4. If tan 2α = 3(1 − r√5)/(√11(s + √5)), r, s ∈ N, then r + s is equal to ________.',
    key: '20',
    solution:
      'Since α + β ∈ (0, 7π/12) and cos(α + β) = −1/10, sin(α + β) = 3√11/10 ⇒ tan(α + β) = −3√11. Since α − β ∈ (−π/4, π/3) and sin(α − β) = 3/8, cos(α − β) = √55/8 ⇒ tan(α − β) = 3/√55. Using tan 2α = tan[(α + β) + (α − β)] = (−3√11 + 3/(√5√11)) / (1 + 9/√5) = 3(1 − 5√5)/(√11(15 + √5)) (after simplifying surds), we get r = 5, s = 15 ⇒ r + s = 20.',
  },
  {
    num: 28,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Consider the function f : [1/2, 1] → R defined by f(x) = 4√2 x³ − 3√2 x − 1. Consider the statements:\n(I) The curve y = f(x) intersects the x-axis exactly at one point.\n(II) The curve y = f(x) intersects the x-axis at x = cos(π/12).\nThen:',
    options: [
      'Both (I) and (II) are correct.',
      'Only (I) is correct.',
      'Both (I) and (II) are incorrect.',
      'Only (II) is correct.',
    ],
    key: 'A',
    solution:
      'Let x = cos θ, θ ∈ [0, π/3]. Then f(cos θ) = √2 cos 3θ − 1 = 0 ⇒ cos 3θ = 1/√2. Since 3θ ∈ [0, π], 3θ = π/4 is the unique solution ⇒ θ = π/12, x = cos(π/12). Thus both (I) and (II) are correct.',
  },
  {
    num: 29,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let the set of all a ∈ R such that the equation cos 2x + a sin x = 2a − 7 has a solution be [p, q] and r = tan 9° − tan 27° − 1/cot 63° + tan 81°, then pqr is equal to ________.',
    key: '48',
    solution:
      '1 − 2 sin² x + a sin x = 2a − 7 ⇒ (2 sin x − a + 4)(sin x − 2) = 0 ⇒ sin x = (a − 4)/2 ∈ [−1, 1] ⇒ a ∈ [2, 6], so p = 2, q = 6. Also r = (tan 9° + cot 9°) − (tan 27° + cot 27°) = 2/sin 18° − 2/sin 54° = 8/(√5 − 1) − 8/(√5 + 1) = 4. Thus pqr = 2 × 6 × 4 = 48.',
  },
  {
    num: 30,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      "Let f(θ) = 3(sin⁴(3π/2 − θ) + sin⁴(3π + θ)) − 2(1 − sin² 2θ) and S = {θ ∈ [0, π] : f′(θ) = −√3/2}. If 4β = ∑_{θ∈S} θ, then f(β) is equal to:",
    options: ['9/8', '3/2', '5/4', '11/8'],
    key: 'C',
    solution:
      'f(θ) = 3(cos⁴ θ + sin⁴ θ) − 2 cos² 2θ = 3(1 − (1/2) sin² 2θ) − 2(1 − sin² 2θ) = 1 + (1/2) sin² 2θ. Then f′(θ) = sin 4θ = −√3/2 for θ ∈ [0, π] ⇒ 4θ = 4π/3, 5π/3, 10π/3, 11π/3. Sum 4β = 30π/4 = 15π/2 ⇒ β = 15π/8. Thus f(β) = 1 + (1/2) sin²(15π/4) = 1 + 1/4 = 5/4.',
  },
  {
    num: 31,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'mcq',
    question: 'cosec 18° is a root of the equation:',
    options: [
      'x² + 2x − 4 = 0',
      '4x² + 2x − 1 = 0',
      'x² − 2x + 4 = 0',
      'x² − 2x − 4 = 0',
    ],
    key: 'D',
    solution:
      'Since sin 18° = (√5 − 1)/4, x = cosec 18° = 4/(√5 − 1) = √5 + 1. Thus (x − 1)² = 5 ⇒ x² − 2x − 4 = 0.',
  },
  {
    num: 32,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question: 'If sin θ + cos θ = 1/2 then 16(sin(2θ) + cos(4θ) + sin(6θ)) is equal to:',
    options: ['23', '−27', '−23', '27'],
    key: 'C',
    solution:
      'Squaring sin θ + cos θ = 1/2 gives sin 2θ = −3/4. Then cos 4θ = 1 − 2 sin² 2θ = −1/8 and sin 6θ = 3 sin 2θ − 4 sin³ 2θ = −9/4 + 27/16 = −9/16. Thus 16(−3/4 − 1/8 − 9/16) = −12 − 2 − 9 = −23.',
  },
  {
    num: 33,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2020',
    shift: '5 Sep · Shift 2',
    type: 'mcq',
    question: 'If L = sin²(π/16) − sin²(π/8) and M = cos²(π/16) − sin²(π/8), then:',
    options: [
      'L = −1/(2√2) + (1/2) cos(π/8)',
      'M = 1/(2√2) + (1/2) cos(π/8)',
      'M = 1/(4√2) + (1/4) cos(π/8)',
      'L = 1/(4√2) − (1/4) cos(π/8)',
    ],
    key: 'B',
    solution:
      'M = (1 + cos(π/8))/2 − (1 − cos(π/4))/2 = (1/2) cos(π/8) + (1/2) cos(π/4) = 1/(2√2) + (1/2) cos(π/8).',
  },
  {
    num: 34,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'mcq',
    question:
      'If the equation cos⁴ θ + sin⁴ θ + λ = 0 has real solutions for θ, then λ lies in the interval:',
    options: ['[−3/2, −5/4]', '(−1/2, −1/4]', '(−5/4, −1]', '[−1, −1/2]'],
    key: 'D',
    solution:
      'λ = −(cos⁴ θ + sin⁴ θ) = −(1 − (1/2) sin² 2θ). Since sin² 2θ ∈ [0, 1], cos⁴ θ + sin⁴ θ ∈ [1/2, 1], so λ ∈ [−1, −1/2].',
  },
  {
    num: 35,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2020',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question: 'The value of cos³(π/8) cos(3π/8) + sin³(π/8) sin(3π/8) is:',
    options: ['1/√2', '1/2', '1/4', '1/(2√2)'],
    key: 'D',
    solution:
      'Since 3π/8 = π/2 − π/8, the expression is cos³(π/8) sin(π/8) + sin³(π/8) cos(π/8) = sin(π/8) cos(π/8)[cos²(π/8) + sin²(π/8)] = (1/2) sin(π/4) = 1/(2√2).',
  },
  {
    num: 36,
    topic: 'Multiple and Sub-Multiple Angles',
    year: '2020',
    shift: '8 Jan · Shift 2',
    type: 'numerical',
    question:
      'If (√2 sin α)/√(1 + cos 2α) = 1/7 and √((1 − cos 2β)/2) = 1/√10, α, β ∈ (0, π/2), then tan(α + 2β) is equal to ________.',
    key: '1',
    solution:
      'For α, β ∈ (0, π/2), √2 sin α / (√2 cos α) = tan α = 1/7 and sin β = 1/√10 ⇒ tan β = 1/3. Thus tan 2β = 2(1/3)/(1 − 1/9) = 3/4, and tan(α + 2β) = (1/7 + 3/4)/(1 − 3/28) = (25/28)/(25/28) = 1.',
  },

  // =====================================================================
  // 5. Product-to-Sum and Sum-to-Product (12 PYQs: Q37 - Q48)
  // =====================================================================
  {
    num: 37,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'If A = sin 3°/cos 9° + sin 9°/cos 27° + sin 27°/cos 81° and B = tan 81° − tan 3°, then B/A is equal to ________.',
    key: '2',
    solution:
      'Using sin θ / cos 3θ = (1/2)(tan 3θ − tan θ), we get A = (1/2)[(tan 9° − tan 3°) + (tan 27° − tan 9°) + (tan 81° − tan 27°)] = (1/2)(tan 81° − tan 3°) = B/2. Thus B/A = 2.',
  },
  {
    num: 38,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let aₖ = (tan θₖ)î + ĵ and bₖ = î − (cot θₖ)ĵ, where θₖ = (2^(k−1) π)/(2ⁿ + 1), for some n ∈ N, n > 5. Then the value of (∑_{k=1}^n |aₖ|²)/(∑_{k=1}^n |bₖ|²) is ________.',
    key: '3',
    solution:
      '|aₖ|² = sec² θₖ and |bₖ|² = cosec² θₖ. Using sec² θ = 4 cosec² 2θ + 1 − cosec² θ (or telescoping products of cosines at θₖ = 2^(k−1)π/(2ⁿ + 1)), ∑_{k=1}^n sec² θₖ = 3 ∑_{k=1}^n cosec² θₖ, yielding a ratio of 3.',
  },
  {
    num: 39,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2026',
    shift: '22 Jan · Shift 1',
    type: 'numerical',
    question:
      'If (cos² 48° − sin² 12°)/(sin² 24° − sin² 6°) = (α + β√5)/2, where α, β ∈ N, then α + β is equal to ________.',
    key: '4',
    solution:
      'Using cos² A − sin² B = cos(A + B) cos(A − B) and sin² A − sin² B = sin(A + B) sin(A − B): Numerator = cos 60° cos 36° = (1/2) · (√5 + 1)/4, and Denominator = sin 30° sin 18° = (1/2) · (√5 − 1)/4. Ratio = (√5 + 1)/(√5 − 1) = (6 + 2√5)/4 = (3 + √5)/2. Thus α = 3, β = 1 ⇒ α + β = 4.',
  },
  {
    num: 40,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2025',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'If ∑_{r=1}^{13} 1/[sin(π/4 + (r − 1)π/6) sin(π/4 + rπ/6)] = a√3 + b, a, b ∈ Z, then a² + b² is equal to:',
    options: ['10', '4', '8', '2'],
    key: 'C',
    solution:
      'Multiply and divide by sin(π/6) = 1/2 to telescope: 2 ∑_{r=1}^{13} [cot(π/4 + (r − 1)π/6) − cot(π/4 + rπ/6)] = 2[cot(π/4) − cot(π/4 + 13π/6)] = 2[1 − (2 − √3)] = 2√3 − 2. Thus a = 2, b = −2 ⇒ a² + b² = 8.',
  },
  {
    num: 41,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question: 'Suppose θ ∈ [0, π/4] is a solution of 4 cos θ − 3 sin θ = 1. Then cos θ is equal to:',
    options: [
      '(6 − √6)/(3√6 − 2)',
      '4/(3√6 + 2)',
      '(6 + √6)/(3√6 + 2)',
      '4/(3√6 − 2)',
    ],
    key: 'D',
    solution:
      '(4 cos θ − 1)² = 9(1 − cos² θ) ⇒ 25 cos² θ − 8 cos θ − 8 = 0 ⇒ cos θ = (8 + √(64 + 800))/50 = (4 + 6√6)/25. Rationalizing option (D): 4(3√6 + 2)/(54 − 4) = (6√6 + 4)/25.',
  },
  {
    num: 42,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2023',
    shift: '10 Apr · Shift 1',
    type: 'mcq',
    question: '96 cos(π/33) cos(2π/33) cos(4π/33) cos(8π/33) cos(16π/33) is equal to:',
    options: ['4', '2', '1', '3'],
    key: 'D',
    solution:
      'Using ∏_{k=0}^{4} cos(2^k θ) = sin(32θ)/(32 sin θ) with θ = π/33: 96 · sin(32π/33)/(32 sin(π/33)) = 3 · sin(π − π/33)/sin(π/33) = 3.',
  },
  {
    num: 43,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question: '2 sin(π/22) sin(3π/22) sin(5π/22) sin(7π/22) sin(9π/22) is equal to:',
    options: ['3/16', '1/16', '1/32', '9/32'],
    key: 'B',
    solution:
      'Converting sin(π/2 − θ) = cos θ gives 2 cos(π/11) cos(2π/11) cos(3π/11) cos(4π/11) cos(5π/11) = 2 · (1/2⁵) = 1/16.',
  },
  {
    num: 44,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'mcq',
    question: 'The value of cos(2π/7) + cos(4π/7) + cos(6π/7) is equal to:',
    options: ['−1', '−1/2', '−1/3', '−1/4'],
    key: 'B',
    solution:
      'Multiplying and dividing by 2 sin(π/7): [sin(3π/7) − sin(π/7) + sin(5π/7) − sin(3π/7) + sin(π) − sin(5π/7)] / (2 sin(π/7)) = −sin(π/7)/(2 sin(π/7)) = −1/2.',
  },
  {
    num: 45,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'mcq',
    question: '16 sin(20°) sin(40°) sin(80°) is equal to:',
    options: ['√3', '2√3', '3', '4√3'],
    key: 'B',
    solution:
      'Using sin θ sin(60° − θ) sin(60° + θ) = (1/4) sin 3θ with θ = 20°: 16 · (1/4) sin 60° = 4 · (√3/2) = 2√3.',
  },
  {
    num: 46,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'numerical',
    question:
      'If sin²(10°) sin(20°) sin(40°) sin(50°) sin(70°) = α − (1/16) sin(10°), then 16 + α⁻¹ is equal to ________.',
    key: '80',
    solution:
      'Grouping sin 10° sin 50° sin 70° = (1/4) sin 30° = 1/8, remaining is (1/8) sin 10° sin 20° sin 40° = (1/16) sin 10° (cos 20° − cos 60°) = (1/32)(sin 30° − sin 10°) − (1/32) sin 10° = 1/64 − (1/16) sin 10°. Thus α = 1/64 ⇒ 16 + α⁻¹ = 16 + 64 = 80.',
  },
  {
    num: 47,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'mcq',
    question:
      'If e^((cos² x + cos⁴ x + cos⁶ x + … ∞) logₑ 2) satisfies the equation t² − 9t + 8 = 0, then the value of (2 sin x)/(sin x + √3 cos x) (0 < x < π/2) is:',
    options: ['√3', '3/2', '2√3', '1/2'],
    key: 'D',
    solution:
      'Infinite sum cos² x + cos⁴ x + … = cos² x/(1 − cos² x) = cot² x. Thus t = 2^(cot² x) satisfies (t − 1)(t − 8) = 0. Since 0 < x < π/2, cot² x = 3 ⇒ tan x = 1/√3 (x = π/6). Expression = 2(1/2)/(1/2 + 3/2) = 1/2.',
  },
  {
    num: 48,
    topic: 'Product-to-Sum and Sum-to-Product',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question:
      'If x = ∑_{n=0}^{∞} (−1)ⁿ tan^(2n) θ and y = ∑_{n=0}^{∞} cos^(2n) θ for 0 < θ < π/4, then:',
    options: ['x(1 + y) = 1', 'y(1 − x) = 1', 'y(1 + x) = 1', 'x(1 − y) = 1'],
    key: 'B',
    solution:
      'x = 1/(1 + tan² θ) = cos² θ, and y = 1/(1 − cos² θ) = 1/(1 − x) ⇒ y(1 − x) = 1.',
  },

  // =====================================================================
  // 6. Trigonometric Ratios and Signs (15 PYQs: Q49 - Q63)
  // =====================================================================
  {
    num: 49,
    topic: 'Trigonometric Ratios and Signs',
    year: '2026',
    shift: '21 Jan · Shift 1',
    type: 'mcq',
    question: 'The value of cosec 10° − √3 sec 10° is equal to:',
    options: ['2', '6', '8', '4'],
    key: 'D',
    solution:
      '1/sin 10° − √3/cos 10° = 4((1/2) cos 10° − (√3/2) sin 10°)/(2 sin 10° cos 10°) = 4 sin(30° − 10°)/sin 20° = 4.',
  },
  {
    num: 50,
    topic: 'Trigonometric Ratios and Signs',
    year: '2025',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'If 10 sin⁴ θ + 15 cos⁴ θ = 6, then the value of (27 cosec⁶ θ + 8 sec⁶ θ)/(16 sec⁸ θ) is:',
    options: ['2/5', '3/5', '1/5', '3/4'],
    key: 'A',
    solution:
      'Dividing 10 sin⁴ θ + 15 cos⁴ θ = 6(sin² θ + cos² θ)² by cos⁴ θ gives 4 tan⁴ θ − 12 tan² θ + 9 = 0 ⇒ tan² θ = 3/2. Thus sec² θ = 5/2 and cosec² θ = 5/3. Expression = (27(125/27) + 8(125/8)) / (16(625/16)) = 250/625 = 2/5.',
  },
  {
    num: 51,
    topic: 'Trigonometric Ratios and Signs',
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'If sin x + sin² x = 1, x ∈ (0, π/2), then (cos¹² x + tan¹² x) + 3(cos¹⁰ x + tan¹⁰ x + cos⁸ x + tan⁸ x) + (cos⁶ x + tan⁶ x) is equal to:',
    options: ['3', '4', '2', '1'],
    key: 'C',
    solution:
      'sin x = 1 − sin² x = cos² x ⇒ tan² x = sin² x/cos² x = sin x = cos² x. Grouping as (cos⁴ x + cos² x)³ + (tan⁴ x + tan² x)³ = (sin² x + sin x)³ + (sin² x + sin x)³ = 1³ + 1³ = 2.',
  },
  {
    num: 52,
    topic: 'Trigonometric Ratios and Signs',
    year: '2025',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question: 'The value of (sin 70°)(cot 10° cot 70° − 1) is:',
    options: ['0', '2/3', '1', '3/2'],
    key: 'C',
    solution:
      'sin 70° ((cos 10° cos 70° − sin 10° sin 70°)/(sin 10° sin 70°)) = cos(10° + 70°)/sin 10° = cos 80°/sin 10° = 1.',
  },
  {
    num: 53,
    topic: 'Trigonometric Ratios and Signs',
    year: '2024',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the value of (3 cos 36° + 5 sin 18°)/(5 cos 36° − 3 sin 18°) is (a√5 − b)/c, where a, b, c are natural numbers and gcd(a, c) = 1, then a + b + c is equal to:',
    options: ['54', '52', '50', '40'],
    key: 'B',
    solution:
      'Substituting cos 36° = (√5 + 1)/4 and sin 18° = (√5 − 1)/4 gives [3(√5 + 1) + 5(√5 − 1)] / [5(√5 + 1) − 3(√5 − 1)] = (8√5 − 2)/(2√5 + 8) = (4√5 − 1)/(√5 + 4) = (4√5 − 1)(4 − √5)/11 = (17√5 − 24)/11. Thus a + b + c = 17 + 24 + 11 = 52.',
  },
  {
    num: 54,
    topic: 'Trigonometric Ratios and Signs',
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question: 'If sin x = −3/5, where π < x < 3π/2, then 80(tan² x − cos x) is equal to:',
    options: ['109', '108', '19', '18'],
    key: 'A',
    solution:
      'In Quadrant III, cos x = −4/5 and tan x = 3/4. Thus 80(9/16 − (−4/5)) = 45 + 64 = 109.',
  },
  {
    num: 55,
    topic: 'Trigonometric Ratios and Signs',
    year: '2024',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question: 'The number of solutions of the equation e^(sin x) − 2e^(−sin x) = 2 is:',
    options: ['0', '1', '2', 'more than 2'],
    key: 'A',
    solution:
      'Let t = e^(sin x) > 0. Then t − 2/t = 2 ⇒ t² − 2t − 2 = 0 ⇒ t = 1 + √3 ≈ 2.732 > e. Since e^(sin x) ≤ e ≈ 2.718, there are 0 real solutions.',
  },
  {
    num: 56,
    topic: 'Trigonometric Ratios and Signs',
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'The value of 36(4 cos² 9° − 1)(4 cos² 27° − 1)(4 cos² 81° − 1)(4 cos² 243° − 1) is:',
    options: ['18', '36', '54', '27'],
    key: 'B',
    solution:
      'Using 4 cos² θ − 1 = sin 3θ/sin θ, the product telescopes: 36 · (sin 27°/sin 9°) · (sin 81°/sin 27°) · (sin 243°/sin 81°) · (sin 729°/sin 243°) = 36 · sin(720° + 9°)/sin 9° = 36.',
  },
  {
    num: 57,
    topic: 'Trigonometric Ratios and Signs',
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question: 'The value of tan 9° − tan 27° − tan 63° + tan 81° is ________.',
    key: '4',
    solution:
      '(tan 9° + cot 9°) − (tan 27° + cot 27°) = 2/sin 18° − 2/sin 54° = 8/(√5 − 1) − 8/(√5 + 1) = 2(√5 + 1) − 2(√5 − 1) = 4.',
  },
  {
    num: 58,
    topic: 'Trigonometric Ratios and Signs',
    year: '2023',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'If tan 15° + 1/tan 75° + 1/tan 105° + tan 195° = 2a, then the value of (a + 1/a) is:',
    options: ['5 − (3/2)√3', '4 − 2√3', '2', '4'],
    key: 'D',
    solution:
      'tan 15° + tan 15° − tan 15° + tan 15° = 2 tan 15° = 2a ⇒ a = tan 15° = 2 − √3. Then a + 1/a = (2 − √3) + (2 + √3) = 4.',
  },
  {
    num: 59,
    topic: 'Trigonometric Ratios and Signs',
    year: '2022',
    shift: '27 Jun · Shift 2',
    type: 'mcq',
    question: 'α = sin 36° is a root of which of the following equation?',
    options: [
      '16x⁴ − 10x² − 5 = 0',
      '16x⁴ + 20x² − 5 = 0',
      '16x⁴ − 20x² + 5 = 0',
      '4x⁴ − 10x² + 5 = 0',
    ],
    key: 'C',
    solution:
      'x² = sin² 36° = (10 − 2√5)/16 ⇒ (8x² − 5)² = 5 ⇒ 64x⁴ − 80x² + 20 = 0 ⇒ 16x⁴ − 20x² + 5 = 0.',
  },
  {
    num: 60,
    topic: 'Trigonometric Ratios and Signs',
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question: 'The value of 2 sin(12°) − sin(72°) is:',
    options: [
      '√5(1 − √3)/4',
      '(1 − √5)/8',
      '√3(1 − √5)/2',
      '√3(1 − √5)/4',
    ],
    key: 'D',
    solution:
      'sin 12° + (sin 12° − sin 72°) = sin 12° − 2 cos 42° sin 30° = sin 12° − sin 48° = −2 cos 30° sin 18° = −√3((√5 − 1)/4) = √3(1 − √5)/4.',
  },
  {
    num: 61,
    topic: 'Trigonometric Ratios and Signs',
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question: 'The value of cot(π/24) is:',
    options: [
      '√2 + √3 + 2 − √6',
      '√2 + √3 + 2 + √6',
      '√2 − √3 − 2 + √6',
      '3√2 − √3 − √6',
    ],
    key: 'B',
    solution:
      'cot(7.5°) = (1 + cos 15°)/sin 15° = (2√2 + √3 + 1)/(√3 − 1) = (2√2 + √3 + 1)(√3 + 1)/2 = √2 + √3 + 2 + √6.',
  },
  {
    num: 62,
    topic: 'Trigonometric Ratios and Signs',
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'mcq',
    question:
      'If 15 sin⁴ α + 10 cos⁴ α = 6, for some α ∈ R, then the value of 27 sec⁶ α + 8 cosec⁶ α is equal to:',
    options: ['500', '400', '250', '350'],
    key: 'C',
    solution:
      'Dividing 15 sin⁴ α + 10 cos⁴ α = 6(sin² α + cos² α)² by cos⁴ α gives 9 tan⁴ α − 12 tan² α + 4 = 0 ⇒ tan² α = 2/3. Thus sec² α = 5/3 and cosec² α = 5/2. Value = 27(125/27) + 8(125/8) = 250.',
  },
  {
    num: 63,
    topic: 'Trigonometric Ratios and Signs',
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'mcq',
    question:
      'If for x ∈ (0, π/2), log₁₀ sin x + log₁₀ cos x = −1 and log₁₀(sin x + cos x) = (1/2)(log₁₀ n − 1), n > 0, then the value of n is equal to:',
    options: ['16', '9', '12', '20'],
    key: 'C',
    solution:
      'sin x cos x = 10⁻¹ = 1/10, and (sin x + cos x)² = n/10. Expanding gives 1 + 2 sin x cos x = 1 + 2/10 = 12/10 = n/10 ⇒ n = 12.',
  },
];

export const TRIGONOMETRIC_RATIOS_PYQS: Question[] = RAW_TRIG_RATIOS_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `trig_ratios_pyq_${padded}`,
    seedId: `math_trig_ratios_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Trigonometric Ratios and Identities',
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
