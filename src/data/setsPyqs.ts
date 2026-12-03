import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawSetsMcq {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'mcq';
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter;
  image?: string;
  imageName?: string;
}

interface RawSetsNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  image?: string;
  imageName?: string;
}

type RawSetsQuestion = RawSetsMcq | RawSetsNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_SETS_PYQS: RawSetsQuestion[] = [
  // =====================================================================
  // 1. Set Operations (18 PYQs: Q1 - Q18)
  // =====================================================================
  {
    num: 1,
    topic: 'Set Operations',
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let S be the set of the first 11 natural numbers. Then the number of elements in A = {B ⊆ S : n(B) ≥ 2 and the product of all elements of B is even} is ____.',
    key: '1979',
  },
  {
    num: 2,
    topic: 'Set Operations',
    year: '2025',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A = {x ∈ (0, π) − {π/2} : log_(2/π)|sin x| + log_(2/π)|cos x| = 2} and B = {x ≥ 0 : √x(√x − 4) − 3|√x − 2| + 6 = 0}. Then n(A ∪ B) is equal to:',
    options: ['4', '8', '6', '2'],
    key: 'B',
  },
  {
    num: 3,
    topic: 'Set Operations',
    year: '2025',
    shift: '24 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let S = {p₁, p₂, …, p₁₀} be the set of first ten prime numbers. Let A = S ∪ P, where P is the set of all possible products of distinct elements of S. Then the number of all ordered pairs (x, y), x ∈ S, y ∈ A, such that x divides y, is ________.',
    key: '5120',
  },
  {
    num: 4,
    topic: 'Set Operations',
    year: '2023',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let A = {x ∈ R : [x + 3] + [x + 4] ≤ 3}, B = {x ∈ R : 3ˣ (Σ_{r=1}^{∞} 3/10ʳ)^(x−3) < 3^(−3x)}, where [t] denotes greatest integer function. Then,',
    options: ['B ⊂ A, A ≠ B', 'A ⊂ B, A ≠ B', 'A = B', 'A ∩ B = ϕ'],
    key: 'C',
  },
  {
    num: 5,
    topic: 'Set Operations',
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let S = {(x, y) ∈ N × N : 9(x − 3)² + 16(y − 4)² ≤ 144} and T = {(x, y) ∈ R × R : (x − 7)² + (y − 4)² ≤ 36}. Then n(S ∩ T) is equal to __________.',
    key: '27',
  },
  {
    num: 6,
    topic: 'Set Operations',
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let S = {4, 6, 9} and T = {9, 10, 11, …, 1000}. If A = {a₁ + a₂ + … + aₖ : k ∈ N, a₁, a₂, a₃, …, aₖ ∈ S}, then the sum of all the elements in the set T − A is equal to __________.',
    key: '11',
  },
  {
    num: 7,
    topic: 'Set Operations',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let S = {x ∈ [−6, 3] − {−2, 2} : (|x + 3| − 1)/(|x| − 2) ≥ 0} and T = {x ∈ Z : x² − 7|x| + 9 ≤ 0}. Then the number of elements in S ∩ T is:',
    options: ['7', '5', '4', '3'],
    key: 'D',
  },
  {
    num: 8,
    topic: 'Set Operations',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let A = {1, 2, 3, 4, 5, 6, 7}. Define B = {T ⊆ A : either 1 ∉ T or 2 ∈ T} and C = {T ⊆ A : the sum of all the elements of T is a prime number}. Then the number of elements in the set B ∪ C is ________________.',
    key: '107',
  },
  {
    num: 9,
    topic: 'Set Operations',
    year: '2022',
    shift: '30 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let S₁ = {x ∈ R − {1, 2} : (x + 2)(x² + 3x + 5)/(−2 + 3x − x²) ≥ 0} and S₂ = {x ∈ R : 3²ˣ − 3ˣ⁺¹ − 3ˣ⁺² + 27 ≤ 0}. Then, S₁ ∪ S₂ is equal to:',
    options: [
      '(−∞, −2] ∪ (1, 2)',
      '(−∞, −2] ∪ [1, 2]',
      '(−2, 1] ∪ [2, ∞)',
      '(−∞, 2]',
    ],
    key: 'B',
  },
  {
    num: 10,
    topic: 'Set Operations',
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let A = {1, a₁, a₂, …, a₁₈, 77} be a set of integers with 1 < a₁ < a₂ < … < a₁₈ < 77. Let the set A + A = {x + y : x, y ∈ A} contain exactly 39 elements. Then, the value of a₁ + a₂ + … + a₁₈ is equal to ____________.',
    key: '702',
  },
  {
    num: 11,
    topic: 'Set Operations',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let A = {n ∈ N : H.C.F. (n, 45) = 1} and let B = {2k : k ∈ {1, 2, …, 100}}. Then the sum of all the elements of A ∩ B is ____________.',
    key: '5264',
  },
  {
    num: 12,
    topic: 'Set Operations',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'numerical',
    question:
      'If A = {x ∈ R : |x − 2| > 1}, B = {x ∈ R : √(x² − 3) > 1}, C = {x ∈ R : |x − 4| ≥ 2} and Z is the set of all integers, then the number of subsets of the set (A ∩ B ∩ C)ᶜ ∩ Z is ________________.',
    key: '256',
  },
  {
    num: 13,
    topic: 'Set Operations',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let A = {n ∈ N | n² ≤ n + 10,000}, B = {3k + 1 | k ∈ N} and C = {2k | k ∈ N}, then the sum of all the elements of the set A ∩ (B − C) is equal to ____________.',
    key: '832',
  },
  {
    num: 14,
    topic: 'Set Operations',
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'numerical',
    question:
      'Let A = {n ∈ N : n is a 3-digit number}, B = {9k + 2 : k ∈ N} and C = {9k + l : k ∈ N} for some l (0 < l < 9). If the sum of all the elements of the set A ∩ (B ∪ C) is 274 × 400, then l is equal to ________.',
    key: '5',
  },
  {
    num: 15,
    topic: 'Set Operations',
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'mcq',
    question:
      "Let ⋃_{i=1}^{50} Xᵢ = ⋃_{i=1}^{n} Yᵢ = T, where each Xᵢ contains 10 elements and each Yᵢ contains 5 elements. If each element of the set T is an element of exactly 20 of sets Xᵢ's and exactly 6 of sets Yᵢ's, then n is equal to:",
    options: ['30', '50', '15', '45'],
    key: 'A',
  },
  {
    num: 16,
    topic: 'Set Operations',
    year: '2020',
    shift: '3 Sep · Shift 1',
    type: 'mcq',
    question:
      'Consider the two sets: A = {m ∈ R : both the roots of x² − (m + 1)x + m + 4 = 0 are real} and B = [−3, 5). Which of the following is not true?',
    options: [
      'A ∩ B = {−3}',
      'B − A = (−3, 5)',
      'A ∪ B = R',
      'A − B = (−∞, −3) ∪ (5, ∞)',
    ],
    key: 'D',
  },
  {
    num: 17,
    topic: 'Set Operations',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question: 'If A = {x ∈ R : |x| < 2} and B = {x ∈ R : |x − 2| ≥ 3}; then:',
    options: [
      'A − B = [−1, 2)',
      'A ∪ B = R − (2, 5)',
      'A ∩ B = (−2, −1)',
      'B − A = R − (−2, 5)',
    ],
    key: 'D',
  },
  {
    num: 18,
    topic: 'Set Operations',
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let X = {n ∈ N : 1 ≤ n ≤ 50}. If A = {n ∈ X : n is a multiple of 2} and B = {n ∈ X : n is a multiple of 7}, then the number of elements in the smallest subset of X containing both A and B is ________.',
    key: '29',
  },

  // =====================================================================
  // 2. Subsets and Power Set (5 PYQs: Q19 - Q23)
  // =====================================================================
  {
    num: 19,
    topic: 'Subsets and Power Set',
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A and B be two finite sets with m and n elements respectively. The total number of subsets of the set A is 56 more than the total number of subsets of B. Then the distance of the point P(m, n) from the point Q(−2, −3) is:',
    options: ['8', '10', '4', '6'],
    key: 'B',
  },
  {
    num: 20,
    topic: 'Subsets and Power Set',
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the number of elements in sets A and B be five and two respectively. Then the number of subsets of A × B each having at least 3 and at most 6 elements is:',
    options: ['782', '772', '752', '792'],
    key: 'D',
  },
  {
    num: 21,
    topic: 'Subsets and Power Set',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let A = {1, 2, 3, 4, 5, 6, 7} and B = {3, 6, 7, 9}. Then the number of elements in the set {C ⊆ A : C ∩ B ≠ ϕ} is ___________.',
    key: '112',
  },
  {
    num: 22,
    topic: 'Subsets and Power Set',
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'numerical',
    question:
      'Let S = {1, 2, 3, 4, 5, 6, 9}. Then the number of elements in the set T = {A ⊆ S : A ≠ ϕ and the sum of all the elements of A is not a multiple of 3} is _______________.',
    key: '80',
  },
  {
    num: 23,
    topic: 'Subsets and Power Set',
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'numerical',
    question:
      'Set A has m elements and set B has n elements. If the total number of subsets of A is 112 more than the total number of subsets of B, then the value of m·n is ______.',
    key: '28',
  },

  // =====================================================================
  // 3. Types of Sets (3 PYQs: Q24 - Q26)
  // =====================================================================
  {
    num: 24,
    topic: 'Types of Sets',
    year: '2025',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let A = {1, 2, 3, …, 10} and B = {m/n : m, n ∈ A, m < n and gcd(m, n) = 1}. Then n(B) is equal to:',
    options: ['29', '31', '37', '36'],
    key: 'B',
  },
  {
    num: 25,
    topic: 'Types of Sets',
    year: '2023',
    shift: '10 Apr · Shift 1',
    type: 'numerical',
    question:
      'The number of elements in the set {n ∈ Z : |n² − 10n + 19| < 6} is _________.',
    key: '6',
  },
  {
    num: 26,
    topic: 'Types of Sets',
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let A = {x ∈ R : |x + 1| < 2} and B = {x ∈ R : |x − 1| ≥ 2}. Then which one of the following statements is NOT true?',
    options: [
      'A − B = (−1, 1)',
      'B − A = R − (−3, 1)',
      'A ∩ B = (−3, −1]',
      'A ∪ B = R − [1, 3)',
    ],
    key: 'B',
  },

  // =====================================================================
  // 4. Venn Diagrams (13 PYQs: Q27 - Q39)
  // =====================================================================
  {
    num: 27,
    topic: 'Venn Diagrams',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question: 'Let A = {x : |x² − 10| ≤ 6} and B = {x : |x − 2| > 1}. Then',
    options: [
      'A ∪ B = (−∞, 1] ∪ (2, ∞)',
      'B − A = (−∞, −4) ∪ (−2, 1) ∪ (4, ∞)',
      'A − B = [2, 3)',
      'A ∩ B = [−4, −2] ∪ [3, 4]',
    ],
    key: 'B',
  },
  {
    num: 28,
    topic: 'Venn Diagrams',
    year: '2025',
    shift: '7 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let A = {(α, β) ∈ R × R : |α − 1| ≤ 4 and |β − 5| ≤ 6} and B = {(α, β) ∈ R × R : 16(α − 2)² + 9(β − 6)² ≤ 144}. Then',
    options: [
      'A ⊂ B',
      'B ⊂ A',
      'neither A ⊂ B nor B ⊂ A',
      'A ∪ B = {(x, y) : −4 ≤ x ≤ 4, −1 ≤ y ≤ 11}',
    ],
    key: 'B',
  },
  {
    num: 29,
    topic: 'Venn Diagrams',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A = {(x, y) ∈ R × R : |x + y| ≥ 3} and B = {(x, y) ∈ R × R : |x| + |y| ≤ 3}. If C = {(x, y) ∈ A ∩ B : x = 0 or y = 0}, then Σ_{(x,y)∈C} |x + y| is:',
    options: ['18', '24', '15', '12'],
    key: 'D',
  },
  {
    num: 30,
    topic: 'Venn Diagrams',
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let A = {n ∈ [100, 700] ∩ N : n is neither a multiple of 3 nor a multiple of 4}. Then the number of elements in A is',
    options: ['300', '310', '290', '280'],
    key: 'A',
  },
  {
    num: 31,
    topic: 'Venn Diagrams',
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'In a survey of 220 students of a higher secondary school, it was found that at least 125 and at most 130 students studied Mathematics; at least 85 and at most 95 studied Physics; at least 75 and at most 90 studied Chemistry; 30 studied both Physics and Chemistry; 50 studied both Chemistry and Mathematics; 40 studied both Mathematics and Physics and 10 studied none of these subjects. Let m and n respectively be the least and the most number of students who studied all the three subjects. Then m + n is equal to ___________.',
    key: '45',
  },
  {
    num: 32,
    topic: 'Venn Diagrams',
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'numerical',
    question:
      'A group of 40 students appeared in an examination of 3 subjects - Mathematics, Physics and Chemistry. It was found that all students passed in atleast one of the subjects, 20 students passed in Mathematics, 25 students passed in Physics, 16 students passed in Chemistry, atmost 11 students passed in both Mathematics and Physics, atmost 15 students passed in both Physics and Chemistry, atmost 15 students passed in both Mathematics and Chemistry. The maximum number of students passed in all the three subjects is _________.',
    key: '10',
  },
  {
    num: 33,
    topic: 'Venn Diagrams',
    year: '2023',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      "An organization awarded 48 medals in event 'A', 25 in event 'B' and 18 in event 'C'. If these medals went to total 60 men and only five men got medals in all the three events, then, how many received medals in exactly two of three events?",
    options: ['10', '15', '21', '9'],
    key: 'C',
  },
  {
    num: 34,
    topic: 'Venn Diagrams',
    year: '2023',
    shift: '1 Feb · Shift 1',
    type: 'numerical',
    question:
      'The number of 3-digit numbers, that are divisible by either 2 or 3 but not divisible by 7, is ____________.',
    key: '514',
  },
  {
    num: 35,
    topic: 'Venn Diagrams',
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'The number of 3 digit numbers, that are divisible by either 3 or 4 but not divisible by 48, is:',
    options: ['400', '472', '507', '432'],
    key: 'D',
  },
  {
    num: 36,
    topic: 'Venn Diagrams',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'mcq',
    question:
      'Out of all the patients in a hospital 89% are found to be suffering from heart ailment and 98% are suffering from lungs infection. If K% of them are suffering from both ailments, then K can not belong to the set:',
    options: [
      '{80, 83, 86, 89}',
      '{84, 86, 88, 90}',
      '{79, 81, 83, 85}',
      '{84, 87, 90, 93}',
    ],
    key: 'C',
  },
  {
    num: 37,
    topic: 'Venn Diagrams',
    year: '2021',
    shift: '17 Mar · Shift 1',
    type: 'mcq',
    question:
      'Three Venn diagrams labelled P, Q and R are shown above.\nIn a school, there are three types of games to be played. Some of the students play two types of games, but none play all the three games. Which Venn diagrams can justify the above statement?',
    options: ['Q and R', 'None of these', 'P and R', 'P and Q'],
    key: 'B',
    image: '/assets/aistudio/Q37_question_image_8aa72194.png',
    imageName: 'Venn diagrams P, Q, and R',
  },
  {
    num: 38,
    topic: 'Venn Diagrams',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'numerical',
    question:
      'The total number of 4-digit numbers whose greatest common divisor with 18 is 3, is _________.',
    key: '1000',
  },
  {
    num: 39,
    topic: 'Venn Diagrams',
    year: '2020',
    shift: '4 Sep · Shift 1',
    type: 'mcq',
    question:
      'A survey shows that 63% of the people in a city read newspaper A whereas 76% read newspaper B. If x% of the people read both the newspapers, then a possible value of x can be:',
    options: ['37', '65', '29', '55'],
    key: 'D',
  },
];

export const SETS_PYQS: Question[] = RAW_SETS_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `sets_pyq_${padded}`,
    seedId: `math_sets_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Sets, Relations and Functions',
    question: item.question,
    year: item.year,
    shift: item.shift,
    ...(item.image ? { image: item.image } : {}),
    ...(item.imageName ? { imageName: item.imageName } : {}),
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
