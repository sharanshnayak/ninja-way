import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawQuadraticMcq {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'mcq';
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter;
}

interface RawQuadraticNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
}

type RawQuadraticQuestion = RawQuadraticMcq | RawQuadraticNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_QUADRATIC_EQUATIONS_PYQS: RawQuadraticQuestion[] = [
  // =====================================================================
  // 1. Common Roots (8 PYQs: Q1 - Q8)
  // =====================================================================
  {
    num: 1,
    topic: 'Common Roots',
    year: '2024',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let a be the sum of all coefficients in the expansion of (1 − 2x + 2x²)^2023 (3 − 4x² + 2x³)^2024 and b = lim_{x→0} ( ∫₀ˣ [log(1+t)/(t^2024 + 1)] dt / x² ). If the equation cx² + dx + e = 0 and 2bx² + ax + 4 = 0 have a common root, where c, d, e ∈ R, then d : c : e equals',
    options: ['2 : 1 : 4', '1 : 1 : 4', '1 : 2 : 4', '4 : 1 : 4'],
    key: 'B',
  },
  {
    num: 2,
    topic: 'Common Roots',
    year: '2023',
    shift: '30 Jan · Shift 2',
    type: 'numerical',
    question:
      'If the value of real number a > 0 for which x² − 5ax + 1 = 0 and x² − ax − 5 = 0 have a common real root is 3/(√(2β)), then β is equal to ___________.',
    key: '13',
  },
  {
    num: 3,
    topic: 'Common Roots',
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let λ ≠ 0 be a real number. Let α, β be the roots of the equation 14x² − 31x + 3λ = 0 and α, γ be the roots of the equation 35x² − 53x + 4λ = 0. Then 3α/β and 4α/γ are the roots of the equation',
    options: [
      '7x² − 245x + 250 = 0',
      '49x² − 245x + 250 = 0',
      '49x² + 245x + 250 = 0',
      '7x² + 245x − 250 = 0',
    ],
    key: 'B',
  },
  {
    num: 4,
    topic: 'Common Roots',
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'numerical',
    question:
      'If for some p, q, r ∈ R, not all have same sign, one of the roots of the equation (p² + q²)x² − 2q(p + r)x + q² + r² = 0 is also a root of the equation x² + 2x − 8 = 0, then (q² + r²)/p² is equal to ____________.',
    key: '272',
  },
  {
    num: 5,
    topic: 'Common Roots',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let f(x) be a quadratic polynomial with leading coefficient 1 such that f(0) = p, p ≠ 0, and f(1) = 1/3. If the equations f(x) = 0 and f ∘ f ∘ f ∘ f(x) = 0 have a common real root, then f(−3) is equal to ________________.',
    key: '25',
  },
  {
    num: 6,
    topic: 'Common Roots',
    year: '2022',
    shift: '27 Jun · Shift 2',
    type: 'numerical',
    question:
      'Let α, β be the roots of the equation x² − 4λx + 5 = 0 and α, γ be the roots of the equation x² − (3√2 + 2√3)x + 7 + 3λ√3 = 0, λ > 0. If β + γ = 3√2, then (α + 2β + γ)² is equal to __________.',
    key: '98',
  },
  {
    num: 7,
    topic: 'Common Roots',
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'numerical',
    question:
      'Let λ ≠ 0 be in R. If α and β are the roots of the equation x² − x + 2λ = 0, and α and γ are the roots of equation 3x² − 10x + 27λ = 0, then βγ/λ is equal to ____________.',
    key: '18',
  },
  {
    num: 8,
    topic: 'Common Roots',
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let λ ≠ 0 be in R. If α and β are the roots of the equation x² − x + 2λ = 0 and α and γ are the roots of the equation 3x² − 10x + 27λ = 0, then βγ/λ is equal to:',
    options: ['36', '9', '27', '18'],
    key: 'D',
  },

  // =====================================================================
  // 2. Location of Roots (10 PYQs: Q9 - Q18)
  // =====================================================================
  {
    num: 9,
    topic: 'Location of Roots',
    year: '2026',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let lim_{x→2} [(tan(x − 2))(rx² + (p − 2)x − 2p)]/(x − 2)² = 5 for some r, p ∈ R. If the set of all possible values of q, such that the roots of the equation rx² − px + q = 0 lie in (0, 2), be the interval (α, β], then 4(α + β) equals:',
    options: ['11', '13', '17', '21'],
    key: 'C',
  },
  {
    num: 10,
    topic: 'Location of Roots',
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let e₁ and e₂ be two distinct roots of the equation x² − ax + 2 = 0. Let the sets {a ∈ R : e₁ and e₂ are the eccentricities of hyperbolas} = (α, β), and {a ∈ R : e₁ and e₂ are the eccentricities of an ellipse and a hyperbola, respectively} = (γ, ∞). Then α² + β² + γ² is equal to:',
    options: ['18', '22', '26', '34'],
    key: 'C',
  },
  {
    num: 11,
    topic: 'Location of Roots',
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the quadratic equation (λ + 2)x² − 3λx + 4λ = 0, λ ≠ −2, has two positive roots, then the number of possible integral values of λ is:',
    options: ['1', '2', '3', '4'],
    key: 'B',
  },
  {
    num: 12,
    topic: 'Location of Roots',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let α and β be the roots of the equation x² + 2ax + (3a + 10) = 0 such that α < 1 < β. Then the set of all possible values of a is:',
    options: [
      '(−∞, −11/5) ∪ (5, ∞)',
      '(−∞, −11/5)',
      '(−∞, −3)',
      '(−∞, −2) ∪ (5, ∞)',
    ],
    key: 'B',
  },
  {
    num: 13,
    topic: 'Location of Roots',
    year: '2025',
    shift: '7 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the set of all values of p ∈ R, for which both the roots of the equation x² − (p + 2)x + (2p + 9) = 0 are negative real numbers, be the interval (α, β]. Then β − 2α is equal to',
    options: ['5', '0', '20', '9'],
    key: 'A',
  },
  {
    num: 14,
    topic: 'Location of Roots',
    year: '2025',
    shift: '2 Apr · Shift 2',
    type: 'numerical',
    question:
      'If the set of all a ∈ R − {1}, for which the roots of the equation (1 − a)x² + 2(a − 3)x + 9 = 0 are positive is (−∞, −α] ∪ [β, γ), then 2α + β + γ is equal to ____.',
    key: '7',
  },
  {
    num: 15,
    topic: 'Location of Roots',
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'The number of integral values of k, for which one root of the equation 2x² − 8x + k = 0 lies in the interval (1, 2) and its other root lies in the interval (2, 3), is:',
    options: ['2', '0', '1', '3'],
    key: 'C',
  },
  {
    num: 16,
    topic: 'Location of Roots',
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'mcq',
    question: 'The number of real roots of the equation e^(4x) + 2e^(3x) − e^x − 6 = 0 is:',
    options: ['2', '4', '1', '0'],
    key: 'C',
  },
  {
    num: 17,
    topic: 'Location of Roots',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'numerical',
    question:
      'Let a be an integer such that all the real roots of the polynomial 2x⁵ + 5x⁴ + 10x³ + 10x² + 10x + 10 lie in the interval (a, a + 1). Then, |a| is equal to ___________.',
    key: '2',
  },
  {
    num: 18,
    topic: 'Location of Roots',
    year: '2020',
    shift: '3 Sep · Shift 2',
    type: 'mcq',
    question:
      'The set of all real values of λ for which the quadratic equations, (λ² + 1)x² − 4λx + 2 = 0 always have exactly one root in the interval (0, 1) is:',
    options: ['(−3, −1)', '(2, 4]', '(0, 2)', '(1, 3]'],
    key: 'D',
  },

  // =====================================================================
  // 3. Nature of Roots (43 PYQs: Q19 - Q61)
  // =====================================================================
  {
    num: 19,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'The sum of squares of all the real solutions of the equation log_(x+1)(2x² + 5x + 3) = 4 − log_(2x+3)(x² + 2x + 1) is equal to ____.',
    key: '2',
  },
  {
    num: 20,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'If the set of all solutions of |x² + x − 9| = |x| + |x² − 9| is [α, β] ∪ [γ, ∞), then (α² + β² + γ²) is equal to:',
    options: ['9', '18', '36', '72'],
    key: 'B',
  },
  {
    num: 21,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'The smallest positive integral value of a, for which all the roots of x⁴ − ax² + 9 = 0 are real and distinct, is equal to',
    options: ['7', '3', '4', '9'],
    key: 'A',
  },
  {
    num: 22,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question: 'The number of the real solutions of the equation: x|x + 3| + |x − 1| − 2 = 0 is',
    options: ['3', '2', '5', '4'],
    key: 'A',
  },
  {
    num: 23,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'If α and β (α < β) are the roots of the equation (−2 + √3)(|√x − 3|) + (x − 6√x) + (9 − 2√3) = 0, x ⩾ 0, then √(β/α) + √(αβ) is equal to:',
    options: ['8', '10', '9', '11'],
    key: 'B',
  },
  {
    num: 24,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'The sum of all the real solutions of the equation log_(x+3)(6x² + 28x + 30) = 5 − 2 log_(6x+10)(x² + 6x + 9) is equal to:',
    options: ['1', '4', '0', '2'],
    key: 'C',
  },
  {
    num: 25,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question: 'The number of distinct real solutions of the equation x|x + 4| + 3|x + 2| + 10 = 0 is',
    options: ['2', '3', '0', '1'],
    key: 'D',
  },
  {
    num: 26,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let α, β be the roots of the quadratic equation 12x² − 20x + 3λ = 0, λ ∈ Z. If 1/2 ⩽ |β − α| ⩽ 3/2, then the sum of all possible values of λ is:',
    options: ['3', '6', '1', '4'],
    key: 'A',
  },
  {
    num: 27,
    topic: 'Nature of Roots',
    year: '2026',
    shift: '21 Jan · Shift 1',
    type: 'mcq',
    question: 'The sum of all the roots of the equation (x − 1)² − 5|x − 1| + 6 = 0, is:',
    options: ['3', '1', '4', '5'],
    key: 'C',
  },
  {
    num: 28,
    topic: 'Nature of Roots',
    year: '2025',
    shift: '7 Apr · Shift 2',
    type: 'mcq',
    question: 'The number of real roots of the equation x|x − 2| + 3|x − 3| + 1 = 0 is:',
    options: ['4', '3', '2', '1'],
    key: 'D',
  },
  {
    num: 29,
    topic: 'Nature of Roots',
    year: '2025',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'Consider the equation x² + 4x − n = 0, where n ∈ [20, 100] is a natural number. Then the number of all distinct values of n, for which the given equation has integral roots, is equal to',
    options: ['6', '5', '8', '7'],
    key: 'A',
  },
  {
    num: 30,
    topic: 'Nature of Roots',
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'If the set of all a ∈ R, for which the equation 2x² + (a − 5)x + 15 = 3a has no real root, is the interval (α, β), and X = {x ∈ Z; α < x < β}, then Σ_{x∈X} x² is equal to:',
    options: ['2139', '2119', '2109', '2129'],
    key: 'A',
  },
  {
    num: 31,
    topic: 'Nature of Roots',
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question: 'The sum, of the squares of all the roots of the equation x² + |2x − 3| − 4 = 0, is',
    options: ['6(2 − √2)', '3(3 − √2)', '3(2 − √2)', '6(3 − √2)'],
    key: 'A',
  },
  {
    num: 32,
    topic: 'Nature of Roots',
    year: '2025',
    shift: '23 Jan · Shift 1',
    type: 'numerical',
    question:
      'If the equation a(b − c)x² + b(c − a)x + c(a − b) = 0 has equal roots, where a + c = 15 and b = 36/5, then a² + c² is equal to _________',
    key: '117',
  },
  {
    num: 33,
    topic: 'Nature of Roots',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let α, β be the roots of the equation x² − ax − b = 0 with Im(α) < Im(β). Let Pₙ = αⁿ − βⁿ. If P₃ = −5√7 i, P₄ = −3√7 i, P₅ = 11√7 i and P₆ = 45√7 i, then |α⁴ + β⁴| is equal to __________.',
    key: '31',
  },
  {
    num: 34,
    topic: 'Nature of Roots',
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let S = {sin²2θ : (sin⁴θ + cos⁴θ)x² + (sin 2θ)x + (sin⁶θ + cos⁶θ) = 0 has real roots}. If α and β be the smallest and largest elements of the set S, respectively, then 3((α − 2)² + (β − 1)²) equals __________.',
    key: '4',
  },
  {
    num: 35,
    topic: 'Nature of Roots',
    year: '2024',
    shift: '31 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let a, b, c be the lengths of three sides of a triangle satisfying the condition (a² + b²)x² − 2b(a + c)x + (b² + c²) = 0. If the set of all possible values of x is the interval (α, β), then 12(α² + β²) is equal to __________.',
    key: '36',
  },
  {
    num: 36,
    topic: 'Nature of Roots',
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'numerical',
    question:
      'The number of real solutions of the equation x(x² + 3|x| + 5|x − 1| + 6|x − 2|) = 0 is _________.',
    key: '1',
  },
  {
    num: 37,
    topic: 'Nature of Roots',
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'If 2 sin³x + sin 2x cos x + 4 sin x − 4 = 0 has exactly 3 solutions in the interval [0, nπ/2], n ∈ N, then the roots of the equation x² + nx + (n − 3) = 0 belong to:',
    options: ['(0, ∞)', 'Z', '(−√17/2, √17/2)', '(−∞, 0)'],
    key: 'D',
  },
  {
    num: 38,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '15 Apr · Shift 1',
    type: 'mcq',
    question: 'The number of real roots of the equation x|x| − 5|x + 2| + 6 = 0, is:',
    options: ['4', '3', '5', '6'],
    key: 'B',
  },
  {
    num: 39,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '13 Apr · Shift 1',
    type: 'mcq',
    question:
      'The set of all a ∈ R for which the equation x|x − 1| + |x + 2| + a = 0 has exactly one real root, is:',
    options: ['(−∞, ∞)', '(−6, ∞)', '(−∞, −3)', '(−6, −3)'],
    key: 'A',
  },
  {
    num: 40,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α, β be the roots of the quadratic equation x² + √6 x + 3 = 0. Then (α²³ + β²³ + α¹⁴ + β¹⁴)/(α¹⁵ + β¹⁵ + α¹⁰ + β¹⁰) is equal to:',
    options: ['72', '9', '729', '81'],
    key: 'D',
  },
  {
    num: 41,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let m and n be the numbers of real roots of the quadratic equations x² − 12x + [x] + 31 = 0 and x² − 5|x + 2| − 4 = 0 respectively, where [x] denotes the greatest integer ≤ x. Then m² + mn + n² is equal to __________.',
    key: '9',
  },
  {
    num: 42,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question: 'The sum of all the roots of the equation |x² − 8x + 15| − 2x + 7 = 0 is:',
    options: ['11 + √3', '9 + √3', '9 − √3', '11 − √3'],
    key: 'B',
  },
  {
    num: 43,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'The number of real roots of the equation √(x² − 4x + 3) + √(x² − 9) = √(4x² − 14x + 6), is:',
    options: ['0', '1', '3', '2'],
    key: 'B',
  },
  {
    num: 44,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'The number of real solutions of the equation 3(x² + 1/x²) − 2(x + 1/x) + 5 = 0, is',
    options: ['3', '4', '0', '2'],
    key: 'C',
  },
  {
    num: 45,
    topic: 'Nature of Roots',
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let λ ∈ R and let the equation E be |x|² − 2|x| + |λ − 3| = 0. Then the largest element in the set S = {x + λ : x is an integer solution of E} is ______',
    key: '5',
  },
  {
    num: 46,
    topic: 'Nature of Roots',
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'numerical',
    question:
      'For p, q ∈ R, consider the real valued function f(x) = (x − p)² − q, x ∈ R and q > 0. Let a₁, a₂, a₃ and a₄ be in an arithmetic progression with mean p and positive common difference. If |f(aᵢ)| = 500 for all i = 1, 2, 3, 4, then the absolute difference between the roots of f(x) = 0 is __________.',
    key: '50',
  },
  {
    num: 47,
    topic: 'Nature of Roots',
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'numerical',
    question:
      'The sum of all real values of x for which (3x² − 9x + 17)/(x² + 3x + 10) = (5x² − 7x + 19)/(3x² + 5x + 12) is equal to __________.',
    key: '6',
  },
  {
    num: 48,
    topic: 'Nature of Roots',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'mcq',
    question: 'The number of distinct real roots of x⁴ − 4x + 1 = 0 is:',
    options: ['4', '2', '1', '0'],
    key: 'B',
  },
  {
    num: 49,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'mcq',
    question:
      'The numbers of pairs (a, b) of real numbers, such that whenever α is a root of the equation x² + ax + b = 0, α² − 2 is also a root of this equation, is:',
    options: ['6', '2', '4', '8'],
    key: 'A',
  },
  {
    num: 50,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'mcq',
    question:
      'The set of all values of K > −1, for which the equation (3x² + 4x + 3)² − (k + 1)(3x² + 4x + 3)(3x² + 4x + 2) + k(3x² + 4x + 2)² = 0 has real roots, is:',
    options: ['(1, 5/2]', '[2, 3)', '[−1/2, 1)', '(1/2, 3/2] − {1}'],
    key: 'A',
  },
  {
    num: 51,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'numerical',
    question: 'The number of distinct real roots of the equation 3x⁴ + 4x³ − 12x² + 4 = 0 is ____________.',
    key: '4',
  },
  {
    num: 52,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'numerical',
    question:
      'The sum of all integral values of k (k ≠ 0) for which the equation 2/(x − 1) − 1/(x − 2) = 2/k in x has no real roots, is ____________.',
    key: '66',
  },
  {
    num: 53,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'The number of real roots of the equation e^(6x) − e^(4x) − 2e^(3x) − 12e^(2x) + e^x + 1 = 0 is:',
    options: ['2', '4', '6', '1'],
    key: 'A',
  },
  {
    num: 54,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question: 'The number of real solutions of the equation, x² − |x| − 12 = 0 is:',
    options: ['2', '3', '1', '4'],
    key: 'A',
  },
  {
    num: 55,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '20 Jul · Shift 1',
    type: 'mcq',
    question:
      'The probability of selecting integers a ∈ [−5, 30] such that x² + 2(a + 4)x − 5a + 64 > 0, for all x ∈ R, is:',
    options: ['7/36', '2/9', '1/6', '1/4'],
    key: 'B',
  },
  {
    num: 56,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'mcq',
    question: 'The number of elements in the set {x ∈ R : (|x| − 3)|x + 4| = 6} is equal to:',
    options: ['4', '2', '3', '1'],
    key: 'B',
  },
  {
    num: 57,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      "The integer 'k', for which the inequality x² − 2(3k − 1)x + 8k² − 7 > 0 is valid for every x in R, is:",
    options: ['4', '2', '3', '0'],
    key: 'C',
  },
  {
    num: 58,
    topic: 'Nature of Roots',
    year: '2021',
    shift: '24 Feb · Shift 2',
    type: 'numerical',
    question: 'The number of the real roots of the equation (x + 1)² + |x − 5| = 27/4 is ________.',
    key: '2',
  },
  {
    num: 59,
    topic: 'Nature of Roots',
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'mcq',
    question:
      'Let a, b, c, d and p be any non zero distinct real numbers such that (a² + b² + c²)p² − 2(ab + bc + cd)p + (b² + c² + d²) = 0. Then:',
    options: [
      'a, c, p are in G.P.',
      'a, b, c, d are in G.P.',
      'a, b, c, d are in A.P.',
      'a, c, p are in A.P.',
    ],
    key: 'B',
  },
  {
    num: 60,
    topic: 'Nature of Roots',
    year: '2020',
    shift: '5 Sep · Shift 1',
    type: 'mcq',
    question: 'The product of the roots of the equation 9x² − 18|x| + 5 = 0 is:',
    options: ['5/9', '5/27', '25/81', '25/9'],
    key: 'C',
  },
  {
    num: 61,
    topic: 'Nature of Roots',
    year: '2020',
    shift: '8 Jan · Shift 1',
    type: 'numerical',
    question:
      "The least positive value of 'a' for which the equation 2x² + (a − 10)x + 33/2 = 2a has real roots is",
    key: '8',
  },

  // =====================================================================
  // 4. Relation Between Roots and Coefficients (41 PYQs: Q62 - Q102)
  // =====================================================================
  {
    num: 62,
    topic: 'Relation Between Roots and Coefficients',
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let one root of the quadratic equation in x: (k² − 15k + 27)x² + 9(k − 1)x + 18 = 0 be twice the other. Then the length of the latus rectum of the parabola y² = 6kx is equal to:',
    options: ['4', '6', '8', '12'],
    key: 'D',
  },
  {
    num: 63,
    topic: 'Relation Between Roots and Coefficients',
    year: '2026',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let α, β be the roots of the equation x² − x + p = 0 and γ, δ be the roots of the equation x² − 4x + q = 0; p, q ∈ Z. If α, β, γ, δ are in G.P., then |p + q| equals:',
    options: ['16', '32', '34', '38'],
    key: 'C',
  },
  {
    num: 64,
    topic: 'Relation Between Roots and Coefficients',
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let α, β be the roots of the equation x² − 3x + r = 0, and α/2, 2β be the roots of the equation x² + 3x + r = 0. If the roots of the equation x² + 6x = m are 2α + β + 2r and α − 2β − r/2, then m is equal to:',
    options: ['−135', '−567', '135', '567'],
    key: 'D',
  },
  {
    num: 65,
    topic: 'Relation Between Roots and Coefficients',
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α, α + 2, α ∈ Z, be the roots of the quadratic equation x(x + 2) + (x + 1)(x + 3) + (x + 2)(x + 4) + …. + (x + n − 1)(x + n + 1) = 4n for some n ∈ N. Then n + α is equal to:',
    options: ['0', '1', '2', '3'],
    key: 'C',
  },
  {
    num: 66,
    topic: 'Relation Between Roots and Coefficients',
    year: '2026',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'If α, β, where α < β, are the roots of the equation λx² − (λ + 3)x + 3 = 0 such that 1/α − 1/β = 1/3, then the sum of all possible values of λ is',
    options: ['2', '6', '8', '4'],
    key: 'B',
  },
  {
    num: 67,
    topic: 'Relation Between Roots and Coefficients',
    year: '2025',
    shift: '3 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α and β be the roots of x² + √3 x − 16 = 0, and γ and δ be the roots of x² + 3x − 1 = 0. If Pₙ = αⁿ + βⁿ and Qₙ = γⁿ + δⁿ, then (P₂₅ + √3 P₂₄)/(2P₂₃) + (Q₂₅ − Q₂₃)/Q₂₄ is equal to',
    options: ['4', '3', '5', '7'],
    key: 'C',
  },
  {
    num: 68,
    topic: 'Relation Between Roots and Coefficients',
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let Pₙ = αⁿ + βⁿ, n ∈ N. If P₁₀ = 123, P₉ = 76, P₈ = 47 and P₁ = 1, then the quadratic equation having roots 1/α and 1/β is:',
    options: ['x² + x − 1 = 0', 'x² − x + 1 = 0', 'x² + x + 1 = 0', 'x² − x − 1 = 0'],
    key: 'A',
  },
  {
    num: 69,
    topic: 'Relation Between Roots and Coefficients',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'numerical',
    question:
      'The roots of the quadratic equation 3x² − px + q = 0 are 10th and 11th terms of an arithmetic progression with common difference 3/2. If the sum of the first 11 terms of this arithmetic progression is 88, then q − 2p is equal to ________.',
    key: '474',
  },
  {
    num: 70,
    topic: 'Relation Between Roots and Coefficients',
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let α_θ and β_θ be the distinct roots of 2x² + (cos θ)x − 1 = 0, θ ∈ (0, 2π). If m and M are the minimum and the maximum values of α_θ⁴ + β_θ⁴, then 16(M + m) equals:',
    options: ['27', '17', '25', '24'],
    key: 'C',
  },
  {
    num: 71,
    topic: 'Relation Between Roots and Coefficients',
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α, β be the roots of the equation x² + 2√2 x − 1 = 0. The quadratic equation, whose roots are α⁴ + β⁴ and (1/10)(α⁶ + β⁶), is:',
    options: [
      'x² − 180x + 9506 = 0',
      'x² − 195x + 9506 = 0',
      'x² − 190x + 9466 = 0',
      'x² − 195x + 9466 = 0',
    ],
    key: 'B',
  },
  {
    num: 72,
    topic: 'Relation Between Roots and Coefficients',
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α, β be the distinct roots of the equation x² − (t² − 5t + 6)x + 1 = 0, t ∈ R and aₙ = αⁿ + βⁿ. Then the minimum value of (a₂₀₂₃ + a₂₀₂₅)/a₂₀₂₄ is',
    options: ['−1/2', '−1/4', '1/4', '1/2'],
    key: 'B',
  },
  {
    num: 73,
    topic: 'Relation Between Roots and Coefficients',
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'If 2 and 6 are the roots of the equation ax² + bx + 1 = 0, then the quadratic equation, whose roots are 1/(2a + b) and 1/(6a + b), is:',
    options: [
      'x² + 8x + 12 = 0',
      '2x² + 11x + 12 = 0',
      '4x² + 14x + 12 = 0',
      'x² + 10x + 16 = 0',
    ],
    key: 'A',
  },
  {
    num: 74,
    topic: 'Relation Between Roots and Coefficients',
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'Let α and β be the roots of the equation px² + qx − r = 0, where p ≠ 0. If p, q and r be the consecutive terms of a non constant G.P. and 1/α + 1/β = 3/4, then the value of (α − β)² is:',
    options: ['8', '9', '20/3', '80/9'],
    key: 'D',
  },
  {
    num: 75,
    topic: 'Relation Between Roots and Coefficients',
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let α, β ∈ N be roots of the equation x² − 70x + λ = 0, where λ/2, λ/3 ∉ N. If λ assumes the minimum possible value, then (√(α − 1) + √(β − 1))(λ + 35)/|α − β| is equal to:',
    key: '60',
  },
  {
    num: 76,
    topic: 'Relation Between Roots and Coefficients',
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α, β, γ be the three roots of the equation x³ + bx + c = 0. If βγ = 1 = −α, then b³ + 2c³ − 3α³ − 6β³ − 8γ³ is equal to:',
    options: ['21', '19', '169/8', '155/8'],
    key: 'B',
  },
  {
    num: 77,
    topic: 'Relation Between Roots and Coefficients',
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let α₁, α₂, …, α₇ be the roots of the equation x⁷ + 3x⁵ − 13x³ − 15x = 0 and |α₁| ≥ |α₂| ≥ … ≥ |α₇|. Then α₁α₂ − α₃α₄ + α₅α₆ is equal to _________.',
    key: '9',
  },
  {
    num: 78,
    topic: 'Relation Between Roots and Coefficients',
    year: '2023',
    shift: '25 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let α ∈ R and let α, β be the roots of the equation x² + 60^(1/4) x + a = 0. If α⁴ + β⁴ = −30, then the product of all possible values of a is ____________.',
    key: '45',
  },
  {
    num: 79,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let α, β (α > β) be the roots of the quadratic equation x² − x − 4 = 0. If Pₙ = αⁿ − βⁿ, n ∈ N, then (P₁₅P₁₆ − P₁₄P₁₆ − P₁₅² + P₁₄P₁₅)/(P₁₃P₁₄) is equal to __________.',
    key: '16',
  },
  {
    num: 80,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let f(x) = ax² + bx + c be such that f(1) = 3, f(−2) = λ and f(3) = 4. If f(0) + f(1) + f(−2) + f(3) = 14, then λ is equal to:',
    options: ['−4', '13/2', '23/2', '4'],
    key: 'D',
  },
  {
    num: 81,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let α, β be the roots of the equation x² − √2 x + √6 = 0 and 1/α² + 1, 1/β² + 1 be the roots of the equation x² + ax + b = 0. Then the roots of the equation x² − (a + b − 2)x + (a + b + 2) = 0 are:',
    options: [
      'non-real complex numbers',
      'real and both negative',
      'real and both positive',
      'real and exactly one of them is positive',
    ],
    key: 'B',
  },
  {
    num: 82,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'mcq',
    question: 'The minimum value of the sum of the squares of the roots of x² + (3 − a)x + 1 = 2a is:',
    options: ['4', '5', '6', '8'],
    key: 'C',
  },
  {
    num: 83,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let f(x) be a quadratic polynomial such that f(−2) + f(3) = 0. If one of the roots of f(x) = 0 is −1, then the sum of the roots of f(x) = 0 is equal to:',
    options: ['11/3', '7/3', '13/3', '14/3'],
    key: 'A',
  },
  {
    num: 84,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'numerical',
    question:
      'If the sum of all the roots of the equation e^(2x) − 11e^x − 45e^(−x) + 81/2 = 0 is log_e p, then p is equal to ____________.',
    key: '2',
  },
  {
    num: 85,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'numerical',
    question: 'The sum of the cubes of all the roots of the equation x⁴ − 3x³ − 2x² + 3x + 1 = 0 is _________.',
    key: '36',
  },
  {
    num: 86,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'numerical',
    question:
      'Let p and q be two real numbers such that p + q = 3 and p⁴ + q⁴ = 369. Then (1/p + 1/q)^(−2) is equal to _________.',
    key: '4',
  },
  {
    num: 87,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'numerical',
    question:
      'For a natural number n, let αₙ = 19ⁿ − 12ⁿ. Then, the value of (31α₉ − α₁₀)/(57α₈) is ___________.',
    key: '4',
  },
  {
    num: 88,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let a, b ∈ R be such that the equation ax² − 2bx + 15 = 0 has a repeated root α. If α and β are the roots of the equation x² − 2bx + 21 = 0, then α² + β² is equal to:',
    options: ['37', '58', '68', '92'],
    key: 'B',
  },
  {
    num: 89,
    topic: 'Relation Between Roots and Coefficients',
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'mcq',
    question:
      'If the sum of the squares of the reciprocals of the roots α and β of the equation 3x² + λx − 1 = 0 is 15, then 6(α³ + β³)² is equal to:',
    options: ['18', '24', '36', '96'],
    key: 'B',
  },
  {
    num: 90,
    topic: 'Relation Between Roots and Coefficients',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let α, β be two roots of the equation x² + (20)^(1/4) x + (5)^(1/2) = 0. Then α⁸ + β⁸ is equal to',
    options: ['10', '100', '50', '160'],
    key: 'C',
  },
  {
    num: 91,
    topic: 'Relation Between Roots and Coefficients',
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'numerical',
    question:
      'If α, β are roots of the equation x² + 5√2 x + 10 = 0, α > β and Pₙ = αⁿ − βⁿ for each positive integer n, then the value of (P₁₇P₂₀ + 5√2 P₁₇P₁₉)/(P₁₈P₁₉ + 5√2 P₁₈²) is equal to _________.',
    key: '1',
  },
  {
    num: 92,
    topic: 'Relation Between Roots and Coefficients',
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'If a + b + c = 1, ab + bc + ca = 2 and abc = 3, then the value of a⁴ + b⁴ + c⁴ is equal to ______________.',
    key: '13',
  },
  {
    num: 93,
    topic: 'Relation Between Roots and Coefficients',
    year: '2021',
    shift: '20 Jul · Shift 1',
    type: 'mcq',
    question:
      'If α and β are the distinct roots of the equation x² + (3)^(1/4) x + 3^(1/2) = 0, then the value of α⁹⁶(α¹² − 1) + β⁹⁶(β¹² − 1) is equal to:',
    options: ['56 × 3²⁵', '56 × 3²⁴', '52 × 3²⁴', '28 × 3²⁵'],
    key: 'C',
  },
  {
    num: 94,
    topic: 'Relation Between Roots and Coefficients',
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'mcq',
    question:
      'Let α and β be the roots of x² − 6x − 2 = 0. If aₙ = αⁿ − βⁿ for n ≥ 1, then the value of (a₁₀ − 2a₈)/(3a₉) is:',
    options: ['3', '2', '4', '1'],
    key: 'B',
  },
  {
    num: 95,
    topic: 'Relation Between Roots and Coefficients',
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let p and q be two positive numbers such that p + q = 2 and p⁴ + q⁴ = 272. Then p and q are roots of the equation:',
    options: [
      'x² − 2x + 8 = 0',
      'x² − 2x + 136 = 0',
      'x² − 2x + 16 = 0',
      'x² − 2x + 2 = 0',
    ],
    key: 'C',
  },
  {
    num: 96,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'mcq',
    question:
      'If α and β be two roots of the equation x² − 64x + 256 = 0. Then the value of (α³/β⁵)^(1/8) + (β³/α⁵)^(1/8) is:',
    options: ['1', '3', '2', '4'],
    key: 'C',
  },
  {
    num: 97,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '6 Sep · Shift 2',
    type: 'mcq',
    question: 'If α and β are the roots of the equation 2x(2x + 1) = 1, then β is equal to:',
    options: ['−2α(α + 1)', '2α(α + 1)', '2α²', '2α(α − 1)'],
    key: 'A',
  },
  {
    num: 98,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '5 Sep · Shift 2',
    type: 'mcq',
    question:
      'If α and β are the roots of the equation, 7x² − 3x − 2 = 0, then the value of α/(1 − α²) + β/(1 − β²) is equal to:',
    options: ['1/24', '27/32', '27/16', '3/8'],
    key: 'C',
  },
  {
    num: 99,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '4 Sep · Shift 1',
    type: 'mcq',
    question:
      'Let α and β be the roots of x² − 3x + p = 0 and γ and δ be the roots of x² − 6x + q = 0. If α, β, γ, δ form a geometric progression. Then ratio (2q + p) : (2q − p) is:',
    options: ['9 : 7', '5 : 3', '3 : 1', '33 : 31'],
    key: 'A',
  },
  {
    num: 100,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '3 Sep · Shift 1',
    type: 'mcq',
    question:
      'If α and β are the roots of the equation x² + px + 2 = 0 and 1/α and 1/β are the roots of the equation 2x² + 2qx + 1 = 0, then (α − 1/α)(β − 1/β)(α + 1/β)(β + 1/α) is equal to:',
    options: ['(9/4)(9 − q²)', '(9/4)(9 + q²)', '(9/4)(9 − p²)', '(9/4)(9 + p²)'],
    key: 'C',
  },
  {
    num: 101,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let f(x) be a quadratic polynomial such that f(−1) + f(2) = 0. If one of the roots of f(x) = 0 is 3, then its other root lies in:',
    options: ['(−3, −1)', '(1, 3)', '(−1, 0)', '(0, 1)'],
    key: 'C',
  },
  {
    num: 102,
    topic: 'Relation Between Roots and Coefficients',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let a, b ∈ R, a ≠ 0 be such that the equation, ax² − 2bx + 5 = 0 has a repeated root α, which is also a root of the equation, x² − 2bx − 10 = 0. If β is the other root of this equation, then α² + β² is equal to:',
    options: ['28', '24', '26', '25'],
    key: 'D',
  },

  // =====================================================================
  // 5. Transformation of Equations (22 PYQs: Q103 - Q124)
  // =====================================================================
  {
    num: 103,
    topic: 'Transformation of Equations',
    year: '2026',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let S = {x³ + ax² + bx + c : a, b, c ∈ N and a, b, c ≤ 20} be a set of polynomials. Then the number of polynomials in S, which are divisible by x² + 2, is',
    options: ['6', '120', '20', '10'],
    key: 'D',
  },
  {
    num: 104,
    topic: 'Transformation of Equations',
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'A building construction work can be completed by two masons A and B together in 22.5 days. Mason A alone can complete the construction work in 24 days less than mason B alone. Then mason A alone will complete the construction work in:',
    options: ['36 days', '24 days', '30 days', '42 days'],
    key: 'A',
  },
  {
    num: 105,
    topic: 'Transformation of Equations',
    year: '2025',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'The sum of the squares of the roots of |x − 2|² + |x − 2| − 2 = 0 and the squares of the roots of x² − 2|x − 3| − 5 = 0, is',
    options: ['24', '26', '36', '30'],
    key: 'C',
  },
  {
    num: 106,
    topic: 'Transformation of Equations',
    year: '2025',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'The number of solutions of the equation (9/x − 9/√x + 2)(2/x − 7/√x + 3) = 0 is:',
    options: ['3', '2', '1', '4'],
    key: 'D',
  },
  {
    num: 107,
    topic: 'Transformation of Equations',
    year: '2025',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'The product of all the rational roots of the equation (x² − 9x + 11)² − (x − 4)(x − 5) = 3, is equal to',
    options: ['7', '21', '28', '14'],
    key: 'D',
  },
  {
    num: 108,
    topic: 'Transformation of Equations',
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question: 'The sum of all the solutions of the equation (8)^(2x) − 16·(8)^x + 48 = 0 is:',
    options: ['1 + log₈(6)', '1 + log₆(8)', 'log₈(6)', 'log₈(4)'],
    key: 'A',
  },
  {
    num: 109,
    topic: 'Transformation of Equations',
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let x₁, x₂, x₃, x₄ be the solution of the equation 4x⁴ + 8x³ − 17x² − 12x + 9 = 0 and (4 + x₁²)(4 + x₂²)(4 + x₃²)(4 + x₄²) = (125/16)m. Then the value of m is _________.',
    key: '221',
  },
  {
    num: 110,
    topic: 'Transformation of Equations',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let S = {x ∈ R : (√3 + √2)^x + (√3 − √2)^x = 10}. Then the number of elements in S is:',
    options: ['4', '0', '2', '1'],
    key: 'C',
  },
  {
    num: 111,
    topic: 'Transformation of Equations',
    year: '2023',
    shift: '11 Apr · Shift 2',
    type: 'numerical',
    question:
      'The number of points, where the curve f(x) = e^(8x) − e^(6x) − 3e^(4x) − e^(2x) + 1, x ∈ R cuts x-axis, is equal to _________.',
    key: '2',
  },
  {
    num: 112,
    topic: 'Transformation of Equations',
    year: '2023',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let S = {x : x ∈ R and (√3 + √2)^(x²−4) + (√3 − √2)^(x²−4) = 10}. Then n(S) is equal to',
    options: ['6', '4', '0', '2'],
    key: 'B',
  },
  {
    num: 113,
    topic: 'Transformation of Equations',
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question: 'The equation e^(4x) + 8e^(3x) + 13e^(2x) − 8e^x + 1 = 0, x ∈ R has:',
    options: [
      'two solutions and both are negative',
      'two solutions and only one of them is negative',
      'four solutions two of which are negative',
      'no solution',
    ],
    key: 'A',
  },
  {
    num: 114,
    topic: 'Transformation of Equations',
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'If α, β are the roots of the equation x² − (5 + 3^(√(log₃5)) − 5^(√(log₅3)))x + 3(3^((log₃5)^(1/3)) − 5^((log₅3)^(2/3)) − 1) = 0, then the equation, whose roots are α + 1/β and β + 1/α, is:',
    options: [
      '3x² − 20x − 12 = 0',
      '3x² − 10x − 4 = 0',
      '3x² − 10x + 2 = 0',
      '3x² − 20x + 16 = 0',
    ],
    key: 'B',
  },
  {
    num: 115,
    topic: 'Transformation of Equations',
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'numerical',
    question:
      'The number of distinct real roots of the equation x⁵(x³ − x² − x + 1) + x(3x³ − 4x² − 2x + 4) − 1 = 0 is ______________.',
    key: '3',
  },
  {
    num: 116,
    topic: 'Transformation of Equations',
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'numerical',
    question:
      'The number of real solutions of the equation e^(4x) + 4e^(3x) − 58e^(2x) + 4e^x + 1 = 0 is ___________.',
    key: '2',
  },
  {
    num: 117,
    topic: 'Transformation of Equations',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'mcq',
    question: 'The sum of all the real roots of the equation (e^(2x) − 4)(6e^(2x) − 5e^x + 1) = 0 is',
    options: ['logₑ3', '−logₑ3', 'logₑ6', '−logₑ6'],
    key: 'B',
  },
  {
    num: 118,
    topic: 'Transformation of Equations',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'numerical',
    question:
      'Let f(x) be a polynomial of degree 3 such that f(k) = −2/k for k = 2, 3, 4, 5. Then the value of 52 − 10f(10) is equal to:',
    key: '26',
  },
  {
    num: 119,
    topic: 'Transformation of Equations',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'mcq',
    question:
      'The sum of the roots of the equation x + 1 − 2log₂(3 + 2ˣ) + 2log₄(10 − 2^(−x)) = 0, is:',
    options: ['log₂ 14', 'log₂ 11', 'log₂ 12', 'log₂ 13'],
    key: 'B',
  },
  {
    num: 120,
    topic: 'Transformation of Equations',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'The number of real roots of the equation e^(4x) − e^(3x) − 4e^(2x) − e^x + 1 = 0 is equal to ______________.',
    key: '2',
  },
  {
    num: 121,
    topic: 'Transformation of Equations',
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'mcq',
    question: 'The value of 3 + 1/(4 + 1/(3 + 1/(4 + 1/(3 + …∞)))) is equal to',
    options: ['1.5 + √3', '2 + √3', '3 + 2√3', '4 + √3'],
    key: 'A',
  },
  {
    num: 122,
    topic: 'Transformation of Equations',
    year: '2021',
    shift: '17 Mar · Shift 1',
    type: 'mcq',
    question: 'The value of 4 + 1/(5 + 1/(4 + 1/(5 + 1/(4 + …∞)))) is:',
    options: [
      '2 + (2/5)√30',
      '2 + (4/√5)√30',
      '5 + (2/5)√30',
      '4 + (4/√5)√30',
    ],
    key: 'A',
  },
  {
    num: 123,
    topic: 'Transformation of Equations',
    year: '2020',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question: 'The number of real roots of the equation, e^(4x) + e^(3x) − 4e^(2x) + e^x + 1 = 0 is:',
    options: ['1', '2', '3', '4'],
    key: 'A',
  },
  {
    num: 124,
    topic: 'Transformation of Equations',
    year: '2020',
    shift: '8 Jan · Shift 2',
    type: 'mcq',
    question: 'Let S be the set of all real roots of the equation, 3ˣ(3ˣ − 1) + 2 = |3ˣ − 1| + |3ˣ − 2|. Then S:',
    options: [
      'contains exactly two elements.',
      'is an empty set.',
      'is a singleton.',
      'contains at least four elements.',
    ],
    key: 'C',
  },

  // =====================================================================
  // 6. Wavy Curve Method (4 PYQs: Q125 - Q128)
  // =====================================================================
  {
    num: 125,
    topic: 'Wavy Curve Method',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the domain of the function f(x) = log_(10x²−17x+7)(18x² − 11x + 1) is (−∞, a) ∪ (b, c) ∪ (d, ∞) − {e}, then 90(a + b + c + d + e) equals:',
    options: ['170', '316', '177', '307'],
    key: 'B',
  },
  {
    num: 126,
    topic: 'Wavy Curve Method',
    year: '2024',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'The number of distinct real roots of the equation |x + 1||x + 3| − 4|x + 2| + 5 = 0, is _______',
    key: '2',
  },
  {
    num: 127,
    topic: 'Wavy Curve Method',
    year: '2024',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let S be the set of positive integral values of a for which (ax² + 2(a + 1)x + 9a + 4)/(x² − 8x + 32) < 0, ∀x ∈ R. Then, the number of elements in S is:',
    options: ['0', '∞', '3', '1'],
    key: 'A',
  },
  {
    num: 128,
    topic: 'Wavy Curve Method',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let f(x) = 2x² − x − 1 and S = {n ∈ Z : |f(n)| ≤ 800}. Then, the value of Σ_{n∈S} f(n) is equal to ___________.',
    key: '10620',
  },
];

export const QUADRATIC_EQUATIONS_PYQS: Question[] = RAW_QUADRATIC_EQUATIONS_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `qe_pyq_${padded}`,
    seedId: `math_qe_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Quadratic Equations',
    question: item.question,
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
      solution: `Official NTA Final Answer Key: Option ${item.key} (${item.options[correctIndex]}). Topic: ${item.topic} · JEE Main ${item.year} (${item.shift}).`,
    };
  }

  return {
    ...common,
    questionType: 'numerical',
    options: ['Numerical Value Type', '—', '—', '—'],
    correctAnswer: null,
    numericalAnswer: item.key,
    answer: `Numerical Answer: ${item.key}`,
    solution: `Official NTA Final Answer Key: ${item.key}. Topic: ${item.topic} · JEE Main ${item.year} (${item.shift}).`,
  };
});
