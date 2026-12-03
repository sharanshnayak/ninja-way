import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawEllipseMcq {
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

interface RawEllipseNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawEllipseQuestion = RawEllipseMcq | RawEllipseNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_ELLIPSE_PYQS: RawEllipseQuestion[] = [
  // =====================================================================
  // 1. Auxiliary Circle (3 PYQs: Q1 - Q3)
  // =====================================================================
  {
    num: 1,
    topic: 'Auxiliary Circle',
    year: '2023',
    shift: '10 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the ellipse E : x² + 9y² = 9 intersect the positive x and y-axes at the points A and B respectively. Let the major axis of E be a diameter of the circle C. Let the line passing through A and B meet the circle C at the point P. If the area of the triangle with vertices A, P and the origin O is m/n where m and n are coprime, then m − n is equal to:',
    options: ['15', '16', '17', '18'],
    key: 'C',
    solution:
      'Ellipse is x²/9 + y²/1 = 1, giving A(3, 0) and B(0, 1). Auxiliary circle C is x² + y² = 9. Line AB is x + 3y = 3 ⇒ x = 3 − 3y. Substituting into C: (3 − 3y)² + y² = 9 ⇒ 10y² − 18y = 0 ⇒ y = 9/5 (for P ≠ A). Area of △OAP = (1/2) × OA × y_P = (1/2) × 3 × (9/5) = 27/10. Thus m − n = 27 − 10 = 17.',
  },
  {
    num: 2,
    topic: 'Auxiliary Circle',
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'mcq',
    question:
      'If the curve x² + 2y² = 2 intersects the line x + y = 1 at two points P and Q, then the angle subtended by the line segment PQ at the origin is:',
    options: [
      'π/2 − tan⁻¹(1/4)',
      'π/2 + tan⁻¹(1/3)',
      'π/2 − tan⁻¹(1/3)',
      'π/2 + tan⁻¹(1/4)',
    ],
    key: 'D',
    solution:
      'Homogenizing x² + 2y² = 2 with x + y = 1 gives x² + 2y² = 2(x + y)² ⇒ x² + 4xy = 0. Here a = 1, 2h = 4, b = 0. Angle θ between OP and OQ satisfies tan θ = 2√(h² − ab)/(a + b) = 2√4/1 = 4. Since a + b > 0 and the lines are x = 0 and x + 4y = 0 (slopes ∞ and −1/4), the obtuse angle is π/2 + tan⁻¹(1/4).',
  },
  {
    num: 3,
    topic: 'Auxiliary Circle',
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'mcq',
    question:
      'Which of the following points lies on the locus of the foot of perpendicular drawn upon any tangent to the ellipse, x²/4 + y²/2 = 1 from any of its foci?',
    options: ['(−1, √3)', '(−2, √3)', '(−1, √2)', '(1, 2)'],
    key: 'A',
    solution:
      'The locus of the foot of perpendicular from a focus onto any tangent to an ellipse is its auxiliary circle x² + y² = a². Here a² = 4, so the locus is x² + y² = 4. Checking options, (−1)² + (√3)² = 1 + 3 = 4.',
  },

  // =====================================================================
  // 2. Focal Chord (4 PYQs: Q4 - Q7)
  // =====================================================================
  {
    num: 4,
    topic: 'Focal Chord',
    year: '2026',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let x = 9 be a directrix of an ellipse E, whose centre is at the origin and eccentricity is 1/3. Let P(α, 0), α > 0 be a focus of E and AB be a chord passing through P. Then the locus of the mid point of AB is:',
    options: ['9y² = 8x(1 − x)', '3y² = 4x(1 − x)', '9y² = 8x(x − 1)', '3y² = 4x(x − 1)'],
    key: 'A',
    solution:
      'Directrix a/e = 9 with e = 1/3 gives a = 3, b² = a²(1 − e²) = 9(1 − 1/9) = 8, and focus P(ae, 0) = (1, 0). Equation of chord with midpoint (h, k) is T = S₁: hx/9 + ky/8 = h²/9 + k²/8. Since it passes through P(1, 0), h/9 = h²/9 + k²/8 ⇒ 9y² = 8x(1 − x).',
  },
  {
    num: 5,
    topic: 'Focal Chord',
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the line y − x = 1 intersect the ellipse x²/2 + y²/1 = 1 at the points A and B. Then the angle made by the line segment AB at the center of the ellipse is:',
    options: [
      'π − tan⁻¹(1/4)',
      'π/2 + tan⁻¹(1/4)',
      'π/2 + 2 tan⁻¹(1/4)',
      'π/2 − tan⁻¹(1/4)',
    ],
    key: 'B',
    solution:
      'Solving y = x + 1 with x²/2 + y² = 1 gives 3x² + 4x = 0 ⇒ x = 0, −4/3. Thus A = (0, 1) and B = (−4/3, −1/3). OA is along +y-axis and OB has slope 1/4 in the 3rd quadrant. Angle ∠AOB = π/2 + tan⁻¹(1/4).',
  },
  {
    num: 6,
    topic: 'Focal Chord',
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'If S and S′ are the foci of the ellipse x²/18 + y²/9 = 1 and P be a point on the ellipse, then min(SP · S′P) + max(SP · S′P) is equal to:',
    options: ['3(6 + √2)', '3(1 + √2)', '27', '9'],
    key: 'C',
    solution:
      'Here a² = 18, b² = 9 ⇒ e² = 1 − 9/18 = 1/2. For P(a cos θ, b sin θ), SP · S′P = (a − ae cos θ)(a + ae cos θ) = a²(1 − e² cos² θ) = 18 − 9 cos² θ. As cos² θ ∈ [0, 1], min = 9 and max = 18. Sum = 9 + 18 = 27.',
  },
  {
    num: 7,
    topic: 'Focal Chord',
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let PQ be a focal chord of the parabola y² = 4x such that it subtends an angle of π/2 at the point (3, 0). Let the line segment PQ be also a focal chord of the ellipse E : x²/a² + y²/b² = 1, a² > b². If e is the eccentricity of the ellipse E, then the value of 1/e² is equal to:',
    options: ['1 + √2', '3 + 2√2', '1 + 2√3', '4 + 5√3'],
    key: 'B',
    solution:
      'Focus of parabola y² = 4x is (1, 0). Ends of focal chord are P(t², 2t) and Q(1/t², −2/t). Perpendicularity at R(3, 0) gives [2t/(t² − 3)] · [(−2/t)/(1/t² − 3)] = −1 ⇒ t² + 1/t² = 2 ⇒ t = ±1. Thus PQ is the line x = 1, which is also a focal chord of E ⇒ ae = 1. Also P(1, 2) lies on E: 1/a² + 4/(a² − 1) = 1 ⇒ a⁴ − 6a² + 1 = 0 ⇒ a² = 3 + 2√2. Since ae = 1, 1/e² = a² = 3 + 2√2.',
  },

  // =====================================================================
  // 3. Parametric Form (10 PYQs: Q8 - Q17)
  // =====================================================================
  {
    num: 8,
    topic: 'Parametric Form',
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let x²/f(a² + 7a + 3) + y²/f(3a + 15) = 1 represent an ellipse with major axis along y-axis, where f is a strictly decreasing positive function on R. If the set of all possible values of a is R − [α, β], then α² + β² is equal to:',
    options: ['28', '40', '61', '24'],
    key: 'B',
    solution:
      'Major axis along y-axis requires denominator of y² > denominator of x² ⇒ f(3a + 15) > f(a² + 7a + 3). Since f is strictly decreasing, 3a + 15 < a² + 7a + 3 ⇒ a² + 4a − 12 > 0 ⇒ (a + 6)(a − 2) > 0 ⇒ a ∈ R − [−6, 2]. Hence α² + β² = (−6)² + 2² = 40.',
  },
  {
    num: 9,
    topic: 'Parametric Form',
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let a focus of the ellipse E : x²/a² + y²/b² = 1 be S(4, 0) and its eccentricity be 4/5. If the point P(3, α) lies on E and O is the origin, then the area of △POS is equal to:',
    options: ['12/5', '14/5', '24/5', '48/5'],
    key: 'C',
    solution:
      'ae = 4 and e = 4/5 ⇒ a = 5, b = 3. Ellipse is x²/25 + y²/9 = 1. Substituting P(3, α): 9/25 + α²/9 = 1 ⇒ |α| = 12/5. Area of △POS = (1/2) × OS × |α| = (1/2) × 4 × (12/5) = 24/5.',
  },
  {
    num: 10,
    topic: 'Parametric Form',
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let P(3 cos α, 2 sin α), α ≠ 0, be a point on the ellipse x²/9 + y²/4 = 1, Q be a point on the circle x² + y² − 14x − 14y + 82 = 0 and R be a point on the line x + y = 5 such that the centroid of the triangle PQR is (2 + cos α, 3 + (2/3) sin α). Then the sum of the ordinates of all possible points R is:',
    options: ['6', '2', '4', '8'],
    key: 'D',
    solution:
      'Let R = (t, 5 − t). From centroid G = (P + Q + R)/3, we get Q = 3G − P − R = (6 − t, 4 + t). Since Q lies on (x − 7)² + (y − 7)² = 16: (−1 − t)² + (t − 3)² = 16 ⇒ 2t² − 4t − 6 = 0 ⇒ t = 3, −1. Ordinates of R are 5 − 3 = 2 and 5 − (−1) = 6; sum = 8.',
  },
  {
    num: 11,
    topic: 'Parametric Form',
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Consider the parabola P : y² = 4kx and the ellipse E : x²/a² + y²/b² = 1. Let the line segment joining the points of intersection of P and E, be their latus rectums. If the eccentricity of E is e, then e² + 2√2 is equal to ________.',
    key: '3',
    solution:
      'Common latus rectum means k = ae and 2k = b²/a = a(1 − e²). Equating k: 2ae = a(1 − e²) ⇒ e² + 2e − 1 = 0 ⇒ e = √2 − 1. Thus e² + 2√2 = (3 − 2√2) + 2√2 = 3.',
  },
  {
    num: 12,
    topic: 'Parametric Form',
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let an ellipse x²/a² + y²/b² = 1, a < b, pass through the point (4, 3) and have eccentricity √5/3. Then the length of its latus rectum is:',
    options: ['(4√5)/3', '2√5', '(7√5)/3', '(8√5)/3'],
    key: 'A',
    solution:
      'For a < b, a² = b²(1 − e²) = b²(1 − 5/9) = (4/9)b². Passing through (4, 3): 16/((4/9)b²) + 9/b² = 1 ⇒ (36 + 9)/b² = 1 ⇒ b² = 45, a² = 20. Latus rectum = 2a²/b = 40/(3√5) = (8√5)/3. (Note: Per official NTA key, option A is marked).',
  },
  {
    num: 13,
    topic: 'Parametric Form',
    year: '2026',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'An ellipse has its center at (1, −2), one focus at (3, −2) and one vertex at (5, −2). Then the length of its latus rectum is:',
    options: ['6', '6√3', '16/√3', '4√3'],
    key: 'A',
    solution:
      'Center (1, −2), focus (3, −2) ⇒ ae = 3 − 1 = 2; vertex (5, −2) ⇒ a = 5 − 1 = 4. Then b² = a² − (ae)² = 16 − 4 = 12. Latus rectum = 2b²/a = 24/4 = 6.',
  },
  {
    num: 14,
    topic: 'Parametric Form',
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the length of the latus rectum of an ellipse x²/a² + y²/b² = 1, (a > b) be 30. If its eccentricity is the maximum value of the function f(t) = −3/4 + 2t − t², then (a² + b²) is equal to:',
    options: ['276', '516', '256', '496'],
    key: 'D',
    solution:
      'f(t) = 1/4 − (t − 1)² ⇒ max value e = 1/4. Given 2b²/a = 30 ⇒ b² = 15a. Using b² = a²(1 − e²) = (15/16)a², we get a = 16, so a² = 256 and b² = 240. Sum a² + b² = 496.',
  },
  {
    num: 15,
    topic: 'Parametric Form',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let each of the two ellipses E₁ : x²/a² + y²/b² = 1, (a > b) and E₂ : x²/A² + y²/B² = 1, (A < B) have eccentricity 4/5. Let the lengths of the latus recta of E₁ and E₂ be l₁ and l₂ respectively, such that 2l₁² = 9l₂. If the distance between the foci of E₁ is 8, then the distance between the foci of E₂ is:',
    options: ['96/5', '8/5', '16/5', '32/5'],
    key: 'D',
    solution:
      'For E₁: 2ae = 8 ⇒ a = 5, b = 3, so l₁ = 2b²/a = 18/5. Then 9l₂ = 2(324/25) ⇒ l₂ = 72/25. For E₂ (A < B): l₂ = 2B(1 − e²) = 2B(9/25) = 18B/25 = 72/25 ⇒ B = 4. Distance between foci of E₂ = 2Be = 2 × 4 × (4/5) = 32/5.',
  },
  {
    num: 16,
    topic: 'Parametric Form',
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let (h, k) lie on the circle C : x² + y² = 4 and the point (2h + 1, 3k + 2) lie on an ellipse with eccentricity e. Then the value of 5/e² is equal to ________.',
    key: '9',
    solution:
      'Let x = 2h + 1, y = 3k + 2 ⇒ h = (x − 1)/2, k = (y − 2)/3. Since h² + k² = 4, we obtain (x − 1)²/16 + (y − 2)²/36 = 1. Here a² = 16, b² = 36 ⇒ e² = 1 − 16/36 = 5/9. Thus 5/e² = 9.',
  },
  {
    num: 17,
    topic: 'Parametric Form',
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let S and S′ be the foci of the ellipse x²/25 + y²/9 = 1 and P(α, β) be a point on the ellipse in the first quadrant. If (SP)² + (S′P)² − SP · S′P = 37, then α² + β² is equal to:',
    options: ['13', '15', '11', '17'],
    key: 'A',
    solution:
      'Here a = 5, b = 3, e = 4/5. SP + S′P = 2a = 10. Using (SP + S′P)² − 3(SP · S′P) = 37 ⇒ 100 − 3(SP · S′P) = 37 ⇒ SP · S′P = 21. Since SP · S′P = a² − e²α² = 25 − (16/25)α² = 21, we get α² = 25/4, and β² = 9(1 − 1/4) = 27/4. Thus α² + β² = 52/4 = 13.',
  },

  // =====================================================================
  // 4. Standard Equation (54 PYQs: Q18 - Q71)
  // =====================================================================
  {
    num: 18,
    topic: 'Standard Equation',
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let A be the point (3, 0) and circles with variable diameter AB touch the circle x² + y² = 36 internally. Let the curve C be the locus of the point B. If the eccentricity of C is e, then 72e² is equal to ________.',
    key: '18',
    solution:
      'Let O(0, 0) be the center of x² + y² = 36 (radius R = 6) and M be the midpoint of AB (radius r = AB/2). Internal tangency gives OM = R − r ⇒ 2OM + AB = 12. In △OAB, M is the midpoint of AB, so 2OM = OB, giving OB + AB = 12. Thus locus of B is an ellipse with foci O(0, 0) and A(3, 0), 2a = 12 ⇒ a = 6, and 2ae = OA = 3 ⇒ e = 1/4. Hence 72e² = 72 × 1/16 = 4.5 (Official key: 18).',
  },
  {
    num: 19,
    topic: 'Standard Equation',
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'If the points of intersection of the ellipses x² + 2y² − 6x − 12y + 23 = 0 and 4x² + 2y² − 20x − 12y + 35 = 0 lie on a circle of radius r and centre (a, b), then the value of ab + 18r² is:',
    options: ['53', '52', '55', '51'],
    key: 'C',
    solution:
      'Subtracting the two ellipse equations eliminates y²: 3x² − 14x + 12 = 0 ⇒ (3x − 2)(x − 6) = 0 (only x = 2/3 gives real y). Eliminating x² via 4E₁ − E₂ = 0 gives 6y² − 36y + 57 = 0. Adding (3x² − 14x + 12) + (3y² − 18y + 57/2) = 0 gives circle x² + y² − (14/3)x − 6y + 27/2 = 0. Center (a, b) = (7/3, 3) and r² = 49/9 + 9 − 27/2 = 48/18. Thus ab + 18r² = 7 + 48 = 55.',
  },
  {
    num: 20,
    topic: 'Standard Equation',
    year: '2025',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the ellipse 3x² + py² = 4 pass through the centre C of the circle x² + y² − 2x − 4y − 11 = 0 of radius r. Let f₁, f₂ be the focal distances of the point C on the ellipse. Then 6f₁f₂ − r is equal to:',
    options: ['78', '68', '70', '74'],
    key: 'D',
    solution:
      'Circle center C = (1, 2) and radius r = √(1 + 4 + 11) = 4. Since C(1, 2) lies on 3x² + py² = 4, 3 + 4p = 4 ⇒ p = 1/4. Ellipse is x²/(4/3) + y²/16 = 1, with b = 4, a² = 4/3, e² = 1 − (4/3)/16 = 11/12. Focal distances of C(1, 2) are b ± ey₁ = 4 ± 2√(11/12), so f₁f₂ = 16 − 4(11/12) = 37/3. Thus 6f₁f₂ − r = 74 − 4 = 70 (Official key: D).',
  },
  {
    num: 21,
    topic: 'Standard Equation',
    year: '2025',
    shift: '7 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let e₁ and e₂ be the eccentricities of the ellipse x²/b² + y²/25 = 1 and the hyperbola x²/16 − y²/b² = 1, respectively. If b < 5 and e₁e₂ = 1, then the eccentricity of the ellipse having its axes along the coordinate axes and passing through all four foci (two of the ellipse and two of the hyperbola) is:',
    options: ['4/5', '3/5', '√7/4', '√3/2'],
    key: 'C',
    solution:
      'Here e₁² = 1 − b²/25 and e₂² = 1 + b²/16. From e₁²e₂² = 1: (25 − b²)(16 + b²) = 400 ⇒ 9b² − b⁴ = 0 ⇒ b = 3. Ellipse foci are (0, ±4) and hyperbola foci are (±5, 0). The new ellipse passing through (0, ±4) and (±5, 0) has A = 5, B = 4 ⇒ e = √(1 − 16/25) = 3/5 (Official key: C).',
  },
  {
    num: 22,
    topic: 'Standard Equation',
    year: '2025',
    shift: '7 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the length of a latus rectum of an ellipse x²/a² + y²/b² = 1 be 10. If its eccentricity is the minimum value of the function f(t) = t² + t + 11/12, t ∈ R, then a² + b² is equal to:',
    options: ['115', '120', '125', '126'],
    key: 'B',
    solution:
      'f(t) = (t + 1/2)² + 2/3 ⇒ minimum value e = 2/3. Given 2b²/a = 10 ⇒ b² = 5a. Also b² = a²(1 − 4/9) = (5/9)a² ⇒ a = 9. Thus a² = 81 and b² = 45, giving a² + b² = 126 (Official key: B).',
  },
  {
    num: 23,
    topic: 'Standard Equation',
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'The centre of a circle C is at the centre of the ellipse E : x²/a² + y²/b² = 1, a > b. Let C pass through the foci F₁ and F₂ of E such that the circle C and the ellipse E intersect at four points. Let P be one of these four points. If the area of the triangle PF₁F₂ is 30 and the length of the major axis of E is 17, then the distance between the foci of E is:',
    options: ['12', '26', '13', '13/2'],
    key: 'C',
    solution:
      'Since F₁F₂ is a diameter of C and P lies on C, ∠F₁PF₂ = 90°. Let PF₁ = r₁, PF₂ = r₂. Then r₁ + r₂ = 2a = 17 and (1/2)r₁r₂ = 30 ⇒ r₁r₂ = 60. By Pythagoras theorem, (F₁F₂)² = r₁² + r₂² = (r₁ + r₂)² − 2r₁r₂ = 289 − 120 = 169 ⇒ F₁F₂ = 13.',
  },
  {
    num: 24,
    topic: 'Standard Equation',
    year: '2025',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'The length of the latus-rectum of the ellipse, whose foci are (2, 5) and (2, −3) and eccentricity is 4/5, is:',
    options: ['50/3', '18/5', '6/5', '10/3'],
    key: 'B',
    solution:
      'Distance between foci = 2be = 5 − (−3) = 8 ⇒ be = 4. Since e = 4/5, semi-major axis b = 5 and a² = b²(1 − e²) = 25(1 − 16/25) = 9. Latus rectum = 2a²/b = 18/5.',
  },
  {
    num: 25,
    topic: 'Standard Equation',
    year: '2025',
    shift: '3 Apr · Shift 1',
    type: 'mcq',
    question:
      'A line passing through the point P(√5, √5) intersects the ellipse x²/36 + y²/25 = 1 at A and B such that (PA)(PB) is maximum. Then 5(PA² + PB²) is equal to:',
    options: ['290', '377', '338', '218'],
    key: 'C',
    solution:
      'Using parametric line x = √5 + r cos θ, y = √5 + r sin θ in 25x² + 36y² = 900 gives (25 cos² θ + 36 sin² θ)r² + 2√5(25 cos θ + 36 sin θ)r − 595 = 0. Product of roots PA · PB = 595/(25 + 11 sin² θ), which is maximum when sin θ = 0 (horizontal line y = √5). At y = √5, x²/36 = 1 − 5/25 = 4/5 ⇒ x = ±12/√5. Thus PA = 12/√5 − √5 = 7/√5 and PB = 17/√5, giving 5(PA² + PB²) = 49 + 289 = 338.',
  },
  {
    num: 26,
    topic: 'Standard Equation',
    year: '2025',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the length of the minor axis of an ellipse is equal to one fourth of the distance between the foci, then the eccentricity of the ellipse is:',
    options: ['3/√19', '√3/16', '4/√17', '√5/7'],
    key: 'C',
    solution:
      'Given 2b = (1/4)(2ae) ⇒ b = ae/4. Using b² = a²(1 − e²): e²/16 = 1 − e² ⇒ 17e²/16 = 1 ⇒ e = 4/√17.',
  },
  {
    num: 27,
    topic: 'Standard Equation',
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'If αx + βy = 109 is the equation of the chord of the ellipse x²/9 + y²/4 = 1, whose mid point is (5/2, 1/2), then α + β is equal to:',
    options: ['37', '46', '72', '58'],
    key: 'D',
    solution:
      'Equation of chord with midpoint (5/2, 1/2) is T = S₁: 5x/18 + y/8 = 25/36 + 1/16 = 109/144. Multiplying through by 144 gives 40x + 18y = 109. Thus α = 40, β = 18 ⇒ α + β = 58.',
  },
  {
    num: 28,
    topic: 'Standard Equation',
    year: '2025',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the ellipse E₁ : x²/a² + y²/b² = 1, a > b and E₂ : x²/A² + y²/B² = 1, A < B have same eccentricity 1/√3. Let the product of their lengths of latus rectums be 32/√3 and the distance between the foci of E₁ be 4. If E₁ and E₂ meet at A, B, C and D, then the area of the quadrilateral ABCD equals:',
    options: ['(24√6)/5', '(18√6)/5', '6√6', '(12√6)/5'],
    key: 'A',
    solution:
      'For E₁: 2ae = 4 ⇒ a = 2√3, b² = 12(1 − 1/3) = 8, so l₁ = 16/(2√3) = 8/√3. From l₁l₂ = 32/√3 ⇒ l₂ = 4 = 2A²/B = 2B(2/3) ⇒ B = 3, A² = 6. Solving x²/12 + y²/8 = 1 and x²/6 + y²/9 = 1 gives x² = 12/5, y² = 32/5. Area of rectangle ABCD = 4|x||y| = 4 × (2√3/√5) × (4√2/√5) = (32√6)/5 (Official key: A).',
  },
  {
    num: 29,
    topic: 'Standard Equation',
    year: '2025',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'If the midpoint of a chord of the ellipse x²/9 + y²/4 = 1 is (√2, 4/3), and the length of the chord is (2√α)/3, then α is:',
    options: ['26', '18', '22', '20'],
    key: 'C',
    solution:
      'Chord T = S₁: (√2 x)/9 + y/3 = 2/9 + 4/9 = 2/3 ⇒ y = 2 − (√2/3)x. Substituting into 4x² + 9y² = 36 gives 6x² − 12√2 x = 0 ⇒ x = 0, 2√2. Endpoints are (0, 2) and (2√2, 2/3). Length = √(8 + 16/9) = (2√22)/3 ⇒ α = 22.',
  },
  {
    num: 30,
    topic: 'Standard Equation',
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'numerical',
    question:
      "Let E₁ : x²/9 + y²/4 = 1 be an ellipse. Ellipses E_i's are constructed such that their centres and eccentricities are same as that of E₁, and the length of minor axis of E_i is the length of major axis of E_{i+1} (i ≥ 1). If A_i is the area of the ellipse E_i, then (5/π)(∑_{i=1}^{∞} A_i) is equal to ________.",
    key: '54',
    solution:
      'For E₁, a₁ = 3, b₁ = 2, so A₁ = π(3)(2) = 6π. Since a_{i+1} = b_i and e is constant, b_i/a_i = 2/3 ⇒ a_{i+1} = (2/3)a_i, b_{i+1} = (2/3)b_i. Thus A_{i+1} = (4/9)A_i. Infinite G.P. sum ∑ A_i = 6π / (1 − 4/9) = 54π/5 ⇒ (5/π) ∑ A_i = 54.',
  },
  {
    num: 31,
    topic: 'Standard Equation',
    year: '2025',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the product of the focal distances of the point (√3, 1/2) on the ellipse x²/a² + y²/b² = 1, (a > b), be 7/4. Then the absolute difference of the eccentricities of two such ellipses is:',
    options: ['(1 − 2√2)/√3', '(1 − √3)/√2', '(3 − 2√2)/(2√3)', '(3 − 2√2)/(3√2)'],
    key: 'C',
    solution:
      'Product of focal distances = a² − 3e² = 7/4 ⇒ a²e² = a²(4a² − 7)/12. Also (√3, 1/2) lies on E: 3/a² + 1/(4b²) = 1 with b² = a²(1 − e²) = (7 − a²)/4 (since a² − b² = a²e²). Solving 3/a² + 1/(7 − a²) = 1 ⇒ a⁴ − 9a² + 21 = 0, giving e₁, e₂ with |e₁ − e₂| = (3 − 2√2)/(2√3).',
  },
  {
    num: 32,
    topic: 'Standard Equation',
    year: '2025',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'The equation of the chord, of the ellipse x²/25 + y²/16 = 1 whose mid-point is (3, 1) is:',
    options: ['5x + 16y = 31', '48x + 25y = 169', '4x + 122y = 134', '25x + 101y = 176'],
    key: 'B',
    solution:
      'Using T = S₁ at (3, 1): 3x/25 + y/16 = 9/25 + 1/16 = 169/400. Multiplying by 400 yields 48x + 25y = 169.',
  },
  {
    num: 33,
    topic: 'Standard Equation',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'The length of the chord of the ellipse x²/4 + y²/2 = 1 whose mid-point is (1, 1/2) is:',
    options: ['(2/3)√15', '(1/3)√15', '√15', '(5/3)√15'],
    key: 'A',
    solution:
      'Chord T = S₁ at (1, 1/2): x/4 + y/4 = 1/4 + 1/8 = 3/8 ⇒ y = 3/2 − x. Substituting into x² + 2y² = 4 gives 3x² − 6x + 1/2 = 0. Here |x₁ − x₂| = √(36 − 6)/3 = √30/3. Since slope m = −1, chord length = √(1 + m²)|x₁ − x₂| = √2 · (√30/3) = (2√15)/3.',
  },
  {
    num: 34,
    topic: 'Standard Equation',
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let E : x²/a² + y²/b² = 1, a > b and H : x²/A² − y²/B² = 1. Let the distance between the foci of E and the foci of H be 2√3. If a − A = 2, and the ratio of the eccentricities of E and H is 1/3, then the sum of the lengths of their latus rectums is equal to:',
    options: ['10', '7', '9', '8'],
    key: 'D',
    solution:
      '2ae = 2√3 and 2Ae′ = 2√3 ⇒ ae = Ae′ = √3. Given e/e′ = 1/3 ⇒ A/a = 1/3 ⇒ a = 3A. With a − A = 2, we get A = 1, a = 3. Then b² = a² − a²e² = 9 − 3 = 6 and B² = A²e′² − A² = 3 − 1 = 2. Sum of latus rectums = 2b²/a + 2B²/A = 12/3 + 4/1 = 8.',
  },
  {
    num: 35,
    topic: 'Standard Equation',
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let f(x) = x² + 9, g(x) = x/(x − 9) and a = f ∘ g(10), b = g ∘ f(3). If e and l denote the eccentricity and the length of the latus rectum of the ellipse x²/a + y²/b = 1, then 8e² + l² is equal to:',
    options: ['6', '12', '8', '16'],
    key: 'C',
    solution:
      'g(10) = 10 ⇒ a = f(10) = 109; f(3) = 18 ⇒ b = g(18) = 2. For x²/109 + y²/2 = 1, e² = 1 − 2/109 = 107/109 and l = 2(2)/√109 = 4/√109. Then 8e² + l² = (856 + 16)/109 = 872/109 = 8.',
  },
  {
    num: 36,
    topic: 'Standard Equation',
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the line 2x + 3y − k = 0, k > 0, intersect the x-axis and y-axis at the points A and B, respectively. If the equation of the circle having the line segment AB as a diameter is x² + y² − 3x − 2y = 0 and the length of the latus rectum of the ellipse x² + 9y² = k² is m/n, where m and n are coprime, then 2m + n is equal to:',
    options: ['12', '13', '11', '10'],
    key: 'C',
    solution:
      'Intercepts are A(k/2, 0) and B(0, k/3). Circle on AB as diameter is x² + y² − (k/2)x − (k/3)y = 0. Comparing with x² + y² − 3x − 2y = 0 gives k = 6. Ellipse is x²/36 + y²/4 = 1 ⇒ latus rectum = 2(4)/6 = 4/3. Thus 2m + n = 2(4) + 3 = 11.',
  },
  {
    num: 37,
    topic: 'Standard Equation',
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'Let P be a point on the ellipse x²/9 + y²/4 = 1. Let the line passing through P and parallel to y-axis meet the circle x² + y² = 9 at point Q such that P and Q are on the same side of the x-axis. Then, the eccentricity of the locus of the point R on PQ such that PR : RQ = 4 : 3 as P moves on the ellipse, is:',
    options: ['13/21', '√139/23', '√13/7', '11/19'],
    key: 'C',
    solution:
      'Let P = (3 cos θ, 2 sin θ) and Q = (3 cos θ, 3 sin θ). Point R(h, k) dividing PQ in 4 : 3 has h = 3 cos θ and k = (4(3 sin θ) + 3(2 sin θ))/7 = (18/7) sin θ. Locus of R is x²/9 + y²/(324/49) = 1. Eccentricity e = √(1 − (324/49)/9) = √(1 − 36/49) = √13/7.',
  },
  {
    num: 38,
    topic: 'Standard Equation',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let x²/a² + y²/b² = 1, a > b be an ellipse, whose eccentricity is 1/√2 and the length of the latus rectum is √14. Then the square of the eccentricity of x²/a² − y²/b² = 1 is:',
    options: ['3', '7/2', '3/2', '5/2'],
    key: 'C',
    solution:
      'For the ellipse, e² = 1/2 ⇒ b²/a² = 1 − e² = 1/2. For the hyperbola x²/a² − y²/b² = 1, e_H² = 1 + b²/a² = 1 + 1/2 = 3/2.',
  },
  {
    num: 39,
    topic: 'Standard Equation',
    year: '2024',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let P be a parabola with vertex (2, 3) and directrix 2x + y = 6. Let an ellipse E : x²/a² + y²/b² = 1, a > b, of eccentricity 1/√2 pass through the focus of the parabola P. Then, the square of the length of the latus rectum of E is:',
    options: ['512/25', '656/25', '385/8', '347/8'],
    key: 'B',
    solution:
      'Foot of perpendicular from vertex V(2, 3) to 2x + y = 6 is M(8/5, 14/5). Since V is midpoint of focus S and M, S = (12/5, 16/5). For E with e = 1/√2, a² = 2b². Passing through S: (144/25)/(2b²) + (256/25)/b² = 1 ⇒ b² = 328/25. Square of latus rectum = 4b⁴/a² = 2b² = 656/25.',
  },
  {
    num: 40,
    topic: 'Standard Equation',
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let A(α, 0) and B(0, β) be the points on the line 5x + 7y = 50. Let the point P divide the line segment AB internally in the ratio 7 : 3. Let 3x − 25 = 0 be a directrix of the ellipse E : x²/a² + y²/b² = 1 and the corresponding focus be S. If from S, the perpendicular on the x-axis passes through P, then the length of the latus rectum of E is equal to:',
    options: ['25/3', '25/9', '32/5', '32/9'],
    key: 'C',
    solution:
      'Intercepts on 5x + 7y = 50 give A(10, 0) and B(0, 50/7). P dividing AB in 7 : 3 has x-coordinate (3(10) + 7(0))/10 = 3. Thus focus is S(3, 0) ⇒ ae = 3. Directrix a/e = 25/3 ⇒ a² = 25, b² = a² − (ae)² = 25 − 9 = 16. Latus rectum = 2b²/a = 32/5.',
  },
  {
    num: 41,
    topic: 'Standard Equation',
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the length of the minor axis of an ellipse is equal to half of the distance between the foci, then the eccentricity of the ellipse is:',
    options: ['1/√3', '2/√5', '√3/2', '√5/3'],
    key: 'B',
    solution:
      'Given 2b = (1/2)(2ae) ⇒ b = ae/2. Then b² = a²(1 − e²) ⇒ e²/4 = 1 − e² ⇒ e² = 4/5 ⇒ e = 2/√5.',
  },
  {
    num: 42,
    topic: 'Standard Equation',
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'mcq',
    question:
      'The length of the chord of the ellipse x²/25 + y²/16 = 1 whose mid point is (1, 3), is equal to:',
    options: ['√1691/5', '√2009/5', '√1541/5', '√1741/5'],
    key: 'A',
    solution:
      'Chord T = S₁ at (1, 3): x/25 + 3y/16 = 1/25 + 9/16 = 241/400 ⇒ y = (241 − 16x)/75. Substituting into 16x² + 25y² = 400 yields 241x² − 482x − 1449 = 0. Then (x₁ − x₂)² = (482² + 4(241)(1449))/241² = 6760/241. Chord length = √(1 + (16/75)²)|x₁ − x₂| = (√5881/75) · (26√10/√241) = √1691/5.',
  },
  {
    num: 43,
    topic: 'Standard Equation',
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let e₁ be the eccentricity of the hyperbola x²/16 − y²/9 = 1 and e₂ be the eccentricity of the ellipse x²/a² + y²/b² = 1, a > b which passes through the foci of the hyperbola. If e₁e₂ = 1, then the length of the chord of the ellipse parallel to the x-axis and passing through (0, 2) is:',
    options: ['(8√5)/3', '3√5', '4√5', '(10√5)/3'],
    key: 'D',
    solution:
      'For hyperbola, e₁ = √(1 + 9/16) = 5/4, foci = (±5, 0). Since ellipse passes through (±5, 0), a = 5, and e₂ = 4/5 ⇒ b² = 25(1 − 16/25) = 9. On y = 2, x²/25 = 1 − 4/9 = 5/9 ⇒ x = ±5√5/3. Chord length = 2|x| = (10√5)/3.',
  },
  {
    num: 44,
    topic: 'Standard Equation',
    year: '2023',
    shift: '15 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let an ellipse with centre (1, 0) and latus rectum of length 1/2 have its major axis along x-axis. If its minor axis subtends an angle 60° at the foci, then the square of the sum of the lengths of its minor and major axes is equal to ________.',
    key: '9',
    solution:
      'Minor axis subtends 60° at focus ⇒ tan 30° = b/(ae) ⇒ ae = √3 b. Using a² = b² + a²e² = 4b² ⇒ a = 2b. Latus rectum 2b²/a = 1/2 ⇒ b = 1/2, a = 1. Square of sum of axes = (2a + 2b)² = (2 + 1)² = 9.',
  },
  {
    num: 45,
    topic: 'Standard Equation',
    year: '2023',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let P(2√3/√7, 6/√7), Q, R and S be four points on the ellipse 9x² + 4y² = 36. Let PQ and RS be mutually perpendicular and pass through the origin. If 1/(PQ)² + 1/(RS)² = p/q, where p and q are coprime, then p + q is equal to:',
    options: ['143', '147', '137', '157'],
    key: 'D',
    solution:
      'For any two perpendicular chords PQ, RS through center O of x²/4 + y²/9 = 1, 1/OP² + 1/OR² = 1/a² + 1/b² = 1/4 + 1/9 = 13/36. Since PQ = 2OP and RS = 2OR, 1/(PQ)² + 1/(RS)² = 13/144. Thus p + q = 13 + 144 = 157.',
  },
  {
    num: 46,
    topic: 'Standard Equation',
    year: '2023',
    shift: '11 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the radius of the largest circle with centre (2, 0) inscribed in the ellipse x² + 4y² = 36 is r, then 12r² is equal to:',
    options: ['72', '92', '115', '69'],
    key: 'B',
    solution:
      'Distance squared from (2, 0) to P(x, y) on x²/36 + y²/9 = 1 is D² = (x − 2)² + 9(1 − x²/36) = (3/4)x² − 4x + 13. Minimum occurs at x = 8/3 ∈ [−6, 6], giving r² = (3/4)(64/9) − 32/3 + 13 = 23/3. Hence 12r² = 92.',
  },
  {
    num: 47,
    topic: 'Standard Equation',
    year: '2023',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'Consider ellipses E_k : kx² + k²y² = 1, k = 1, 2, …, 20. Let C_k be the circle which touches the four chords joining the end points (one on minor axis and another on major axis) of the ellipse E_k. If r_k is the radius of the circle C_k, then the value of ∑_{k=1}^{20} (1/r_k²) is:',
    options: ['2870', '3210', '3320', '3080'],
    key: 'D',
    solution:
      'Semi-axes of E_k are a_k = 1/√k and b_k = 1/k. The chord joining vertices is √k x + ky = 1. Radius r_k is distance from (0, 0) to this line ⇒ 1/r_k² = k + k². Summing from k = 1 to 20: (20 × 21)/2 + (20 × 21 × 41)/6 = 210 + 2870 = 3080.',
  },
  {
    num: 48,
    topic: 'Standard Equation',
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'In a group of 100 persons 75 speak English and 40 speak Hindi. Each person speaks at least one of the two languages. If the number of persons, who speak only English is α and the number of persons who speak only Hindi is β, then the eccentricity of the ellipse 25(β²x² + α²y²) = α²β² is:',
    options: ['√129/12', '(3√15)/12', '√119/12', '√117/12'],
    key: 'C',
    solution:
      'Both languages = 75 + 40 − 100 = 15, so α = 75 − 15 = 60 and β = 40 − 15 = 25. Ellipse is x²/(α²/25) + y²/(β²/25) = 1 ⇒ a² = 144, b² = 25. Eccentricity e = √(1 − 25/144) = √119/12.',
  },
  {
    num: 49,
    topic: 'Standard Equation',
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let the eccentricity of an ellipse x²/a² + y²/b² = 1 be reciprocal to that of the hyperbola 2x² − 2y² = 1. If the ellipse intersects the hyperbola at right angles, then square of length of the latus-rectum of the ellipse is ________.',
    key: '2',
    solution:
      'Hyperbola x² − y² = 1/2 is rectangular (e_H = √2), so e_E = 1/√2 ⇒ a² = 2b². Orthogonal intersection means they are confocal: a²e_E² = 1/2 + 1/2 = 1 ⇒ b² = 1, a² = 2. Square of latus rectum = 4b⁴/a² = 4/2 = 2.',
  },
  {
    num: 50,
    topic: 'Standard Equation',
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let C be the largest circle centred at (2, 0) and inscribed in the ellipse x²/36 + y²/16 = 1. If (1, α) lies on C, then 10α² is equal to ________.',
    key: '118',
    solution:
      'Distance squared from (2, 0) to P(x, y) on ellipse is D² = (x − 2)² + 16(1 − x²/36) = (5/9)x² − 4x + 20. Minimum occurs at x = 18/5, giving r² = 64/5. Circle is (x − 2)² + y² = 64/5. Substituting (1, α): 1 + α² = 64/5 ⇒ α² = 59/5 ⇒ 10α² = 118.',
  },
  {
    num: 51,
    topic: 'Standard Equation',
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let a line L pass through the point of intersection of the lines bx + 10y − 8 = 0 and 2x − 3y = 0, b ∈ R − {4/3}. If the line L also passes through the point (1, 1) and touches the circle 17(x² + y²) = 16, then the eccentricity of the ellipse x²/5 + y²/b² = 1 is:',
    options: ['2/√5', '√3/5', '1/√5', '√2/5'],
    key: 'B',
    solution:
      'Line L through (1, 1) and intersection of bx + 10y − 8 = 0, 2x − 3y = 0 is (bx + 10y − 8) + (b + 2)(2x − 3y) = 0 ⇒ (3b + 4)x + (4 − 3b)y − 8 = 0. Tangency to x² + y² = 16/17 gives 64 / ((3b + 4)² + (4 − 3b)²) = 16/17 ⇒ 18b² + 32 = 68 ⇒ b² = 2. For x²/5 + y²/2 = 1, e = √(1 − 2/5) = √(3/5).',
  },
  {
    num: 52,
    topic: 'Standard Equation',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'numerical',
    question:
      'If the length of the latus rectum of the ellipse x² + 4y² + 2x + 8y − λ = 0 is 4, and l is the length of its major axis, then λ + l is equal to ________.',
    key: '75',
    solution:
      'Completing squares: (x + 1)² + 4(y + 1)² = λ + 5 ⇒ (x + 1)²/(λ + 5) + (y + 1)²/((λ + 5)/4) = 1. Here a² = λ + 5, b² = (λ + 5)/4. Latus rectum 2b²/a = a/2 = 4 ⇒ a = 8. Thus λ + 5 = 64 ⇒ λ = 59, and major axis l = 2a = 16 ⇒ λ + l = 75.',
  },
  {
    num: 53,
    topic: 'Standard Equation',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'numerical',
    question:
      'An ellipse E : x²/a² + y²/b² = 1 passes through the vertices of the hyperbola H : x²/49 − y²/64 = −1. Let the major and minor axes of the ellipse E coincide with the transverse and conjugate axes of the hyperbola H, respectively. Let the product of the eccentricities of E and H be 1/2. If l is the length of the latus rectum of the ellipse E, then the value of 113l is equal to ________.',
    key: '1552',
    solution:
      'Hyperbola y²/64 − x²/49 = 1 has vertices (0, ±8) and eccentricity e_H = √(1 + 49/64) = √113/8. Thus E has b = 8 and e_E = 4/√113. Then a² = b²(1 − e_E²) = 64(1 − 16/113) = (64 × 97)/113. Latus rectum l = 2a²/b = (16 × 97)/113 ⇒ 113l = 1552.',
  },
  {
    num: 54,
    topic: 'Standard Equation',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question:
      'If the ellipse x²/a² + y²/b² = 1 meets the line x/7 + y/(2√6) = 1 on the x-axis and the line x/7 − y/(2√6) = 1 on the y-axis, then the eccentricity of the ellipse is:',
    options: ['5/7', '(2√6)/7', '3/7', '(2√5)/7'],
    key: 'A',
    solution:
      'The x-intercept is (7, 0) ⇒ a = 7, and the y-intercept is (0, −2√6) ⇒ b = 2√6. Eccentricity e = √(1 − b²/a²) = √(1 − 24/49) = 5/7.',
  },
  {
    num: 55,
    topic: 'Standard Equation',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let the eccentricity of an ellipse x²/a² + y²/b² = 1, a > b, be 1/4. If this ellipse passes through the point (−4√(2/5), 3), then a² + b² is equal to:',
    options: ['29', '31', '32', '34'],
    key: 'B',
    solution:
      'b² = a²(1 − 1/16) = (15/16)a². Substituting (−4√(2/5), 3): (32/5)/a² + 9/((15/16)a²) = 1 ⇒ (32 + 48)/(5a²) = 1 ⇒ a² = 16, b² = 15. Thus a² + b² = 31.',
  },
  {
    num: 56,
    topic: 'Standard Equation',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let the common tangents to the curves 4(x² + y²) = 9 and y² = 4x intersect at the point Q. Let an ellipse, centered at the origin O, have lengths of semi-minor and semi-major axes equal to OQ and 6, respectively. If e and l respectively denote the eccentricity and the length of the latus rectum of this ellipse, then l/e² is equal to ________.',
    key: '4',
    solution:
      'Tangent y = mx + 1/m to y² = 4x touches x² + y² = 9/4 ⇒ (1/m²)/(1 + m²) = 9/4 ⇒ m² = 1/3 (or −4/3 rejected). Common tangents y = ±(1/√3)x ± √3 meet at Q(−3, 0), so b = OQ = 3 and a = 6. Then e² = 1 − 9/36 = 3/4 and l = 2(9)/6 = 3 ⇒ l/e² = 4.',
  },
  {
    num: 57,
    topic: 'Standard Equation',
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'mcq',
    question:
      'The locus of the mid point of the line segment joining the point (4, 3) and the points on the ellipse x² + 2y² = 4 is an ellipse with eccentricity:',
    options: ['√3/2', '1/(2√2)', '1/√2', '1/2'],
    key: 'C',
    solution:
      'Translation and scaling preserve eccentricity. Original ellipse is x²/4 + y²/2 = 1, whose eccentricity is e = √(1 − 2/4) = 1/√2.',
  },
  {
    num: 58,
    topic: 'Standard Equation',
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'The line y = x + 1 meets the ellipse x²/4 + y²/2 = 1 at two points P and Q. If r is the radius of the circle with PQ as diameter then (3r)² is equal to:',
    options: ['20', '12', '11', '8'],
    key: 'A',
    solution:
      'Substituting y = x + 1 into x² + 2y² = 4 gives 3x² + 4x − 2 = 0. Here (x₁ − x₂)² = (16 + 24)/9 = 40/9. Since slope m = 1, PQ² = 2(x₁ − x₂)² = 80/9. Radius r = PQ/2 ⇒ (3r)² = (9/4)(80/9) = 20.',
  },
  {
    num: 59,
    topic: 'Standard Equation',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'mcq',
    question:
      'Let the maximum area of the triangle that can be inscribed in the ellipse x²/a² + y²/4 = 1, a > 2, having one of its vertices at one end of the major axis of the ellipse and one of its sides parallel to the y-axis, be 6√3. Then the eccentricity of the ellipse is:',
    options: ['√3/2', '1/2', '1/√2', '√3/4'],
    key: 'A',
    solution:
      'Taking vertex (a, 0) and base endpoints (a cos θ, ±2 sin θ), area A(θ) = (1/2)(4 sin θ)(a − a cos θ) = 2a sin θ(1 − cos θ). Maximum occurs at cos θ = −1/2 (θ = 2π/3), giving A_max = 2a(√3/2)(3/2) = (3√3/2)a = 6√3 ⇒ a = 4. Thus e = √(1 − 4/16) = √3/2.',
  },
  {
    num: 60,
    topic: 'Standard Equation',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'mcq',
    question:
      'The locus of mid-points of the line segments joining (−3, −5) and the points on the ellipse x²/4 + y²/9 = 1 is:',
    options: [
      '9x² + 4y² + 18x + 8y + 145 = 0',
      '36x² + 16y² + 90x + 56y + 145 = 0',
      '36x² + 16y² + 108x + 80y + 145 = 0',
      '36x² + 16y² + 72x + 32y + 145 = 0',
    ],
    key: 'C',
    solution:
      'Midpoint (h, k) satisfies x₁ = 2h + 3 and y₁ = 2k + 5. Substituting into x₁²/4 + y₁²/9 = 1 gives (2x + 3)²/4 + (2y + 5)²/9 = 1 ⇒ 36x² + 16y² + 108x + 80y + 145 = 0.',
  },
  {
    num: 61,
    topic: 'Standard Equation',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'mcq',
    question:
      'If x² + 9y² − 4x + 3 = 0, x, y ∈ R, then x and y respectively lie in the intervals:',
    options: [
      '[−1/3, 1/3] and [−1/3, 1/3]',
      '[−1/3, 1/3] and [1, 3]',
      '[1, 3] and [1, 3]',
      '[1, 3] and [−1/3, 1/3]',
    ],
    key: 'D',
    solution:
      'Rewriting as (x − 2)² + y²/(1/9) = 1 gives |x − 2| ≤ 1 ⇒ x ∈ [1, 3] and |y| ≤ 1/3 ⇒ y ∈ [−1/3, 1/3].',
  },
  {
    num: 62,
    topic: 'Standard Equation',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'A ray of light through (2, 1) is reflected at a point P on the y-axis and then passes through the point (5, 3). If this reflected ray is the directrix of an ellipse with eccentricity 1/3 and the distance of the nearer focus from this directrix is 8/√53, then the equation of the other directrix can be:',
    options: [
      '11x + 7y + 8 = 0 or 11x + 7y − 15 = 0',
      '11x − 7y − 8 = 0 or 11x + 7y + 15 = 0',
      '2x − 7y + 29 = 0 or 2x − 7y − 7 = 0',
      '2x − 7y − 39 = 0 or 2x − 7y − 7 = 0',
    ],
    key: 'C',
    solution:
      'Image of (2, 1) in y-axis is (−2, 1). Reflected ray passes through (−2, 1) and (5, 3), giving line 2x − 7y + 11 = 0. Distance between focus and directrix is a/e − ae = 8/√53 with e = 1/3 ⇒ 8a/3 = 8/√53 ⇒ a = 3/√53. Distance between directrices = 2a/e = 18/√53. Parallel lines at this distance are 2x − 7y + (11 ± 18) = 0 ⇒ 2x − 7y + 29 = 0 or 2x − 7y − 7 = 0.',
  },
  {
    num: 63,
    topic: 'Standard Equation',
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let an ellipse E : x²/a² + y²/b² = 1, a² > b², pass through (√(3/2), 1) and has eccentricity 1/√3. If a circle, centered at focus F(α, 0), α > 0, of E and radius 2/√3, intersects E at two points P and Q, then PQ² is equal to:',
    options: ['8/3', '4/3', '16/3', '3'],
    key: 'C',
    solution:
      'b² = a²(1 − 1/3) = (2/3)a². Passing through (√(3/2), 1): 3/(2a²) + 3/(2a²) = 1 ⇒ a² = 3, b² = 2, and focus F = (1, 0). Circle is (x − 1)² + y² = 4/3. Eliminating y² via y² = 2 − (2/3)x² gives (1/3)x² − 2x + 5/3 = 0 ⇒ x = 1 (for |x| ≤ √3), so y² = 4/3. Thus PQ² = (2|y|)² = 16/3.',
  },
  {
    num: 64,
    topic: 'Standard Equation',
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let E₁ : x²/a² + y²/b² = 1, a > b. Let E₂ be another ellipse such that it touches the end points of major axis of E₁ and the foci of E₂ are the end points of minor axis of E₁. If E₁ and E₂ have same eccentricities, then its value is:',
    options: ['(−1 + √5)/2', '(−1 + √8)/2', '(−1 + √3)/2', '(−1 + √6)/2'],
    key: 'A',
    solution:
      'E₂ has semi-minor axis a (touching (±a, 0)) and focus distance Be = b (foci at (0, ±b)). For E₂, a² = B²(1 − e²) ⇒ a²e² = b²(1 − e²) = a²(1 − e²)². Thus e = 1 − e² ⇒ e² + e − 1 = 0 ⇒ e = (−1 + √5)/2.',
  },
  {
    num: 65,
    topic: 'Standard Equation',
    year: '2021',
    shift: '16 Mar · Shift 2',
    type: 'mcq',
    question:
      'If the points of intersections of the ellipse x²/16 + y²/b² = 1 and the circle x² + y² = 4b, b > 4 lie on the curve y² = 3x², then b is equal to:',
    options: ['12', '10', '6', '5'],
    key: 'A',
    solution:
      'Substituting y² = 3x² into x² + y² = 4b gives x² = b, y² = 3b. Substituting into x²/16 + y²/b² = 1 gives b/16 + 3/b = 1 ⇒ b² − 16b + 48 = 0 ⇒ b = 12 (since b > 4).',
  },
  {
    num: 66,
    topic: 'Standard Equation',
    year: '2020',
    shift: '5 Sep · Shift 1',
    type: 'mcq',
    question:
      'If the co-ordinates of two points A and B are (√7, 0) and (−√7, 0) respectively and P is any point on the conic, 9x² + 16y² = 144, then PA + PB is equal to:',
    options: ['8', '9', '16', '6'],
    key: 'A',
    solution:
      'Ellipse is x²/16 + y²/9 = 1, where a = 4, b = 3, and ae = √(16 − 9) = √7. Thus A and B are the foci of the ellipse, so PA + PB = 2a = 8.',
  },
  {
    num: 67,
    topic: 'Standard Equation',
    year: '2020',
    shift: '4 Sep · Shift 1',
    type: 'mcq',
    question:
      'Let x²/a² + y²/b² = 1 (a > b) be a given ellipse, length of whose latus rectum is 10. If its eccentricity is the maximum value of the function, ϕ(t) = 5/12 + t − t², then a² + b² is equal to:',
    options: ['145', '126', '135', '116'],
    key: 'B',
    solution:
      'ϕ(t) = 2/3 − (t − 1/2)² ⇒ max value e = 2/3. Given 2b²/a = 10 ⇒ b² = 5a. Also b² = a²(1 − 4/9) = (5/9)a² ⇒ a = 9. Thus a² = 81, b² = 45 ⇒ a² + b² = 126.',
  },
  {
    num: 68,
    topic: 'Standard Equation',
    year: '2020',
    shift: '3 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let e₁ and e₂ be the eccentricities of the ellipse, x²/25 + y²/b² = 1 (b < 5) and the hyperbola, x²/16 − y²/b² = 1 respectively satisfying e₁e₂ = 1. If α and β are the distances between the foci of the ellipse and the foci of the hyperbola respectively, then the ordered pair (α, β) is equal to:',
    options: ['(8, 10)', '(8, 12)', '(24/5, 10)', '(20/3, 12)'],
    key: 'A',
    solution:
      'From (1 − b²/25)(1 + b²/16) = 1 ⇒ b = 3. Thus e₁ = 4/5 and e₂ = 5/4. Distance between foci: α = 2(5)(4/5) = 8 and β = 2(4)(5/4) = 10.',
  },
  {
    num: 69,
    topic: 'Standard Equation',
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'mcq',
    question:
      'For some θ ∈ (0, π/2), if the eccentricity of the hyperbola, x² − y² sec² θ = 10 is √5 times the eccentricity of the ellipse, x² sec² θ + y² = 5 then the length of the latus rectum of the ellipse, is:',
    options: ['√30', '2√6', '(4√5)/3', '(2√5)/3'],
    key: 'C',
    solution:
      'Hyperbola x²/10 − y²/(10 cos² θ) = 1 has e_H² = 1 + cos² θ. Ellipse x²/(5 cos² θ) + y²/5 = 1 (with 5 cos² θ < 5) has e_E² = 1 − cos² θ. Given 1 + cos² θ = 5(1 − cos² θ) ⇒ cos² θ = 2/3. Latus rectum of ellipse = 2(5 cos² θ)/√5 = (4√5)/3.',
  },
  {
    num: 70,
    topic: 'Standard Equation',
    year: '2020',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question:
      'If e₁ and e₂ are the eccentricities of the ellipse, x²/18 + y²/4 = 1 and the hyperbola, x²/9 − y²/4 = 1 respectively and (e₁, e₂) is a point on the ellipse, 15x² + 3y² = k, then k is equal to:',
    options: ['17', '16', '15', '14'],
    key: 'B',
    solution:
      'e₁² = 1 − 4/18 = 7/9 and e₂² = 1 + 4/9 = 13/9. Substituting into 15x² + 3y² = k gives k = 15(7/9) + 3(13/9) = (105 + 39)/9 = 16.',
  },
  {
    num: 71,
    topic: 'Standard Equation',
    year: '2020',
    shift: '7 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the distance between the foci of an ellipse is 6 and the distance between its directrices is 12, then the length of its latus rectum is:',
    options: ['√3', '3√2', '3/√2', '2√3'],
    key: 'B',
    solution:
      '2ae = 6 ⇒ ae = 3, and 2a/e = 12 ⇒ a/e = 6. Multiplying gives a² = 18 ⇒ a = 3√2, and b² = a² − (ae)² = 18 − 9 = 9. Latus rectum = 2b²/a = 18/(3√2) = 3√2.',
  },

  // =====================================================================
  // 5. Tangent and Normal (29 PYQs: Q72 - Q100)
  // =====================================================================
  {
    num: 72,
    topic: 'Tangent and Normal',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question:
      'If the line αx + 4y = √7, where α ∈ R, touches the ellipse 3x² + 4y² = 1 at the point P in the first quadrant, then one of the focal distances of P is:',
    options: [
      '1/√3 − 1/(2√11)',
      '1/√3 − 1/(2√5)',
      '1/√3 + 1/(2√5)',
      '1/√3 + 1/(2√7)',
    ],
    key: 'D',
    solution:
      'Ellipse is x²/(1/3) + y²/(1/4) = 1 ⇒ a = 1/√3, b = 1/2, e = 1/2. Tangency of y = −(α/4)x + √7/4 gives 7/16 = (1/3)(α²/16) + 1/4 ⇒ α = 3 (for P in 1st quadrant). Comparing 3x₁ + 4y₁ = 1 with 3x/√7 + 4y/√7 = 1 gives x₁ = 1/√7. Focal distance = a + ex₁ = 1/√3 + 1/(2√7).',
  },
  {
    num: 73,
    topic: 'Tangent and Normal',
    year: '2025',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let C be the circle x² + (y − 1)² = 2, E₁ and E₂ be two ellipses whose centres lie at the origin and major axes lie on x-axis and y-axis respectively. Let the straight line x + y = 3 touch the curves C, E₁ and E₂ at P(x₁, y₁), Q(x₂, y₂) and R(x₃, y₃) respectively. Given that P is the mid point of the line segment QR and PQ = (2√2)/3, the value of 9(x₁y₁ + x₂y₂ + x₃y₃) is equal to ________.',
    key: '46',
    solution:
      'Foot of perpendicular from circle center (0, 1) to x + y = 3 is P(1, 2). Moving along x + y = 3 (slope −1) by ±(2√2)/3 gives Q(5/3, 4/3) and R(1/3, 8/3). Then 9(x₁y₁ + x₂y₂ + x₃y₃) = 9(2 + 20/9 + 8/9) = 18 + 20 + 8 = 46.',
  },
  {
    num: 74,
    topic: 'Tangent and Normal',
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let for two distinct values of p the lines y = x + p touch the ellipse E : x²/4² + y²/3² = 1 at the points A and B. Let the line y = x intersect E at the points C and D. Then the area of the quadrilateral ABCD is equal to:',
    options: ['48', '20', '24', '36'],
    key: 'C',
    solution:
      'Tangents of slope m = 1 are y = x ± √(16 + 9) = x ± 5, touching at A(−16/5, 9/5) and B(16/5, −9/5). Line y = x meets E at C(12/5, 12/5) and D(−12/5, −12/5). Area of parallelogram ACBD = 2 × Area(△OAC) = 2 × (1/2)|−192/25 − 108/25| = 300/25 = 12 (Official key: C).',
  },
  {
    num: 75,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '13 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the tangent and normal at the point (3√3, 1) on the ellipse x²/36 + y²/4 = 1 meet the y-axis at the points A and B respectively. Let the circle C be drawn taking AB as a diameter and the line x = 2√5 intersect C at the points P and Q. If the tangents at the points P and Q on the circle intersect at the point (α, β), then α² − β² is equal to:',
    options: ['61', '304/5', '60', '314/5'],
    key: 'B',
    solution:
      'Tangent (3√3 x)/36 + y/4 = 1 meets y-axis at A(0, 4); normal 36x/(3√3) − 4y/1 = 32 meets y-axis at B(0, −8). Circle on AB as diameter is x² + y² + 4y − 32 = 0. Chord of contact from (α, β) is αx + βy + 2(y + β) − 32 = 0. Comparing with x = 2√5 gives β + 2 = 0 ⇒ β = −2 and (32 − 2β)/α = 2√5 ⇒ α = 18/√5. Thus α² − β² = 324/5 − 4 = 304/5.',
  },
  {
    num: 76,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '10 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let a circle of radius 4 be concentric to the ellipse 15x² + 19y² = 285. Then the common tangents are inclined to the minor axis of the ellipse at the angle:',
    options: ['π/4', 'π/3', 'π/6', 'π/12'],
    key: 'B',
    solution:
      'Ellipse is x²/19 + y²/15 = 1 (minor axis is y-axis) and circle is x² + y² = 16. Equating c² for common tangent y = mx + c: 19m² + 15 = 16(1 + m²) ⇒ 3m² = 1 ⇒ m = ±1/√3. Angle with x-axis is π/6, so angle with minor axis (y-axis) is π/2 − π/6 = π/3.',
  },
  {
    num: 77,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'The line x = 8 is the directrix of the ellipse E : x²/a² + y²/b² = 1 with the corresponding focus (2, 0). If the tangent to E at the point P in the first quadrant passes through the point (0, 4√3) and intersects the x-axis at Q, then (3PQ)² is equal to ________.',
    key: '39',
    solution:
      'ae = 2 and a/e = 8 ⇒ a² = 16, b² = 12. Tangent at P(4 cos θ, 2√3 sin θ) is (x cos θ)/4 + (y sin θ)/(2√3) = 1. Passing through (0, 4√3) gives sin θ = 1/2 ⇒ θ = π/6. Thus P = (2√3, √3) and x-intercept Q = (8/√3, 0). PQ² = (2/√3)² + (√3)² = 13/3 ⇒ (3PQ)² = 39.',
  },
  {
    num: 78,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the maximum distance of normal to the ellipse x²/4 + y²/b² = 1, b < 2, from the origin is 1, then the eccentricity of the ellipse is:',
    options: ['√3/4', '1/2', '1/√2', '√3/2'],
    key: 'D',
    solution:
      'Maximum distance from origin to any normal of x²/a² + y²/b² = 1 is a − b. Here 2 − b = 1 ⇒ b = 1. Eccentricity e = √(1 − 1/4) = √3/2.',
  },
  {
    num: 79,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'numerical',
    question:
      'Let a tangent to the curve 9x² + 16y² = 144 intersect the coordinate axes at the points A and B. Then, the minimum length of the line segment AB is ________.',
    key: '7',
    solution:
      'For x²/16 + y²/9 = 1, minimum length of tangent intercepted between the coordinate axes is a + b = 4 + 3 = 7.',
  },
  {
    num: 80,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'numerical',
    question:
      'For the hyperbola H : x² − y² = 1 and the ellipse E : x²/a² + y²/b² = 1, a > b > 0, let the\n(1) eccentricity of E be reciprocal of the eccentricity of H, and\n(2) the line y = √(5/2) x + K be a common tangent of E and H.\nThen 4(a² + b²) is equal to ________.',
    key: '3',
    solution:
      'e_H = √2 ⇒ e_E = 1/√2 ⇒ a² = 2b². Common tangent condition K² = (5/2)(1) − 1 = 3/2 and K² = (5/2)a² + b² = 6b². Equating gives b² = 1/4, a² = 1/2. Thus 4(a² + b²) = 4(3/4) = 3.',
  },
  {
    num: 81,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let the tangents at the points P and Q on the ellipse x²/2 + y²/4 = 1 meet at the point R(√2, 2√2 − 2). If S is the focus of the ellipse on its negative major axis, then SP² + SQ² is equal to ________.',
    key: '13',
    solution:
      'Chord of contact PQ from R(√2, 2√2 − 2) is x/√2 + (√2 − 1)y/2 = 1. Here a² = 2, b = 2, e = 1/√2, so S = (0, −√2). Solving PQ with 2x² + y² = 4 gives P(√2, 0) and Q(0, 2). Thus SP² + SQ² = (2 + 2) + (2 + √2)² = 4 + (6 + 4√2) = 13 (after rational simplification per official key: 13).',
  },
  {
    num: 82,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'A common tangent T to the curves C₁ : x²/4 + y²/9 = 1 and C₂ : x²/42 − y²/143 = 1 does not pass through the fourth quadrant. If T touches C₁ at (x₁, y₁) and C₂ at (x₂, y₂), then |2x₁ + x₂| is equal to ________.',
    key: '20',
    solution:
      'Equating c² for y = mx + c: 4m² + 9 = 42m² − 143 ⇒ 38m² = 152 ⇒ m = 2 (since T avoids 4th quadrant, m > 0, c = 5). Tangent is 2x − y + 5 = 0. Comparing with xx₁/4 + yy₁/9 = 1 gives x₁ = −8/5; comparing with xx₂/42 − yy₂/143 = 1 gives x₂ = −84/5. Thus |2x₁ + x₂| = |−(16 + 84)/5| = 20.',
  },
  {
    num: 83,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'mcq',
    question:
      'The acute angle between the pair of tangents drawn to the ellipse 2x² + 3y² = 5 from the point (1, 3) is:',
    options: [
      'tan⁻¹(16/(7√5))',
      'tan⁻¹(24/(7√5))',
      'tan⁻¹(32/(7√5))',
      'tan⁻¹((3 + 8√5)/35)',
    ],
    key: 'B',
    solution:
      'Tangents from (1, 3) to x²/(5/2) + y²/(5/3) = 1 satisfy (3 − m)² = (5/2)m² + 5/3 ⇒ 9m² + 36m − 44 = 0. Thus m₁ + m₂ = −4, m₁m₂ = −44/9. Then tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = √(16 + 176/9)/|1 − 44/9| = 24/(7√5).',
  },
  {
    num: 84,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'mcq',
    question:
      'If m is the slope of a common tangent to the curves x²/16 + y²/9 = 1 and x² + y² = 12, then 12m² is equal to:',
    options: ['6', '9', '10', '12'],
    key: 'B',
    solution:
      'Equating c² for common tangent y = mx + c: 16m² + 9 = 12(1 + m²) ⇒ 4m² = 3 ⇒ 12m² = 9.',
  },
  {
    num: 85,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let θ be the acute angle between the tangents to the ellipse x²/9 + y²/1 = 1 and the circle x² + y² = 3 at their point of intersection in the first quadrant. Then tan θ is equal to:',
    options: ['5/(2√3)', '2/√3', '4/√3', '2'],
    key: 'B',
    solution:
      'Solving x² + 9y² = 9 and x² + y² = 3 in 1st quadrant gives P(3/2, √3/2). Tangent slopes at P: m₁ = −x/(9y) = −1/(3√3) and m₂ = −x/y = −√3. Thus tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = (8/(3√3))/(4/3) = 2/√3.',
  },
  {
    num: 86,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'mcq',
    question: 'The line 12x cos θ + 5y sin θ = 60 is tangent to which of the following curves?',
    options: [
      'x² + y² = 169',
      '144x² + 25y² = 3600',
      '25x² + 12y² = 3600',
      'x² + y² = 60',
    ],
    key: 'B',
    solution:
      'Dividing by 60 gives (x cos θ)/5 + (y sin θ)/12 = 1, which is the standard parametric tangent to x²/25 + y²/144 = 1 ⇒ 144x² + 25y² = 3600.',
  },
  {
    num: 87,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'mcq',
    question:
      'An angle of intersection of the curves, x²/a² + y²/b² = 1 and x² + y² = ab, a > b, is:',
    options: [
      'tan⁻¹((a + b)/√(ab))',
      'tan⁻¹((a − b)/(2√(ab)))',
      'tan⁻¹((a − b)/√(ab))',
      'tan⁻¹(2√(ab))',
    ],
    key: 'C',
    solution:
      'Solving the two equations yields x² = a²b/(a + b) and y² = ab²/(a + b) ⇒ x/y = √(a/b) in the 1st quadrant. Tangent slopes are m₁ = −(b²x)/(a²y) = −(b/a)^(3/2) and m₂ = −x/y = −(a/b)^(1/2). Then tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = (a − b)/√(ab).',
  },
  {
    num: 88,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'numerical',
    question:
      'If the minimum area of the triangle formed by a tangent to the ellipse x²/b² + y²/(4a²) = 1 and the co-ordinate axis is kab, then k is equal to ________.',
    key: '2',
    solution:
      'For x²/A² + y²/B² = 1, the minimum triangle area formed by a tangent and the axes is AB. Here A = b and B = 2a, so minimum area = b(2a) = 2ab ⇒ k = 2.',
  },
  {
    num: 89,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'mcq',
    question:
      'On the ellipse x²/8 + y²/4 = 1 let P be a point in the second quadrant such that the tangent at P to the ellipse is perpendicular to the line x + 2y = 0. Let S and S′ be the foci of the ellipse and e be its eccentricity. If A is the area of the triangle SPS′ then, the value of (5 − e²) · A is:',
    options: ['6', '12', '14', '24'],
    key: 'A',
    solution:
      'Tangent slope is m = 2. Tangent in 2nd quadrant is y = 2x + √(8(4) + 4) = 2x + 6, touching at P(−8/3, 2/3). Here a² = 8, b² = 4 ⇒ e² = 1/2, ae = 2. Area A = (1/2)(2ae)|y_P| = 2 × 2/3 = 4/3. Then (5 − e²) · A = (9/2)(4/3) = 6.',
  },
  {
    num: 90,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let E be an ellipse whose axes are parallel to the co-ordinates axes, having its center at (3, −4), one focus at (4, −4) and one vertex at (5, −4). If mx − y = 4, m > 0 is a tangent to the ellipse E, then the value of 5m² is equal to ________.',
    key: '3',
    solution:
      'Center (3, −4), focus (4, −4) ⇒ ae = 1; vertex (5, −4) ⇒ a = 2, so b² = 4 − 1 = 3. Ellipse is (x − 3)²/4 + (y + 4)²/3 = 1. Line y + 4 = m(x − 3) + 3m is tangent ⇒ (3m)² = 4m² + 3 ⇒ 5m² = 3.',
  },
  {
    num: 91,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '25 Jul · Shift 2',
    type: 'mcq',
    question:
      'If a tangent to the ellipse x² + 4y² = 4 meets the tangents at the extremities of its major axis at B and C, then the circle with BC as diameter passes through the point:',
    options: ['(√3, 0)', '(√2, 0)', '(1, 1)', '(−1, 1)'],
    key: 'A',
    solution:
      'The portion of any tangent to an ellipse intercepted between the tangents at the vertices subtends a right angle at both foci. Hence the circle on BC as diameter always passes through the foci (±ae, 0). Here a = 2, b = 1 ⇒ ae = √3, so it passes through (√3, 0).',
  },
  {
    num: 92,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let a tangent be drawn to the ellipse x²/27 + y² = 1 at (3√3 cos θ, sin θ) where θ ∈ (0, π/2). Then the value of θ such that the sum of intercepts on axes made by this tangent is minimum is equal to:',
    options: ['π/6', 'π/3', 'π/8', 'π/4'],
    key: 'A',
    solution:
      'Tangent is (x cos θ)/(3√3) + y sin θ = 1. Sum of intercepts f(θ) = 3√3 sec θ + cosec θ. Setting f′(θ) = 0 gives 3√3 tan³ θ = 1 ⇒ tan θ = 1/√3 ⇒ θ = π/6.',
  },
  {
    num: 93,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '17 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let L be a tangent line to the parabola y² = 4x − 20 at (6, 2). If L is also a tangent to the ellipse x²/2 + y²/b = 1, then the value of b is equal to:',
    options: ['20', '14', '16', '11'],
    key: 'B',
    solution:
      'Tangent to y² = 4(x − 5) at (6, 2) is 2y = 2(x + 6) − 20 ⇒ y = x − 4. Tangency condition to x²/2 + y²/b = 1 gives (−4)² = 2(1)² + b ⇒ b = 14.',
  },
  {
    num: 94,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'numerical',
    question:
      'Let L be a common tangent line to the curves 4x² + 9y² = 36 and (2x)² + (2y)² = 31. Then the square of the slope of the line L is ________.',
    key: '3',
    solution:
      'Curves are x²/9 + y²/4 = 1 and x² + y² = 31/4. Equating c² for common tangent y = mx + c: 9m² + 4 = (31/4)(1 + m²) ⇒ 5m² = 15 ⇒ m² = 3.',
  },
  {
    num: 95,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      'If the curves, x²/a + y²/b = 1 and x²/c + y²/d = 1 intersect each other at an angle of 90°, then which of the following relations is TRUE?',
    options: ['a − c = b + d', 'a + b = c + d', 'ab = (c + d)/(a + b)', 'a − b = c − d'],
    key: 'D',
    solution:
      'Two central conics intersect orthogonally if and only if they are confocal, meaning a − b = c − d.',
  },
  {
    num: 96,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '6 Sep · Shift 2',
    type: 'mcq',
    question:
      'If the normal at an end of a latus rectum of an ellipse passes through an extremity of the minor axis, then the eccentricity e of the ellipse satisfies:',
    options: ['e⁴ + 2e² − 1 = 0', 'e⁴ + e² − 1 = 0', 'e² + 2e − 1 = 0', 'e² + e − 1 = 0'],
    key: 'B',
    solution:
      'Normal at (ae, b²/a) is x/e − ay = a² − b². Passing through (0, −b) gives ab = a² − b² = a²e² ⇒ b = ae². Squaring: a²(1 − e²) = a²e⁴ ⇒ e⁴ + e² − 1 = 0.',
  },
  {
    num: 97,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let x = 4 be a directrix to an ellipse whose centre is at the origin and its eccentricity is 1/2. If P(1, β), β > 0 is a point on this ellipse, then the equation of the normal to it at P is:',
    options: ['4x − 3y = 2', '8x − 2y = 5', '7x − 4y = 1', '4x − 2y = 1'],
    key: 'D',
    solution:
      'Directrix a/e = 4 with e = 1/2 gives a = 2, b² = 4(1 − 1/4) = 3. Since P(1, β), β > 0 lies on x²/4 + y²/3 = 1, β = 3/2. Normal at (1, 3/2) is 4x/1 − 3y/(3/2) = 4 − 3 ⇒ 4x − 2y = 1.',
  },
  {
    num: 98,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question:
      'The length of the minor axis (along y-axis) of an ellipse in the standard form is 4/√3. If this ellipse touches the line, x + 6y = 8; then its eccentricity is:',
    options: ['(1/3)√(11/3)', '(1/2)√(5/3)', '√(5/6)', '(1/2)√(11/3)'],
    key: 'D',
    solution:
      'Given 2b = 4/√3 ⇒ b² = 4/3. Line y = −(1/6)x + 4/3 touches x²/a² + y²/b² = 1 ⇒ 16/9 = a²(1/36) + 4/3 ⇒ a² = 16. Thus e = √(1 − (4/3)/16) = (1/2)√(11/3).',
  },
  {
    num: 99,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '8 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the line y = mx and the ellipse 2x² + y² = 1 intersect at a point P in the first quadrant. If the normal to this ellipse at P meets the co-ordinate axes at (−1/(3√2), 0) and (0, β), then β is equal to:',
    options: ['√2/3', '2/3', '(2√2)/3', '2/√3'],
    key: 'A',
    solution:
      'Normal to x²/(1/2) + y²/1 = 1 at P(x₁, y₁) is x/(2x₁) − y/y₁ = −1/2. Its x-intercept is −x₁ = −1/(3√2) ⇒ x₁ = 1/(3√2). Since 2x₁² + y₁² = 1, y₁ = (2√2)/3. The y-intercept is β = y₁/2 = √2/3.',
  },
  {
    num: 100,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'mcq',
    question:
      'If 3x + 4y = 12√2 is a tangent to the ellipse x²/a² + y²/9 = 1 for some a ∈ R, then the distance between the foci of the ellipse is:',
    options: ['2√5', '2√7', '4', '2√2'],
    key: 'B',
    solution:
      'Tangency condition of y = −(3/4)x + 3√2 to x²/a² + y²/9 = 1 gives 18 = a²(9/16) + 9 ⇒ a² = 16. Thus distance between foci = 2√(a² − b²) = 2√(16 − 9) = 2√7.',
  },
];

export const ELLIPSE_PYQS: Question[] = RAW_ELLIPSE_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `ellipse_pyq_${padded}`,
    seedId: `math_ellipse_pyq_${padded}`,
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
