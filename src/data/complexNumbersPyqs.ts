import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawComplexMcq {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'mcq';
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter;
}

interface RawComplexNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
}

type RawComplexQuestion = RawComplexMcq | RawComplexNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_COMPLEX_NUMBERS_PYQS: RawComplexQuestion[] = [
  // =====================================================================
  // 1. Algebra of Complex Numbers (49 PYQs: Q1 - Q49)
  // =====================================================================
  {
    num: 1,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'The number of values of z ∈ ℂ, satisfying the equations |z - (4 + 8i)| = √10 and |z - (3 + 5i)| + |z - (5 + 11i)| = 4√5, is:',
    options: ['0', '2', '1', '4'],
    key: 'B',
  },
  {
    num: 2,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question: 'Let S = {z ∈ ℂ : z² + √6iz - 3 = 0}. Then ∑_{z∈S} z⁸ is equal to:',
    options: ['162', '184', '262', '324'],
    key: 'A',
  },
  {
    num: 3,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the set of all values of k ∈ ℝ such that the equation z(z̄ + 2 + i) + k(2 + 3i) = 0, z ∈ ℂ, has at least one solution, be the interval [α, β]. Then 9(α + β) is equal to:',
    options: ['-10', '-8', '10√13', '8√13'],
    key: 'A',
  },
  {
    num: 4,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let z₁, z₂ ∈ ℂ be the distinct solutions of the equation z² + 4z - (1 + 12i) = 0. Then |z₁|² + |z₂|² is equal to:',
    options: ['18', '22', '29', '34'],
    key: 'D',
  },
  {
    num: 5,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let a, b ∈ ℂ. Let α, β be the roots of the equation x² + ax + b = 0. If β - α = √11 and β² - α² = 3i√11, then (β³ - α³)² is equal to:',
    options: ['160', '176', '194', '187'],
    key: 'B',
  },
  {
    num: 6,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let z be a complex number such that |z + 2| = |z - 2| and arg((z + 3)/(z - i)) = π/4. Then |z|² is equal to:',
    options: ['9', '4', '5', '1'],
    key: 'A',
  },
  {
    num: 7,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question: 'Let S = {z ∈ ℂ : z² + 4z + 16 = 0}. Then ∑_{z∈S} |z + √3i|² is equal to:',
    options: ['42', '23', '27', '38'],
    key: 'D',
  },
  {
    num: 8,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the circles C₁ : |z| = r and C₂ : |z - 3 - 4i| = 5, z ∈ ℂ, be such that C₂ lies within C₁. If z₁ moves on C₁, z₂ moves on C₂ and min|z₁ - z₂| = 2, then max|z₁ - z₂| is equal to:',
    options: ['12', '17', '22', '24'],
    key: 'C',
  },
  {
    num: 9,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let x and y be real numbers such that 50(2x/(1 + 3i) - y/(1 - 2i)) = 31 + 17i, i = √(-1). Then the value of 10(x - 3y) is:',
    options: ['20', '31', '35', '75'],
    key: 'D',
  },
  {
    num: 10,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A = {z ∈ ℂ : |z - 2| ≤ 4} and B = {z ∈ ℂ : |z - 2| + |z + 2| = 5}. Then the max {|z₁ - z₂| : z₁ ∈ A and z₂ ∈ B} is:',
    options: ['17/2', '8', '9', '15/2'],
    key: 'A',
  },
  {
    num: 11,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let z be a complex number such that |z - 6| = 5 and |z + 2 - 6i| = 5. Then the value of z³ + 3z² - 15z + 141 is equal to:',
    options: ['61', '37', '42', '50'],
    key: 'D',
  },
  {
    num: 12,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let S = {z ∈ ℂ : |(z - 6i)/(z - 2i)| = 1 and |(z - 8 + 2i)/(z + 2i)| = 3/5}. Then ∑_{z∈S} |z|² is equal to:',
    options: ['413', '398', '385', '423'],
    key: 'C',
  },
  {
    num: 13,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let z = (1 + i)(1 + 2i)(1 + 3i)....(1 + ni), where i = √(-1). If |z|² = 44200, then n is equal to ____.',
    key: '5',
  },
  {
    num: 14,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let S = {z : 3 ≤ |2z - 3(1 + i)| ≤ 7} be a set of complex numbers. Then Min_{z∈S} |z + (1/2)(5 + 3i)| is equal to:',
    options: ['1/2', '5/2', '2', '3/2'],
    key: 'D',
  },
  {
    num: 15,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question: 'Let S = {z ∈ ℂ : 4z² + z̄ = 0}. Then ∑_{z∈S} |z|² is equal to:',
    options: ['5/64', '1/16', '7/64', '3/16'],
    key: 'D',
  },
  {
    num: 16,
    topic: 'Algebra of Complex Numbers',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let z be the complex number satisfying |z - 5| ≤ 3 and having maximum positive principal argument. Then 34|(5z - 12)/(5iz + 16)|² is equal to:',
    options: ['20', '26', '12', '16'],
    key: 'A',
  },
  {
    num: 17,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let A = {θ ∈ [0, 2π] : 1 + 10 Re((2 cos θ + i sin θ)/(cos θ - 3i sin θ)) = 0}. Then ∑_{θ∈A} θ² is equal to:',
    options: ['(21/4)π²', '6π²', '(27/4)π²', '8π²'],
    key: 'A',
  },
  {
    num: 18,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the product of ω₁ = (8 + i)sin θ + (7 + 4i)cos θ and ω₂ = (1 + 8i)sin θ + (4 + 7i)cos θ be α + iβ, i = √(-1). Let p and q be the maximum and the minimum values of α + β respectively. Then p + q is equal to:',
    options: ['130', '150', '160', '140'],
    key: 'A',
  },
  {
    num: 19,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '3 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let z ∈ ℂ be such that (z² + 3i)/(z - 2 + i) = 2 + 3i. Then the sum of all possible values of z² is:',
    options: ['-19 + 2i', '-19 - 2i', '19 - 2i', '19 + 2i'],
    key: 'B',
  },
  {
    num: 20,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let z be a complex number such that |z| = 1. If (2 + k²z)/(k + z̄) = kz, k ∈ ℝ, then the maximum distance of k + ik² from the circle |z - (1 + 2i)| = 1 is:',
    options: ['√5 + 1', '3', '√3 + 1', '2'],
    key: 'A',
  },
  {
    num: 21,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'If α + iβ and γ + iδ are the roots of x² - (3 - 2i)x - (2i - 2) = 0, i = √(-1), then αγ + βδ is equal to:',
    options: ['2', '-6', '6', '-2'],
    key: 'A',
  },
  {
    num: 22,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'If α and β are the roots of the equation 2z² - 3z - 2i = 0, where i = √(-1), then 16 · Re((α¹⁹ + β¹⁹ + α¹¹ + β¹¹)/(α¹⁵ + β¹⁵)) · Im((α¹⁹ + β¹⁹ + α¹¹ + β¹¹)/(α¹⁵ + β¹⁵)) is equal to:',
    options: ['441', '312', '409', '398'],
    key: 'A',
  },
  {
    num: 23,
    topic: 'Algebra of Complex Numbers',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'The number of complex numbers z, satisfying |z| = 1 and |z/z̄ + z̄/z| = 1, is:',
    options: ['8', '10', '4', '6'],
    key: 'A',
  },
  {
    num: 24,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'If the set R = {(a, b) : a + 5b = 42, a, b ∈ ℕ} has m elements and ∑_{n=1}^m (1 - i^{n!}) = x + iy, where i = √(-1), then the value of m + x + y is:',
    options: ['12', '4', '8', '5'],
    key: 'A',
  },
  {
    num: 25,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'The sum of all possible values of θ ∈ [-π, 2π], for which (1 + i cos θ)/(1 - 2i cos θ) is purely imaginary, is equal to:',
    options: ['4π', '3π', '2π', '5π'],
    key: 'B',
  },
  {
    num: 26,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let α and β be the sum and the product of all the non-zero solutions of the equation (z̄)² + |z| = 0, z ∈ ℂ. Then 4(α² + β²) is equal to:',
    options: ['4', '2', '6', '8'],
    key: 'A',
  },
  {
    num: 27,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let z₁ and z₂ be two complex numbers such that z₁ + z₂ = 5 and z₁³ + z₂³ = 20 + 15i. Then, |z₁⁴ + z₂⁴| equals:',
    options: ['15√15', '30√3', '25√3', '75'],
    key: 'D',
  },
  {
    num: 28,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'If z = x + iy, xy ≠ 0, satisfies the equation z² + iz̄ = 0, then |z²| is equal to:',
    options: ['9', '1/4', '4', '1'],
    key: 'D',
  },
  {
    num: 29,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'If z = 1/2 - 2i is such that |z + 1| = αz + β(1 + i), i = √(-1) and α, β ∈ ℝ, then α + β is equal to:',
    options: ['2', '-4', '3', '-1'],
    key: 'C',
  },
  {
    num: 30,
    topic: 'Algebra of Complex Numbers',
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let α, β be the roots of the equation x² - x + 2 = 0 with Im(α) > Im(β). Then α⁶ + α⁴ + β⁴ - 5α² is equal to ___________.',
    key: '13',
  },
  {
    num: 31,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '15 Apr · Shift 1',
    type: 'mcq',
    question:
      'If the set {Re((z - z̄ + zz̄)/(2 - 3z + 5z̄)) : z ∈ ℂ, Re(z) = 3} is equal to the interval (α, β], then 24(β - α) is equal to:',
    options: ['36', '27', '42', '30'],
    key: 'D',
  },
  {
    num: 32,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '13 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let S = {z ∈ ℂ : z̄ = i(z² + Re(z̄))}. Then ∑_{z∈S} |z|² is equal to:',
    options: ['7/2', '4', '3', '5/2'],
    key: 'B',
  },
  {
    num: 33,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '11 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let S = {z ∈ ℂ - {i, 2i} : (z² + 8iz - 15)/(z² - 3iz - 2) ∈ ℝ}. If α - (13/11)i ∈ S, α ∈ ℝ - {0}, then 242α² is equal to _________.',
    key: '1680',
  },
  {
    num: 34,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '11 Apr · Shift 2',
    type: 'mcq',
    question:
      'For a ∈ ℂ, let A = {z ∈ ℂ : Re(a + z̄) > Im(ā + z)} and B = {z ∈ ℂ : Re(a + z̄) < Im(ā + z)}. Then among the two statements:\n(S1): If Re(a), Im(a) > 0, then the set A contains all the real numbers\n(S2): If Re(a), Im(a) < 0, then the set B contains all the real numbers,',
    options: ['both are false', 'only (S1) is true', 'only (S2) is true', 'both are true'],
    key: 'A',
  },
  {
    num: 35,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let A = {θ ∈ (0, 2π) : (1 + 2i sin θ)/(1 - i sin θ) is purely imaginary}. Then the sum of the elements in A is:',
    options: ['3π', 'π', '2π', '4π'],
    key: 'D',
  },
  {
    num: 36,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let a ≠ b be two non-zero real numbers. Then the number of elements in the set X = {z ∈ ℂ : Re(az² + bz) = a and Re(bz² + az) = b} is equal to:',
    options: ['0', '2', '1', 'Infinite'],
    key: 'D',
  },
  {
    num: 37,
    topic: 'Algebra of Complex Numbers',
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'For two non-zero complex numbers z₁ and z₂, if Re(z₁z₂) = 0 and Re(z₁ + z₂) = 0, then which of the following are possible?\nA. Im(z₁) > 0 and Im(z₂) > 0\nB. Im(z₁) < 0 and Im(z₂) > 0\nC. Im(z₁) > 0 and Im(z₂) < 0\nD. Im(z₁) < 0 and Im(z₂) < 0\nChoose the correct answer from the options given below:',
    options: ['A and C', 'A and B', 'B and D', 'B and C'],
    key: 'D',
  },
  {
    num: 38,
    topic: 'Algebra of Complex Numbers',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let z = a + ib, b ≠ 0 be complex numbers satisfying z² = z̄ · 2^{1 - |z|}. Then the least value of n ∈ ℕ, such that zⁿ = (z + 1)ⁿ, is equal to __________.',
    key: '6',
  },
  {
    num: 39,
    topic: 'Algebra of Complex Numbers',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let S = {z ∈ ℂ : z² + z̄ = 0}. Then ∑_{z∈S} (Re(z) + Im(z)) is equal to ______________.',
    key: '0',
  },
  {
    num: 40,
    topic: 'Algebra of Complex Numbers',
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let S be the set of all (α, β), π < α, β < 2π, for which the complex number (1 - i sin α)/(1 + 2i sin α) is purely imaginary and (1 + i cos β)/(1 - 2i cos β) is purely real. Let Z_{αβ} = sin 2α + i cos 2β, (α, β) ∈ S. Then ∑_{(α,β)∈S} (iZ_{αβ} + 1/(iZ̄_{αβ})) is equal to:',
    options: ['3', '3 i', '1', '2 - i'],
    key: 'C',
  },
  {
    num: 41,
    topic: 'Algebra of Complex Numbers',
    year: '2022',
    shift: '30 Jun · Shift 1',
    type: 'mcq',
    question:
      'The real part of the complex number ((1 + 2i)⁸ · (1 - 2i)²) / ((3 + 2i) · (4 - 6i)) is equal to:',
    options: ['500/13', '110/13', '55/6', '550/13'],
    key: 'D',
  },
  {
    num: 42,
    topic: 'Algebra of Complex Numbers',
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let α and β be the roots of the equation x² + (2i - 1) = 0. Then, the value of |α⁸ + β⁸| is equal to:',
    options: ['50', '250', '1250', '1500'],
    key: 'A',
  },
  {
    num: 43,
    topic: 'Algebra of Complex Numbers',
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'numerical',
    question:
      'Sum of squares of modulus of all the complex numbers z satisfying z̄ = iz² + z² - z is equal to ___________.',
    key: '2',
  },
  {
    num: 44,
    topic: 'Algebra of Complex Numbers',
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'numerical',
    question:
      'The least positive integer n such that (2i)ⁿ / (1 - i)^{n-2}, i = √(-1) is a positive integer, is ___________.',
    key: '6',
  },
  {
    num: 45,
    topic: 'Algebra of Complex Numbers',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'If the real part of the complex number z = (3 + 2i cos θ)/(1 - 3i cos θ), θ ∈ (0, π/2) is zero, then the value of sin² 3θ + cos² θ is equal to _______________.',
    key: '1',
  },
  {
    num: 46,
    topic: 'Algebra of Complex Numbers',
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let n denote the number of solutions of the equation z² + 3z̄ = 0, where z is a complex number. Then the value of ∑_{k=0}^∞ 1/nᵏ is equal to:',
    options: ['1', '4/3', '3/2', '2'],
    key: 'B',
  },
  {
    num: 47,
    topic: 'Algebra of Complex Numbers',
    year: '2021',
    shift: '20 Jul · Shift 2',
    type: 'mcq',
    question:
      'If the real part of the complex number (1 - cos θ + 2i sin θ)⁻¹ is 1/5 for θ ∈ (0, π), then the value of the integral ∫₀^θ sin x dx is equal to:',
    options: ['1', '2', '-1', '0'],
    key: 'A',
  },
  {
    num: 48,
    topic: 'Algebra of Complex Numbers',
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'mcq',
    question:
      'If α, β ∈ ℝ are such that 1 - 2i (here i² = -1) is a root of z² + αz + β = 0, then (α - β) is equal to:',
    options: ['-7', '7', '3', '-3'],
    key: 'A',
  },
  {
    num: 49,
    topic: 'Algebra of Complex Numbers',
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'mcq',
    question:
      'The imaginary part of (3 + 2√(-54))^{1/2} - (3 - 2√(-54))^{1/2} can be:',
    options: ['-2√6', '6', '√6', '-√6'],
    key: 'A',
  },

  // =====================================================================
  // 2. Cube Roots of Unity (14 PYQs: Q50 - Q63)
  // =====================================================================
  {
    num: 50,
    topic: 'Cube Roots of Unity',
    year: '2026',
    shift: '22 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let α = (-1 + i√3)/2 and β = (-1 - i√3)/2, i = √(-1). If (7 - 7α + 9β)²⁰ + (9 + 7α - 7β)²⁰ + (-7 + 9α + 7β)²⁰ + (14 + 7α + 7β)²⁰ = m¹⁰, then m is ____.',
    key: '49',
  },
  {
    num: 51,
    topic: 'Cube Roots of Unity',
    year: '2026',
    shift: '21 Jan · Shift 1',
    type: 'mcq',
    question:
      'If x² + x + 1 = 0, then the value of (x + 1/x)⁴ + (x² + 1/x²)⁴ + (x³ + 1/x³)⁴ + ... + (x²⁵ + 1/x²⁵)⁴ is:',
    options: ['162', '145', '128', '175'],
    key: 'B',
  },
  {
    num: 52,
    topic: 'Cube Roots of Unity',
    year: '2025',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let α be a solution of x² + x + 1 = 0, and for some a and b in ℝ, [4  a  b] · [[1, 16, 13], [-1, -1, 2], [-2, -14, -8]] = [0  0  0]. If 4/α⁴ + m/αᵃ + n/αᵇ = 3, then m + n is equal to _______.',
    options: ['11', '3', '8', '7'],
    key: 'A',
  },
  {
    num: 53,
    topic: 'Cube Roots of Unity',
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'If α is a root of the equation x² + x + 1 = 0 and ∑_{k=1}^n (αᵏ + 1/αᵏ)² = 20, then n is equal to _________.',
    key: '11',
  },
  {
    num: 54,
    topic: 'Cube Roots of Unity',
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let integers a, b ∈ [-3, 3] be such that a + b ≠ 0. Then the number of all possible ordered pairs (a, b), for which |(z - a)/(z + b)| = 1 and det([[z + 1, ω, ω²], [ω, z + ω², 1], [ω², 1, z + ω]]) = 1, z ∈ ℂ, where ω and ω² are the roots of x² + x + 1 = 0, is equal to _____________.',
    key: '10',
  },
  {
    num: 55,
    topic: 'Cube Roots of Unity',
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'mcq',
    question:
      'If z is a complex number, then the number of common roots of the equations z¹⁹⁸⁵ + z¹⁰⁰ + 1 = 0 and z³ + 2z² + 2z + 1 = 0, is equal to:',
    options: ['0', '2', '1', '3'],
    key: 'B',
  },
  {
    num: 56,
    topic: 'Cube Roots of Unity',
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'numerical',
    question:
      'If α satisfies the equation x² + x + 1 = 0 and (1 + α)⁷ = A + Bα + Cα², A, B, C ≥ 0, then 5(3A - 2B - C) is equal to ____________.',
    key: '5',
  },
  {
    num: 57,
    topic: 'Cube Roots of Unity',
    year: '2022',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'If α, β, γ, δ are the roots of the equation x⁴ + x³ + x² + x + 1 = 0, then α²⁰²¹ + β²⁰²¹ + γ²⁰²¹ + δ²⁰²¹ is equal to:',
    options: ['-4', '-1', '1', '4'],
    key: 'B',
  },
  {
    num: 58,
    topic: 'Cube Roots of Unity',
    year: '2022',
    shift: '29 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let α be a root of the equation 1 + x² + x⁴ = 0. Then, the value of α¹⁰¹¹ + α²⁰²² - α³⁰³³ is equal to:',
    options: ['1', 'α', '1 + α', '1 + 2α'],
    key: 'A',
  },
  {
    num: 59,
    topic: 'Cube Roots of Unity',
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'numerical',
    question:
      'If z² + z + 1 = 0, z ∈ ℂ, then |∑_{n=1}^{15} (zⁿ + (-1)ⁿ (1/zⁿ))²| is equal to _________.',
    key: '2',
  },
  {
    num: 60,
    topic: 'Cube Roots of Unity',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'numerical',
    question:
      'Let z = (1 - i√3)/2, i = √(-1). Then the value of 21 + (z + 1/z)³ + (z² + 1/z²)³ + (z³ + 1/z³)³ + .... + (z²¹ + 1/z²¹)³ is ______________.',
    key: '13',
  },
  {
    num: 61,
    topic: 'Cube Roots of Unity',
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'numerical',
    question:
      'If f(x) and g(x) are two polynomials such that the polynomial P(x) = f(x³) + x g(x³) is divisible by x² + x + 1, then P(1) is equal to ___________.',
    key: '0',
  },
  {
    num: 62,
    topic: 'Cube Roots of Unity',
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'mcq',
    question:
      'If a and b are real numbers such that (2 + α)⁴ = a + bα where α = (-1 + i√3)/2 then a + b is equal to:',
    options: ['33', '9', '24', '57'],
    key: 'B',
  },
  {
    num: 63,
    topic: 'Cube Roots of Unity',
    year: '2020',
    shift: '8 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let α = (-1 + i√3)/2. If a = (1 + α) ∑_{k=0}^{100} α^{2k} and b = ∑_{k=0}^{100} α^{3k}, then a and b are the roots of the quadratic equation:',
    options: [
      'x² + 101x + 100 = 0',
      'x² + 102x + 101 = 0',
      'x² - 102x + 101 = 0',
      'x² - 101x + 100 = 0',
    ],
    key: 'C',
  },

  // =====================================================================
  // 3. De Moivre's Theorem (11 PYQs: Q64 - Q74)
  // =====================================================================
  {
    num: 64,
    topic: "De Moivre's Theorem",
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question: 'If z = √3/2 + i/2, i = √(-1), then (z²⁰¹ - i)⁸ is equal to:',
    options: ['1', '0', '-1', '256'],
    key: 'D',
  },
  {
    num: 65,
    topic: "De Moivre's Theorem",
    year: '2024',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let α, β be the roots of the equation x² - √6x + 3 = 0 such that Im(α) > Im(β). Let a, b be integers not divisible by 3 and n be a natural number such that α⁹⁹/β + α⁹⁸ = 3ⁿ(a + ib), i = √(-1). Then n + a + b is equal to __________.',
    key: '49',
  },
  {
    num: 66,
    topic: "De Moivre's Theorem",
    year: '2023',
    shift: '13 Apr · Shift 2',
    type: 'mcq',
    question: 'Let α, β be the roots of the equation x² - √2x + 2 = 0. Then α¹⁴ + β¹⁴ is equal to:',
    options: ['-64', '-64√2', '-128√2', '-128'],
    key: 'D',
  },
  {
    num: 67,
    topic: "De Moivre's Theorem",
    year: '2023',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'The value of ((1 + sin(2π/9) + i cos(2π/9)) / (1 + sin(2π/9) - i cos(2π/9)))³ is:',
    options: [
      '-(1/2)(1 - i√3)',
      '-(1/2)(√3 - i)',
      '(1/2)(1 - i√3)',
      '(1/2)(√3 + i)',
    ],
    key: 'B',
  },
  {
    num: 68,
    topic: "De Moivre's Theorem",
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let p, q ∈ ℝ and (1 - √3i)²⁰⁰ = 2¹⁹⁹(p + iq), i = √(-1) then p + q + q² and p - q + q² are roots of the equation:',
    options: [
      'x² + 4x - 1 = 0',
      'x² - 4x + 1 = 0',
      'x² + 4x + 1 = 0',
      'x² - 4x - 1 = 0',
    ],
    key: 'B',
  },
  {
    num: 69,
    topic: "De Moivre's Theorem",
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'mcq',
    question: 'If z = 2 + 3i, then z⁵ + (z̄)⁵ is equal to:',
    options: ['244', '224', '245', '265'],
    key: 'A',
  },
  {
    num: 70,
    topic: "De Moivre's Theorem",
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'mcq',
    question: 'If (√3 + i)¹⁰⁰ = 2⁹⁹(p + iq), then p and q are roots of the equation:',
    options: [
      'x² - (√3 - 1)x - √3 = 0',
      'x² + (√3 + 1)x + √3 = 0',
      'x² + (√3 - 1)x - √3 = 0',
      'x² - (√3 + 1)x + √3 = 0',
    ],
    key: 'A',
  },
  {
    num: 71,
    topic: "De Moivre's Theorem",
    year: '2021',
    shift: '26 Feb · Shift 1',
    type: 'numerical',
    question:
      'The sum of 162ᵗʰ power of the roots of the equation x³ - 2x² + 2x - 1 = 0 is ________.',
    key: '3',
  },
  {
    num: 72,
    topic: "De Moivre's Theorem",
    year: '2021',
    shift: '24 Feb · Shift 2',
    type: 'numerical',
    question:
      'Let i = √(-1). If ((-1 + i√3)²¹ / (1 - i)²⁴) + ((1 + i√3)²¹ / (1 + i)²⁴) = k, and n = [|k|] be the greatest integral part of |k|. Then ∑_{j=0}^{n+5} (j + 5)² - ∑_{j=0}^{n+5} (j + 5) is equal to _________.',
    key: '310',
  },
  {
    num: 73,
    topic: "De Moivre's Theorem",
    year: '2020',
    shift: '5 Sep · Shift 2',
    type: 'mcq',
    question: 'The value of ((-1 + i√3)/(1 - i))³⁰ is:',
    options: ['-2¹⁵i', '-2¹⁵', '2¹⁵i', '6⁵'],
    key: 'A',
  },
  {
    num: 74,
    topic: "De Moivre's Theorem",
    year: '2020',
    shift: '3 Sep · Shift 1',
    type: 'numerical',
    question:
      'If ((1 + i)/(1 - i))^{m/2} = ((1 + i)/(i - 1))^{n/3} = 1, (m, n ∈ ℕ) then the greatest common divisor of the least values of m and n is _______.',
    key: '4',
  },

  // =====================================================================
  // 4. Geometry in Argand Plane (58 PYQs: Q75 - Q132)
  // =====================================================================
  {
    num: 75,
    topic: 'Geometry in Argand Plane',
    year: '2025',
    shift: '7 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the locus of z ∈ ℂ, such that Re((z - 1)/(2z + i)) + Re((z̄ - 1)/(2z̄ - i)) = 2, is a circle of radius r and center (a, b), then 15ab/r² is equal to:',
    options: ['16', '24', '12', '18'],
    key: 'D',
  },
  {
    num: 76,
    topic: 'Geometry in Argand Plane',
    year: '2025',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let A = {z ∈ ℂ : |z - 2 - i| = 3}, B = {z ∈ ℂ : Re(z - iz) = 2} and S = A ∩ B. Then ∑_{z∈S} |z|² is equal to _________.',
    key: '22',
  },
  {
    num: 77,
    topic: 'Geometry in Argand Plane',
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'If z₁, z₂, z₃ ∈ ℂ are the vertices of an equilateral triangle, whose centroid is z₀, then ∑_{k=1}^3 (z_k - z₀)² is equal to:',
    options: ['0', '1', 'i', '-i'],
    key: 'A',
  },
  {
    num: 78,
    topic: 'Geometry in Argand Plane',
    year: '2025',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let |z₁ - 8 - 2i| ≤ 1 and |z₂ - 2 + 6i| ≤ 2, z₁, z₂ ∈ ℂ. Then the minimum value of |z₁ - z₂| is:',
    options: ['3', '10', '7', '13'],
    key: 'C',
  },
  {
    num: 79,
    topic: 'Geometry in Argand Plane',
    year: '2025',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let |(z̄ - i)/(2z̄ + i)| = 1/3, z ∈ ℂ, be the equation of a circle with center at C. If the area of the triangle, whose vertices are at the points (0, 0), C and (α, 0) is 11 square units, then α² equals:',
    options: ['121/25', '100', '81/25', '50'],
    key: 'B',
  },
  {
    num: 80,
    topic: 'Geometry in Argand Plane',
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the curve z(1 + i) + z̄(1 - i) = 4, z ∈ ℂ, divide the region |z - 3| ≤ 1 into two parts of areas α and β. Then |α - β| equals:',
    options: ['1 + π/3', '1 + π/6', '1 + π/2', '1 + π/4'],
    key: 'C',
  },
  {
    num: 81,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'numerical',
    question:
      'The sum of the square of the modulus of the elements in the set {z = a + ib : a, b ∈ ℤ, z ∈ ℂ, |z - 1| ≤ 1, |z - 5| ≤ |z - 5i|} is __________.',
    key: '9',
  },
  {
    num: 82,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '9 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let z be a complex number such that the real part of (z - 2i)/(z + 2i) is zero. Then, the maximum value of |z - (6 + 8i)| is equal to:',
    options: ['8', '12', '10', '∞'],
    key: 'B',
  },
  {
    num: 83,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let S₁ = {z ∈ ℂ : |z| ≤ 5}, S₂ = {z ∈ ℂ : Im((z + 1 - √3i)/(1 - √3i)) ≥ 0} and S₃ = {z ∈ ℂ : Re(z) ≥ 0}. Then the area of the region S₁ ∩ S₂ ∩ S₃ is:',
    options: ['125π/24', '125π/6', '125π/12', '125π/4'],
    key: 'C',
  },
  {
    num: 84,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'The area (in sq. units) of the region S = {z ∈ ℂ : |z - 1| ≤ 2; (z + z̄) + i(z - z̄) ≤ 2, Im(z) ≥ 0} is:',
    options: ['7π/4', '3π/2', '7π/3', '17π/8'],
    key: 'B',
  },
  {
    num: 85,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let S = {z ∈ ℂ : |z - 1| = 1 and (√2 - 1)(z + z̄) - i(z - z̄) = 2√2}. Let z₁, z₂ ∈ S be such that |z₁| = max_{z∈S} |z| and |z₂| = min_{z∈S} |z|. Then |√2 z₁ - z₂|² equals:',
    options: ['1', '4', '3', '2'],
    key: 'D',
  },
  {
    num: 86,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'numerical',
    question:
      'Let P = {z ∈ ℂ : |z + 2 - 3i| ≤ 1} and Q = {z ∈ ℂ : z(1 + i) + z̄(1 - i) ≤ -8}. Let in P ∩ Q, |z - 3 + 2i| be maximum and minimum at z₁ and z₂ respectively. If |z₁|² + 2|z₂|² = α + β√2, where α, β are integers, then α + β equals _____________.',
    key: '36',
  },
  {
    num: 87,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let the complex numbers α and 1/ᾱ lie on the circles |z - z₀|² = 4 and |z - z₀|² = 16 respectively, where z₀ = 1 + i. Then, the value of 100|α|² is __________.',
    key: '20',
  },
  {
    num: 88,
    topic: 'Geometry in Argand Plane',
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'mcq',
    question: 'If S = {z ∈ ℂ : |z - i| = |z + i| = |z - 1|}, then, n(S) is:',
    options: ['1', '2', '3', '0'],
    key: 'A',
  },
  {
    num: 89,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '13 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let w = zz̄ + k₁z + k₂iz + λ(1 + i), k₁, k₂ ∈ ℝ. Let Re(w) = 0 be the circle C of radius 1 in the first quadrant touching the line y = 1 and the y-axis. If the curve Im(w) = 0 intersects C at A and B, then 30(AB)² is equal to __________.',
    key: '24',
  },
  {
    num: 90,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let C be the circle in the complex plane with centre z₀ = (1/2)(1 + 3i) and radius r = 1. Let z₁ = 1 + i and the complex number z₂ be outside the circle C such that |z₁ - z₀| |z₂ - z₀| = 1. If z₀, z₁ and z₂ are collinear, then the smaller value of |z₂|² is equal to:',
    options: ['3/2', '5/2', '13/2', '7/2'],
    key: 'B',
  },
  {
    num: 91,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let w₁ be the point obtained by the rotation of z₁ = 5 + 4i about the origin through a right angle in the anticlockwise direction, and w₂ be the point obtained by the rotation of z₂ = 3 + 5i about the origin through a right angle in the clockwise direction. Then the principal argument of w₁ - w₂ is equal to:',
    options: [
      '-π + tan⁻¹(8/9)',
      '-π + tan⁻¹(33/5)',
      'π - tan⁻¹(8/9)',
      'π - tan⁻¹(33/5)',
    ],
    key: 'C',
  },
  {
    num: 92,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '10 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let S = {z = x + iy : (2z - 3i)/(4z + 2i) is a real number}. Then which of the following is NOT correct?',
    options: [
      'y + x² + y² ≠ -1/4',
      '(x, y) = (0, -1/2)',
      'x = 0',
      'y ∈ (-∞, -1/2) ∪ (-1/2, ∞)',
    ],
    key: 'B',
  },
  {
    num: 93,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question:
      'For α, β, z ∈ ℂ and λ > 1, if √(λ - 1) is the radius of the circle |z - α|² + |z - β|² = 2λ, then |α - β| is equal to __________.',
    key: '2',
  },
  {
    num: 94,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'If the center and radius of the circle |(z - 2)/(z - 3)| = 2 are respectively (α, β) and γ, then 3(α + β + γ) is equal to:',
    options: ['12', '10', '11', '9'],
    key: 'A',
  },
  {
    num: 95,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'For all z ∈ ℂ on the curve C₁ : |z| = 4, let the locus of the point z + 1/z be the curve C₂. Then:',
    options: [
      'the curves C₁ and C₂ intersect at 4 points',
      'the curve C₂ lies inside C₁',
      'the curve C₁ lies inside C₂',
      'the curves C₁ and C₂ intersect at 2 points',
    ],
    key: 'A',
  },
  {
    num: 96,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let α = 8 - 14i, A = {z ∈ ℂ : (αz - ᾱz̄)/(z² - (z̄)² - 112i) = 1} and B = {z ∈ ℂ : |z + 3i| = 4}. Then ∑_{z∈A∩B} (Re z - Im z) is equal to ____________.',
    key: '14',
  },
  {
    num: 97,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '25 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let z be a complex number such that |(z - 2i)/(z + i)| = 2, z ≠ -i. Then z lies on the circle of radius 2 and centre:',
    options: ['(0, -2)', '(0, 0)', '(0, 2)', '(2, 0)'],
    key: 'A',
  },
  {
    num: 98,
    topic: 'Geometry in Argand Plane',
    year: '2023',
    shift: '25 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let z₁ = 2 + 3i and z₂ = 3 + 4i. The set S = {z ∈ ℂ : |z - z₁|² - |z - z₂|² = |z₁ - z₂|²} represents a:',
    options: [
      'hyperbola with the length of the transverse axis 7',
      'hyperbola with eccentricity 2',
      'straight line with the sum of its intercepts on the coordinate axes equals -18',
      'straight line with the sum of its intercepts on the coordinate axes equals 14',
    ],
    key: 'D',
  },
  {
    num: 99,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let S = {z = x + iy : |z - 1 + i| ≥ |z|, |z| < 2, |z + i| = |z - 1|}. Then the set of all values of x, for which w = 2x + iy ∈ S for some y ∈ ℝ, is:',
    options: [
      '(-√2, 1/(2√2)]',
      '(-1/√2, 1/4]',
      '(-√2, 1/2]',
      '(-1/√2, 1/(2√2)]',
    ],
    key: 'B',
  },
  {
    num: 100,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let S₁ = {z₁ ∈ ℂ : |z₁ - 3| = 1/2} and S₂ = {z₂ ∈ ℂ : |z₂ - |z₂ + 1|| = |z₂ + |z₂ - 1||}. Then, for z₁ ∈ S₁ and z₂ ∈ S₂, the least value of |z₂ - z₁| is:',
    options: ['0', '1/2', '3/2', '5/2'],
    key: 'C',
  },
  {
    num: 101,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let the minimum value v₀ of v = |z|² + |z - 3|² + |z - 6i|², z ∈ ℂ is attained at z = z₀. Then |2z₀² - z̄₀³ + 3|² + v₀² is equal to:',
    options: ['1000', '1024', '1105', '1196'],
    key: 'A',
  },
  {
    num: 102,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let O be the origin and A be the point z₁ = 1 + 2i. If B is the point z₂, Re(z₂) < 0, such that OAB is a right angled isosceles triangle with OB as hypotenuse, then which of the following is NOT true?',
    options: [
      'arg z₂ = π - tan⁻¹ 3',
      'arg(z₁ - 2z₂) = -tan⁻¹(4/3)',
      '|z₂| = √10',
      '|2z₁ - z₂| = 5',
    ],
    key: 'D',
  },
  {
    num: 103,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'For n ∈ ℕ, let S_n = {z ∈ ℂ : |z - 3 + 2i| = n/4} and T_n = {z ∈ ℂ : |z - 2 + 3i| = 1/n}. Then the number of elements in the set {n ∈ ℕ : S_n ∩ T_n = ϕ} is:',
    options: ['0', '2', '3', '4'],
    key: 'D',
  },
  {
    num: 104,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '29 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let arg(z) represent the principal argument of the complex number z. Then, |z| = 3 and arg(z - 1) - arg(z + 1) = π/4 intersect:',
    options: [
      'exactly at one point.',
      'exactly at two points.',
      'nowhere.',
      'at infinitely many points.',
    ],
    key: 'C',
  },
  {
    num: 105,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let S = {z ∈ ℂ : |z - 2| ≤ 1, z(1 + i) + z̄(1 - i) ≤ 2}. Let |z - 4i| attains minimum and maximum values, respectively, at z₁ ∈ S and z₂ ∈ S. If 5(|z₁|² + |z₂|²) = α + β√5, where α and β are integers, then the value of α + β is equal to ___________.',
    key: '26',
  },
  {
    num: 106,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '27 Jun · Shift 2',
    type: 'mcq',
    question:
      'The number of points of intersection of |z - (4 + 3i)| = 2 and |z| + |z - 4| = 6, z ∈ ℂ, is:',
    options: ['0', '1', '2', '3'],
    key: 'C',
  },
  {
    num: 107,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'mcq',
    question:
      'The area of the polygon, whose vertices are the non-real roots of the equation z̄ = iz² is:',
    options: ['3√3/4', '3√3/2', '3/2', '3/4'],
    key: 'A',
  },
  {
    num: 108,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let a circle C in complex plane pass through the points z₁ = 3 + 4i, z₂ = 4 + 3i and z₃ = 5i. If z (≠ z₁) is a point on C such that the line through z and z₁ is perpendicular to the line through z₂ and z₃, then arg(z) is equal to:',
    options: [
      'tan⁻¹(2/√5) - π',
      'tan⁻¹(24/7) - π',
      'tan⁻¹(3) - π',
      'tan⁻¹(3/4) - π',
    ],
    key: 'B',
  },
  {
    num: 109,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'numerical',
    question:
      'Let S = {z ∈ ℂ : |z - 3| ≤ 1 and z(4 + 3i) + z̄(4 - 3i) ≤ 24}. If α + iβ is the point in S which is closest to 4i, then 25(α + β) is equal to ___________.',
    key: '80',
  },
  {
    num: 110,
    topic: 'Geometry in Argand Plane',
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let A = {z ∈ ℂ : 1 ≤ |z - (1 + i)| ≤ 2} and B = {z ∈ A : |z - (1 - i)| = 1}. Then, B:',
    options: [
      'is an empty set',
      'contains exactly two elements',
      'contains exactly three elements',
      'is an infinite set',
    ],
    key: 'D',
  },
  {
    num: 111,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'numerical',
    question:
      'If for the complex numbers z satisfying |z - 2 - 2i| ≤ 1, the maximum value of |3iz + 6| is attained at a + ib, then a + b is equal to ______________.',
    key: '5',
  },
  {
    num: 112,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'mcq',
    question:
      'If z is a complex number such that (z - i)/(z - 1) is purely imaginary, then the minimum value of |z - (3 + 3i)| is:',
    options: ['2√2 - 1', '3√2', '6√2', '2√2'],
    key: 'D',
  },
  {
    num: 113,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'numerical',
    question:
      'A point z moves in the complex plane such that arg((z - 2)/(z + 2)) = π/4, then the minimum value of |z - 9√2 - 2i|² is equal to _______________.',
    key: '98',
  },
  {
    num: 114,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'mcq',
    question: 'If S = {z ∈ ℂ : (z - i)/(z + 2i) ∈ ℝ}, then:',
    options: [
      'S contains exactly two elements',
      'S contains only one element',
      'S is a circle in the complex plane',
      'S is a straight line in the complex plane',
    ],
    key: 'D',
  },
  {
    num: 115,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'numerical',
    question:
      'Let z₁ and z₂ be two complex numbers such that arg(z₁ - z₂) = π/4 and z₁, z₂ satisfy the equation |z - 3| = Re(z). Then the imaginary part of z₁ + z₂ is equal to ___________.',
    key: '6',
  },
  {
    num: 116,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'mcq',
    question: 'The equation arg((z - 1)/(z + 1)) = π/4 represents a circle with:',
    options: [
      'centre at (0, -1) and radius √2',
      'centre at (0, 1) and radius √2',
      'centre (0, 0) and radius √2',
      'centre at (0, 1) and radius 2',
    ],
    key: 'B',
  },
  {
    num: 117,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let ℂ be the set of all complex numbers. Let S₁ = {z ∈ ℂ | |z - 3 - 2i|² = 8}, S₂ = {z ∈ ℂ | Re(z) ≥ 5} and S₃ = {z ∈ ℂ | |z - z̄| ≥ 8}. Then the number of elements in S₁ ∩ S₂ ∩ S₃ is equal to:',
    options: ['1', '0', '2', 'Infinite'],
    key: 'A',
  },
  {
    num: 118,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let ℂ be the set of all complex numbers. Let S₁ = {z ∈ ℂ : |z - 2| ≤ 1} and S₂ = {z ∈ ℂ : z(1 + i) + z̄(1 - i) ≥ 4}. Then, the maximum value of |z - 5/2|² for z ∈ S₁ ∩ S₂ is equal to:',
    options: [
      '(3 + 2√2)/4',
      '(5 + 2√2)/2',
      '(3 + 2√2)/2',
      '(5 + 2√2)/4',
    ],
    key: 'D',
  },
  {
    num: 119,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'The equation of a circle is Re(z²) + 2(Im(z))² + 2Re(z) = 0, where z = x + iy. A line which passes through the center of the given circle and the vertex of the parabola, x² - 6x - y + 13 = 0, has y-intercept equal to ______________.',
    key: '1',
  },
  {
    num: 120,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'mcq',
    question:
      'If the equation a|z|² + ᾱz + αz̄ + d = 0 represents a circle where a, d are real constants then which of the following condition is correct?',
    options: [
      '|α|² - ad ≠ 0',
      '|α|² - ad > 0 and a ∈ ℝ - {0}',
      '|α|² - ad ≥ 0 and a ∈ ℝ',
      'α = 0, a, d ∈ ℝ⁺',
    ],
    key: 'B',
  },
  {
    num: 121,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'numerical',
    question:
      'Let z₁, z₂ be the roots of the equation z² + az + 12 = 0 and z₁, z₂ form an equilateral triangle with origin. Then, the value of |a| is:',
    key: '6',
  },
  {
    num: 122,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '17 Mar · Shift 1',
    type: 'mcq',
    question: 'The area of the triangle with vertices A(z), B(iz) and C(z + iz) is:',
    options: ['1', '(1/2)|z|²', '(1/2)|z + iz|²', '1/2'],
    key: 'B',
  },
  {
    num: 123,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '17 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let S₁, S₂ and S₃ be three sets defined as S₁ = {z ∈ ℂ : |z - 1| ≤ √2}, S₂ = {z ∈ ℂ : Re((1 - i)z) ≥ 1}, S₃ = {z ∈ ℂ : Im(z) ≤ 1}. Then the set S₁ ∩ S₂ ∩ S₃:',
    options: [
      'has exactly three elements',
      'is a singleton',
      'has infinitely many elements',
      'has exactly two elements',
    ],
    key: 'C',
  },
  {
    num: 124,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'numerical',
    question:
      'Let z be those complex numbers which satisfy |z + 5| ≤ 4 and z(1 + i) + z̄(1 - i) ≥ -10, i = √(-1). If the maximum value of |z + 1|² is α + β√2, then the value of (α + β) is ____________.',
    key: '48',
  },
  {
    num: 125,
    topic: 'Geometry in Argand Plane',
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let the lines (2 - i)z = (2 + i)z̄ and (2 + i)z + (i - 2)z̄ - 4i = 0, (here i² = -1) be normal to a circle C. If the line iz + z̄ + 1 + i = 0 is tangent to this circle C, then its radius is:',
    options: ['3/(2√2)', '3√2', '1/(2√2)', '3/√2'],
    key: 'A',
  },
  {
    num: 126,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'mcq',
    question:
      'The region represented by {z = x + iy ∈ ℂ : |z| - Re(z) ≤ 1} is also given by the inequality : {z = x + iy ∈ ℂ : |z| - Re(z) ≤ 1}',
    options: ['y² ≤ 2(x + 1/2)', 'y² ≤ x + 1/2', 'y² ≥ 2(x + 1)', 'y² ≥ x + 1'],
    key: 'A',
  },
  {
    num: 127,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '6 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let z = x + iy be a non-zero complex number such that z² = i|z|², where i = √(-1), then z lies on the:',
    options: ['line, y = -x', 'real axis', 'line, y = x', 'imaginary axis'],
    key: 'C',
  },
  {
    num: 128,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '5 Sep · Shift 1',
    type: 'mcq',
    question:
      'If the four complex numbers z, z̄, z̄ - 2Re(z̄) and z - 2Re(z) represent the vertices of a square of side 4 units in the Argand plane, then |z| is equal to:',
    options: ['4√2', '4', '2', '2√2'],
    key: 'D',
  },
  {
    num: 129,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '4 Sep · Shift 1',
    type: 'mcq',
    question:
      'Let u = (2z + i)/(z - ki), z = x + iy and k > 0. If the curve represented by Re(u) + Im(u) = 1 intersects the y-axis at the points P and Q where PQ = 5, then the value of k is:',
    options: ['2', '4', '1/2', '3/2'],
    key: 'A',
  },
  {
    num: 130,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '3 Sep · Shift 2',
    type: 'mcq',
    question:
      'If z₁, z₂ are complex numbers such that Re(z₁) = |z₁ - 1|, Re(z₂) = |z₂ - 1|, and arg(z₁ - z₂) = π/6, then Im(z₁ + z₂) is equal to:',
    options: ['√3/2', '1/√3', '2/√3', '2√3'],
    key: 'D',
  },
  {
    num: 131,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question:
      'If z be a complex number satisfying |Re(z)| + |Im(z)| = 4, then |z| cannot be:',
    options: ['√10', '√7', '√(17/2)', '√8'],
    key: 'B',
  },
  {
    num: 132,
    topic: 'Geometry in Argand Plane',
    year: '2020',
    shift: '7 Jan · Shift 1',
    type: 'mcq',
    question:
      'If Re((z - 1)/(2z + i)) = 1, where z = x + iy, then the point (x, y) lies on a:',
    options: [
      'straight line whose slope is 3/2',
      'straight line whose slope is -2/3',
      'circle whose diameter is √5/2',
      'circle whose centre is at (-1/2, -3/2)',
    ],
    key: 'C',
  },

  // =====================================================================
  // 5. Modulus and Argument (27 PYQs: Q133 - Q159)
  // =====================================================================
  {
    num: 133,
    topic: 'Modulus and Argument',
    year: '2025',
    shift: '7 Apr · Shift 1',
    type: 'mcq',
    question:
      'Among the statements\n(S1) : The set {z ∈ ℂ - {-i} : |z| = 1 and (z - i)/(z + i) is purely real} contains exactly two elements, and\n(S2) : The set {z ∈ ℂ - {-1} : |z| = 1 and (z - 1)/(z + 1) is purely imaginary} contains infinitely many elements.',
    options: [
      'both are incorrect',
      'both are correct',
      'only (S2) is correct',
      'only (S1) is correct',
    ],
    key: 'C',
  },
  {
    num: 134,
    topic: 'Modulus and Argument',
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let O be the origin, the point A be z₁ = √3 + 2√2i, the point B (z₂) be such that √3|z₂| = |z₁| and arg(z₂) = arg(z₁) + π/6. Then:',
    options: [
      'area of triangle ABO is 11/4',
      'area of triangle ABO is 11/√3',
      'ABO is a scalene triangle',
      'ABO is an obtuse angled isosceles triangle',
    ],
    key: 'D',
  },
  {
    num: 135,
    topic: 'Modulus and Argument',
    year: '2025',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let z₁, z₂ and z₃ be three complex numbers on the circle |z| = 1 with arg(z₁) = -π/4, arg(z₂) = 0 and arg(z₃) = π/4. If |z₁z̄₂ + z₂z̄₃ + z₃z̄₁|² = α + β√2, α, β ∈ ℤ, then the value of α² + β² is:',
    options: ['41', '29', '24', '31'],
    key: 'B',
  },
  {
    num: 136,
    topic: 'Modulus and Argument',
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let z be a complex number such that |z + 2| = 1 and Im((z + 1)/(z + 2)) = 1/5. Then the value of |Re(z̄ + 2)| is:',
    options: ['(2√6)/5', '24/5', '√6/5', '(1 + √6)/5'],
    key: 'A',
  },
  {
    num: 137,
    topic: 'Modulus and Argument',
    year: '2024',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'If z₁, z₂ are two distinct complex number such that |(z₁ - 2z₂)/(1/2 - z₁z̄₂)| = 2, then:',
    options: [
      'either z₁ lies on a circle of radius 1/2 or z₂ lies on a circle of radius 1.',
      'z₁ lies on a circle of radius 1/2 and z₂ lies on a circle of radius 1.',
      'either z₁ lies on a circle of radius 1 or z₂ lies on a circle of radius 1/2.',
      'both z₁ and z₂ lie on the same circle.',
    ],
    key: 'C',
  },
  {
    num: 138,
    topic: 'Modulus and Argument',
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Consider the following two statements:\nStatement I: For any two non-zero complex numbers z₁, z₂, (|z₁| + |z₂|) |z₁/|z₁| + z₂/|z₂|| ≤ 2(|z₁| + |z₂|), and\nStatement II : If x, y, z are three distinct complex numbers and a, b, c are three positive real numbers such that a/|y - z| = b/|z - x| = c/|x - y|, then a²/(y - z) + b²/(z - x) + c²/(x - y) = 1.\nBetween the above two statements,',
    options: [
      'both Statement I and Statement II are incorrect.',
      'Statement I is correct but Statement II is incorrect.',
      'Statement I is incorrect but Statement II is correct.',
      'both Statement I and Statement II are correct.',
    ],
    key: 'B',
  },
  {
    num: 139,
    topic: 'Modulus and Argument',
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'If z is a complex number such that |z| ≤ 1, then the minimum value of |z + (1/2)(3 + 4i)| is:',
    options: ['2', '5/2', '3/2', '3'],
    key: 'C',
  },
  {
    num: 140,
    topic: 'Modulus and Argument',
    year: '2024',
    shift: '31 Jan · Shift 1',
    type: 'numerical',
    question:
      'If α denotes the number of solutions of |1 - i|ˣ = 2ˣ and β = (|z|/arg(z)), where z = (π/4)(1 + i)⁴ [(1 - √πi)/(√π + i) + (√π - i)/(1 + √πi)], i = √(-1), then the distance of the point (α, β) from the line 4x - 3y = 7 is __________.',
    key: '3',
  },
  {
    num: 141,
    topic: 'Modulus and Argument',
    year: '2024',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let r and θ respectively be the modulus and amplitude of the complex number z = 2 - i(2 tan(5π/8)), then (r, θ) is equal to:',
    options: [
      '(2 sec(11π/8), 11π/8)',
      '(2 sec(3π/8), 3π/8)',
      '(2 sec(5π/8), 3π/8)',
      '(2 sec(3π/8), 5π/8)',
    ],
    key: 'B',
  },
  {
    num: 142,
    topic: 'Modulus and Argument',
    year: '2023',
    shift: '10 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the complex number z = x + iy be such that (2z - 3i)/(2z + i) is purely imaginary. If x + y² = 0, then y⁴ + y² - y is equal to:',
    options: ['4/3', '3/2', '3/4', '2/3'],
    key: 'C',
  },
  {
    num: 143,
    topic: 'Modulus and Argument',
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'If for z = α + iβ, |z + 2| = z + 4(1 + i), then α + β and αβ are the roots of the equation:',
    options: [
      'x² + 2x - 3 = 0',
      'x² + 3x - 4 = 0',
      'x² + x - 12 = 0',
      'x² + 7x + 12 = 0',
    ],
    key: 'D',
  },
  {
    num: 144,
    topic: 'Modulus and Argument',
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'Let a, b be two real numbers such that ab < 0. If the complex number (1 + ai)/(b + i) is of unit modulus and a + ib lies on the circle |z - 1| = |2z|, then a possible value of (1 + [a])/(4b), where [t] is greatest integer function, is:',
    options: ['(1 + √7)/4', '1/2', '0', '-1'],
    key: 'C',
  },
  {
    num: 145,
    topic: 'Modulus and Argument',
    year: '2023',
    shift: '30 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let z = 1 + i and z₁ = (1 + iz̄)/(z̄(1 - z) + 1/z). Then (12/π) arg(z₁) is equal to __________.',
    key: '9',
  },
  {
    num: 146,
    topic: 'Modulus and Argument',
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'mcq',
    question:
      'If z ≠ 0 be a complex number such that |z - 1/z| = 2, then the maximum value of |z| is:',
    options: ['√2', '1', '√2 - 1', '√2 + 1'],
    key: 'D',
  },
  {
    num: 147,
    topic: 'Modulus and Argument',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'mcq',
    question:
      'If z = x + iy satisfies |z| - 2 = 0 and |z - i| - |z + 5i| = 0, then:',
    options: [
      'x + 2y - 4 = 0',
      'x² + y - 4 = 0',
      'x + 2y + 4 = 0',
      'x² - y + 3 = 0',
    ],
    key: 'C',
  },
  {
    num: 148,
    topic: 'Modulus and Argument',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question:
      'For z ∈ ℂ, if the minimum value of (|z - 3√2| + |z - p√2i|) is 5√2, then a value of p is _____________.',
    options: ['3', '7/2', '4', '9/2'],
    key: 'C',
  },
  {
    num: 149,
    topic: 'Modulus and Argument',
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'numerical',
    question:
      'The number of elements in the set {z = a + ib ∈ ℂ : a, b ∈ ℤ and 1 < |z - 3 + 2i| < 4} is __________.',
    key: '40',
  },
  {
    num: 150,
    topic: 'Modulus and Argument',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let A = {z ∈ ℂ : |(z + 1)/(z - 1)| < 1} and B = {z ∈ ℂ : arg((z - 1)/(z + 1)) = 2π/3}. Then A ∩ B is:',
    options: [
      'a portion of a circle centred at (0, -1/√3) that lies in the second and third quadrants only',
      'a portion of a circle centred at (0, -1/√3) that lies in the second quadrant only',
      'an empty',
      'a portion of a circle of radius 2/√3 that lies in the third quadrant only',
    ],
    key: 'B',
  },
  {
    num: 151,
    topic: 'Modulus and Argument',
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let z₁ and z₂ be two complex numbers such that z̄₁ = iz̄₂ and arg(z₁/z̄₂) = π. Then:',
    options: [
      'arg z₂ = π/4',
      'arg z₂ = -3π/4',
      'arg z₁ = π/4',
      'arg z₁ = -3π/4',
    ],
    key: 'C',
  },
  {
    num: 152,
    topic: 'Modulus and Argument',
    year: '2021',
    shift: '20 Jul · Shift 1',
    type: 'mcq',
    question:
      'If z and ω are two complex numbers such that |zω| = 1 and arg(z) - arg(ω) = 3π/2, then arg((1 - 2z̄ω)/(1 + 3z̄ω)) is:\n(Here arg(z) denotes the principal argument of complex number z)',
    options: ['π/4', '-3π/4', '-π/4', '3π/4'],
    key: 'B',
  },
  {
    num: 153,
    topic: 'Modulus and Argument',
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let a complex number be w = 1 - √3i. Let another complex number z be such that |zw| = 1 and arg(z) - arg(w) = π/2. Then the area of the triangle with vertices origin, z and w is equal to:',
    options: ['4', '1/4', '2', '1/2'],
    key: 'D',
  },
  {
    num: 154,
    topic: 'Modulus and Argument',
    year: '2021',
    shift: '16 Mar · Shift 2',
    type: 'mcq',
    question:
      'The least value of |z| where z is complex number which satisfies the inequality exp(((|z| + 3)(|z| - 1))/(||z| + 1|) log_e 2) ≥ log_{√2} |5√7 + 9i|, i = √(-1), is equal to:',
    options: ['8', '3', '2', '√5'],
    key: 'B',
  },
  {
    num: 155,
    topic: 'Modulus and Argument',
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'mcq',
    question:
      'Let a complex number z, |z| ≠ 1, satisfy log_{1/√2}((|z| + 11)/(|z| - 1)²) ≤ 2. Then, the largest value of |z| is equal to ____________.',
    options: ['5', '8', '6', '7'],
    key: 'D',
  },
  {
    num: 156,
    topic: 'Modulus and Argument',
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'numerical',
    question:
      'Let z and ω be two complex numbers such that ω = zz̄ - 2z + 2, |(z + i)/(z - 3i)| = 1 and Re(ω) has minimum value. Then, the minimum value of n ∈ ℕ for which ωⁿ is real, is equal to ______________.',
    key: '4',
  },
  {
    num: 157,
    topic: 'Modulus and Argument',
    year: '2020',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let z be complex number such that |(z - i)/(z + 2i)| = 1 and |z| = 5/2. Then the value of |z + 3i| is:',
    options: ['2√3', '√10', '15/4', '7/2'],
    key: 'D',
  },
  {
    num: 158,
    topic: 'Modulus and Argument',
    year: '2020',
    shift: '8 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the equation, x² + bx + 45 = 0 (b ∈ ℝ) has conjugate complex roots and they satisfy |z + 1| = 2√10, then:',
    options: ['b² - b = 42', 'b² + b = 12', 'b² + b = 72', 'b² - b = 30'],
    key: 'D',
  },
  {
    num: 159,
    topic: 'Modulus and Argument',
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'mcq',
    question:
      'If (3 + i sin θ)/(4 - i cos θ), θ ∈ [0, 2θ], is a real number, then an argument of sin θ + i cos θ is:',
    options: [
      'π - tan⁻¹(3/4)',
      '-tan⁻¹(3/4)',
      'tan⁻¹(4/3)',
      'π - tan⁻¹(4/3)',
    ],
    key: 'D',
  },

  // =====================================================================
  // 6. Polar and Euler Form (2 PYQs: Q160 - Q161)
  // =====================================================================
  {
    num: 160,
    topic: 'Polar and Euler Form',
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question: 'The complex number z = (i - 1)/(cos(π/3) + i sin(π/3)) is equal to:',
    options: [
      'cos(π/12) - i sin(π/12)',
      '√2 (cos(π/12) + i sin(π/12))',
      '√2i (cos(5π/12) - i sin(5π/12))',
      '√2 (cos(5π/12) + i sin(5π/12))',
    ],
    key: 'D',
  },
  {
    num: 161,
    topic: 'Polar and Euler Form',
    year: '2020',
    shift: '2 Sep · Shift 1',
    type: 'mcq',
    question:
      'The value of ((1 + sin(2π/9) + i cos(2π/9)) / (1 + sin(2π/9) - i cos(2π/9)))³ is:',
    options: [
      '(1/2)(√3 - i)',
      '-(1/2)(√3 - i)',
      '-(1/2)(1 - i√3)',
      '(1/2)(1 - i√3)',
    ],
    key: 'B',
  },
];

export const COMPLEX_NUMBERS_PYQS: Question[] = RAW_COMPLEX_NUMBERS_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `cn_pyq_${padded}`,
    seedId: `math_cn_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Complex Numbers',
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
