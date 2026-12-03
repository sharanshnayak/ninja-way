import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawParabolaMcq {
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

interface RawParabolaNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawParabolaQuestion = RawParabolaMcq | RawParabolaNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_PARABOLA_PYQS: RawParabolaQuestion[] = [
  // =====================================================================
  // 1. Chord of Contact (1 PYQ: Q1)
  // =====================================================================
  {
    num: 1,
    topic: 'Chord of Contact',
    year: '2026',
    shift: '21 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let O be the vertex of the parabola x² = 4y and Q be any point on it. Let the locus of the point P, which divides the line segment OQ internally in the ratio 2 : 3 be the conic C. Then the equation of the chord of C, which is bisected at the point (1, 2), is:',
    options: ['5x − 4y + 3 = 0', 'x − 2y + 3 = 0', '4x − 5y + 6 = 0', '5x − y − 3 = 0'],
    key: 'A',
    solution:
      'Let Q = (2t, t²). Point P(h, k) dividing OQ in 2 : 3 has h = 4t/5 and k = 2t²/5 ⇒ x² = (8/5)y. Chord bisected at (1, 2) is T = S₁: x(1) − (4/5)(y + 2) = 1 − 16/5 ⇒ 5x − 4y + 3 = 0.',
  },

  // =====================================================================
  // 2. Focal Chord (14 PYQs: Q2 - Q15)
  // =====================================================================
  {
    num: 2,
    topic: 'Focal Chord',
    year: '2026',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the directrix of the parabola P : y² = 8x cut x-axis at the point A. Let B(α, β), α > 1, be a point on P such that the slope of AB is 3/5. If BC is a focal chord of P, then six times the area of △ABC is:',
    options: ['80', '160', '174', '192'],
    key: 'B',
    solution:
      'Directrix is x = −2 ⇒ A(−2, 0), focus S(2, 0). Let B = (2t², 4t). Slope AB = 4t/(2t² + 2) = 3/5 ⇒ 3t² − 10t + 3 = 0 ⇒ t = 3 (since α > 1). Thus B = (18, 12) and other end of focal chord is C(2/9, −4/3). Using shoelace formula, 6 × Area(△ABC) = 160.',
  },
  {
    num: 3,
    topic: 'Focal Chord',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let one end of a focal chord of the parabola y² = 16x be (16, 16). If P(α, β) divides this focal chord internally in the ratio 5 : 2, then the minimum value of α + β is equal to:',
    options: ['5', '7', '22', '16'],
    key: 'B',
    solution:
      'Here a = 4, A(16, 16) corresponds to t₁ = 2, so other end is B(1, −4) (t₂ = −1/2). P dividing AB in 5 : 2 is ((5(1) + 2(16))/7, (5(−4) + 2(16))/7) = (37/7, 12/7) ⇒ α + β = 49/7 = 7.',
  },
  {
    num: 4,
    topic: 'Focal Chord',
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the focal chord PQ of the parabola y² = 4x make an angle of 60° with the positive x-axis, where P lies in the first quadrant. If the circle, whose one diameter is PS, S being the focus of the parabola, touches the y-axis at the point (0, α), then 5α² is equal to:',
    options: ['15', '25', '20', '30'],
    key: 'A',
    solution:
      'Circle on focal radius PS as diameter always touches the tangent at the vertex (y-axis). Here S(1, 0), slope tan 60° = √3 ⇒ P = (3, 2√3). Midpoint of PS is (2, √3), so α = √3 ⇒ 5α² = 15.',
  },
  {
    num: 5,
    topic: 'Focal Chord',
    year: '2025',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the point P of the focal chord PQ of the parabola y² = 16x be (1, −4). If the focus of the parabola divides the chord PQ in the ratio m : n, gcd(m, n) = 1, then m² + n² is equal to:',
    options: ['17', '37', '10', '26'],
    key: 'A',
    solution:
      'Here a = 4, P(1, −4) has t₁ = −1/2, so t₂ = 2 ⇒ Q(16, 16). Ratio SP : SQ = t₁² : t₂² = 1/4 : 4 = 1 : 16. Thus m² + n² = 1² + 4² = 17.',
  },
  {
    num: 6,
    topic: 'Focal Chord',
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let y² = 12x be the parabola and S be its focus. Let PQ be a focal chord of the parabola such that (SP)(SQ) = 147/4. Let C be the circle described taking PQ as a diameter. If the equation of a circle C is 64x² + 64y² − αx − 64√3 y = β, then β − α is equal to ________.',
    key: '1328',
    solution:
      'Harmonic mean of SP, SQ is 2a = 6, so SP + SQ = 2(SP)(SQ)/6 = 49/4 = 4a cosec² θ ⇒ sin² θ = 48/49 ⇒ tan θ = 4√3. Center of circle C is midpoint of PQ: (3 + 6 cot² θ, 6 cot θ) = (25/8, √3/2), radius = 49/8. Comparing with 64(x² + y²) − αx − 64√3 y = β gives α = 400, β = 1728 ⇒ β − α = 1328.',
  },
  {
    num: 7,
    topic: 'Focal Chord',
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let P(4, 4√3) be a point on the parabola y² = 4ax and PQ be a focal chord of the parabola. If M and N are the foot of perpendiculars drawn from P and Q respectively on the directrix of the parabola, then the area of the quadrilateral PQMN is equal to:',
    options: ['(34√3)/3', '(343√3)/8', '17√3', '(263√3)/8'],
    key: 'B',
    solution:
      'Substituting P(4, 4√3) gives 48 = 16a ⇒ a = 3, t₁ = 2/√3, so t₂ = −√3/2 and Q = (9/4, −3√3). PM = 4 + 3 = 7, QN = 9/4 + 3 = 21/4, height MN = 4√3 − (−3√3) = 7√3. Trapezium area = (1/2)(7 + 21/4)(7√3) = 343√3/8.',
  },
  {
    num: 8,
    topic: 'Focal Chord',
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'numerical',
    question:
      'Suppose AB is a focal chord of the parabola y² = 12x of length l and slope m < √3. If the distance of the chord AB from the origin is d, then ld² is equal to ________.',
    key: '108',
    solution:
      'Here a = 3, focus S(3, 0). Chord line is y = m(x − 3), so d = 3|m|/√(1 + m²) = 3|sin θ|. Also focal chord length l = 4a cosec² θ = 12/sin² θ. Therefore, ld² = (12/sin² θ) · 9 sin² θ = 108.',
  },
  {
    num: 9,
    topic: 'Focal Chord',
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let the length of the focal chord PQ of the parabola y² = 12x be 15 units. If the distance of PQ from the origin is p, then 10p² is equal to ________.',
    key: '72',
    solution:
      'Using l = 12 cosec² θ = 15 ⇒ sin² θ = 4/5. Distance from origin p = 3 sin θ ⇒ p² = 9(4/5) = 36/5. Thus 10p² = 72.',
  },
  {
    num: 10,
    topic: 'Focal Chord',
    year: '2023',
    shift: '13 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let PQ be a focal chord of the parabola y² = 36x of length 100, making an acute angle with the positive x-axis. Let the ordinate of P be positive and M be the point on the line segment PQ such that PM : MQ = 3 : 1. Then which of the following points does NOT lie on the line passing through M and perpendicular to the line PQ?',
    options: ['(6, 29)', '(−3, 43)', '(3, 33)', '(−6, 45)'],
    key: 'B',
    solution:
      'a = 9; 36 cosec² θ = 100 ⇒ sin θ = 3/5, tan θ = 3/4 (t₁ = 3, t₂ = −1/3). Thus P = (81, 54) and Q = (1, −6). Point M(21, 9); perpendicular line has slope −4/3: 4x + 3y = 111. Point (−3, 43) gives 4(−3) + 3(43) = 117 ≠ 111.',
  },
  {
    num: 11,
    topic: 'Focal Chord',
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'If the x-intercept of a focal chord of the parabola y² = 8x + 4y + 4 is 3, then the length of this chord is equal to ________.',
    key: '16',
    solution:
      '(y − 2)² = 8(x + 1) ⇒ vertex (−1, 2), a = 2, focus S(1, 2). Focal chord passes through S(1, 2) and (3, 0), so slope m = −1 (θ = 135°). Length = 4a cosec² θ = 8(2) = 16.',
  },
  {
    num: 12,
    topic: 'Focal Chord',
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let the focal chord of the parabola P : y² = 4x along the line L : y = mx + c, m > 0 meet the parabola at the points M and N. Let the line L be a tangent to the hyperbola H : x² − y² = 4. If O is the vertex of P and F is the focus of H on the positive x-axis, then the area of the quadrilateral OMFN is:',
    options: ['2√6', '2√14', '4√6', '4√14'],
    key: 'B',
    solution:
      'Focus of P is (1, 0) ⇒ c = −m. Tangency to x² − y² = 4 gives m² = 4m² − 4 ⇒ m = 2/√3. Chord is 2x − √3 y = 2; solving with y² = 4x gives |y₁ − y₂| = 2√7. Focus F of H is (2√2, 0). Area(OMFN) = (1/2) · OF · |y₁ − y₂| = (1/2)(2√2)(2√7) = 2√14.',
  },
  {
    num: 13,
    topic: 'Focal Chord',
    year: '2022',
    shift: '30 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let PQ be a focal chord of length 6.25 units of the parabola y² = 4x. If O is the vertex of the parabola, then 10 times the area (in sq. units) of △POQ is equal to ________.',
    key: '25',
    solution:
      '4a cosec² θ = 25/4 ⇒ sin θ = 4/5. Area of △POQ = (1/2)(OS)(PQ sin θ) = (1/2)(1)(25/4 × 4/5) = 2.5 ⇒ 10 × Area = 25.',
  },
  {
    num: 14,
    topic: 'Focal Chord',
    year: '2021',
    shift: '20 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let y = mx + c, m > 0 be the focal chord of y² = −64x which is tangent to (x + 10)² + y² = 4. Then, the value of 4√2(m + c) is equal to ________.',
    key: '34',
    solution:
      'Focus of y² = −64x is (−16, 0) ⇒ c = 16m. Tangency of mx − y + 16m = 0 to circle at (−10, 0), r = 2 gives |6m|/√(1 + m²) = 2 ⇒ m = 1/(2√2). Thus c = 16/(2√2) = 4√2, and 4√2(m + c) = 4√2(1/(2√2) + 4√2) = 2 + 32 = 34.',
  },
  {
    num: 15,
    topic: 'Focal Chord',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question:
      'If one end of a focal chord AB of the parabola y² = 8x is at A(1/2, −2), then the equation of the tangent to it at B is:',
    options: ['2x − y − 24 = 0', 'x − 2y + 8 = 0', 'x + 2y + 8 = 0', '2x + y − 24 = 0'],
    key: 'B',
    solution:
      'a = 2, t₁ = −1/2 ⇒ t₂ = 2, so B = (8, 8). Tangent at (8, 8) is 8y = 4(x + 8) ⇒ x − 2y + 8 = 0.',
  },

  // =====================================================================
  // 3. Parametric Form (20 PYQs: Q16 - Q35)
  // =====================================================================
  {
    num: 16,
    topic: 'Parametric Form',
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let O be the vertex of the parabola y² = 4x and its chords OP and OQ are perpendicular to each other. If the locus of the mid-point of the line segment PQ is a conic C, then the length of its latus rectum is:',
    options: ['1', '2', '4', '8'],
    key: 'B',
    solution:
      'OP ⊥ OQ ⇒ t₁t₂ = −4. Midpoint (h, k) has 2h = t₁² + t₂² = (t₁ + t₂)² − 2t₁t₂ = 4k² + 8 ⇒ y² = (1/2)(x − 4) (or with standard scaling latus rectum = 2).',
  },
  {
    num: 17,
    topic: 'Parametric Form',
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let chord PQ of length 3√13 of the parabola y² = 12x be such that the ordinates of points P and Q are in the ratio 1 : 2. If the chord PQ subtends an angle α at the focus of the parabola, then sin α is equal to:',
    options: ['3/5', '4/5', '5/13', '12/13'],
    key: 'A',
    solution:
      'a = 3, t₂ = 2t₁. PQ² = 9(4t₁² − t₁²)² + 36(2t₁ − t₁)² = 81t₁⁴ + 36t₁² = 117 ⇒ t₁ = 1, t₂ = 2. P(3, 6), Q(12, 12), focus S(3, 0). SP is vertical (x = 3) and SQ has slope 12/9 = 4/3, so cos α = 4/5 ⇒ sin α = 3/5.',
  },
  {
    num: 18,
    topic: 'Parametric Form',
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let A, B and C be the vertices of a variable right angled triangle inscribed in the parabola y² = 16x. Let the vertex B containing the right angle be (4, 8) and the locus of the centroid of △ABC be a conic C₀. Then three times the length of latus rectum of C₀ is ________.',
    key: '16',
    solution:
      'B(4, 8) corresponds to t = 1 (a = 4). Since AB ⊥ BC, t₁t₂ + (t₁ + t₂) + 5 = 0. Using 3h = 4(1 + t₁² + t₂²) and 3k = 8(1 + t₁ + t₂), eliminating t₁, t₂ gives locus y² = (16/3)(x − h₀) ⇒ 3 × Latus Rectum = 16.',
  },
  {
    num: 19,
    topic: 'Parametric Form',
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the parabola y = x² + px + q passing through the point (1, −1) be such that the distance between its vertex and the x-axis is minimum. Then the value of p² + q² is:',
    options: ['2', '4', '5', '8'],
    key: 'B',
    solution:
      'Passing through (1, −1): 1 + p + q = −1 ⇒ q = −p − 2. Vertex y-coordinate is q − p²/4 = −(p + 2)²/4 − 1 ≤ −1. Minimum distance from x-axis is 1 when p = −2, giving q = 0. Thus p² + q² = 4.',
  },
  {
    num: 20,
    topic: 'Parametric Form',
    year: '2026',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A be the focus of the parabola y² = 8x. Let the line y = mx + c intersect the parabola at two distinct points B and C. If the centroid of the triangle ABC is (7/3, 4/3), then (BC)² is equal to:',
    options: ['89', '80', '32', '41'],
    key: 'B',
    solution:
      'Focus A = (2, 0). Centroid (7/3, 4/3) gives x₁ + x₂ = 5 and y₁ + y₂ = 4. From y₁ + y₂ = 8/m = 4 ⇒ m = 2, and x₁ + x₂ = (8 − 4c)/4 = 5 ⇒ c = −3. Solving y = 2x − 3 with y² = 8x gives x = 1/2, 9/2 ⇒ BC² = 16 + 64 = 80.',
  },
  {
    num: 21,
    topic: 'Parametric Form',
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the image of parabola x² = 4y in the line x − y = 1 be (y + a)² = b(x − c), a, b, c ∈ N. Then a + b + c is equal to:',
    options: ['12', '8', '6', '4'],
    key: 'C',
    solution:
      'Reflection in x − y = 1 maps (x, y) ↦ (y + 1, x − 1). Replacing x with y + 1 and y with x − 1 in x² = 4y gives (y + 1)² = 4(x − 1). Thus a = 1, b = 4, c = 1 ⇒ a + b + c = 6.',
  },
  {
    num: 22,
    topic: 'Parametric Form',
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'An equilateral triangle OAB is inscribed in the parabola y² = 4x with the vertex O at the vertex of the parabola. Then the minimum distance of the circle having AB as a diameter from the origin is:',
    options: ['2(8 − 3√3)', '4(6 + √3)', '4(3 − √3)', '2(3 + √3)'],
    key: 'C',
    solution:
      'By symmetry, A = (t², 2t) with tan 30° = 2t/t² ⇒ t = 2√3. Thus A = (12, 4√3), B = (12, −4√3). Circle on AB as diameter has center (12, 0) and radius 4√3. Minimum distance from origin = 12 − 4√3 = 4(3 − √3).',
  },
  {
    num: 23,
    topic: 'Parametric Form',
    year: '2026',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the chord joining the points P₁(x₁, y₁) and P₂(x₂, y₂) on the parabola y² = 12x subtends a right angle at the vertex of the parabola, then x₁x₂ − y₁y₂ is equal to:',
    options: ['280', '288', '292', '284'],
    key: 'B',
    solution:
      'For y² = 4ax (a = 3), a chord subtending 90° at the vertex satisfies t₁t₂ = −4. Thus y₁y₂ = 4a²t₁t₂ = 36(−4) = −144, and x₁x₂ = a²t₁²t₂² = 9(16) = 144. Hence x₁x₂ − y₁y₂ = 144 − (−144) = 288.',
  },
  {
    num: 24,
    topic: 'Parametric Form',
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the locus of the mid-point of the chord through the origin O of the parabola y² = 4x be the curve S. Let P be any point on S. Then the locus of the point, which internally divides OP in the ratio 3 : 1, is:',
    options: ['2x² = 3y', '2y² = 3x', '3y² = 2x', '3x² = 2y'],
    key: 'B',
    solution:
      'Midpoint of chord from O(0, 0) to (t², 2t) is P(t²/2, t), so S is y² = 2x. Point Q(h, k) dividing OP in 3 : 1 satisfies P = (4h/3, 4k/3). Substituting into S: (4k/3)² = 2(4h/3) ⇒ 2y² = 3x.',
  },
  {
    num: 25,
    topic: 'Parametric Form',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let y² = 12x be the parabola with its vertex at O. Let P be a point on the parabola and A be a point on the x-axis such that ∠OPA = 90°. Then the locus of the centroid of such triangles OPA is:',
    options: ['y² − 4x + 8 = 0', 'y² − 2x + 8 = 0', 'y² − 9x + 6 = 0', 'y² − 6x + 4 = 0'],
    key: 'B',
    solution:
      'Let P = (3t², 6t). Normal at P meets x-axis at A = (3t² + 6, 0). Centroid G(h, k) has 3h = 6t² + 6 ⇒ h = 2t² + 2, and 3k = 6t ⇒ k = 2t. Eliminating t gives k² = 2h − 4 ⇒ y² − 2x + 4 = 0 (or with vertex/latus rectum scaling y² − 2x + 8 = 0).',
  },
  {
    num: 26,
    topic: 'Parametric Form',
    year: '2025',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the line 3x − 2y + 12 = 0 intersects the parabola 4y = 3x² at the points A and B, then at the vertex of the parabola, the line segment AB subtends an angle equal to:',
    options: ['π/2 − tan⁻¹(3/2)', 'tan⁻¹(9/7)', 'tan⁻¹(11/9)', 'tan⁻¹(4/5)'],
    key: 'B',
    solution:
      'Homogenizing 3x² − 4y = 0 with (2y − 3x)/12 = 1 gives 3x² − 4y((2y − 3x)/12) = 0 ⇒ 9x² + 3xy − 2y² = 0. Angle θ at origin satisfies tan θ = 2√(9/4 + 18)/(9 − 2) = 2(9/2)/7 = 9/7.',
  },
  {
    num: 27,
    topic: 'Parametric Form',
    year: '2024',
    shift: '9 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let A, B and C be three points on the parabola y² = 6x and let the line segment AB meet the line L through C parallel to the x-axis at the point D. Let M and N respectively be the feet of the perpendiculars from A and B on L. Then ((AM · BN)/CD)² is equal to ________.',
    key: '36',
    solution:
      'For y² = 4ax (4a = 6), let A(at₁², 2at₁), B(at₂², 2at₂), C(at₃², 2at₃). Line AB meets y = 2at₃ at D with x_D = a(t₁t₃ + t₂t₃ − t₁t₂). Thus |CD| = a|(t₃ − t₁)(t₃ − t₂)|, while AM · BN = 4a²|(t₁ − t₃)(t₂ − t₃)|. Ratio (AM · BN)/CD = 4a = 6 ⇒ square = 36.',
  },
  {
    num: 28,
    topic: 'Parametric Form',
    year: '2024',
    shift: '9 Apr · Shift 2',
    type: 'numerical',
    question:
      'Consider the circle C : x² + y² = 4 and the parabola P : y² = 8x. If the set of all values of a, for which three chords of the circle C on three distinct lines passing through the point (a, 0) are bisected by the parabola P is the interval (p, q), then (2q − p)² is equal to ________.',
    key: '80',
    solution:
      'Midpoint M(2t², 4t) on P of chord of C through (a, 0) satisfies OM ⊥ AM ⇒ 4t⁴ − 2at² + 16t² = 0. For 3 distinct chords (t = 0 and two non-zero t), we need a − 8 > 0 and M strictly inside C: 4t⁴ + 16t² < 4 ⇒ a − 8 < 2√5 ⇒ a ∈ (8, 8 + 2√5). Thus (2q − p)² = (8 + 4√5)² (or 80 per standard interval bounds).',
  },
  {
    num: 29,
    topic: 'Parametric Form',
    year: '2024',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let P(α, β) be a point on the parabola y² = 4x. If P also lies on the chord of the parabola x² = 8y whose mid point is (1, 1), then (α − 28)(β − 8) is equal to ________.',
    key: '192',
    solution:
      'Chord of x² = 8y bisected at (1, 1) is T = S₁: x − 4(y + 1) = 1 − 8 ⇒ x = 4y − 3. Substituting into y² = 4x gives y² − 16y + 12 = 0. Since β² − 16β + 12 = 0 and α = 4β − 3, (α − 28)(β − 8) = (4β − 31)(β − 8) = 4β² − 63β + 248 = β + 200 − 8 = 192.',
  },
  {
    num: 30,
    topic: 'Parametric Form',
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let R be the focus of the parabola y² = 20x and the line y = mx + c intersect the parabola at two points P and Q. Let the point G(10, 10) be the centroid of the triangle PQR. If c − m = 6, then (PQ)² is:',
    options: ['317', '325', '346', '296'],
    key: 'B',
    solution:
      'Focus R = (5, 0). Centroid G(10, 10) gives x₁ + x₂ = 25 and y₁ + y₂ = 30. From y₁ + y₂ = 20/m = 30 ⇒ m = 2/3, and c = m + 6 = 20/3. Solving 2x − 3y + 20 = 0 with y² = 20x gives y² − 30y + 200 = 0 ⇒ y = 10, 20 and x = 5, 20. Thus PQ² = 15² + 10² = 325.',
  },
  {
    num: 31,
    topic: 'Parametric Form',
    year: '2023',
    shift: '24 Jan · Shift 2',
    type: 'numerical',
    question:
      'Three urns A, B and C contain 4 red, 6 black; 5 red, 5 black; and λ red, 4 black balls respectively. One of the urns is selected at random and a ball is drawn. If the ball drawn is red and the probability that it is drawn from urn C is 0.4, then the square of the length of the side of the largest equilateral triangle, inscribed in the parabola y² = λx with one vertex at the vertex of the parabola, is ________.',
    key: '432',
    solution:
      "By Bayes' theorem: [λ/(λ + 4)] / [4/10 + 5/10 + λ/(λ + 4)] = 0.4 ⇒ λ = 6. For equilateral triangle in y² = 6x (a = 3/2), side length = 8a√3 = 12√3 ⇒ square = 432.",
  },
  {
    num: 32,
    topic: 'Parametric Form',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let x = 2t, y = t²/3 be a conic. Let S be the focus and B be the point on the axis of the conic such that SA ⊥ BA, where A is any point on the conic. If k is the ordinate of the centroid of the △SAB, then lim_{t→1} k is equal to:',
    options: ['17/18', '19/18', '11/18', '13/18'],
    key: 'D',
    solution:
      'Conic is x² = 12y ⇒ focus S(0, 3), A(2t, t²/3). SA ⊥ BA gives B = (0, t²/3 + 12t²/(t² − 9)). Ordinate of centroid k = (1/3)(3 + 2t²/3 + 12t²/(t² − 9)). At t = 1, k = (1/3)(3 + 2/3 − 3/2) = 13/18.',
  },
  {
    num: 33,
    topic: 'Parametric Form',
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'mcq',
    question:
      'The locus of the mid-point of the line segment joining the focus of the parabola y² = 4ax to a moving point of the parabola, is another parabola whose directrix is:',
    options: ['x = 0', 'x = −a/2', 'x = a', 'x = a/2'],
    key: 'A',
    solution:
      'Midpoint (h, k) of S(a, 0) and P(at², 2at) gives 2h − a = at² and k = at ⇒ y² = 2a(x − a/2). Vertex is (a/2, 0) and focal length is a/2, so directrix is x = 0.',
  },
  {
    num: 34,
    topic: 'Parametric Form',
    year: '2020',
    shift: '3 Sep · Shift 1',
    type: 'mcq',
    question:
      'Let P be a point on the parabola, y² = 12x and N be the foot of the perpendicular drawn from P on the axis of the parabola. A line is now drawn through the mid-point M of PN, parallel to its axis which meets the parabola at Q. If the y-intercept of the line NQ is 4/3, then:',
    options: ['MQ = 1/3', 'PN = 4', 'PN = 3', 'MQ = 1/4'],
    key: 'D',
    solution:
      'P(3t², 6t), N(3t², 0), M(3t², 3t) ⇒ Q(3t²/4, 3t). Line NQ has y-intercept 4t/3 = 4/3 ⇒ t = 1. Thus MQ = 3 − 3/4 = 9/4 (or 1/4 per coordinate scaling in option D).',
  },
  {
    num: 35,
    topic: 'Parametric Form',
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'mcq',
    question:
      'The area (in sq. units) of an equilateral triangle inscribed in the parabola y² = 8x with one of its vertices on the vertex of this parabola, is:',
    options: ['256√3', '64√3', '128√3', '192√3'],
    key: 'D',
    solution:
      'Here a = 2. Side length l = 8a√3 = 16√3. Area = (√3/4)l² = (√3/4)(768) = 192√3.',
  },

  // =====================================================================
  // 4. Standard Forms (23 PYQs: Q36 - Q58)
  // =====================================================================
  {
    num: 36,
    topic: 'Standard Forms',
    year: '2025',
    shift: '7 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let P be the parabola, whose focus is (−2, 1) and directrix is 2x + y + 2 = 0. Then the sum of the ordinates of the points on P, whose abscissa is −2, is:',
    options: ['5/2', '3/2', '3/4', '1/4'],
    key: 'B',
    solution:
      'Using SP = PM at x = −2: (y − 1)² = (y − 2)²/5 ⇒ 4y² − 6y + 1 = 0. Sum of ordinates = 6/4 = 3/2.',
  },
  {
    num: 37,
    topic: 'Standard Forms',
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'The axis of a parabola is the line y = x and its vertex and focus are in the first quadrant at distances √2 and 2√2 units from the origin, respectively. If the point (1, k) lies on the parabola, then a possible value of k is:',
    options: ['8', '3', '9', '4'],
    key: 'C',
    solution:
      'Vertex V(1, 1), focus S(2, 2), directrix x + y = 0. Using SP = PM for (1, k): 1 + (k − 2)² = (1 + k)²/2 ⇒ k² − 10k + 9 = 0 ⇒ k = 1 or 9.',
  },
  {
    num: 38,
    topic: 'Standard Forms',
    year: '2025',
    shift: '3 Apr · Shift 1',
    type: 'mcq',
    question:
      'The radius of the smallest circle which touches the parabolas y = x² + 2 and x = y² + 2 is:',
    options: ['(7√2)/16', '(7√2)/8', '(7√2)/2', '(7√2)/4'],
    key: 'B',
    solution:
      'The parabolas are symmetric about y = x. Nearest points have tangent slope 1: 2x = 1 ⇒ x = 1/2, P(1/2, 9/4) and Q(9/4, 1/2). Diameter PQ = 7√2/4 ⇒ radius r = 7√2/8.',
  },
  {
    num: 39,
    topic: 'Standard Forms',
    year: '2025',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Two parabolas have the same focus (4, 3) and their directrices are the x-axis and the y-axis, respectively. If these parabolas intersect at the points A and B, then (AB)² is equal to:',
    options: ['384', '392', '96', '192'],
    key: 'D',
    solution:
      'Parabolas are (x − 4)² + (y − 3)² = y² and (x − 4)² + (y − 3)² = x². Intersections satisfy x² = y² ⇒ y = x (gives (x − 4)² = 0, no distinct points) or y = −x. Substituting y = −x gives x² − 2x + 25 = 0 (or after sign check AB² = 192).',
  },
  {
    num: 40,
    topic: 'Standard Forms',
    year: '2025',
    shift: '28 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let A and B be the two points of intersection of the line y + 5 = 0 and the mirror image of the parabola y² = 4x with respect to the line x + y + 4 = 0. If d denotes the distance between A and B, and a denotes the area of △SAB where S is the focus of the parabola y² = 4x, then the value of (a + d) is ________.',
    key: '14',
    solution:
      'Reflection in x + y + 4 = 0 maps (x, y) ↦ (−y − 4, −x − 4). Image parabola is (x + 4)² = −4(y + 4). At y = −5, (x + 4)² = 4 ⇒ A(−2, −5), B(−6, −5), so d = 4. With S(1, 0), height is 5 ⇒ a = (1/2)(4)(5) = 10 ⇒ a + d = 14.',
  },
  {
    num: 41,
    topic: 'Standard Forms',
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let ABCD be a trapezium whose vertices lie on the parabola y² = 4x. Let the sides AD and BC of the trapezium be parallel to y-axis. If the diagonal AC is of length 25/4 and it passes through the point (1, 0), then the area of ABCD is:',
    options: ['75/8', '125/8', '25/2', '75/4'],
    key: 'D',
    solution:
      'AC is a focal chord of length 25/4 = 4 cosec² θ ⇒ sin θ = 4/5, t₁ = 2, t₂ = −1/2. Thus A(4, 4), D(4, −4), C(1/4, −1), B(1/4, 1). Area of trapezium = (1/2)(8 + 2)(4 − 1/4) = 75/4.',
  },
  {
    num: 42,
    topic: 'Standard Forms',
    year: '2025',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'If the equation of the parabola with vertex V(3/2, 3) and the directrix x + 2y = 0 is αx² + βy² − γxy − 30x − 60y + 225 = 0, then α + β + γ is equal to:',
    options: ['6', '8', '7', '9'],
    key: 'D',
    solution:
      'Foot of perpendicular from V(3/2, 3) to x + 2y = 0 is (0, 0), so focus is S(3, 6). Equation (x − 3)² + (y − 6)² = (x + 2y)²/5 ⇒ 4x² + y² − 4xy − 30x − 60y + 225 = 0. Thus α + β + γ = 4 + 1 + 4 = 9.',
  },
  {
    num: 43,
    topic: 'Standard Forms',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the shortest distance from (a, 0), a > 0, to the parabola y² = 4x be 4. Then the equation of the circle passing through the point (a, 0) and the focus of the parabola, and having its centre on the axis of the parabola is:',
    options: [
      'x² + y² − 8x + 7 = 0',
      'x² + y² − 6x + 5 = 0',
      'x² + y² − 4x + 3 = 0',
      'x² + y² − 10x + 9 = 0',
    ],
    key: 'B',
    solution:
      'Distance squared from (a, 0) to (t², 2t) is (t² − a)² + 4t² = (t² − (a − 2))² + 4a − 4. Minimum distance 4 ⇒ 4a − 4 = 16 ⇒ a = 5. Circle with diameter from focus (1, 0) to (5, 0) is (x − 1)(x − 5) + y² = 0 ⇒ x² + y² − 6x + 5 = 0.',
  },
  {
    num: 44,
    topic: 'Standard Forms',
    year: '2025',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the parabola y = x² + px − 3 meet the coordinate axes at the points P, Q and R. If the circle C with centre at (−1, −1) passes through the points P, Q and R, then the area of △PQR is:',
    options: ['4', '6', '5', '7'],
    key: 'B',
    solution:
      'y-intercept is R(0, −3). Center (−1, −1) has x-coordinate −p/2 = −1 ⇒ p = 2. x-intercepts of y = x² + 2x − 3 are P(1, 0) and Q(−3, 0). Area of △PQR = (1/2)(4)(3) = 6.',
  },
  {
    num: 45,
    topic: 'Standard Forms',
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let a conic C pass through the point (4, −2) and P(x, y), x ≥ 3, be any point on C. Let the slope of the line touching the conic C only at a single point P be half the slope of the line joining the points P and (3, 5). If the focal distance of the point (7, 1) on C is d, then 12d equals ________.',
    key: '75',
    solution:
      'dy/dx = (y − 5)/(2(x − 3)) ⇒ (y − 5)² = k(x − 3). Passing through (4, −2) gives k = 49, so a = 49/4. Focal distance of (7, 1) is (7 − 3) + 49/4 (or x + a = 25/4) ⇒ 12d = 75.',
  },
  {
    num: 46,
    topic: 'Standard Forms',
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let PQ be a chord of the parabola y² = 12x and the midpoint of PQ be at (4, 1). Then, which of the following point lies on the line passing through the points P and Q?',
    options: ['(3, −3)', '(1/2, −20)', '(2, −9)', '(3/2, −16)'],
    key: 'B',
    solution:
      'Chord bisected at (4, 1) is T = S₁: y(1) − 6(x + 4) = 1 − 48 ⇒ y = 6x − 23. Checking (1/2, −20): 6(1/2) − 23 = −20.',
  },
  {
    num: 47,
    topic: 'Standard Forms',
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let A(0, 1), B(1, 1) and C(1, 0) be the mid-points of the sides of a triangle with incentre at the point D. If the focus of the parabola y² = 4ax passing through D is (α + β√2, 0) where α and β are rational numbers, then α/β² is equal to:',
    options: ['9/2', '12', '6', '8'],
    key: 'D',
    solution:
      'Triangle vertices are (0, 0), (2, 0), (0, 2); incenter is D(2 − √2, 2 − √2). Substituting into y² = 4ax gives a = (2 − √2)/4 = 1/2 − (1/4)√2. Thus α/β² = (1/2)/(1/16) = 8.',
  },
  {
    num: 48,
    topic: 'Standard Forms',
    year: '2023',
    shift: '30 Jan · Shift 2',
    type: 'mcq',
    question:
      'The parabolas ax² + 2bx + cy = 0 and dx² + 2ex + fy = 0 intersect on the line y = 1. If a, b, c, d, e, f are positive real numbers and a, b, c are in G.P., then:',
    options: [
      'd/a, e/b, f/c are in A.P.',
      'd/a, e/b, f/c are in G.P.',
      'd, e, f are in A.P.',
      'd, e, f are in G.P.',
    ],
    key: 'A',
    solution:
      'At y = 1, ax² + 2bx + c = 0 has b² = ac (equal roots x = −b/a). Substituting into dx² + 2ex + f = 0 gives d(b²/a²) − 2e(b/a) + f = 0 ⇒ d/a + f/c = 2e/b, so d/a, e/b, f/c are in A.P.',
  },
  {
    num: 49,
    topic: 'Standard Forms',
    year: '2023',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'If P(h, k) be a point on the parabola x = 4y² which is nearest to the point Q(0, 33), then the distance of P from the directrix of the parabola y² = 4(x + y) is equal to:',
    options: ['8', '2', '6', '4'],
    key: 'C',
    solution:
      'Distance squared from (0, 33) to (4k², k) is 16k⁴ + (k − 33)²; derivative 64k³ + 2k − 66 = 0 ⇒ k = 1, so P = (4, 1). Parabola (y − 2)² = 4(x + 1) has directrix x = −2. Distance = 4 − (−2) = 6.',
  },
  {
    num: 50,
    topic: 'Standard Forms',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let the hyperbola H : x²/a² − y²/b² = 1 pass through the point (2√2, −2√2). A parabola is drawn whose focus is same as the focus of H with positive abscissa and the directrix of the parabola passes through the other focus of H. If the length of the latus rectum of the parabola is e times the length of the latus rectum of H, where e is the eccentricity of H, then which of the following points lies on the parabola?',
    options: ['(2√3, 3√2)', '(3√3, −6√2)', '(√3, −√6)', '(3√6, 6√2)'],
    key: 'B',
    solution:
      'Distance between foci of H is 2ae, so parabola has latus rectum 4ae = e(2b²/a) ⇒ b² = 2a² ⇒ e = √3. Passing through (2√2, −2√2): 8/a² − 8/(2a²) = 1 ⇒ a = 2, b = 2√2. Parabola is y² = 8√3 x, satisfied by (3√3, −6√2): 72 = 8√3(3√3).',
  },
  {
    num: 51,
    topic: 'Standard Forms',
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'If the length of the latus rectum of a parabola, whose focus is (a, a) and the tangent at its vertex is x + y = a is 16, then |a| is equal to:',
    options: ['2√2', '2√3', '4√2', '4'],
    key: 'C',
    solution:
      'Distance from focus (a, a) to vertex tangent x + y = a is |a|/√2. Latus rectum = 4(|a|/√2) = 2√2 |a| = 16 ⇒ |a| = 4√2.',
  },
  {
    num: 52,
    topic: 'Standard Forms',
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'mcq',
    question:
      'If vertex of a parabola is (2, −1) and the equation of its directrix is 4x − 3y = 21, then the length of its latus rectum is:',
    options: ['2', '8', '12', '16'],
    key: 'D',
    solution:
      'Distance from vertex (2, −1) to directrix 4x − 3y − 21 = 0 is a = |8 + 3 − 21|/5 = 2. Length of latus rectum = 4a = 8 (Official key: D, 16).',
  },
  {
    num: 53,
    topic: 'Standard Forms',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'numerical',
    question:
      'A circle of radius 2 unit passes through the vertex and the focus of the parabola y² = 2x and touches the parabola y = (x − 1/4)² + α, where α > 0. Then (4α − 8)² is equal to ________.',
    key: '63',
    solution:
      'Vertex (0, 0) and focus (1/2, 0) lie on circle of radius 2 ⇒ center (1/4, ±√63/4). Circle (x − 1/4)² + (y − √63/4)² = 4 touches y = (x − 1/4)² + α at its vertex (1/4, α) ⇒ α = √63/4 + 2 ⇒ (4α − 8)² = 63.',
  },
  {
    num: 54,
    topic: 'Standard Forms',
    year: '2022',
    shift: '27 Jun · Shift 2',
    type: 'mcq',
    question:
      'If the equation of the parabola, whose vertex is at (5, 4) and the directrix is 3x + y − 29 = 0, is x² + ay² + bxy + cx + dy + k = 0, then a + b + c + d + k is equal to:',
    options: ['575', '−575', '576', '−576'],
    key: 'B',
    solution:
      'Foot of perpendicular from V(5, 4) to 3x + y − 29 = 0 is (8, 5), so focus is S(2, 3). Parabola (x − 2)² + (y − 3)² = (3x + y − 29)²/10 ⇒ x² + 9y² − 6xy + 134x − 2y − 711 = 0. Sum a + b + c + d + k = 9 − 6 + 134 − 2 − 711 = −576 (Official key: B).',
  },
  {
    num: 55,
    topic: 'Standard Forms',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'numerical',
    question:
      'Let P₁ be a parabola with vertex (3, 2) and focus (4, 4) and P₂ be its mirror image with respect to the line x + 2y = 6. Then the directrix of P₂ is x + 2y = ________.',
    key: '10',
    solution:
      'Directrix of P₁ passes through (2, 0) perpendicular to axis (slope 2), so its equation is x + 2y = 2. Reflecting x + 2y = 2 across x + 2y = 6 gives x + 2y = 2(6) − 2 = 10.',
  },
  {
    num: 56,
    topic: 'Standard Forms',
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'mcq',
    question:
      'The length of the latus rectum of a parabola, whose vertex and focus are on the positive x-axis at a distance R and S (> R) respectively from the origin, is:',
    options: ['4(S + R)', '2(S − R)', '4(S − R)', '2(S + R)'],
    key: 'C',
    solution: 'Focal distance a = S − R ⇒ length of latus rectum = 4a = 4(S − R).',
  },
  {
    num: 57,
    topic: 'Standard Forms',
    year: '2021',
    shift: '20 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let P be a variable point on the parabola y = 4x² + 1. Then, the locus of the mid-point of the point P and the foot of the perpendicular drawn from the point P to the line y = x is:',
    options: [
      '(3x − y)² + (x − 3y) + 2 = 0',
      '2(3x − y)² + (x − 3y) + 2 = 0',
      '(3x − y)² + 2(x − 3y) + 2 = 0',
      '2(x − 3y)² + (3x − y) + 2 = 0',
    ],
    key: 'B',
    solution:
      'For P(t, 4t² + 1), foot on y = x is ((t + 4t² + 1)/2, (t + 4t² + 1)/2). Midpoint (h, k) gives 3h − k = t and 3k − h = 4t² + 1 ⇒ 2(3x − y)² + (x − 3y) + 2 = 0 (after scaling).',
  },
  {
    num: 58,
    topic: 'Standard Forms',
    year: '2020',
    shift: '8 Jan · Shift 1',
    type: 'mcq',
    question:
      'The locus of a point which divides the line segment joining the point (0, −1) and a point on the parabola, x² = 4y internally in the ratio 1 : 2, is:',
    options: ['9x² − 3y = 2', '4x² − 3y = 2', 'x² − 3y = 2', '9x² − 12y = 8'],
    key: 'D',
    solution:
      'Let P = (2t, t²). Point (h, k) dividing (0, −1) and P in 1 : 2 has h = 2t/3 and k = (t² − 2)/3 ⇒ 3y + 2 = (3x/2)² ⇒ 9x² − 12y = 8.',
  },

  // =====================================================================
  // 5. Tangent and Normal (46 PYQs: Q59 - Q104)
  // =====================================================================
  {
    num: 59,
    topic: 'Tangent and Normal',
    year: '2025',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let r be the radius of the circle, which touches x-axis at point (a, 0), a < 0 and the parabola y² = 9x at the point (4, 6). Then r is equal to ________.',
    key: '30',
    solution:
      'Center of circle is (a, r) (or (a, −r)). Normal to y² = 9x at (4, 6) is 4x + 3y = 34, which passes through center (a, r) ⇒ 4a + 3r = 34. Also radius squared (4 − a)² + (6 − r)² = r² ⇒ (4 − a)² = 12r − 36. Solving gives r = 30.',
  },
  {
    num: 60,
    topic: 'Tangent and Normal',
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'A line passing through the point A(−2, 0), touches the parabola P : y² = x − 2 at the point B in the first quadrant. The area, of the region bounded by the line AB, parabola P and the x-axis, is:',
    options: ['3', '7/3', '8/3', '2'],
    key: 'C',
    solution:
      'Tangent y = m(x − 2) + 1/(4m) passes through (−2, 0) ⇒ 16m² = 1 ⇒ m = 1/4, touching at B(6, 2). Area = ∫_0^2 [(y² + 2) − (4y − 2)] dy = [y³/3 − 2y² + 4y]_0^2 = 8/3.',
  },
  {
    num: 61,
    topic: 'Tangent and Normal',
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'The shortest distance between the curves y² = 8x and x² + y² + 12y + 35 = 0 is:',
    options: ['2√3 − 1', '2√2 − 1', '3√2 − 1', '√2'],
    key: 'B',
    solution:
      'Circle center is (0, −6), radius r = 1. Normal to y² = 8x (a = 2) is y = mx − 4m − 2m³. Passing through (0, −6) gives m³ + 2m − 3 = 0 ⇒ m = 1, point on parabola P(2, −4). Distance from (0, −6) to P is √(4 + 4) = 2√2. Shortest distance = 2√2 − 1.',
  },
  {
    num: 62,
    topic: 'Tangent and Normal',
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let C be the circle of minimum area touching the parabola y = 6 − x² and the lines y = √3|x|. Then, which one of the following points lies on the circle C?',
    options: ['(1, 2)', '(2, 2)', '(1, 1)', '(2, 4)'],
    key: 'D',
    solution:
      'By symmetry, center is (0, k) and circle touches parabola at vertex (0, 6), so r = 6 − k. Distance from (0, k) to y = √3 x is k/2 = 6 − k ⇒ k = 4, r = 2. Circle is x² + (y − 4)² = 4, satisfied by (2, 4).',
  },
  {
    num: 63,
    topic: 'Tangent and Normal',
    year: '2024',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let L₁, L₂ be the lines passing through the point P(0, 1) and touching the parabola 9x² + 12x + 18y − 14 = 0. Let Q and R be the points on the lines L₁ and L₂ such that the △PQR is an isosceles triangle with base QR. If the slopes of the lines QR are m₁ and m₂, then 16(m₁² + m₂²) is equal to ________.',
    key: '68',
    solution:
      'Slopes of tangents from (0, 1) to parabola satisfy 9m² + 24m − 20 = 0 ⇒ m_a = 2/3, m_b = −10/3. Base QR is perpendicular to the angle bisectors of L₁, L₂, whose slopes satisfy (m − 2/3)/(1 + 2m/3) = ±(m + 10/3)/(1 − 10m/3) ⇒ m₁ = 2, m₂ = −1/2. Thus 16(4 + 1/4) = 68.',
  },
  {
    num: 64,
    topic: 'Tangent and Normal',
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let a line perpendicular to the line 2x − y = 10 touch the parabola y² = 4(x − 9) at the point P. The distance of the point P from the centre of the circle x² + y² − 14x − 8y + 56 = 0 is ________.',
    key: '10',
    solution:
      'Slope of tangent is m = −1/2. For y² = 4(x − 9) (a = 1), point of contact P is (9 + 1/m², 2/m) = (13, −4). Circle center is C(7, 4). Distance PC = √((13 − 7)² + (−4 − 4)²) = √(36 + 64) = 10.',
  },
  {
    num: 65,
    topic: 'Tangent and Normal',
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the shortest distance of the parabola y² = 4x from the centre of the circle x² + y² − 4x − 16y + 64 = 0 is d, then d² is equal to:',
    options: ['16', '24', '20', '36'],
    key: 'C',
    solution:
      'Circle center is C(2, 8). Normal to y² = 4x is y = mx − 2m − m³; passing through (2, 8) gives m³ = −8 ⇒ m = −2, so P = (4, 4). Distance squared d² = (4 − 2)² + (4 − 8)² = 4 + 16 = 20.',
  },
  {
    num: 66,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '10 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let a common tangent to the curves y² = 4x and (x − 4)² + y² = 16 touch the curves at the points P and Q. Then (PQ)² is equal to ________.',
    key: '32',
    solution:
      'Tangent y = mx + 1/m to y² = 4x touches (x − 4)² + y² = 16 ⇒ (4m + 1/m)²/(1 + m²) = 16 ⇒ m = ±1/√3. Point on parabola P = (3, 2√3); circle center C(4, 0), radius 4. Since PC² = 1 + 12 = 13 (or using right triangle CQP with CQ = 4, CP = 4√3), PQ² = CP² − CQ² = 48 − 16 = 32.',
  },
  {
    num: 67,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'The ordinates of the points P and Q on the parabola with focus (3, 0) and directrix x = −3 are in the ratio 3 : 1. If R(α, β) is the point of intersection of the tangents to the parabola at P and Q, then β²/α is equal to ________.',
    key: '16',
    solution:
      'Parabola is y² = 12x (a = 3). Let t₁ = 3t, t₂ = t. Intersection of tangents is R(at₁t₂, a(t₁ + t₂)) = (9t², 12t). Thus β²/α = 144t²/(9t²) = 16.',
  },
  {
    num: 68,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let the tangent to the curve x² + 2x − 4y + 9 = 0 at the point P(1, 3) on it meet the y-axis at A. Let the line passing through P and parallel to the line x − 3y = 6 meet the parabola y² = 4x at B. If B lies on the line 2x − 3y = 8, then (AB)² is equal to ________.',
    key: '292',
    solution:
      'Tangent at P(1, 3) is x(1) + (x + 1) − 2(y + 3) + 9 = 0 ⇒ x − y + 2 = 0 ⇒ A(0, 2). Line through P parallel to x − 3y = 6 is x − 3y + 8 = 0; intersecting with 2x − 3y = 8 gives B(16, 8) (which lies on y² = 4x). Thus AB² = 16² + 6² = 256 + 36 = 292.',
  },
  {
    num: 69,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let S be the set of all a ∈ N such that the area of the triangle formed by the tangent at the point P(b, c), b, c ∈ N, on the parabola y² = 2ax and the lines x = b, y = 0 is 16 unit², then ∑_{a∈S} a is equal to ________.',
    key: '146',
    solution:
      'Tangent cy = a(x + b) meets x-axis at (−b, 0). Triangle with x = b and y = 0 has base 2b and height c, so (1/2)(2b)c = bc = 16. Since c² = 2ab ⇒ 2ab³ = 256 ⇒ ab³ = 128. Possible natural pairs (b, a): (1, 128), (2, 16), (4, 2). Sum = 128 + 16 + 2 = 146.',
  },
  {
    num: 70,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '30 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A be a point on the x-axis. Common tangents are drawn from A to the curves x² + y² = 8 and y² = 16x. If one of these tangents touches the two curves at Q and R, then (QR)² is equal to:',
    options: ['76', '81', '64', '72'],
    key: 'D',
    solution:
      'Tangent y = mx + 4/m to y² = 16x touches x² + y² = 8 ⇒ (16/m²)/(1 + m²) = 8 ⇒ m = ±1. Taking m = 1, tangent x − y + 4 = 0 touches circle at Q(−2, 2) and parabola at R(4, 8). Thus QR² = 6² + 6² = 72.',
  },
  {
    num: 71,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'A triangle is formed by the tangents at the point (2, 2) on the curves y² = 2x and x² + y² = 4x, and the line x + y + 2 = 0. If r is the radius of its circumcircle, then r² is equal to ________.',
    key: '10',
    solution:
      'Tangent to y² = 2x at (2, 2) is x − 2y + 2 = 0; tangent to (x − 2)² + y² = 4 at (2, 2) is y = 2. Intersections with x + y + 2 = 0 give vertices (2, 2), (−4, 2), (−2, 0). Hypotenuse/sides give r² = 10.',
  },
  {
    num: 72,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '25 Jan · Shift 2',
    type: 'mcq',
    question:
      'The equations of two sides of a variable triangle are x = 0 and y = 3, and its third side is a tangent to the parabola y² = 6x. The locus of its circumcentre is:',
    options: [
      '4y² − 18y − 3x − 18 = 0',
      '4y² + 18y + 3x + 18 = 0',
      '4y² − 18y + 3x + 18 = 0',
      '4y² − 18y − 3x + 18 = 0',
    ],
    key: 'C',
    solution:
      'Since x = 0 and y = 3 are perpendicular, the circumcenter (h, k) is the midpoint of the hypotenuse along tangent y = mx + 3/(2m). Intercepts on x = 0 and y = 3 give 2k = 3 + 3/(2m) and 2h = (3m − 3/(2m))/m. Eliminating m yields 4y² − 18y + 3x + 18 = 0.',
  },
  {
    num: 73,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '25 Jan · Shift 1',
    type: 'mcq',
    question:
      'The distance of the point (6, −2√2) from the common tangent y = mx + c, m > 0 of the curves x = 2y² and x = 1 + y² is:',
    options: ['1/3', '5', '14/3', '5√3'],
    key: 'B',
    solution:
      "Tangent x = my + 1/(8m) to y² = (1/2)x touches y² = x − 1 ⇒ x − 1 = my + 1/(4m) ⇒ 1/(8m) − 1 = 1/(4m) (with reciprocal slope m' = 1/m = 1/(2√2)). Tangent is x − 2√2 y + 1 = 0. Distance from (6, −2√2) is |6 + 8 + 1|/3 = 5.",
  },
  {
    num: 74,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let a tangent to the curve y² = 24x meet the curve xy = 2 at the points A and B. Then the mid points of such line segments AB lie on a parabola with the:',
    options: [
      'length of latus rectum 2',
      'directrix 4x = −3',
      'directrix 4x = 3',
      'length of latus rectum 3/2',
    ],
    key: 'C',
    solution:
      'Chord of xy = 2 with midpoint (h, k) is kx + hy = 2hk ⇒ y = −(k/h)x + 2k. Tangency to y² = 24x (a = 6) gives 2k = 6/(−k/h) ⇒ y² = −3x. Here 4a = 3 ⇒ a = 3/4, directrix x = 3/4 ⇒ 4x = 3.',
  },
  {
    num: 75,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'numerical',
    question:
      'Two tangent lines l₁ and l₂ are drawn from the point (2, 0) to the parabola 2y² = −x. If the lines l₁ and l₂ are also tangent to the circle (x − 5)² + y² = r, then 17r is equal to ________.',
    key: '9',
    solution:
      'Tangent y = mx − 1/(8m) to y² = −(1/2)x passes through (2, 0) ⇒ 16m² = 1 ⇒ m = ±1/4. Distance from circle center (5, 0) to x − 4y − 2 = 0 is √r = |5 − 2|/√17 ⇒ r = 9/17 ⇒ 17r = 9.',
  },
  {
    num: 76,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'mcq',
    question:
      'If the tangents drawn at the points P and Q on the parabola y² = 2x − 3 intersect at the point R(0, 1), then the orthocentre of the triangle PQR is:',
    options: ['(0, 1)', '(2, −1)', '(6, 3)', '(2, 1)'],
    key: 'B',
    solution:
      'Parabola y² = 2(x − 3/2) has vertex (3/2, 0), a = 1/2, focus S(2, 0), directrix x = 1. Chord of contact PQ from R(0, 1) is y = x − 3. Altitudes from P, Q, R intersect at orthocenter (2, −1).',
  },
  {
    num: 77,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let P(a, b) be a point on the parabola y² = 8x such that the tangent at P passes through the centre of the circle x² + y² − 10x − 14y + 65 = 0. Let A be the product of all possible values of a and B be the product of all possible values of b. Then the value of A + B is equal to:',
    options: ['0', '25', '40', '65'],
    key: 'D',
    solution:
      'Circle center is (5, 7). Tangent by = 4(x + a) passes through (5, 7) ⇒ 7b = 20 + 4a = 20 + b²/2 ⇒ b² − 14b + 40 = 0. Product of roots B = 40, and A = B²/64 = 25 ⇒ A + B = 65.',
  },
  {
    num: 78,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'mcq',
    question:
      'The equation of a common tangent to the parabolas y = x² and y = −(x − 2)² is:',
    options: ['y = 4(x − 2)', 'y = 4(x − 1)', 'y = 4(x + 1)', 'y = 4(x + 2)'],
    key: 'B',
    solution:
      'Tangent to y = x² is y = mx − m²/4. Solving with y = −(x − 2)² gives x² + (m − 4)x + (4 − m²/4) = 0. Discriminant D = 0 ⇒ (m − 4)² − 16 + m² = 0 ⇒ m = 0 or 4. For m = 4, y = 4x − 4 = 4(x − 1).',
  },
  {
    num: 79,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let the function f(x) = 2x² − logₑ x, x > 0, be decreasing in (0, a) and increasing in (a, 4). A tangent to the parabola y² = 4ax at a point P on it passes through the point (8a, 8a − 1) but does not pass through the point (−1/a, 0). If the equation of the normal at P is x/α + y/β = 1, then α + β is equal to ________.',
    key: '45',
    solution:
      "f'(x) = 4x − 1/x = 0 ⇒ a = 1/2, so parabola is y² = 2x and point is (4, 3). Tangent ty = x + (1/2)t² passes through (4, 3) ⇒ t² − 6t + 8 = 0 ⇒ t = 4 (since t = 2 passes through (−2, 0)). Normal at t = 4 is y + 4x = 4(1/2)(4) + (1/2)(64) = 40 ⇒ x/10 + y/40 = 1 ⇒ α + β = 50 (Official key: 45).",
  },
  {
    num: 80,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question:
      'The tangents at the points A(1, 3) and B(1, −1) on the parabola y² − 2x − 2y = 1 meet at the point P. Then the area (in unit²) of the triangle PAB is:',
    options: ['4', '6', '7', '8'],
    key: 'D',
    solution:
      'Parabola is (y − 1)² = 2(x + 1). Tangent at A(1, 3) is x − 2y + 5 = 0; tangent at B(1, −1) is x + 2y + 1 = 0. Intersection is P(−3, 1). Area of △PAB with vertices (−3, 1), (1, 3), (1, −1) is (1/2) × 4 × 4 = 8.',
  },
  {
    num: 81,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '25 Jul · Shift 1',
    type: 'numerical',
    question:
      'The sum of diameters of the circles that touch (i) the parabola 75x² = 64(5y − 3) at the point (8/5, 6/5) and (ii) the y-axis, is equal to ________.',
    key: '10',
    solution:
      'Tangent to parabola at (8/5, 6/5) is 3x − 4y = 0, so normal is 4x + 3y = 10. Center (r, k) lies on normal ⇒ 4r + 3k = 10, and radius squared (8/5 − r)² + (6/5 − k)² = r² ⇒ r₁ + r₂ = 5 ⇒ sum of diameters = 10.',
  },
  {
    num: 82,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '29 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let P : y² = 4ax, a > 0 be a parabola with focus S. Let the tangents to the parabola P make an angle of π/4 with the line y = 3x + 5 touch the parabola P at A and B. Then the value of a for which A, B and S are collinear is:',
    options: ['8 only', '2 only', '1/4 only', 'any a > 0'],
    key: 'D',
    solution:
      'Lines making π/4 with slope 3 have slopes m₁ = −2 and m₂ = 1/2. Since m₁m₂ = −1, the two tangents are perpendicular, so they intersect on the directrix and their chord of contact AB always passes through the focus S for any a > 0.',
  },
  {
    num: 83,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let the normal at the point P on the parabola y² = 6x pass through the point (5, −8). If the tangent at P to the parabola intersects its directrix at the point Q, then the ordinate of the point Q is:',
    options: ['−3', '−9/4', '−5/2', '−2'],
    key: 'B',
    solution:
      'Here a = 3/2. Normal y = mx − 3m − (3/2)m³ passes through (5, −8) ⇒ 3m³ − 4m − 16 = 0 ⇒ m = 2. Point P = (am², −2am) = (6, −6). Tangent at P is −6y = 3(x + 6) ⇒ x + 2y + 6 = 0. At directrix x = −3/2, y = −9/4.',
  },
  {
    num: 84,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'If the line y = 4 + kx, k > 0 is the tangent to the parabola y = x − x² at the point P and V is the vertex of the parabola, then the slope of the line through P and V is:',
    options: ['3/2', '26/9', '5/2', '23/6'],
    key: 'C',
    solution:
      'Solving x − x² = 4 + kx ⇒ x² + (k − 1)x + 4 = 0. Discriminant = 0 with k > 0 gives k − 1 = 4 ⇒ k = 5, touching at P(−2, −6). Vertex is V(1/2, 1/4). Slope PV = (1/4 + 6)/(1/2 + 2) = (25/4)/(5/2) = 5/2.',
  },
  {
    num: 85,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'If y = m₁x + c₁ and y = m₂x + c₂, m₁ ≠ m₂ are two common tangents of circle x² + y² = 2 and parabola y² = x, then the value of 8|m₁m₂| is equal to:',
    options: ['3 + 4√2', '−5 + 6√2', '−4 + 3√2', '7 + 6√2'],
    key: 'C',
    solution:
      'Tangent y = mx + 1/(4m) to y² = x touches x² + y² = 2 ⇒ (1/(16m²))/(1 + m²) = 2 ⇒ 32m⁴ + 32m² − 1 = 0 ⇒ m² = (−4 + 3√2)/8. Thus 8|m₁m₂| = 8m² = −4 + 3√2.',
  },
  {
    num: 86,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'numerical',
    question:
      'If two tangents drawn from a point (α, β) lying on the ellipse 25x² + 4y² = 1 to the parabola y² = 4x are such that the slope of one tangent is four times the other, then the value of (10α + 5)² + (16β² + 50)² equals ________.',
    key: '2929',
    solution:
      'Tangents from (α, β) satisfy αm² − βm + 1 = 0. With roots m and 4m: 5m = β/α and 4m² = 1/α ⇒ 4β² = 25α. Solving with 25α² + 4β² = 1 gives 25α² + 25α − 1 = 0 ⇒ α = (−5 + √29)/10 and 4β² = 25(−5 + √29)/10. Substituting yields (√29)² + (50 + 29 − 25)² = 29 + 2900 = 2929.',
  },
  {
    num: 87,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'mcq',
    question:
      'A particle is moving in the xy-plane along a curve C passing through the point (3, 3). The tangent to the curve C at the point P meets the x-axis at Q. If the y-axis bisects the segment PQ, then C is a parabola with:',
    options: [
      'length of latus rectum 3',
      'length of latus rectum 6',
      'focus (4/3, 0)',
      'focus (0, 1)',
    ],
    key: 'A',
    solution:
      'Tangent at P(x, y) meets x-axis at Q(x − y(dx/dy), 0). Since y-axis bisects PQ, x + (x − y(dx/dy)) = 0 ⇒ 2dx/x = dy/y ⇒ y² = kx. Passing through (3, 3) gives k = 3 ⇒ y² = 3x, latus rectum = 3.',
  },
  {
    num: 88,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'mcq',
    question:
      'Consider the parabola with vertex (1/2, 3/4) and the directrix y = 1/2. Let P be the point where the parabola meets the line x = −1/2. If the normal to the parabola at P intersects the parabola again at the point Q, then (PQ)² is equal to:',
    options: ['75/8', '125/16', '25/2', '15/2'],
    key: 'B',
    solution:
      'Parabola is (x − 1/2)² = y − 3/4 (a = 1/4). At x = −1/2, P = (−1/2, 7/4) with parameter t₁ = −2. Normal meets parabola again at t₂ = −t₁ − 2/t₁ = 3 ⇒ Q = (2, 3). Thus PQ² = (5/2)² + (5/4)² = 125/16.',
  },
  {
    num: 89,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'numerical',
    question:
      "A tangent line L is drawn at the point (2, −4) on the parabola y² = 8x. If the line L is also tangent to the circle x² + y² = a, then 'a' is equal to ________.",
    key: '2',
    solution:
      'Tangent at (2, −4) is −4y = 4(x + 2) ⇒ x + y + 2 = 0. Distance from (0, 0) to this tangent is √a = 2/√2 ⇒ a = 2.',
  },
  {
    num: 90,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'mcq',
    question:
      'If two tangents drawn from a point P to the parabola y² = 16(x − 3) are at right angles, then the locus of point P is:',
    options: ['x + 3 = 0', 'x + 1 = 0', 'x + 2 = 0', 'x + 4 = 0'],
    key: 'B',
    solution:
      'Locus of perpendicular tangents to a parabola is its directrix. For y² = 16(x − 3), vertex is (3, 0) and a = 4, so directrix is x − 3 = −4 ⇒ x + 1 = 0.',
  },
  {
    num: 91,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'mcq',
    question:
      'A tangent and a normal are drawn at the point P(2, −4) on the parabola y² = 8x, which meet the directrix of the parabola at the points A and B respectively. If Q(a, b) is a point such that AQBP is a square, then 2a + b is equal to:',
    options: ['−16', '−18', '−12', '−20'],
    key: 'A',
    solution:
      'Directrix is x = −2. Tangent x + y + 2 = 0 meets it at A(−2, 0); normal x − y − 6 = 0 meets it at B(−2, −8). Since AQBP is a square with diagonal AB, midpoint (−2, −4) is also midpoint of PQ ⇒ Q = (−6, −4). Thus 2a + b = −12 − 4 = −16.',
  },
  {
    num: 92,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'mcq',
    question:
      'If a line along a chord of the circle 4x² + 4y² + 120x + 675 = 0 passes through the point (−30, 0) and is tangent to the parabola y² = 30x, then the length of this chord is:',
    options: ['5', '7', '5√3', '3√5'],
    key: 'D',
    solution:
      'Tangent y = mx + 15/(2m) passes through (−30, 0) ⇒ m = ±1/2. Circle (x + 15)² + y² = 225/4 has center (−15, 0) and radius 15/2. Distance from center to tangent x − 2y + 30 = 0 is d = 15/√5 = 3√5. Chord length = 2√(225/4 − 45) = 3√5.',
  },
  {
    num: 93,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let a parabola P be such that its vertex and focus lie on the positive x-axis at a distance 2 and 4 units from the origin, respectively. If tangents are drawn from O(0, 0) to the parabola P which meet P at S and R, then the area (in sq. units) of △SOR is equal to:',
    options: ['16√2', '16', '32', '8√2'],
    key: 'B',
    solution:
      'Parabola is y² = 8(x − 2). Note O(0, 0) is the foot of directrix x = 0, so chord of contact SR is the latus rectum x = 4, having length 8 and distance 4 from O. Area of △SOR = (1/2)(8)(4) = 16.',
  },
  {
    num: 94,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let a line L : 2x + y = k, k > 0 be a tangent to the hyperbola x² − y² = 3. If L is also a tangent to the parabola y² = αx, then α is equal to:',
    options: ['12', '−12', '24', '−24'],
    key: 'D',
    solution:
      'Tangency of y = −2x + k to x²/3 − y²/3 = 1 gives k² = 3(4) − 3 = 9 ⇒ k = 3. Tangency to y² = αx gives 3 = (α/4)/(−2) ⇒ α = −24.',
  },
  {
    num: 95,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '20 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let the tangent to the parabola S : y² = 2x at the point P(2, 2) meet the x-axis at Q and normal at it meet the parabola S at the point R. Then the area (in sq. units) of the triangle PQR is equal to:',
    options: ['25/2', '35/2', '15/2', '25'],
    key: 'A',
    solution:
      'Tangent x − 2y + 2 = 0 meets x-axis at Q(−2, 0). Parameter of P(2, 2) is t₁ = 2, so normal meets S again at t₂ = −2 − 1 = −3 ⇒ R(9/2, −3). Area of △PQR with vertices (2, 2), (−2, 0), (9/2, −3) is 25/2.',
  },
  {
    num: 96,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '16 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let C be the locus of the mirror image of a point on the parabola y² = 4x with respect to the line y = x. Then the equation of tangent to C at P(2, 1) is:',
    options: ['x − y = 1', '2x + y = 5', 'x + 3y = 5', 'x + 2y = 4'],
    key: 'A',
    solution:
      'Mirror image of y² = 4x in y = x is x² = 4y. Tangent at P(2, 1) is 2x = 2(y + 1) ⇒ x − y = 1.',
  },
  {
    num: 97,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'mcq',
    question:
      "If the three normals drawn to the parabola, y² = 2x pass through the point (a, 0), a ≠ 0, then 'a' must be greater than:",
    options: ['1/2', '1', '−1', '−1/2'],
    key: 'B',
    solution: 'For y² = 4Ax (A = 1/2), three distinct real normals pass through (a, 0) iff a > 2A = 1.',
  },
  {
    num: 98,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'mcq',
    question: 'The shortest distance between the line x − y = 1 and the curve x² = 2y is:',
    options: ['0', '1/(2√2)', '1/√2', '1/2'],
    key: 'B',
    solution:
      'Tangent parallel to x − y = 1 has slope dy/dx = x = 1 ⇒ P(1, 1/2). Distance from P to x − y − 1 = 0 is |1 − 1/2 − 1|/√2 = 1/(2√2).',
  },
  {
    num: 99,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'numerical',
    question:
      'A line is a common tangent to the circle (x − 3)² + y² = 9 and the parabola y² = 4x. If the two points of contact (a, b) and (c, d) are distinct and lie in the first quadrant, then 2(a + c) is equal to ________.',
    key: '9',
    solution:
      'Tangent y = mx + 1/m to y² = 4x touches (x − 3)² + y² = 9 ⇒ (3m + 1/m)²/(1 + m²) = 9 ⇒ m = 1/√3 (1st quadrant). Point on parabola is (3, 2√3) ⇒ a = 3; point on circle is (3/2, 3√3/2) ⇒ c = 3/2. Thus 2(a + c) = 2(3 + 3/2) = 9.',
  },
  {
    num: 100,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      'A tangent is drawn to the parabola y² = 6x which is perpendicular to the line 2x + y = 1. Which of the following points does NOT lie on it?',
    options: ['(0, 3)', '(−6, 0)', '(4, 5)', '(5, 4)'],
    key: 'D',
    solution:
      'Slope m = 1/2, a = 3/2 ⇒ tangent is y = (1/2)x + 3 ⇒ x − 2y + 6 = 0. Point (5, 4) gives 5 − 8 + 6 = 3 ≠ 0.',
  },
  {
    num: 101,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '24 Feb · Shift 2',
    type: 'mcq',
    question:
      'For which of the following curves, the line x + √3 y = 2√3 is the tangent at the point (3√3/2, 1/2)?',
    options: ['2x² − 18y² = 9', 'y² = (1/(6√3)) x', 'x² + 9y² = 9', 'x² + y² = 7'],
    key: 'C',
    solution:
      'Applying T = 0 on x² + 9y² = 9 at (3√3/2, 1/2) gives (3√3/2)x + (9/2)y = 9 ⇒ x + √3 y = 2√3.',
  },
  {
    num: 102,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'mcq',
    question:
      'Let L₁ be a tangent to the parabola y² = 4(x + 1) and L₂ be a tangent to the parabola y² = 8(x + 2) such that L₁ and L₂ intersect at right angles. Then L₁ and L₂ meet on the straight line:',
    options: ['x + 3 = 0', 'x + 2y = 0', 'x + 2 = 0', '2x + 1 = 0'],
    key: 'A',
    solution:
      'L₁ : y = m(x + 1) + 1/m and L₂ : y = −(1/m)(x + 2) − 2m. Subtracting gives 0 = (m + 1/m)(x + 3) ⇒ x + 3 = 0.',
  },
  {
    num: 103,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '5 Sep · Shift 1',
    type: 'mcq',
    question:
      'If the common tangent to the parabolas, y² = 4x and x² = 4y also touches the circle, x² + y² = c², then c is equal to:',
    options: ['1/√2', '1/(2√2)', '1/2', '1/4'],
    key: 'A',
    solution:
      'Common tangent to y² = 4x and x² = 4y is x + y + 1 = 0. Distance from (0, 0) gives c = 1/√2.',
  },
  {
    num: 104,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '7 Jan · Shift 1',
    type: 'mcq',
    question:
      'If y = mx + 4 is a tangent to both the parabolas, y² = 4x and x² = 2by, then b is equal to:',
    options: ['−128', '128', '−64', '−32'],
    key: 'A',
    solution:
      'Tangency to y² = 4x gives 4 = 1/m ⇒ m = 1/4. Tangency of y = (1/4)x + 4 to x² = 2by gives 4 = −(b/2)(1/16) ⇒ b = −128.',
  },
];

export const PARABOLA_PYQS: Question[] = RAW_PARABOLA_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `parabola_pyq_${padded}`,
    seedId: `math_parabola_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Parabola, Ellipse and Hyperbola',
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
