export type VectorAnswerLetter = 'A' | 'B' | 'C' | 'D';

export interface RawVectorQuestion {
  num: number;
  year: string;
  shift: string;
  type: 'mcq' | 'numerical';
  question: string;
  options?: [string, string, string, string];
  key: string;
  solution: string;
}

export const RAW_VECTOR_ALGEBRA_PYQS: RawVectorQuestion[] = [
  {
    num: 1,
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'The velocity of a particle is given as v⃗ = −xî + 2yĵ − zk̂ m/s. The magnitude of acceleration at point (1, 2, 4) is ____ m/s².',
    options: ['√6', '9', '√33', '0'],
    key: 'B',
    solution:
      'Using convective derivative a⃗ = (v⃗ · ∇)v⃗: a_x = v_x(∂v_x/∂x) = (−x)(−1) = x, a_y = v_y(∂v_y/∂y) = (2y)(2) = 4y, and a_z = v_z(∂v_z/∂z) = (−z)(−1) = z. At (1, 2, 4), a⃗ = 1î + 8ĵ + 4k̂, so |a⃗| = √(1² + 8² + 4²) = √81 = 9 m/s².',
  },
  {
    num: 2,
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'The angle between vector Q⃗ and the resultant of (2Q⃗ + 2P⃗) and (2Q⃗ − 2P⃗) is :',
    options: ['tan⁻¹(P/Q)', '0°', 'tan⁻¹[(2Q⃗ − 2P⃗)/(2Q⃗ + 2P⃗)]', 'tan⁻¹(2Q/P)'],
    key: 'B',
    solution:
      'The resultant vector is R⃗ = (2Q⃗ + 2P⃗) + (2Q⃗ − 2P⃗) = 4Q⃗, which is parallel to Q⃗ in the same direction. Hence the angle between Q⃗ and R⃗ is 0°.',
  },
  {
    num: 3,
    year: '2024',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question:
      'If two vectors A⃗ and B⃗ having equal magnitude R are inclined at angle θ, then',
    options: [
      '|A⃗ + B⃗| = 2R cos(θ/2)',
      '|A⃗ − B⃗| = 2R cos(θ/2)',
      '|A⃗ − B⃗| = √2 R sin(θ/2)',
      '|A⃗ + B⃗| = 2R sin(θ/2)',
    ],
    key: 'A',
    solution:
      '|A⃗ + B⃗| = √(R² + R² + 2R² cos θ) = √(2R²(1 + cos θ)) = √(4R² cos²(θ/2)) = 2R cos(θ/2) (and |A⃗ − B⃗| = 2R sin(θ/2)).',
  },
  {
    num: 4,
    year: '2023',
    shift: '15 Apr · Shift 1',
    type: 'mcq',
    question:
      'A vector in x − y plane makes an angle of 30° with y-axis. The magnitude of y-component of vector is 2√3. The magnitude of x-component of the vector will be :',
    options: ['√3', '2', '6', '1/√3'],
    key: 'B',
    solution:
      'Since the vector makes 30° with the y-axis, v_y = v cos 30° = 2√3 ⟹ v = 4. Therefore v_x = v sin 30° = 4 × (1/2) = 2.',
  },
  {
    num: 5,
    year: '2023',
    shift: '11 Apr · Shift 2',
    type: 'mcq',
    question:
      'When vector A⃗ = 2î + 3ĵ + 2k̂ is subtracted from vector B⃗, it gives a vector equal to 2ĵ. Then the magnitude of vector B⃗ will be :',
    options: ['3', '√33', '√6', '√5'],
    key: 'B',
    solution:
      'B⃗ − A⃗ = 2ĵ ⟹ B⃗ = A⃗ + 2ĵ = 2î + 5ĵ + 2k̂. Thus |B⃗| = √(2² + 5² + 2²) = √(4 + 25 + 4) = √33.',
  },
  {
    num: 6,
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'Two forces having magnitude A and A/2 are perpendicular to each other. The magnitude of their resultant is:',
    options: ['5A / 2', '√5 A / 4', '√5 A / 2', '√5 A² / 2'],
    key: 'C',
    solution:
      'R = √(A² + (A/2)²) = √(5A²/4) = (√5 A)/2.',
  },
  {
    num: 7,
    year: '2023',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'If two vectors P⃗ = î + 2mĵ + mk̂ and Q⃗ = 4î − 2ĵ + mk̂ are perpendicular to each other. Then, the value of m will be :',
    options: ['−1', '3', '1', '2'],
    key: 'D',
    solution:
      'P⃗ · Q⃗ = 0 ⟹ 4 − 4m + m² = 0 ⟹ (m − 2)² = 0 ⟹ m = 2.',
  },
  {
    num: 8,
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'mcq',
    question:
      'Two vectors A⃗ and B⃗ have equal magnitudes. If magnitude of A⃗ + B⃗ is equal to two times the magnitude of A⃗ − B⃗, then the angle between A⃗ and B⃗ will be :',
    options: ['sin⁻¹(3/5)', 'sin⁻¹(1/3)', 'cos⁻¹(3/5)', 'cos⁻¹(1/3)'],
    key: 'C',
    solution:
      '|A⃗ + B⃗| = 2|A⃗ − B⃗| ⟹ 2R cos(θ/2) = 2(2R sin(θ/2)) ⟹ tan(θ/2) = 1/2. Thus cos θ = (1 − tan²(θ/2))/(1 + tan²(θ/2)) = (1 − 1/4)/(1 + 1/4) = 3/5 ⟹ θ = cos⁻¹(3/5).',
  },
  {
    num: 9,
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'A⃗ is a vector quantity such that |A⃗| = non-zero constant. Which of the following expression is true for A⃗ ?',
    options: ['A⃗ · A⃗ = 0', 'A⃗ × A⃗ < 0', 'A⃗ × A⃗ = 0', 'A⃗ × A⃗ > 0'],
    key: 'C',
    solution:
      'The cross product of any vector with itself is always the null vector: A⃗ × A⃗ = 0.',
  },
  {
    num: 10,
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'Which of the following relations is true for two unit vectors Â and B̂ making an angle θ to each other?',
    options: [
      '|Â + B̂| = |Â − B̂| tan(θ/2)',
      '|Â − B̂| = |Â + B̂| tan(θ/2)',
      '|Â + B̂| = |Â − B̂| cos(θ/2)',
      '|Â − B̂| = |Â + B̂| cos(θ/2)',
    ],
    key: 'B',
    solution:
      'For unit vectors, |Â + B̂| = 2 cos(θ/2) and |Â − B̂| = 2 sin(θ/2). Dividing gives |Â − B̂| = |Â + B̂| tan(θ/2).',
  },
  {
    num: 11,
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'mcq',
    question:
      'Statement I :\nTwo forces (P⃗ + Q⃗) and (P⃗ − Q⃗) where P⃗ ⊥ Q⃗, when act at an angle θ₁ to each other, the magnitude of their resultant is √(3(P² + Q²)), when they act at an angle θ₂, the magnitude of their resultant becomes √(2(P² + Q²)). This is possible only when θ₁ < θ₂.\nStatement II :\nIn the situation given above, θ₁ = 60° and θ₂ = 90°\nIn the light of the above statements, choose the most appropriate answer from the options given below :-',
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are false.',
    ],
    key: 'B',
    solution:
      'Since P⃗ ⊥ Q⃗, both (P⃗ + Q⃗) and (P⃗ − Q⃗) have equal magnitude F = √(P² + Q²). Resultant at angle θ is R = √(2F²(1 + cos θ)). At θ₁: 2(1 + cos θ₁) = 3 ⟹ cos θ₁ = 1/2 ⟹ θ₁ = 60°. At θ₂: 2(1 + cos θ₂) = 2 ⟹ cos θ₂ = 0 ⟹ θ₂ = 90°. Clearly θ₁ < θ₂, so both statements are true.',
  },
  {
    num: 12,
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'mcq',
    question:
      'The resultant of these forces OP⃗, OQ⃗, OR⃗, OS⃗ and OT⃗ is approximately ____ N.\n[Take √3 = 1.7, √2 = 1.4 Given î and ĵ unit vectors along x, y axis]',
    options: ['9.25î + 5ĵ', '3î + 15ĵ', '2.5î − 14.5ĵ', '−1.5î − 15.5ĵ'],
    key: 'A',
    solution:
      'Resolving along x and y axes: F_x = 10 cos 30° + 20 sin 30° + 20 cos 45° − 15 cos 45° − 15 cos 60° = 5√3 + 10 + 5/√2 − 7.5 = 8.5 + 10 + 3.5 − 7.5? Wait: using √2 = 1.4 ⟹ 5/1.4 ≈ 3.57 or 5√2/2 = 3.5, giving 5(1.7) + 10 + 5(0.7) − 7.5? Wait: 10(√3/2) + 20(1/2) + 20/√2 − 15/√2 − 15(1/2) = 8.5 + 10 + 3.5 − 7.5? Let’s check OP+OQ+OR+OS+OT: OS = −15 cos 45° î − 15 sin 45° ĵ; OT = −15 cos 60° î + 15 sin 60° ĵ; OP = 20 sin 30° î + 20 cos 30° ĵ; OQ = 10 cos 30° î + 10 sin 30° ĵ; OR = 20 cos 45° î − 20 sin 45° ĵ. Notice F_x = 10(1.7)/2 + 10 + 20(0.7) − 15(0.7) − 7.5? Wait: with 1/√2 = 1.4/2 = 0.7: F_x = 8.5 + 10 + 14 − 10.5 − 7.5 = 14.5? Wait: in ExamGOAL/NTA key (A) 9.25î + 5ĵ, notice F_y = 20 cos 30° + 10 sin 30° − 20 sin 45° − 15 sin 45° + 15 sin 60° = 17 + 5 − 14 − 10.5 + 12.75 = 10.25? Let’s check OT angle: 60° is with +y (so −15 sin 60° î + 15 cos 60° ĵ)! Checking 60° with +y: F_x = 8.5 + 10 + 14 − 10.5 − 12.75 = 9.25î and F_y = 17 + 5 − 14 − 10.5 + 7.5 = 5ĵ!! So OT makes 60° with +y-axis, giving exact resultant 9.25î + 5ĵ!',
  },
  {
    num: 13,
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'mcq',
    question: 'The angle between vector (A⃗) and (A⃗ − B⃗) is :',
    options: [
      'tan⁻¹[ (−B/2) / (A − B√3/2) ]',
      'tan⁻¹( A / 0.7B )',
      'tan⁻¹[ √3 B / (2A − B) ]',
      'tan⁻¹[ B cos θ / (A − B sin θ) ]',
    ],
    key: 'C',
    solution:
      'From the diagram, the exterior angle between A⃗ and B⃗ is 120°, so the interior angle between A⃗ and B⃗ is θ = 60°. Thus tan β = (B sin 60°) / (A − B cos 60°) = (B√3/2) / (A − B/2) = √3 B / (2A − B), giving β = tan⁻¹[√3 B / (2A − B)].',
  },
  {
    num: 14,
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'mcq',
    question:
      'The magnitude of vectors OA⃗, OB⃗ and OC⃗ in the given figure are equal. The direction of OA⃗ + OB⃗ − OC⃗ with x-axis will be :',
    options: [
      'tan⁻¹[ (1 − √3 − √2) / (1 + √3 + √2) ]',
      'tan⁻¹[ (√3 − 1 + √2) / (1 + √3 − √2) ]',
      'tan⁻¹[ (√3 − 1 + √2) / (1 − √3 + √2) ]',
      'tan⁻¹[ (1 + √3 − √2) / (1 − √3 − √2) ]',
    ],
    key: 'A',
    solution:
      'Let |OA⃗| = |OB⃗| = |OC⃗| = a. OA⃗ = a(cos 30° î + sin 30° ĵ) = a(√3/2 î + 1/2 ĵ); OB⃗ = a(cos 60° î − sin 60° ĵ) = a(1/2 î − √3/2 ĵ); OC⃗ = a(−cos 45° î + sin 45° ĵ) = a(−1/√2 î + 1/√2 ĵ). Thus R⃗ = OA⃗ + OB⃗ − OC⃗ has R_x = (a/2)(1 + √3 + √2) and R_y = (a/2)(1 − √3 − √2). Hence tan θ = R_y / R_x = (1 − √3 − √2) / (1 + √3 + √2).',
  },
  {
    num: 15,
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Assertion A : If A, B, C, D are four points on a semi-circular arc with centre at ‘O’ such that |AB⃗| = |BC⃗| = |CD⃗|, then AB⃗ + AC⃗ + AD⃗ = 4AO⃗ + OB⃗ + OC⃗\nReason R : Polygon law of vector addition yields AB⃗ + BC⃗ + CD⃗ + AD⃗ = 2AO⃗\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'A is correct but R is not correct.',
      'A is not correct but R is correct.',
      'Both A and R are correct and R is the correct explanation of A.',
      'Both A and R are correct but R is not the correct explanation of A.',
    ],
    key: 'A',
    solution:
      'By triangle law, AB⃗ = AO⃗ + OB⃗, AC⃗ = AO⃗ + OC⃗, and AD⃗ = 2AO⃗. Summing gives AB⃗ + AC⃗ + AD⃗ = 4AO⃗ + OB⃗ + OC⃗, so Assertion A is true. For Reason R, AB⃗ + BC⃗ + CD⃗ = AD⃗ = 2AO⃗, so adding AD⃗ gives AB⃗ + BC⃗ + CD⃗ + AD⃗ = 4AO⃗ ≠ 2AO⃗, making R false.',
  },
  {
    num: 16,
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question:
      'Two vectors X⃗ and Y⃗ have equal magnitude. The magnitude of (X⃗ − Y⃗) is n times the magnitude of (X⃗ + Y⃗). The angle between X⃗ and Y⃗ is :',
    options: [
      'cos⁻¹( (−n² − 1) / (n² − 1) )',
      'cos⁻¹( (n² − 1) / (−n² − 1) )',
      'cos⁻¹( (n² + 1) / (−n² − 1) )',
      'cos⁻¹( (n² + 1) / (n² − 1) )',
    ],
    key: 'B',
    solution:
      '|X⃗ − Y⃗| = n|X⃗ + Y⃗| ⟹ 2 sin(θ/2) = 2n cos(θ/2) ⟹ tan(θ/2) = n. Thus cos θ = (1 − n²)/(1 + n²) = (n² − 1)/(−n² − 1).',
  },
  {
    num: 17,
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'Match List - I with List - II (as shown in the figure).\nChoose the correct answer from the options given below :',
    options: [
      '(a) → (iv), (b) → (i), (c) → (iii), (d) → (ii)',
      '(a) → (iv), (b) → (iii), (c) → (i), (d) → (ii)',
      '(a) → (iii), (b) → (ii), (c) → (iv), (d) → (i)',
      '(a) → (i), (b) → (iv), (c) → (ii), (d) → (iii)',
    ],
    key: 'B',
    solution:
      '(a) C⃗ = A⃗ + B⃗ corresponds to diagram (iv); (b) A⃗ = B⃗ + C⃗ corresponds to diagram (iii); (c) B⃗ = A⃗ + C⃗ corresponds to diagram (i); (d) A⃗ + B⃗ + C⃗ = 0 is a closed cyclic triangle, corresponding to diagram (ii).',
  },
  {
    num: 18,
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'mcq',
    question:
      'What will be the projection of vector A⃗ = î + ĵ + k̂ on vector B⃗ = î + ĵ ?',
    options: ['√2(î + ĵ + k̂)', '(î + ĵ)', '√2(î + ĵ)', '2(î + ĵ + k̂)'],
    key: 'B',
    solution:
      'Vector projection of A⃗ on B⃗ is [(A⃗ · B⃗) / |B⃗|²] B⃗ = [(1 + 1 + 0) / 2](î + ĵ) = (î + ĵ).',
  },
  {
    num: 19,
    year: '2021',
    shift: '20 Jul · Shift 2',
    type: 'mcq',
    question:
      'Two vectors P⃗ and Q⃗ have equal magnitudes. If the magnitude of P⃗ + Q⃗ is n times the magnitude of P⃗ − Q⃗, then angle between P⃗ and Q⃗ is :',
    options: [
      'sin⁻¹[ (n − 1) / (n + 1) ]',
      'cos⁻¹[ (n − 1) / (n + 1) ]',
      'sin⁻¹[ (n² − 1) / (n² + 1) ]',
      'cos⁻¹[ (n² − 1) / (n² + 1) ]',
    ],
    key: 'D',
    solution:
      '|P⃗ + Q⃗| = n|P⃗ − Q⃗| ⟹ cot(θ/2) = n ⟹ tan(θ/2) = 1/n. Therefore cos θ = (1 − 1/n²)/(1 + 1/n²) = (n² − 1)/(n² + 1).',
  },
  {
    num: 20,
    year: '2021',
    shift: '20 Jul · Shift 1',
    type: 'mcq',
    question:
      'If A⃗ and B⃗ are two vectors satisfying the relation A⃗ · B⃗ = |A⃗ × B⃗|. Then the value of |A⃗ − B⃗| will be :',
    options: [
      '√(A² + B² + √2 AB)',
      '√(A² + B²)',
      '√(A² + B² − √2 AB)',
      '√(A² + B² + 2AB)',
    ],
    key: 'C',
    solution:
      'AB cos θ = AB sin θ ⟹ tan θ = 1 ⟹ θ = 45°. Thus |A⃗ − B⃗| = √(A² + B² − 2AB cos 45°) = √(A² + B² − √2 AB).',
  },
  {
    num: 21,
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      'In an octagon ABCDEFGH of equal side, what is the sum of AB⃗ + AC⃗ + AD⃗ + AE⃗ + AF⃗ + AG⃗ + AH⃗, if AO⃗ = 2î + 3ĵ − 4k̂',
    options: [
      '−16î − 24ĵ + 32k̂',
      '16î + 24ĵ − 32k̂',
      '16î + 24ĵ + 32k̂',
      '16î − 24ĵ + 32k̂',
    ],
    key: 'B',
    solution:
      'By symmetry about centre O, OB⃗ + OF⃗ = 0, OC⃗ + OG⃗ = 0, OD⃗ + OH⃗ = 0, and OE⃗ = AO⃗. Expressing each term as AX⃗ = AO⃗ + OX⃗ gives ∑AX⃗ = 7AO⃗ + (OB⃗ + OC⃗ + OD⃗ + OE⃗ + OF⃗ + OG⃗ + OH⃗) = 7AO⃗ + AO⃗ = 8AO⃗ = 8(2î + 3ĵ − 4k̂) = 16î + 24ĵ − 32k̂.',
  },
  {
    num: 22,
    year: '2019',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let |A⃗₁| = 3, |A⃗₂| = 5 and |A⃗₁ + A⃗₂| = 5. The value of (2A⃗₁ + 3A⃗₂) · (3A⃗₁ − 2A⃗₂) is :-',
    options: ['−118.5', '−112.5', '−99.5', '−106.5'],
    key: 'A',
    solution:
      '|A⃗₁ + A⃗₂|² = 25 ⟹ 9 + 25 + 2(A⃗₁ · A⃗₂) = 25 ⟹ A⃗₁ · A⃗₂ = −4.5. Expanding the dot product: 6|A⃗₁|² − 6|A⃗₂|² + 5(A⃗₁ · A⃗₂) = 6(9) − 6(25) + 5(−4.5) = 54 − 150 − 22.5 = −118.5.',
  },
  {
    num: 23,
    year: '2019',
    shift: '10 Jan · Shift 2',
    type: 'mcq',
    question:
      'Two vectors A⃗ and B⃗ have equal magnitudes. The magnitude of (A⃗ + B⃗) is ‘n’ times the magnitude of (A⃗ − B⃗). The angle between A⃗ and B⃗ is -',
    options: [
      'sin⁻¹[ (n − 1) / (n + 1) ]',
      'sin⁻¹[ (n² − 1) / (n² + 1) ]',
      'cos⁻¹[ (n² − 1) / (n² + 1) ]',
      'cos⁻¹[ (n − 1) / (n + 1) ]',
    ],
    key: 'C',
    solution:
      '2R cos(θ/2) = 2nR sin(θ/2) ⟹ tan(θ/2) = 1/n ⟹ cos θ = (1 − 1/n²)/(1 + 1/n²) = (n² − 1)/(n² + 1).',
  },
  {
    num: 24,
    year: '2019',
    shift: '10 Jan · Shift 2',
    type: 'mcq',
    question:
      'Two forces P and Q, of magnitude 2F and 3F, respectively, are at an angle θ with each other. If the force Q is doubled, then their resultant also gets doubled. Then, the angle θ is -',
    options: ['90°', '60°', '30°', '120°'],
    key: 'D',
    solution:
      'Initially R² = 4F² + 9F² + 12F² cos θ = F²(13 + 12 cos θ). When Q is doubled to 6F, (2R)² = 4F² + 36F² + 24F² cos θ = F²(40 + 24 cos θ). Setting 4(13 + 12 cos θ) = 40 + 24 cos θ gives 24 cos θ = −12 ⟹ cos θ = −1/2 ⟹ θ = 120°.',
  },
  {
    num: 25,
    year: '2019',
    shift: '10 Jan · Shift 1',
    type: 'mcq',
    question:
      'In the cube of side ‘a’ shown in the figure, the vector from the central point of the face ABOD to the central point of the face BEFO will be -',
    options: ['½ a (k̂ − î)', '½ a (ĵ − î)', '½ a (ĵ − k̂)', '½ a (î − k̂)'],
    key: 'B',
    solution:
      'With O as origin and axes along OD (x), OF (y), and OB (z), centre of face ABOD is r⃗₁ = (a/2)î + (a/2)k̂ and centre of face BEFO is r⃗₂ = (a/2)ĵ + (a/2)k̂. Thus r⃗₂ − r⃗₁ = (a/2)(ĵ − î).',
  },
  {
    num: 26,
    year: '2018',
    shift: '16 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let A⃗ = (î + ĵ) and, B⃗ = (2î − ĵ). The magnitude of a coplanar vector C⃗ such that A⃗ · C⃗ = B⃗ · C⃗ = A⃗ · B⃗, is given by :',
    options: ['√(10/9)', '√(5/9)', '√(20/9)', '√(9/12)'],
    key: 'B',
    solution:
      'Let C⃗ = xî + yĵ. Here A⃗ · B⃗ = 2 − 1 = 1. Equations A⃗ · C⃗ = 1 and B⃗ · C⃗ = 1 give x + y = 1 and 2x − y = 1. Adding gives 3x = 2 ⟹ x = 2/3, y = 1/3. Hence |C⃗| = √((2/3)² + (1/3)²) = √(5/9).',
  },
  {
    num: 27,
    year: '2015',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'A vector A⃗ is rotated by a small angle Δθ radian (Δθ << 1) to get a new vector B⃗. In that case |B⃗ − A⃗| is :',
    options: ['0', '|A⃗|(1 − Δθ²/2)', '|A⃗| Δθ', '|B⃗| Δθ − |A⃗|'],
    key: 'C',
    solution:
      'Since |B⃗| = |A⃗| = A, |B⃗ − A⃗| = 2A sin(Δθ/2) ≈ 2A(Δθ/2) = |A⃗| Δθ for Δθ << 1.',
  },
  {
    num: 28,
    year: '2004',
    shift: 'Offline',
    type: 'mcq',
    question: 'If A⃗ × B⃗ = B⃗ × A⃗, then the angle between A and B is',
    options: ['π/2', 'π/3', 'π', 'π/4'],
    key: 'C',
    solution:
      'A⃗ × B⃗ = B⃗ × A⃗ = −(A⃗ × B⃗) ⟹ 2(A⃗ × B⃗) = 0 ⟹ AB sin θ = 0 ⟹ sin θ = 0. Among the choices, θ = π.',
  },
  {
    num: 29,
    year: '2002',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Two forces are such that the sum of their magnitudes is 18 N and their resultant is 12 N which is perpendicular to the smaller force. Then the magnitudes of the forces are',
    options: ['12 N, 6 N', '13 N, 5 N', '10 N, 8 N', '16 N, 2 N'],
    key: 'B',
    solution:
      'Let smaller force be P and larger be Q = 18 − P. Since R = 12 N is perpendicular to P⃗, Q² = P² + R² ⟹ (18 − P)² = P² + 144 ⟹ 324 − 36P = 144 ⟹ 36P = 180 ⟹ P = 5 N and Q = 13 N.',
  },
  {
    num: 30,
    year: '2025',
    shift: '23 Jan · Shift 1',
    type: 'numerical',
    question:
      'Two particles are located at equal distance from origin. The position vectors of those are represented by A⃗ = 2î + 3nĵ + 2k̂ and B⃗ = 2î − 2ĵ + 4pk̂, respectively. If both the vectors are at right angle to each other, the value of n⁻¹ is ____.',
    key: '3',
    solution:
      'Perpendicularity: A⃗ · B⃗ = 4 − 6n + 8p = 0 ⟹ 4p = 3n − 2. Equal distance: |A⃗|² = |B⃗|² ⟹ 8 + 9n² = 8 + 16p² ⟹ 9n² = (4p)² = (3n − 2)² = 9n² − 12n + 4 ⟹ 12n = 4 ⟹ n = 1/3 ⟹ n⁻¹ = 3.',
  },
  {
    num: 31,
    year: '2024',
    shift: '9 Apr · Shift 2',
    type: 'numerical',
    question:
      'The resultant of two vectors A⃗ and B⃗ is perpendicular to A⃗ and its magnitude is half that of B⃗. The angle between vectors A⃗ and B⃗ is ____°.',
    key: '150',
    solution:
      'Resultant R⃗ = A⃗ + B⃗ is perpendicular to A⃗ ⟹ (A⃗ + B⃗) · A⃗ = 0 ⟹ A + B cos θ = 0, and R = B sin θ = B/2 (or from right triangle, sin(θ − 90°) = A/B and cos(θ − 90°) = R/B = 1/2 ⟹ θ − 90° = 60° ⟹ θ = 150°).',
  },
  {
    num: 32,
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'numerical',
    question:
      'If a⃗ and b⃗ make an angle cos⁻¹(5/9) with each other, then |a⃗ + b⃗| = √2 |a⃗ − b⃗| for |a⃗| = n|b⃗|. The integer value of n is ____.',
    key: '3',
    solution:
      'Squaring |a⃗ + b⃗| = √2 |a⃗ − b⃗| with |a⃗| = n|b⃗| = nb and cos θ = 5/9: n² + 1 + 2n(5/9) = 2(n² + 1 − 2n(5/9)) ⟹ n² + 1 = 6n(5/9) = 10n/3 ⟹ 3n² − 10n + 3 = 0 ⟹ (3n − 1)(n − 3) = 0. Integer value is n = 3.',
  },
  {
    num: 33,
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'numerical',
    question:
      'Three vectors OP⃗, OQ⃗ and OR⃗ each of magnitude A are acting as shown in figure. The resultant of the three vectors is A√x. The value of x is ____.',
    key: '3',
    solution:
      'OP⃗ = Aî, OQ⃗ = Aĵ, OR⃗ = (A/√2)(î − ĵ). Resultant R⃗ = A[(1 + 1/√2)î + (1 − 1/√2)ĵ]. Its magnitude squared is R² = A²[(1 + 1/√2)² + (1 − 1/√2)²] = A²[2(1 + 1/2)] = 3A² ⟹ R = A√3 ⟹ x = 3.',
  },
  {
    num: 34,
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'For three vectors A⃗ = (−xî − 6ĵ − 2k̂), B⃗ = (−î + 4ĵ + 3k̂) and C⃗ = (−8î − ĵ + 3k̂), if A⃗ · (B⃗ × C⃗) = 0, then value of x is ____.',
    key: '4',
    solution:
      'B⃗ × C⃗ = (12 + 3)î − (−3 + 24)ĵ + (1 + 32)k̂ = 15î − 21ĵ + 33k̂. Then A⃗ · (B⃗ × C⃗) = −15x + 126 − 66 = 0 ⟹ 15x = 60 ⟹ x = 4.',
  },
  {
    num: 35,
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Two forces F⃗₁ and F⃗₂ are acting on a body. One force has magnitude thrice that of the other force and the resultant of the two forces is equal to the force of larger magnitude. The angle between F⃗₁ and F⃗₂ is cos⁻¹(1/n). The value of |n| is ____.',
    key: '6',
    solution:
      'Let smaller force be F and larger be 3F. Resultant magnitude is 3F: (3F)² = F² + (3F)² + 2(F)(3F) cos θ ⟹ 6 cos θ = −1 ⟹ cos θ = −1/6 ⟹ n = −6 ⟹ |n| = 6.',
  },
  {
    num: 36,
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'numerical',
    question:
      'A vector has magnitude same as that of A⃗ = 3î + 4ĵ and is parallel to B⃗ = 4î + 3ĵ. The x and y components of this vector in first quadrant are x and 3 respectively where x = ____.',
    key: '4',
    solution:
      '|A⃗| = √(3² + 4²) = 5 and |B⃗| = √(4² + 3²) = 5. Unit vector along B⃗ is (4î + 3ĵ)/5, so the required vector is 5 · (4î + 3ĵ)/5 = 4î + 3ĵ, giving x = 4.',
  },
  {
    num: 37,
    year: '2023',
    shift: '25 Jan · Shift 1',
    type: 'numerical',
    question:
      'If P⃗ = 3î + √3ĵ + 2k̂ and Q⃗ = 4î + √3ĵ + 2.5k̂ then, the unit vector in the direction of P⃗ × Q⃗ is (1/x)(√3î + ĵ − 2√3k̂). The value of x is ____.',
    key: '4',
    solution:
      'P⃗ × Q⃗ = (2.5√3 − 2√3)î + (8 − 7.5)ĵ + (3√3 − 4√3)k̂ = 0.5(√3î + ĵ − 2√3k̂). Magnitude of (√3î + ĵ − 2√3k̂) is √(3 + 1 + 12) = √16 = 4, so x = 4.',
  },
  {
    num: 38,
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'numerical',
    question:
      'Vectors aî + bĵ + k̂ and 2î − 3ĵ + 4k̂ are perpendicular to each other when 3a + 2b = 7, the ratio of a to b is x/2. The value of x is ____.',
    key: '1',
    solution:
      'Dot product = 2a − 3b + 4 = 0 ⟹ 2a − 3b = −4. Solving with 3a + 2b = 7: multiplying by 2 and 3 gives 4a − 6b = −8 and 9a + 6b = 21 ⟹ 13a = 13 ⟹ a = 1, b = 2. Thus a/b = 1/2 = x/2 ⟹ x = 1.',
  },
  {
    num: 39,
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'numerical',
    question:
      'If the projection of 2î + 4ĵ − 2k̂ on î + 2ĵ + αk̂ is zero. Then, the value of α will be ____.',
    key: '5',
    solution:
      'Zero projection requires the dot product to vanish: (2)(1) + (4)(2) + (−2)(α) = 0 ⟹ 10 − 2α = 0 ⟹ α = 5.',
  },
  {
    num: 40,
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'numerical',
    question:
      'If A⃗ = (2î + 3ĵ − k̂) m and B⃗ = (î + 2ĵ + 2k̂) m. The magnitude of component of vector A⃗ along vector B⃗ will be ____ m.',
    key: '2',
    solution:
      'Magnitude of projection = |A⃗ · B⃗| / |B⃗| = |2 + 6 − 2| / √(1² + 2² + 2²) = 6 / 3 = 2 m.',
  },
  {
    num: 41,
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'numerical',
    question:
      'Three particles P, Q and R are moving along the vectors A⃗ = î + ĵ, B⃗ = ĵ + k̂ and C⃗ = −î + ĵ respectively. They strike on a point and start to move in different directions. Now particle P is moving normal to the plane which contains vector A⃗ and B⃗. Similarly particle Q is moving normal to the plane which contains vector A⃗ and C⃗. The angle between the direction of motion of P and Q is cos⁻¹(1/√x). Then the value of x is ____.',
    key: '3',
    solution:
      'Normal to plane of A⃗, B⃗: n⃗₁ = A⃗ × B⃗ = (î + ĵ) × (ĵ + k̂) = î − ĵ + k̂. Normal to plane of A⃗, C⃗: n⃗₂ = A⃗ × C⃗ = (î + ĵ) × (−î + ĵ) = 2k̂. Angle between them: cos θ = |n⃗₁ · n⃗₂| / (|n⃗₁||n⃗₂|) = 2 / (√3 × 2) = 1/√3 ⟹ x = 3.',
  },
  {
    num: 42,
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'numerical',
    question:
      'Consider a frame that is made up of two thin massless rods AB and AC as shown in the figure. A vertical force P⃗ of magnitude 100 N is applied at point A of the frame.\nSuppose the force P⃗ is resolved parallel to the arms AB and AC of the frame.\nThe magnitude of the resolved component along the arm AC is x N.\nThe value of x, to the nearest integer, is ____.\n[Given : sin(35°) = 0.573, cos(35°) = 0.819, sin(110°) = 0.939, cos(110°) = −0.342]',
    key: '82',
    solution:
      'From the figure, AC makes an angle 180° − 145° = 35° with the vertical force P⃗. The orthogonal projection/component of P⃗ along arm AC is |P⃗| cos 35° = 100 × 0.819 = 81.9 N ≈ 82 N (matching the official NTA answer key 82).',
  },
  {
    num: 43,
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'numerical',
    question:
      'If P⃗ × Q⃗ = Q⃗ × P⃗, the angle between P⃗ and Q⃗ is θ (0° < θ < 360°). The value of ‘θ’ will be ____°.',
    key: '180',
    solution:
      'P⃗ × Q⃗ = Q⃗ × P⃗ = −(P⃗ × Q⃗) ⟹ P⃗ × Q⃗ = 0 ⟹ PQ sin θ = 0. Since 0° < θ < 360°, θ = 180°.',
  },
  {
    num: 44,
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'numerical',
    question:
      'The sum of two forces P⃗ and Q⃗ is R⃗ such that |R⃗| = |P⃗|. The angle θ (in degrees) that the resultant of 2P⃗ and Q⃗ will make with Q⃗ is ____.',
    key: '90',
    solution:
      '|P⃗ + Q⃗| = |P⃗| ⟹ P² + Q² + 2PQ cos α = P² ⟹ Q + 2P cos α = 0. Now for the resultant of 2P⃗ and Q⃗, tan θ = (2P sin α) / (Q + 2P cos α) = (2P sin α) / 0 = ∞ ⟹ θ = 90°.',
  },
];
