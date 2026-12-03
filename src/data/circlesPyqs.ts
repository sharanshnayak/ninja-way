import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawCirclesMcq {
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

interface RawCirclesNumerical {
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

type RawCirclesQuestion = RawCirclesMcq | RawCirclesNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const RAW_CIRCLES_PYQS: RawCirclesQuestion[] = [
  // =====================================================================
  // 1. Equation of a Circle (59 PYQs: Q1 - Q59)
  // =====================================================================
  {
    num: 1,
    topic: 'Equation of a Circle',
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'Consider the circle C : x² + y² − 6x − 8y − 11 = 0. Let a variable chord AB of the circle C subtend a right angle at the origin. If the locus of the foot of the perpendicular drawn from the origin on the chord AB is the circle x² + y² − αx − βy − γ = 0, then α + β + 2γ is equal to ________.',
    key: '18',
  },
  {
    num: 2,
    topic: 'Equation of a Circle',
    year: '2026',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question:
      'Let the line x − y = 4 intersect the circle C : (x − 4)² + (y + 3)² = 9 at the points Q and R. If P(α, β) is a point on C such that PQ = PR, then (6α + 8β)² is equal to ________.',
    key: '18',
  },
  {
    num: 3,
    topic: 'Equation of a Circle',
    year: '2026',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the point P be the vertex of the parabola y = x² − 6x + 12. If a line passing through the point P intersects the circle x² + y² − 2x − 4y + 3 = 0 at the points R and S, then the maximum value of (PR + PS)² is:',
    options: ['10', '20', '25', '5'],
    key: 'B',
  },
  {
    num: 4,
    topic: 'Equation of a Circle',
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let P be a moving point on the circle x² + y² − 6x − 8y + 21 = 0. Then, the maximum distance of P from the vertex of the parabola x² + 6x + y + 13 = 0 is equal to:',
    options: ['8', '10', '12', '9'],
    key: 'D',
  },
  {
    num: 5,
    topic: 'Equation of a Circle',
    year: '2026',
    shift: '28 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the circle x² + y² = 4 intersect x-axis at the points A(a, 0), a > 0 and B(b, 0). Let P(2 cos α, 2 sin α), 0 < α < π/2 and Q(2 cos β, 2 sin β) be two points such that (α − β) = π/2. Then the point of intersection of AQ and BP lies on:',
    options: [
      'x² + y² − 4x − 4 = 0',
      'x² + y² − 4x − 4y = 0',
      'x² + y² − 4x − 4y − 4 = 0',
      'x² + y² − 4y − 4 = 0',
    ],
    key: 'D',
  },
  {
    num: 6,
    topic: 'Equation of a Circle',
    year: '2026',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let y = x be the equation of a chord of the circle C₁ (in the closed half-plane x ≥ 0) of diameter 10 passing through the origin. Let C₂ be another circle described on the given chord as its diameter. If the equation of the chord of the circle C₂ which passes through the point (2, 3) and is farthest from the center of C₂ is x + ay + b = 0, then a − b is equal to:',
    options: ['−6', '10', '6', '−2'],
    key: 'C',
  },
  {
    num: 7,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '7 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let C₁ be the circle in the third quadrant of radius 3, that touches both coordinate axes. Let C₂ be the circle with centre (1, 3) that touches C₁ externally at the point (α, β). If (β − α)² = m/n, gcd(m, n) = 1, then m + n is equal to:',
    options: ['22', '13', '9', '31'],
    key: 'A',
  },
  {
    num: 8,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the four distinct points (4, 6), (−1, 5), (0, 0) and (k, 3k) lie on a circle of radius r, then 10k + r² is equal to:',
    options: ['34', '32', '35', '33'],
    key: 'C',
  },
  {
    num: 9,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'numerical',
    question:
      'The absolute difference between the squares of the radii of the two circles passing through the point (−9, 4) and touching the lines x + y = 3 and x − y = 3, is equal to ________.',
    key: '768',
  },
  {
    num: 10,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let a circle C pass through the points (4, 2) and (0, 2), and its centre lie on 3x + 2y + 2 = 0. Then the length of the chord, of the circle C, whose mid-point is (1, 2), is:',
    options: ['4√2', '2√2', '2√3', '√3'],
    key: 'C',
  },
  {
    num: 11,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the line x + y = 1 meet the circle x² + y² = 4 at the points A and B. If the line perpendicular to AB and passing through the mid-point of the chord AB intersects the circle at C and D, then the area of the quadrilateral ABCD is equal to:',
    options: ['√14', '3√7', '2√14', '5√7'],
    key: 'C',
  },
  {
    num: 12,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the equation of the circle, which touches x-axis at the point (a, 0), a > 0 and cuts off an intercept of length b on y-axis be x² + y² − αx + βy + γ = 0. If the circle lies below x-axis, then the ordered pair (2a, b²) is equal to:',
    options: ['(α, β² + 4γ)', '(α, β² − 4γ)', '(γ, β² − 4α)', '(γ, β² + 4α)'],
    key: 'B',
  },
  {
    num: 13,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let ⁿC_{r−1} = 28, ⁿC_r = 56 and ⁿC_{r+1} = 70. Let A(4 cos t, 4 sin t), B(2 sin t, −2 cos t) and C(3r − n, r² − n − 1) be the vertices of a triangle ABC, where t is a parameter. If (3x − 1)² + (3y)² = α is the locus of the centroid of triangle ABC, then α equals:',
    options: ['18', '8', '20', '6'],
    key: 'C',
  },
  {
    num: 14,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let circle C be the image of x² + y² − 2x + 4y − 4 = 0 in the line 2x − 3y + 5 = 0 and A be the point on C such that OA is parallel to x-axis and A lies on the right hand side of the centre O of C. If B(α, β), with β < 4, lies on C such that the length of the arc AB is (1/6)th of the perimeter of C, then β − √3 α is equal to:',
    options: ['4 − √3', '3', '4', '3 + √3'],
    key: 'C',
  },
  {
    num: 15,
    topic: 'Equation of a Circle',
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'numerical',
    question:
      'The focus of the parabola y² = 4x + 16 is the centre of the circle C of radius 5. If the values of λ, for which C passes through the point of intersection of the lines 3x − y = 0 and x + λy = 4 are λ₁ and λ₂, λ₁ < λ₂, then 12λ₁ + 29λ₂ is equal to ________.',
    key: '15',
  },
  {
    num: 16,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let a circle passing through (2, 0) have its centre at the point (h, k). Let (x_c, y_c) be the point of intersection of the lines 3x + 5y = 1 and (2 + c)x + 5c²y = 1. If h = lim_{c→1} x_c and k = lim_{c→1} y_c, then the equation of the circle is:',
    options: [
      '5x² + 5y² − 4x − 2y − 12 = 0',
      '25x² + 25y² − 20x + 2y − 60 = 0',
      '25x² + 25y² − 2x + 2y − 60 = 0',
      '5x² + 5y² − 4x + 2y − 12 = 0',
    ],
    key: 'B',
  },
  {
    num: 17,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let the circles C₁ : (x − α)² + (y − β)² = r₁² and C₂ : (x − 8)² + (y − 15/2)² = r₂² touch each other externally at the point (6, 6). If the point (6, 6) divides the line segment joining the centres of the circles C₁ and C₂ internally in the ratio 2 : 1, then (α + β) + 4(r₁² + r₂²) equals:',
    options: ['130', '110', '145', '125'],
    key: 'A',
  },
  {
    num: 18,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Let a circle C of radius 1 and closer to the origin be such that the lines passing through the point (3, 2) and parallel to the coordinate axes touch it. Then the shortest distance of the circle C from the point (5, 5) is:',
    options: ['4√2', '4', '5', '2√2'],
    key: 'B',
  },
  {
    num: 19,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let C be a circle with radius √10 units and centre at the origin. Let the line x + y = 2 intersect the circle C at the points P and Q. Let MN be a chord of C of length 2 unit and slope −1. Then, a distance (in units) between the chord PQ and the chord MN is:',
    options: ['3 − √2', '2 − √3', '√2 − 1', '√2 + 1'],
    key: 'A',
  },
  {
    num: 20,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'A square is inscribed in the circle x² + y² − 10x − 6y + 30 = 0. One side of this square is parallel to y = x + 3. If (x_i, y_i) are the vertices of the square, then ∑(x_i² + y_i²) is equal to:',
    options: ['152', '148', '156', '160'],
    key: 'A',
  },
  {
    num: 21,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'If one of the diameters of the circle x² + y² − 10x + 4y + 13 = 0 is a chord of another circle C, whose center is the point of intersection of the lines 2x + 3y = 12 and 3x − 2y = 5, then the radius of the circle C is:',
    options: ['4', '3√2', '6', '√20'],
    key: 'C',
  },
  {
    num: 22,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'Equations of two diameters of a circle are 2x − 3y = 5 and 3x − 4y = 7. The line joining the points (−22/7, −4) and (−1/7, 3) intersects the circle at only one point P(α, β). Then, 17β − α is equal to ________.',
    key: '2',
  },
  {
    num: 23,
    topic: 'Equation of a Circle',
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'mcq',
    question:
      'Four distinct points (2k, 3k), (1, 0), (0, 1) and (0, 0) lie on a circle for k equal to:',
    options: ['3/13', '2/13', '5/13', '1/13'],
    key: 'C',
  },
  {
    num: 24,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '13 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the centre of a circle C be (α, β) and its radius r < 8. Let 3x + 4y = 24 and 3x − 4y = 32 be two tangents and 4x + 3y = 1 be a normal to C. Then (α − β + r) is equal to:',
    options: ['7', '9', '5', '6'],
    key: 'A',
  },
  {
    num: 25,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '12 Apr · Shift 1',
    type: 'numerical',
    question:
      'Two circles in the first quadrant of radii r₁ and r₂ touch the coordinate axes. Each of them cuts off an intercept of 2 units with the line x + y = 2. Then r₁² + r₂² − r₁r₂ is equal to ________.',
    key: '7',
  },
  {
    num: 26,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'numerical',
    question:
      'Consider a circle C₁ : x² + y² − 4x − 2y = α − 5. Let its mirror image in the line y = 2x + 1 be another circle C₂ : 5x² + 5y² − 10fx − 10gy + 36 = 0. Let r be the radius of C₂. Then α + r is equal to ________.',
    key: '2',
  },
  {
    num: 27,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let the point (p, p + 1) lie inside the region E = {(x, y) : 3 − x ≤ y ≤ √(9 − x²), 0 ≤ x ≤ 3}. If the set of all values of p is the interval (a, b), then b² + b − a² is equal to ________.',
    key: '3',
  },
  {
    num: 28,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'A circle passing through the point P(α, β) in the first quadrant touches the two coordinate axes at the points A and B. The point P is above the line AB. The point Q on the line segment AB is the foot of perpendicular from P on AB. If PQ is equal to 11 units, then the value of αβ is ________.',
    key: '121',
  },
  {
    num: 29,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '25 Jan · Shift 1',
    type: 'mcq',
    question:
      'The points of intersection of the line ax + by = 0, (a ≠ b) and the circle x² + y² − 2x = 0 are A(α, 0) and B(1, β). The image of the circle with AB as a diameter in the line x + y + 2 = 0 is:',
    options: [
      'x² + y² + 5x + 5y + 12 = 0',
      'x² + y² + 3x + 5y + 8 = 0',
      'x² + y² − 5x − 5y + 12 = 0',
      'x² + y² + 3x + 3y + 4 = 0',
    ],
    key: 'A',
  },
  {
    num: 30,
    topic: 'Equation of a Circle',
    year: '2023',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'The locus of the mid points of the chords of the circle C₁ : (x − 4)² + (y − 5)² = 4 which subtend an angle θ_i at the centre of the circle C₁, is a circle of radius r_i. If θ₁ = π/3, θ₃ = 2π/3 and r₁² = r₂² + r₃², then θ₂ is equal to:',
    options: ['π/2', 'π/4', '3π/4', 'π/6'],
    key: 'A',
  },
  {
    num: 31,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'numerical',
    question:
      'Let the mirror image of a circle c₁ : x² + y² − 2x − 6y + α = 0 in line y = x + 1 be c₂ : 5x² + 5y² + 10gx + 10fy + 38 = 0. If r is the radius of circle c₂, then α + 6r² is equal to ________.',
    key: '12',
  },
  {
    num: 32,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let C be the centre of the circle x² + y² − x + 2y = 11/4 and P be a point on the circle. A line passes through the point C, makes an angle of π/4 with the line CP and intersects the circle at the points Q and R. Then the area of the triangle PQR (in unit²) is:',
    options: ['2', '2√2', '8 sin(π/8)', '8 cos(π/8)'],
    key: 'B',
  },
  {
    num: 33,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'If the circle x² + y² − 2gx + 6y − 19c = 0, g, c ∈ R passes through the point (6, 1) and its centre lies on the line x − 2cy = 8, then the length of intercept made by the circle on x-axis is:',
    options: ['√11', '4', '3', '2√23'],
    key: 'D',
  },
  {
    num: 34,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '26 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let the abscissae of the two points P and Q on a circle be the roots of x² − 4x − 6 = 0 and the ordinates of P and Q be the roots of y² + 2y − 7 = 0. If PQ is a diameter of the circle x² + y² + 2ax + 2by + c = 0, then the value of (a + b − c) is:',
    options: ['12', '13', '14', '16'],
    key: 'A',
  },
  {
    num: 35,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'numerical',
    question:
      'A rectangle R with end points of one of its sides as (1, 2) and (3, 6) is inscribed in a circle. If the equation of a diameter of the circle is 2x − y + 4 = 0, then the area of R is ________.',
    key: '16',
  },
  {
    num: 36,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '27 Jun · Shift 2',
    type: 'mcq',
    question:
      'The set of values of k, for which the circle C : 4x² + 4y² − 12x + 8y + k = 0 lies inside the fourth quadrant and the point (1, −1/3) lies on or inside the circle C, is:',
    options: ['an empty set', '(6, 65/9]', '[80/9, 10)', '(9, 92/9]'],
    key: 'D',
  },
  {
    num: 37,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let C be a circle passing through the points A(2, −1) and B(3, 4). The line segment AB is not a diameter of C. If r is the radius of C and its centre lies on the circle (x − 5)² + (y − 1)² = 13/2, then r² is equal to:',
    options: ['32', '65/2', '61/2', '30'],
    key: 'B',
  },
  {
    num: 38,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let a circle C touch the lines L₁ : 4x − 3y + K₁ = 0 and L₂ : 4x − 3y + K₂ = 0, K₁, K₂ ∈ R. If a line passing through the centre of the circle C intersects L₁ at (−1, 2) and L₂ at (3, −6), then the equation of the circle C is:',
    options: [
      '(x − 1)² + (y − 2)² = 4',
      '(x + 1)² + (y − 2)² = 4',
      '(x − 1)² + (y + 2)² = 16',
      '(x − 1)² + (y − 2)² = 16',
    ],
    key: 'C',
  },
  {
    num: 39,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let the abscissae of the two points P and Q be the roots of 2x² − rx + p = 0 and the ordinates of P and Q be the roots of x² − sx − q = 0. If the equation of the circle described on PQ as diameter is 2(x² + y²) − 11x − 14y − 22 = 0, then 2r + s − 2q + p is equal to ________.',
    key: '7',
  },
  {
    num: 40,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'numerical',
    question:
      'Let a circle C : (x − h)² + (y − k)² = r², k > 0, touch the x-axis at (1, 0). If the line x + y = 0 intersects the circle C at P and Q such that the length of the chord PQ is 2, then the value of h + k + r is equal to ________.',
    key: '7',
  },
  {
    num: 41,
    topic: 'Equation of a Circle',
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let x² + y² + Ax + By + C = 0 be a circle passing through (0, 6) and touching the parabola y = x² at (2, 4). Then A + C is equal to:',
    options: ['16', '88/5', '72', '−8'],
    key: 'A',
  },
  {
    num: 42,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'numerical',
    question:
      'If the variable line 3x + 4y = α lies between the two circles (x − 1)² + (y − 1)² = 1 and (x − 9)² + (y − 1)² = 4, without intercepting a chord on either circle, then the sum of all the integral values of α is ________.',
    key: '165',
  },
  {
    num: 43,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'numerical',
    question:
      'Let the equation x² + y² + px + (1 − p)y + 5 = 0 represent circles of varying radius r ∈ (0, 5]. Then the number of elements in the set S = {q : q = p² and q is an integer} is ________.',
    key: '61',
  },
  {
    num: 44,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'mcq',
    question:
      'A circle C touches the line x = 2y at the point (2, 1) and intersects the circle C₁ : x² + y² + 2y − 5 = 0 at two points P and Q such that PQ is a diameter of C₁. Then the diameter of C is:',
    options: ['7√5', '15', '√285', '4√15'],
    key: 'A',
  },
  {
    num: 45,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let P and Q be two distinct points on a circle which has center at C(2, 3) and which passes through origin O. If OC is perpendicular to both the line segments CP and CQ, then the set {P, Q} is equal to:',
    options: [
      '{(4, 0), (0, 6)}',
      '{(2 + 2√2, 3 − √5), (2 − 2√2, 3 + √5)}',
      '{(2 + 2√2, 3 + √5), (2 − 2√2, 3 − √5)}',
      '{(−1, 5), (5, 1)}',
    ],
    key: 'D',
  },
  {
    num: 46,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Let A = {(x, y) ∈ R × R | 2x² + 2y² − 2x − 2y = 1}, B = {(x, y) ∈ R × R | 4x² + 4y² − 16y + 7 = 0} and C = {(x, y) ∈ R × R | x² + y² − 4x − 2y + 5 ≤ r²}. Then the minimum value of |r| such that A ∪ B ⊆ C is equal to:',
    options: ['(3 + √10)/2', '(2 + √10)/2', '(3 + 2√5)/2', '1 + √5'],
    key: 'C',
  },
  {
    num: 47,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'Consider a circle C which touches the y-axis at (0, 6) and cuts off an intercept 6√5 on the x-axis. Then the radius of the circle C is equal to:',
    options: ['√53', '9', '8', '√82'],
    key: 'B',
  },
  {
    num: 48,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let the circle S : 36x² + 36y² − 108x + 120y + C = 0 be such that it neither intersects nor touches the co-ordinate axes. If the point of intersection of the lines, x − 2y = 4 and 2x − y = 5 lies inside the circle S, then:',
    options: ['25/9 < C < 13/3', '100 < C < 165', '81 < C < 156', '100 < C < 156'],
    key: 'D',
  },
  {
    num: 49,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '20 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let r₁ and r₂ be the radii of the largest and smallest circles, respectively, which pass through the point (−4, 1) and having their centres on the circumference of the circle x² + y² + 2x + 4y − 4 = 0. If r₁/r₂ = a + b√2, then a + b is equal to:',
    options: ['3', '11', '5', '7'],
    key: 'C',
  },
  {
    num: 50,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'mcq',
    question:
      'For the four circles M, N, O and P, following four equations are given:\nCircle M : x² + y² = 1\nCircle N : x² + y² − 2x = 0\nCircle O : x² + y² − 2x − 2y + 1 = 0\nCircle P : x² + y² − 2y = 0\nIf the centre of circle M is joined with centre of the circle N, further center of circle N is joined with centre of the circle O, centre of circle O is joined with the centre of circle P and lastly, centre of circle P is joined with centre of circle M, then these lines form the sides of a:',
    options: ['Rhombus', 'Square', 'Rectangle', 'Parallelogram'],
    key: 'B',
  },
  {
    num: 51,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '17 Mar · Shift 1',
    type: 'numerical',
    question:
      "The minimum distance between any two points P₁ and P₂ while considering point P₁ on one circle and point P₂ on the other circle for the given circles' equations x² + y² − 10x − 10y + 41 = 0 and x² + y² − 24x − 10y + 160 = 0 is ________.",
    key: '1',
  },
  {
    num: 52,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'mcq',
    question:
      'If the locus of the mid-point of the line segment from the point (3, 2) to a point on the circle, x² + y² = 1 is a circle of radius r, then r is equal to:',
    options: ['1/4', '1/2', '1', '1/3'],
    key: 'B',
  },
  {
    num: 53,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '26 Feb · Shift 1',
    type: 'mcq',
    question:
      'In the circle given above, let OA = 1 unit, OB = 13 unit and PQ ⊥ OB. Then, the area of the triangle PQB (in square units) is:',
    options: ['24√2', '24√3', '26√2', '26√3'],
    key: 'B',
    image: '/assets/aistudio/circles_q53_figure.png',
    imageName: 'circles_q53_figure.png',
  },
  {
    num: 54,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'numerical',
    question:
      'Let the normals at all the points on a given curve pass through a fixed point (a, b). If the curve passes through (3, 3) and (4, −2√2) and given that a − 2√2 b = 3, then (a² + b² + ab) is equal to ________.',
    key: '9',
  },
  {
    num: 55,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '26 Feb · Shift 2',
    type: 'mcq',
    question:
      'Let A(1, 4) and B(1, −5) be two points. Let P be a point on the circle (x − 1)² + (y − 1)² = 1 such that (PA)² + (PB)² have maximum value, then the points, P, A and B lie on:',
    options: ['a straight line', 'an ellipse', 'a parabola', 'a hyperbola'],
    key: 'A',
  },
  {
    num: 56,
    topic: 'Equation of a Circle',
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'numerical',
    question:
      "If one of the diameters of the circle x² + y² − 2x − 6y + 6 = 0 is a chord of another circle 'C', whose center is at (2, 1), then its radius is ________.",
    key: '3',
  },
  {
    num: 57,
    topic: 'Equation of a Circle',
    year: '2020',
    shift: '5 Sep · Shift 2',
    type: 'mcq',
    question:
      'If the length of the chord of the circle, x² + y² = r² (r > 0) along the line, y − 2x = 3 is r, then r² is equal to:',
    options: ['9/5', '24/5', '12/5', '12'],
    key: 'C',
  },
  {
    num: 58,
    topic: 'Equation of a Circle',
    year: '2020',
    shift: '3 Sep · Shift 1',
    type: 'numerical',
    question:
      'The diameter of the circle, whose centre lies on the line x + y = 2 in the first quadrant and which touches both the lines x = 3 and y = 2, is ________.',
    key: '3',
  },
  {
    num: 59,
    topic: 'Equation of a Circle',
    year: '2020',
    shift: '2 Sep · Shift 1',
    type: 'numerical',
    question:
      'The number of integral values of k for which the line, 3x + 4y = k intersects the circle, x² + y² − 2x − 4y + 4 = 0 at two distinct points is ________.',
    key: '9',
  },

  // =====================================================================
  // 2. Tangent and Normal (27 PYQs: Q60 - Q86)
  // =====================================================================
  {
    num: 60,
    topic: 'Tangent and Normal',
    year: '2026',
    shift: '21 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let PQ and MN be two straight lines touching the circle x² + y² − 4x − 6y − 3 = 0 at the points A and B respectively. Let O be the centre of the circle and ∠AOB = π/3. Then the locus of the point of intersection of the lines PQ and MN is:',
    options: [
      'x² + y² − 18x − 12y − 25 = 0',
      'x² + y² − 12x − 18y − 25 = 0',
      '3(x² + y²) − 12x − 18y − 25 = 0',
      '3(x² + y²) − 18x − 12y + 25 = 0',
    ],
    key: 'C',
  },
  {
    num: 61,
    topic: 'Tangent and Normal',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'numerical',
    question:
      'Let the line L : √2 x + y = α pass through the point of the intersection P (in the first quadrant) of the circle x² + y² = 3 and the parabola x² = 2y. Let the line L touch two circles C₁ and C₂ of equal radius 2√3. If the centres Q₁ and Q₂ of the circles C₁ and C₂ lie on the y-axis, then the square of the area of the triangle PQ₁Q₂ is equal to ________.',
    key: '72',
  },
  {
    num: 62,
    topic: 'Tangent and Normal',
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'numerical',
    question:
      'Consider a circle (x − α)² + (y − β)² = 50 where α, β > 0. If the circle touches the line y + x = 0 at the point P, whose distance from the origin is 4√2, then (α + β)² is equal to ________.',
    key: '100',
  },
  {
    num: 63,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '15 Apr · Shift 1',
    type: 'mcq',
    question:
      'The number of common tangents, to the circles x² + y² − 18x − 15y + 131 = 0 and x² + y² − 6x − 6y − 7 = 0, is:',
    options: ['4', '2', '3', '1'],
    key: 'C',
  },
  {
    num: 64,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let O be the origin and OP and OQ be the tangents to the circle x² + y² − 6x + 4y + 8 = 0 at the points P and Q on it. If the circumcircle of the triangle OPQ passes through the point (α, 1/2), then a value of α is:',
    options: ['1', '−1/2', '5/2', '3/2'],
    key: 'C',
  },
  {
    num: 65,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'If the tangents at the points P and Q on the circle x² + y² − 2x + y = 5 meet at the point R(9/4, 2), then the area of the triangle PQR is:',
    options: ['13/8', '5/8', '5/4', '13/4'],
    key: 'B',
  },
  {
    num: 66,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let a circle C₁ be obtained on rolling the circle x² + y² − 4x − 6y + 11 = 0 upwards 4 units on the tangent T to it at the point (3, 2). Let C₂ be the image of C₁ in T. Let A and B be the centers of circles C₁ and C₂ respectively, and M and N be respectively the feet of perpendiculars drawn from A and B on the x-axis. Then the area of the trapezium AMNB is:',
    options: ['2(2 + √2)', '4(1 + √2)', '3 + 2√2', '2(1 + √2)'],
    key: 'B',
  },
  {
    num: 67,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let y = x + 2, 4y = 3x + 6 and 3y = 4x + 1 be three tangent lines to the circle (x − h)² + (y − k)² = r². Then h + k is equal to:',
    options: ['6', '5(1 + √2)', '5', '5√2'],
    key: 'C',
  },
  {
    num: 68,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the tangents at the points A(4, −11) and B(8, −5) on the circle x² + y² − 3x + 10y − 15 = 0 intersect at the point C. Then the radius of the circle, whose centre is C and the line joining A and B is its tangent, is equal to:',
    options: ['(2√13)/3', '(3√3)/4', '√13', '2√13'],
    key: 'A',
  },
  {
    num: 69,
    topic: 'Tangent and Normal',
    year: '2023',
    shift: '25 Jan · Shift 2',
    type: 'numerical',
    question:
      'Points P(−3, 2), Q(9, 10) and R(α, 4) lie on a circle C and PR as its diameter. The tangents to C at the points Q and R intersect at the point S. If S lies on the line 2x − ky = 1, then k is equal to ________.',
    key: '3',
  },
  {
    num: 70,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'numerical',
    question:
      'Let AB be a chord of length 12 of the circle (x − 2)² + (y + 1)² = 169/4. If tangents drawn to the circle at points A and B intersect at the point P, then five times the distance of point P from chord AB is equal to ________.',
    key: '72',
  },
  {
    num: 71,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'A circle C₁ passes through the origin O and has diameter 4 on the positive x-axis. The line y = 2x gives a chord OA of circle C₁. Let C₂ be the circle with OA as a diameter. If the tangent to C₂ at the point A meets the x-axis at P and y-axis at Q, then QA : AP is equal to:',
    options: ['1 : 4', '1 : 5', '2 : 5', '1 : 3'],
    key: 'A',
  },
  {
    num: 72,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '30 Jun · Shift 1',
    type: 'mcq',
    question:
      'Consider three circles:\nC₁ : x² + y² = r²\nC₂ : (x − 1)² + (y − 1)² = r²\nC₃ : (x − 2)² + (y − 1)² = r²\nIf a line L : y = mx + c be a common tangent to C₁, C₂ and C₃ such that C₁ and C₃ lie on one side of line L while C₂ lies on other side, then the value of 20(r² + c) is equal to:',
    options: ['23', '15', '12', '6'],
    key: 'D',
  },
  {
    num: 73,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let the tangent to the circle C₁ : x² + y² = 2 at the point M(−1, 1) intersect the circle C₂ : (x − 3)² + (y − 2)² = 5 at two distinct points A and B. If the tangents to C₂ at the points A and B intersect at N, then the area of the triangle ANB is equal to:',
    options: ['1/2', '2/3', '1/6', '5/3'],
    key: 'C',
  },
  {
    num: 74,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'mcq',
    question:
      'If the tangents drawn at the points O(0, 0) and P(1 + √5, 2) on the circle x² + y² − 2x − 4y = 0 intersect at the point Q, then the area of the triangle OPQ is equal to:',
    options: ['(3 + √5)/2', '(4 + 2√5)/2', '(5 + 3√5)/2', '(7 + 3√5)/2'],
    key: 'C',
  },
  {
    num: 75,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'numerical',
    question:
      'Let the lines y + 2x = √11 + 7√7 and 2y + x = 2√11 + 6√7 be normal to a circle C : (x − h)² + (y − k)² = r². If the line √11 y − 3x = (5√77)/3 + 11 is tangent to the circle C, then the value of (5h − 8k)² + 5r² is equal to ________.',
    key: '816',
  },
  {
    num: 76,
    topic: 'Tangent and Normal',
    year: '2022',
    shift: '27 Jun · Shift 2',
    type: 'numerical',
    question:
      'Let a circle C of radius 5 lie below the x-axis. The line L₁ : 4x + 3y + 2 = 0 passes through the centre P of the circle C and intersects the line L₂ : 3x − 4y − 11 = 0 at Q. The line L₂ touches C at the point Q. Then the distance of P from the line 5x − 12y + 51 = 0 is ________.',
    key: '11',
  },
  {
    num: 77,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'numerical',
    question:
      'Let B be the centre of the circle x² + y² − 2x + 4y + 1 = 0. Let the tangents at two points P and Q on the circle intersect at the point A(3, 1). Then 8 · (area △APQ / area △BPQ) is equal to ________.',
    key: '18',
  },
  {
    num: 78,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'numerical',
    question:
      'Two circles each of radius 5 units touch each other at the point (1, 2). If the equation of their common tangent is 4x + 3y = 10, and C₁(α, β) and C₂(γ, δ), C₁ ≠ C₂ are their centres, then |(α + β)(γ + δ)| is equal to ________.',
    key: '40',
  },
  {
    num: 79,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '17 Mar · Shift 1',
    type: 'mcq',
    question:
      'The line 2x − y + 1 = 0 is a tangent to the circle at the point (2, 5) and the centre of the circle lies on x − 2y = 4. Then, the radius of the circle is:',
    options: ['5√3', '4√5', '3√5', '5√4'],
    key: 'C',
  },
  {
    num: 80,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '17 Mar · Shift 2',
    type: 'mcq',
    question:
      'Two tangents are drawn from a point P to the circle x² + y² − 2x − 4y + 4 = 0, such that the angle between these tangents is tan⁻¹(12/5), where tan⁻¹(12/5) ∈ (0, π). If the centre of the circle is denoted by C and these tangents touch the circle at points A and B, then the ratio of the areas of △PAB and △CAB is:',
    options: ['3 : 1', '9 : 4', '2 : 1', '11 : 4'],
    key: 'B',
  },
  {
    num: 81,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '17 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let the tangent to the circle x² + y² = 25 at the point R(3, 4) meet x-axis and y-axis at points P and Q, respectively. If r is the radius of the circle passing through the origin O and having centre at the incentre of the triangle OPQ, then r² is equal to:',
    options: ['585/66', '625/72', '529/64', '125/72'],
    key: 'B',
  },
  {
    num: 82,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '16 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let the lengths of intercepts on x-axis and y-axis made by the circle x² + y² + ax + 2ay + c = 0, (a < 0) be 2√2 and 2√5 respectively. Then the shortest distance from origin to a tangent to this circle which is perpendicular to the line x + 2y = 0, is equal to:',
    options: ['√10', '√6', '√11', '√7'],
    key: 'B',
  },
  {
    num: 83,
    topic: 'Tangent and Normal',
    year: '2021',
    shift: '24 Feb · Shift 2',
    type: 'numerical',
    question:
      'If the area of the triangle formed by the positive x-axis, the normal and the tangent to the circle (x − 2)² + (y − 3)² = 25 at the point (5, 7) is A, then 24A is equal to ________.',
    key: '1225',
  },
  {
    num: 84,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '6 Sep · Shift 2',
    type: 'mcq',
    question:
      'The centre of the circle passing through the point (0, 1) and touching the parabola y = x² at the point (2, 4) is:',
    options: ['(6/5, 53/10)', '(3/10, 16/5)', '(−53/10, 16/5)', '(−16/5, 53/10)'],
    key: 'D',
  },
  {
    num: 85,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question:
      'A circle touches the y-axis at the point (0, 4) and passes through the point (2, 0). Which of the following lines is not a tangent to this circle?',
    options: ['3x − 4y − 24 = 0', '4x + 3y − 8 = 0', '3x + 4y − 6 = 0', '4x − 3y + 17 = 0'],
    key: 'A',
  },
  {
    num: 86,
    topic: 'Tangent and Normal',
    year: '2020',
    shift: '8 Jan · Shift 2',
    type: 'mcq',
    question:
      'If a line, y = mx + c is a tangent to the circle, (x − 3)² + y² = 1 and it is perpendicular to a line L₁, where L₁ is the tangent to the circle, x² + y² = 1 at the point (1/√2, 1/√2), then:',
    options: ['c² + 6c + 7 = 0', 'c² − 7c + 6 = 0', 'c² − 6c + 7 = 0', 'c² + 7c + 6 = 0'],
    key: 'B',
  },

  // =====================================================================
  // 3. Chord of Contact (7 PYQs: Q87 - Q93)
  // =====================================================================
  {
    num: 87,
    topic: 'Chord of Contact',
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'Suppose that two chords, drawn from the point (1, 2) on the circle x² + y² + x − 3y = 0 are bisected by the y-axis. If the other ends of these chords are R and S, and the mid point of the line segment RS is (α, β), then 6(α + β) is equal to:',
    options: ['1', '3', '4', '6'],
    key: 'B',
  },
  {
    num: 88,
    topic: 'Chord of Contact',
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'numerical',
    question:
      'If P is a point on the circle x² + y² = 4, Q is a point on the straight line 5x + y + 2 = 0 and x − y + 1 = 0 is the perpendicular bisector of PQ, then 13 times the sum of abscissa of all such points P is ________.',
    key: '2',
  },
  {
    num: 89,
    topic: 'Chord of Contact',
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question:
      'The set of all values of a² for which the line x + y = 0 bisects two distinct chords drawn from a point P((1 + a)/2, (1 − a)/2) on the circle 2x² + 2y² − (1 + a)x − (1 − a)y = 0, is equal to:',
    options: ['(0, 4)', '(4, ∞)', '(2, 12]', '(8, ∞)'],
    key: 'D',
  },
  {
    num: 90,
    topic: 'Chord of Contact',
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'A circle with centre (2, 3) and radius 4 intersects the line x + y = 3 at the points P and Q. If the tangents at P and Q intersect at the point S(α, β), then 4α − 7β is equal to ________.',
    key: '11',
  },
  {
    num: 91,
    topic: 'Chord of Contact',
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'mcq',
    question:
      'Let the tangents at two points A and B on the circle x² + y² − 4x + 3 = 0 meet at origin O(0, 0). Then the area of the triangle OAB is:',
    options: ['(3√3)/2', '(3√3)/4', '3/(2√3)', '3/(4√3)'],
    key: 'B',
  },
  {
    num: 92,
    topic: 'Chord of Contact',
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'Two tangents are drawn from the point P(−1, 1) to the circle x² + y² − 2x − 6y + 6 = 0. If these tangents touch the circle at points A and B, and if D is a point on the circle such that length of the segments AB and AD are equal, then the area of the triangle ABD is equal to:',
    options: ['2', '(3√2 + 2)', '4', '3(√2 − 1)'],
    key: 'C',
  },
  {
    num: 93,
    topic: 'Chord of Contact',
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'mcq',
    question:
      'Let the tangents drawn from the origin to the circle, x² + y² − 8x − 4y + 16 = 0 touch it at the points A and B. The (AB)² is equal to:',
    options: ['56/5', '32/5', '52/5', '64/5'],
    key: 'D',
  },

  // =====================================================================
  // 4. Radical Axis (3 PYQs: Q94 - Q96)
  // =====================================================================
  {
    num: 94,
    topic: 'Radical Axis',
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let the circle C₁ : x² + y² − 2(x + y) + 1 = 0 and C₂ be a circle having centre at (−1, 0) and radius 2. If the line of the common chord of C₁ and C₂ intersects the y-axis at the point P, then the square of the distance of P from the centre of C₁ is:',
    options: ['4', '6', '2', '1'],
    key: 'C',
  },
  {
    num: 95,
    topic: 'Radical Axis',
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'numerical',
    question:
      'If one of the diameters of the circle x² + y² − 2√2 x − 6√2 y + 14 = 0 is a chord of the circle (x − 2√2)² + (y − 2√2)² = r², then the value of r² is equal to ________.',
    key: '10',
  },
  {
    num: 96,
    topic: 'Radical Axis',
    year: '2020',
    shift: '3 Sep · Shift 2',
    type: 'mcq',
    question:
      'Let the latus rectum of the parabola y² = 4x be the common chord to the circles C₁ and C₂ each of them having radius 2√5. Then, the distance between the centres of the circles C₁ and C₂ is:',
    options: ['8', '12', '8√5', '4√5'],
    key: 'A',
  },

  // =====================================================================
  // 5. Family of Circles (8 PYQs: Q97 - Q104)
  // =====================================================================
  {
    num: 97,
    topic: 'Family of Circles',
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let a circle of radius 4 pass through the origin O, the points A(−√3 a, 0) and B(0, −√2 b), where a and b are real parameters and ab ≠ 0. Then the locus of the centroid of △OAB is a circle of radius:',
    options: ['7/3', '11/3', '5/3', '8/3'],
    key: 'D',
  },
  {
    num: 98,
    topic: 'Family of Circles',
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let the centre of a circle, passing through the points (0, 0), (1, 0) and touching the circle x² + y² = 9 be (h, k). Then for all possible values of the coordinates of the centre (h, k), 4(h² + k²) is equal to ________.',
    key: '9',
  },
  {
    num: 99,
    topic: 'Family of Circles',
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let ABCD and AEFG be squares of side 4 and 2 units, respectively. The point E is on the line segment AB and the point F is on the diagonal AC. Then the radius r of the circle passing through the point F and touching the line segments BC and CD satisfies:',
    options: ['r = 1', '2r² − 4r + 1 = 0', '2r² − 8r + 7 = 0', 'r² − 8r + 8 = 0'],
    key: 'D',
  },
  {
    num: 100,
    topic: 'Family of Circles',
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'Let the locus of the midpoints of the chords of the circle x² + (y − 1)² = 1 drawn from the origin intersect the line x + y = 1 at P and Q. Then, the length of PQ is:',
    options: ['1/2', '1', '1/√2', '√2'],
    key: 'C',
  },
  {
    num: 101,
    topic: 'Family of Circles',
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'If the circles x² + y² + 6x + 8y + 16 = 0 and x² + y² + 2(3 − √3)x + 2(4 − √6)y = k + 6√3 + 8√6, k > 0, touch internally at the point P(α, β), then (α + √3)² + (β + √6)² is equal to ________.',
    key: '25',
  },
  {
    num: 102,
    topic: 'Family of Circles',
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'mcq',
    question:
      'Let dy/dx = (ax − by + a)/(bx + cy + a), where a, b, c are constants, represent a circle passing through the point (2, 5). Then the shortest distance of the point (11, 6) from this circle is:',
    options: ['10', '8', '7', '5'],
    key: 'B',
  },
  {
    num: 103,
    topic: 'Family of Circles',
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'mcq',
    question:
      'Let S₁ : x² + y² = 9 and S₂ : (x − 2)² + y² = 1. Then the locus of center of a variable circle S which touches S₁ internally and S₂ externally always passes through the points:',
    options: ['(1/2, ±√5/2)', '(1, ±2)', '(2, ±3/2)', '(0, ±√3)'],
    key: 'C',
  },
  {
    num: 104,
    topic: 'Family of Circles',
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'mcq',
    question:
      'The circle passing through the intersection of the circles, x² + y² − 6x = 0 and x² + y² − 4y = 0 having its centre on the line, 2x − 3y + 12 = 0, also passes through the point:',
    options: ['(−3, 1)', '(1, −3)', '(−1, 3)', '(−3, 6)'],
    key: 'D',
  },

  // =====================================================================
  // 6. Intersection of Two Circles (13 PYQs: Q105 - Q117)
  // =====================================================================
  {
    num: 105,
    topic: 'Intersection of Two Circles',
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let the centre of the circle x² + y² + 2gx + 2fy + 25 = 0 be in the first quadrant and lie on the line 2x − y = 4. Let the area of an equilateral triangle inscribed in the circle be 27√3. Then the square of the length of the chord of the circle on the line x = 1 is ________.',
    key: '80',
  },
  {
    num: 106,
    topic: 'Intersection of Two Circles',
    year: '2026',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let C be a circle having centre in the first quadrant and touching the x-axis at a distance of 3 units from the origin. If the circle C has an intercept of length 6√3 on y-axis, then the length of the chord of the circle C on the line x − y = 3 is:',
    options: ['8', '6', '6√2', '8√2'],
    key: 'C',
  },
  {
    num: 107,
    topic: 'Intersection of Two Circles',
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'numerical',
    question:
      'Let a circle C have its centre in the first quadrant, intersect the coordinate axes at exactly three points and cut off equal intercepts from the coordinate axes. If the length of the chord of C on the line x + y = 1 is √14, then the square of the radius of C is ________.',
    key: '8',
  },
  {
    num: 108,
    topic: 'Intersection of Two Circles',
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'mcq',
    question:
      'Let a circle pass through the origin and its centre be the point of intersection of two mutually perpendicular lines x + (k − 1)y + 3 = 0 and 2x + k²y − 4 = 0. If the line x − y + 2 = 0 intersects the circle at the points A and B, then (AB)² is equal to:',
    options: ['10', '27', '18', '34'],
    key: 'C',
  },
  {
    num: 109,
    topic: 'Intersection of Two Circles',
    year: '2026',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'Let the set of all values of r, for which the circles (x + 1)² + (y + 4)² = r² and x² + y² − 4x − 2y − 4 = 0 intersect at two distinct points be the interval (α, β). Then αβ is equal to:',
    options: ['21', '24', '20', '25'],
    key: 'D',
  },
  {
    num: 110,
    topic: 'Intersection of Two Circles',
    year: '2025',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'A circle C of radius 2 lies in the second quadrant and touches both the coordinate axes. Let r be the radius of a circle that has centre at the point (2, 5) and intersects the circle C at exactly two points. If the set of all possible values of r is the interval (α, β), then 3β − 2α is equal to:',
    options: ['10', '12', '14', '15'],
    key: 'D',
  },
  {
    num: 111,
    topic: 'Intersection of Two Circles',
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'Let C : x² + y² = 4 and C′ : x² + y² − 4λx + 9 = 0 be two circles. If the set of all values of λ so that the circles C and C′ intersect at two distinct points, is R − [a, b], then the point (8a + 12, 16b − 20) lies on the curve:',
    options: [
      'x² + 2y² − 5x + 6y = 3',
      '5x² − y = −11',
      'x² − 4y² = 7',
      '6x² + y² = 42',
    ],
    key: 'D',
  },
  {
    num: 112,
    topic: 'Intersection of Two Circles',
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'numerical',
    question:
      'Consider two circles C₁ : x² + y² = 25 and C₂ : (x − α)² + y² = 16, where α ∈ (5, 9). Let the angle between the two radii (one to each circle) drawn from one of the intersection points of C₁ and C₂ be sin⁻¹(√63/8). If the length of common chord of C₁ and C₂ is β, then the value of (αβ)² equals ________.',
    key: '1575',
  },
  {
    num: 113,
    topic: 'Intersection of Two Circles',
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'If the circles (x + 1)² + (y + 2)² = r² and x² + y² − 4x − 4y + 4 = 0 intersect at exactly two distinct points, then:',
    options: ['1/2 < r < 7', '3 < r < 7', '5 < r < 9', '0 < r < 7'],
    key: 'B',
  },
  {
    num: 114,
    topic: 'Intersection of Two Circles',
    year: '2023',
    shift: '30 Jan · Shift 2',
    type: 'numerical',
    question:
      'Let P(a₁, b₁) and Q(a₂, b₂) be two distinct points on a circle with center C(√2, √3). Let O be the origin and OC be perpendicular to both CP and CQ. If the area of the triangle OCP is √35/2, then a₁² + a₂² + b₁² + b₂² is equal to ________.',
    key: '24',
  },
  {
    num: 115,
    topic: 'Intersection of Two Circles',
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'mcq',
    question:
      'Choose the correct statement about two circles whose equations are given below:\nx² + y² − 10x − 10y + 41 = 0\nx² + y² − 22x − 10y + 137 = 0',
    options: [
      'circles have same centre',
      'circles have no meeting point',
      'circles have only one meeting point',
      'circles have two meeting points',
    ],
    key: 'C',
  },
  {
    num: 116,
    topic: 'Intersection of Two Circles',
    year: '2021',
    shift: '17 Mar · Shift 1',
    type: 'mcq',
    question:
      'Choose the incorrect statement about the two circles whose equations are given below:\nx² + y² − 10x − 10y + 41 = 0 and x² + y² − 16x − 10y + 80 = 0',
    options: [
      'Distance between two centres is the average of radii of both the circles.',
      'Both circles pass through the centre of each other.',
      'Circles have two intersection points.',
      "Both circle's centers lie inside region of one another.",
    ],
    key: 'D',
  },
  {
    num: 117,
    topic: 'Intersection of Two Circles',
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'numerical',
    question:
      'If the curves, x² − 6x + y² + 8 = 0 and x² − 8y + y² + 16 − k = 0, (k > 0) touch each other at a point, then the largest value of k is ________.',
    key: '36',
  },
];

export const CIRCLES_PYQS: Question[] = RAW_CIRCLES_PYQS.map((item) => {
  const padded = String(item.num).padStart(3, '0');
  const common = {
    id: `circles_pyq_${padded}`,
    seedId: `math_circles_pyq_${padded}`,
    sourceNumber: item.num,
    sourceLabel: `JEE Main ${item.year} · ${item.shift}`,
    section: item.topic,
    subject: 'Mathematics' as const,
    chapter: 'Straight Lines and Circles',
    question: item.question,
    year: item.year,
    shift: item.shift,
    ...(item.image ? { image: item.image, imageName: item.imageName } : {}),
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
