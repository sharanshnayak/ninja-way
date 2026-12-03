import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawMotion2DMcq {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type?: 'mcq';
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter;
  solution: string;
}

interface RawMotion2DNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawMotion2DQuestion = RawMotion2DMcq | RawMotion2DNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const TOPIC_1 = 'Vectors, Kinematics in 2D & Equation of Trajectory';
const TOPIC_2 = 'Ground-to-Ground Projectile Motion';
const TOPIC_3 = 'Projectile from Height & Inclined Plane';
const TOPIC_4 = 'Relative Motion in 2D, River-Boat & Rain-Man Problems';

const RAW_MOTION_2D_PYQS: RawMotion2DQuestion[] = [
  // =====================================================================
  // Topic 1: Vectors, Kinematics in 2D & Equation of Trajectory (21 PYQs)
  // =====================================================================
  {
    num: 2,
    topic: TOPIC_1,
    year: '2026',
    shift: '4 Apr · Shift 2',
    question:
      'If x and y coordinates of a projectile as a function of time (t) are given as 24t and 43.6t − 4.9t² respectively, then the angle (in degrees) made by the projectile with horizontal when t = 2 s is:',
    options: ['60', '45', '30', '75'],
    key: 'B',
    solution:
      'v_x = dx/dt = 24 m/s, v_y = dy/dt = 43.6 − 9.8t. At t = 2 s, v_y = 43.6 − 19.6 = 24 m/s. Angle with horizontal: tan θ = v_y/v_x = 24/24 = 1 ⟹ θ = 45°.',
  },
  {
    num: 14,
    topic: TOPIC_1,
    year: '2025',
    shift: '24 Jan · Shift 2',
    question:
      'The position vector of a moving body at any instant of time is given as r⃗ = (5t²î − 5tĵ) m. The magnitude and direction of velocity at t = 2 s is:',
    options: [
      '5√17 m/s making an angle of tan⁻¹ 4 with −ve Y axis',
      '5√15 m/s making an angle of tan⁻¹ 4 with +ve X axis',
      '5√17 m/s making an angle of tan⁻¹ 4 with +ve X axis',
      '5√15 m/s making an angle of tan⁻¹ 4 with −ve Y axis',
    ],
    key: 'A',
    solution:
      'v⃗(t) = dr⃗/dt = 10tî − 5ĵ. At t = 2 s, v⃗ = 20î − 5ĵ. Speed |v⃗| = √(20² + (−5)²) = √425 = 5√17 m/s. Angle with −ĵ axis: tan θ = |v_x|/|v_y| = 20/5 = 4 ⟹ θ = tan⁻¹ 4.',
  },
  {
    num: 18,
    topic: TOPIC_1,
    year: '2024',
    shift: '4 Apr · Shift 1',
    question:
      'The co-ordinates of a particle moving in x-y plane are given by: x = 2 + 4t, y = 3t + 8t². The motion of the particle is:',
    options: [
      'uniform motion along a straight line.',
      'non-uniformly accelerated.',
      'uniformly accelerated having motion along a straight line.',
      'uniformly accelerated having motion along a parabolic path.',
    ],
    key: 'D',
    solution:
      't = (x − 2)/4 ⟹ y = 3((x − 2)/4) + 8((x − 2)/4)², which is quadratic in x (parabola). Acceleration a⃗ = 16ĵ is constant.',
  },
  {
    num: 21,
    topic: TOPIC_1,
    year: '2024',
    shift: '27 Jan · Shift 1',
    question:
      'Position of an ant (S in metres) moving in Y-Z plane is given by S = 2t²ĵ + 5k̂ (where t is in second). The magnitude and direction of velocity of the ant at t = 1 s will be:',
    options: ['16 m/s in y-direction', '4 m/s in x-direction', '9 m/s in z-direction', '4 m/s in y-direction'],
    key: 'D',
    solution: 'v⃗ = dS⃗/dt = 4tĵ. At t = 1 s, v⃗ = 4ĵ m/s.',
  },
  {
    num: 25,
    topic: TOPIC_1,
    year: '2023',
    shift: '8 Apr · Shift 2',
    question:
      'The trajectory of projectile, projected from the ground is given by y = x − x²/20. Where x and y are measured in meter. The maximum height attained by the projectile will be:',
    options: ['10 m', '5 m', '200 m', '10√2 m'],
    key: 'B',
    solution: 'For maximum height, dy/dx = 0 ⟹ 1 − 2x/20 = 0 ⟹ x = 10 m. H_max = 10 − 10²/20 = 10 − 5 = 5 m.',
  },
  {
    num: 34,
    topic: TOPIC_1,
    year: '2022',
    shift: '28 Jul · Shift 2',
    question:
      'At time t = 0 a particle starts travelling from a height 7ẑ cm in a plane keeping z coordinate constant. At any instant of time its position along the x̂ and ŷ directions are defined as 3t and 5t³ respectively. At t = 1 s acceleration of the particle will be:',
    options: ['−30ŷ', '30ŷ', '3x̂ + 15ŷ', '3x̂ + 15ŷ + 7ẑ'],
    key: 'B',
    solution: 'r⃗ = 3tx̂ + 5t³ŷ + 7ẑ ⟹ v⃗ = 3x̂ + 15t²ŷ ⟹ a⃗ = 30tŷ. At t = 1 s, a⃗ = 30ŷ.',
  },
  {
    num: 40,
    topic: TOPIC_1,
    year: '2022',
    shift: '30 Jun · Shift 1',
    question:
      'At t = 0, truck, starting from rest, moves in the positive x-direction at uniform acceleration of 5 ms⁻². At t = 20 s, a ball is released from the top of the truck. The ball strikes the ground in 1 s after the release. The velocity of the ball, when it strikes the ground, will be: (Given g = 10 ms⁻²)',
    options: ['100î − 10ĵ', '10î − 100ĵ', '100î', '−10ĵ'],
    key: 'A',
    solution:
      'At t = 20 s, v_x = a_x t = 5 × 20 = 100 m/s (remains constant after release). After 1 s of vertical fall, v_y = −gt = −10(1) = −10 m/s. Thus v⃗ = 100î − 10ĵ.',
  },
  {
    num: 52,
    topic: TOPIC_1,
    year: '2021',
    shift: '16 Mar · Shift 2',
    question:
      'A mosquito is moving with a velocity v⃗ = 0.5t²î + 3tĵ + 9k̂ m/s and accelerating in uniform conditions. What will be the direction of mosquito after 2 s?',
    options: [
      'tan⁻¹(√85 / 6) from y-axis',
      'tan⁻¹(5 / 2) from y-axis',
      'tan⁻¹(2 / 3) from x-axis',
      'tan⁻¹(5 / 2) from x-axis',
    ],
    key: 'A',
    solution:
      'At t = 2 s, v⃗ = 0.5(4)î + 3(2)ĵ + 9k̂ = 2î + 6ĵ + 9k̂. Angle with y-axis: tan θ_y = √(v_x² + v_z²)/v_y = √(2² + 9²)/6 = √85 / 6 ⟹ θ_y = tan⁻¹(√85 / 6).',
  },
  {
    num: 53,
    topic: TOPIC_1,
    year: '2021',
    shift: '26 Feb · Shift 2',
    question:
      'The trajectory of a projectile in a vertical plane is y = αx − βx², where α and β are constants and x & y are respectively the horizontal and vertical distances of the projectile from the point of projection. The angle of projection θ and the maximum height attained H are respectively given by:',
    options: ['tan⁻¹ α, α²/(4β)', 'tan⁻¹ α, 4α²/β', 'tan⁻¹(β/α), α²/β', 'tan⁻¹ β, α²/(2β)'],
    key: 'A',
    solution:
      'Comparing with y = x tan θ − gx²/(2u² cos² θ): tan θ = α ⟹ θ = tan⁻¹ α. Peak occurs at x = α/(2β) ⟹ H = α(α/(2β)) − β(α/(2β))² = α²/(4β).',
  },
  {
    num: 56,
    topic: TOPIC_1,
    year: '2020',
    shift: '4 Sep · Slot 1',
    question:
      'Starting from the origin at time t = 0, with initial velocity 5ĵ ms⁻¹, a particle moves in the x-y plane with a constant acceleration of (10î + 4ĵ) ms⁻². At time t, its coordinates are (20 m, y₀ m). The values of t and y₀ are, respectively:',
    options: ['5 s and 25 m', '2 s and 18 m', '2 s and 24 m', '4 s and 52 m'],
    key: 'B',
    solution: 'x = (1/2)(10)t² = 5t² = 20 ⟹ t = 2 s. y₀ = 5(2) + (1/2)(4)(2)² = 10 + 8 = 18 m.',
  },
  {
    num: 57,
    topic: TOPIC_1,
    year: '2020',
    shift: '9 Jan · Slot 2',
    question:
      'A particle starts from the origin at t = 0 with an initial velocity of 3.0î m/s and moves in the x-y plane with a constant acceleration (6î + 4ĵ) m/s². The x-coordinate of the particle at the instant when its y-coordinate is 32 m is D meters. The value of D is:',
    options: ['40', '32', '50', '60'],
    key: 'D',
    solution: 'y = (1/2)(4)t² = 2t² = 32 ⟹ t = 4 s. D = x(4) = 3(4) + (1/2)(6)(4)² = 12 + 48 = 60 m.',
  },
  {
    num: 58,
    topic: TOPIC_1,
    year: '2020',
    shift: '8 Jan · Slot 2',
    question:
      'A particle moves such that its position vector r⃗(t) = cos(ωt) î + sin(ωt) ĵ where ω is a constant and t is time. Then which of the following statements is true for the velocity v⃗(t) and acceleration a⃗(t) of the particle:',
    options: [
      'v⃗ and a⃗ both are perpendicular to r⃗',
      'v⃗ and a⃗ both are parallel to r⃗',
      'v⃗ is perpendicular to r⃗ and a⃗ is directed towards the origin',
      'v⃗ is perpendicular to r⃗ and a⃗ is directed away from the origin',
    ],
    key: 'C',
    solution: 'v⃗ = −ω sin(ωt)î + ω cos(ωt)ĵ ⟹ v⃗ · r⃗ = 0 (v⃗ ⊥ r⃗). Also a⃗ = −ω²r⃗ (towards origin).',
  },
  {
    num: 61,
    topic: TOPIC_1,
    year: '2019',
    shift: '12 Apr · Shift 1',
    question:
      'The trajectory of a projectile near the surface of the earth is given as y = 2x − 9x². If it were launched at an angle θ₀ with speed v₀ then (g = 10 ms⁻²):',
    options: [
      'θ₀ = cos⁻¹(1/√5) and v₀ = 5/3 ms⁻¹',
      'θ₀ = cos⁻¹(2/√5) and v₀ = 3/5 ms⁻¹',
      'θ₀ = sin⁻¹(2/√5) and v₀ = 3/5 ms⁻¹',
      'θ₀ = sin⁻¹(1/√5) and v₀ = 5/3 ms⁻¹',
    ],
    key: 'A',
    solution:
      'tan θ₀ = 2 ⟹ cos θ₀ = 1/√5. Coefficient of x²: g / (2v₀² cos² θ₀) = 9 ⟹ 10 / (2v₀²(1/5)) = 9 ⟹ v₀² = 25/9 ⟹ v₀ = 5/3 m/s.',
  },
  {
    num: 67,
    topic: TOPIC_1,
    year: '2019',
    shift: '9 Jan · Shift 2',
    question:
      'The position co-ordinates of a particle moving in a 3-D coordinate system is given by x = a cos ωt, y = a sin ωt and z = aωt. The speed of the particle is:',
    options: ['√2 aω', 'aω', '√3 aω', '2aω'],
    key: 'A',
    solution:
      'v_x = −aω sin ωt, v_y = aω cos ωt, v_z = aω. Speed v = √[a²ω²(sin² ωt + cos² ωt) + a²ω²] = √2 aω.',
  },
  {
    num: 68,
    topic: TOPIC_1,
    year: '2019',
    shift: '9 Jan · Shift 1',
    question:
      'A particle is moving with a velocity v⃗ = K(yî + xĵ), where K is a constant. The general equation for its path is:',
    options: ['y = x² + constant', 'y² = x + constant', 'y² = x² + constant', 'xy = constant'],
    key: 'C',
    solution: 'dx/dt = Ky and dy/dt = Kx ⟹ dy/dx = x/y ⟹ ∫y dy = ∫x dx ⟹ y² = x² + constant.',
  },
  {
    num: 74,
    topic: TOPIC_1,
    year: '2013',
    shift: 'Offline',
    question:
      'A projectile is given an initial velocity of (î + 2ĵ) m/s, where î is along the ground and ĵ is along the vertical. If g = 10 m/s² the equation of its trajectory is:',
    options: ['y = x − 5x²', 'y = 2x − 5x²', '4y = 2x − 5x²', '4y = 2x − 25x²'],
    key: 'B',
    solution: 'x = 1 · t ⟹ t = x, and y = 2t − (1/2)(10)t² = 2x − 5x².',
  },
  {
    num: 77,
    topic: TOPIC_1,
    year: '2010',
    shift: 'AIEEE',
    question:
      'A particle is moving with velocity v⃗ = k(yî + xĵ), where k is a constant. The general equation for its path is:',
    options: ['y = x² + constant', 'y² = x + constant', 'xy = constant', 'y² = x² + constant'],
    key: 'D',
    solution: 'dy/dx = v_y/v_x = x/y ⟹ y² = x² + constant.',
  },
  {
    num: 78,
    topic: TOPIC_1,
    year: '2009',
    shift: 'AIEEE',
    question:
      'A particle has an initial velocity 3î + 4ĵ and an acceleration of 0.4î + 0.3ĵ. Its speed after 10 s is:',
    options: ['7√2 units', '7 units', '8.5 units', '10 units'],
    key: 'A',
    solution: 'v⃗ = (3 + 0.4 × 10)î + (4 + 0.3 × 10)ĵ = 7î + 7ĵ. Speed = √(7² + 7²) = 7√2 units.',
  },
  {
    num: 79,
    topic: TOPIC_1,
    year: '2005',
    shift: 'AIEEE',
    question:
      'A particle is moving eastwards with a velocity of 5 m/s. In 10 seconds the velocity changes to 5 m/s northwards. The average acceleration in this time is:',
    options: [
      '(1/2) ms⁻² towards north',
      '(1/√2) ms⁻² towards north-east',
      '(1/√2) ms⁻² towards north-west',
      'zero',
    ],
    key: 'C',
    solution:
      'Δv⃗ = 5ĵ − 5î. a⃗_avg = Δv⃗/10 = (1/2)(−î + ĵ), which has magnitude 1/√2 ms⁻² directed north-west.',
  },
  {
    num: 90,
    topic: TOPIC_1,
    year: '2024',
    shift: '27 Jan · Shift 1',
    type: 'numerical',
    question:
      'A particle starts from origin at t = 0 with a velocity 5î m/s and moves in x-y plane under action of a force which produces a constant acceleration of (3î + 2ĵ) m/s². If the x-coordinate of the particle at that instant is 84 m, then the speed of the particle at this time is √α m/s. The value of α is ________.',
    key: '673',
    solution:
      '84 = 5t + 1.5t² ⟹ 3t² + 10t − 168 = 0 ⟹ t = 6 s. v_x = 5 + 3(6) = 23 m/s, v_y = 0 + 2(6) = 12 m/s. v² = 23² + 12² = 529 + 144 = 673 ⟹ α = 673.',
  },
  {
    num: 97,
    topic: TOPIC_1,
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'numerical',
    question:
      'If the initial velocity in horizontal direction of a projectile is unit vector î and the equation of trajectory is y = 5x(1 − x). The y component vector of the initial velocity is ________ ĵ. (Take g = 10 m/s²)',
    key: '5',
    solution: 'y = 5x − 5x². Comparing with y = x tan θ − gx²/(2u_x²): tan θ = u_y/u_x = 5. Since u_x = 1, u_y = 5 ⟹ 5ĵ.',
  },

  // =====================================================================
  // Topic 2: Ground-to-Ground Projectile Motion (52 PYQs)
  // =====================================================================
  {
    num: 1,
    topic: TOPIC_2,
    year: '2026',
    shift: '8 Apr · Shift 2',
    question:
      'Two identical bodies, projected with the same speed at two different angles cover the same horizontal range R. If the time of flight of these bodies are 5 s and 10 s, respectively, then the value of R is ________ m. (Take g = 10 m/s²)',
    options: ['250', '25', '500', '125'],
    key: 'A',
    solution: 'For complementary angles θ and 90° − θ giving the same range R: R = (1/2)gT₁T₂ = (1/2)(10)(5)(10) = 250 m.',
  },
  {
    num: 3,
    topic: TOPIC_2,
    year: '2026',
    shift: '4 Apr · Shift 1',
    question:
      'The two projectiles are projected with the same initial velocities at the 15° and 30° with respect to the horizontal. The ratio of their ranges is 1 : x. The value of x is:',
    options: ['√2', '√3', '2√3', '1/√2'],
    key: 'B',
    solution: 'R₁/R₂ = sin(2 × 15°) / sin(2 × 30°) = sin 30° / sin 60° = (1/2)/(√3/2) = 1/√3 ⟹ x = √3.',
  },
  {
    num: 5,
    topic: TOPIC_2,
    year: '2026',
    shift: '22 Jan · Shift 1',
    question:
      'A projectile is thrown upward at an angle 60° with the horizontal. The speed of the projectile is 20 m/s when its direction of motion is 45° with the horizontal. The initial speed of the projectile is ________ m/s.',
    options: ['20√3', '20√2', '40', '40√2'],
    key: 'B',
    solution:
      'Horizontal velocity remains constant: u cos 60° = v cos 45° ⟹ u(1/2) = 20(1/√2) ⟹ u = 40/√2 = 20√2 m/s.',
  },
  {
    num: 7,
    topic: TOPIC_2,
    year: '2025',
    shift: '8 Apr · Shift 2',
    question:
      'Two balls with same mass and initial velocity, are projected at different angles in such a way that maximum height reached by first ball is 8 times higher than that of the second ball. T₁ and T₂ are the total flying times of first and second ball, respectively, then the ratio of T₁ and T₂ is:',
    options: ['2 : 1', '√2 : 1', '2√2 : 1', '4 : 1'],
    key: 'C',
    solution: 'Since H = (1/8)gT² ⟹ T ∝ √H. Thus T₁/T₂ = √(H₁/H₂) = √8 = 2√2 : 1.',
  },
  {
    num: 9,
    topic: TOPIC_2,
    year: '2025',
    shift: '7 Apr · Shift 1',
    question:
      'Two projectiles are fired from ground with same initial speeds from same point at angles (45° + α) and (45° − α) with horizontal direction. The ratio of their times of flights is:',
    options: ['(1 + tan α)/(1 − tan α)', '(1 + sin 2α)/(1 − sin 2α)', '(1 − tan α)/(1 + tan α)', '1'],
    key: 'A',
    solution: 'T₁/T₂ = sin(45° + α) / sin(45° − α) = ((cos α + sin α)/√2) / ((cos α − sin α)/√2) = (1 + tan α)/(1 − tan α).',
  },
  {
    num: 10,
    topic: TOPIC_2,
    year: '2025',
    shift: '3 Apr · Shift 2',
    question:
      "A particle is projected with velocity u so that its horizontal range is three times the maximum height attained by it. The horizontal range of the projectile is given as nu² / (25g), where value of n is: (Given, 'g' is the acceleration due to gravity.)",
    options: ['6', '12', '18', '24'],
    key: 'D',
    solution:
      'R = 3H ⟹ u² sin(2θ)/g = 3 u² sin²θ/(2g) ⟹ 2 sin θ cos θ = (3/2) sin²θ ⟹ tan θ = 4/3. Then sin θ = 4/5, cos θ = 3/5. R = 2u² sin θ cos θ / g = 2u²(4/5)(3/5)/g = 24u²/(25g) ⟹ n = 24.',
  },
  {
    num: 11,
    topic: TOPIC_2,
    year: '2025',
    shift: '3 Apr · Shift 1',
    question:
      'The angle of projection of a particle is measured from the vertical axis as φ and the maximum height reached by the particle is h_m. Here h_m as function of φ can be presented as:\n\n[Schematic Options — Maximum Height (h_m) vs Angle from Vertical (φ ∈ [0, 90°]): (A) Symmetric arch peaking at 45°. (B) Concave-up increasing curve from 0 at φ = 0 to max at 90°. (C) Concave-down decreasing curve from max at φ = 0 to 0 at φ = 90°. (D) Linear decreasing line.]',
    options: [
      'Arch peaking at 45°',
      'Increasing curve',
      'Concave-down cosine-squared curve from max at φ = 0 to 0 at 90°',
      'Straight line',
    ],
    key: 'C',
    solution:
      'Since φ is measured from vertical, vertical velocity component u_y = u cos φ. Thus h_m = u² cos² φ / (2g), which starts at u²/(2g) for φ = 0° and decreases smoothly to 0 at φ = 90°.',
  },
  {
    num: 13,
    topic: TOPIC_2,
    year: '2025',
    shift: '29 Jan · Shift 1',
    question:
      'Two projectiles are fired with same initial speed from same point on ground at angles of (45° − α) and (45° + α) respectively, with the horizontal direction. The ratio of their maximum heights attained is:',
    options: ['(1 + sin α)/(1 − sin α)', '(1 + sin 2α)/(1 − sin 2α)', '(1 − tan α)/(1 + tan α)', '(1 − sin 2α)/(1 + sin 2α)'],
    key: 'D',
    solution:
      'H₁/H₂ = sin²(45° − α) / sin²(45° + α) = [1 − cos(90° − 2α)] / [1 − cos(90° + 2α)] = (1 − sin 2α)/(1 + sin 2α).',
  },
  {
    num: 15,
    topic: TOPIC_2,
    year: '2025',
    shift: '23 Jan · Shift 2',
    question:
      'A ball having kinetic energy KE, is projected at an angle of 60° from the horizontal. What will be the kinetic energy of ball at the highest point of its flight?',
    options: ['(KE) / 2', '(KE) / 8', '(KE) / 4', '(KE) / 16'],
    key: 'C',
    solution: 'KE_top = KE cos² 60° = KE(1/2)² = KE / 4.',
  },
  {
    num: 16,
    topic: TOPIC_2,
    year: '2025',
    shift: '22 Jan · Shift 2',
    question:
      'A ball of mass 100 g is projected with velocity 20 m/s at 60° with horizontal. The decrease in kinetic energy of the ball during the motion from point of projection to highest point is:',
    options: ['20 J', '5 J', '15 J', 'zero'],
    key: 'C',
    solution: 'Initial KE = (1/2)(0.1)(20)² = 20 J. At top, KE_top = 20 cos² 60° = 5 J. Decrease = 20 − 5 = 15 J.',
  },
  {
    num: 17,
    topic: TOPIC_2,
    year: '2024',
    shift: '8 Apr · Shift 2',
    question: 'The angle of projection for a projectile to have same horizontal range and maximum height is:',
    options: ['tan⁻¹(1/2)', 'tan⁻¹(2)', 'tan⁻¹(1/4)', 'tan⁻¹(4)'],
    key: 'D',
    solution: 'R = H ⟹ 2u² sin θ cos θ / g = u² sin²θ / (2g) ⟹ tan θ = 4 ⟹ θ = tan⁻¹(4).',
  },
  {
    num: 19,
    topic: TOPIC_2,
    year: '2024',
    shift: '1 Feb · Shift 1',
    question:
      'A particle moving in a circle of radius R with uniform speed takes time T to complete one revolution. If this particle is projected with the same speed at an angle θ to the horizontal, the maximum height attained by it is equal to 4R. The angle of projection θ is then given by:',
    options: [
      'sin⁻¹ [2gT² / (π²R)]^(1/2)',
      'sin⁻¹ [π²R / (2gT²)]^(1/2)',
      'cos⁻¹ [πR / (2gT²)]^(1/2)',
      'cos⁻¹ [2gT² / (π²R)]^(1/2)',
    ],
    key: 'A',
    solution:
      'v = 2πR/T. H = v² sin²θ/(2g) = 4R ⟹ 4π²R² sin²θ / (2gT²) = 4R ⟹ sin²θ = 2gT²/(π²R) ⟹ θ = sin⁻¹ [2gT²/(π²R)]^(1/2).',
  },
  {
    num: 22,
    topic: TOPIC_2,
    year: '2023',
    shift: '11 Apr · Shift 2',
    question:
      'A projectile is projected at 30° from horizontal with initial velocity 40 ms⁻¹. The velocity of the projectile at t = 2 s from the start will be: (Given g = 10 m/s²)',
    options: ['20√3 ms⁻¹', 'Zero', '20 ms⁻¹', '40√3 ms⁻¹'],
    key: 'A',
    solution: 'Time to peak t_p = u sin 30° / g = 40(0.5)/10 = 2 s. At peak, v = u cos 30° = 40(√3/2) = 20√3 ms⁻¹.',
  },
  {
    num: 23,
    topic: TOPIC_2,
    year: '2023',
    shift: '10 Apr · Shift 2',
    question:
      'Two projectiles are projected at 30° and 60° with the horizontal with the same speed. The ratio of the maximum height attained by the two projectiles respectively is:',
    options: ['1 : √3', '√3 : 1', '1 : 3', '2 : √3'],
    key: 'C',
    solution: 'H₁/H₂ = sin² 30° / sin² 60° = (1/2)² / (√3/2)² = 1/3.',
  },
  {
    num: 24,
    topic: TOPIC_2,
    year: '2023',
    shift: '10 Apr · Shift 1',
    question:
      'The range of the projectile projected at an angle of 15° with horizontal is 50 m. If the projectile is projected with same velocity at an angle of 45° with horizontal, then its range will be:',
    options: ['50√2 m', '100 m', '100√2 m', '50 m'],
    key: 'B',
    solution: 'R_15° = u² sin 30° / g = R_max / 2 = 50 m ⟹ R_45° = R_max = 100 m.',
  },
  {
    num: 26,
    topic: TOPIC_2,
    year: '2023',
    shift: '8 Apr · Shift 1',
    question:
      'Two projectiles A and B are thrown with initial velocities of 40 m/s and 60 m/s at angles 30° and 60° with the horizontal respectively. The ratio of their ranges respectively is (g = 10 m/s²):',
    options: ['4 : 9', '2 : √3', '√3 : 2', '1 : 1'],
    key: 'A',
    solution: 'Since sin 60° = sin 120°, R_A/R_B = (40² sin 60°) / (60² sin 120°) = 1600 / 3600 = 4/9.',
  },
  {
    num: 27,
    topic: TOPIC_2,
    year: '2023',
    shift: '6 Apr · Shift 1',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: When a body is projected at an angle 45° its range is maximum.\nReason R: For maximum range, the value of sin 2θ should be equal to one.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Both A and R are correct and R is the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
      'Both A and R are correct but R is NOT the correct explanation of A',
    ],
    key: 'A',
    solution: 'R = u² sin 2θ / g is maximized when sin 2θ = 1 ⟹ 2θ = 90° ⟹ θ = 45°. Both are true and R explains A.',
  },
  {
    num: 28,
    topic: TOPIC_2,
    year: '2023',
    shift: '1 Feb · Shift 2',
    question: 'For a body projected at an angle with the horizontal from the ground, choose the correct statement:',
    options: [
      'Gravitational potential energy is maximum at the highest point.',
      'The vertical component of momentum is maximum at the highest point.',
      'The horizontal component of velocity is zero at the highest point.',
      'The Kinetic Energy (K.E.) is zero at the highest point of projectile motion.',
    ],
    key: 'A',
    solution: 'At maximum height H, gravitational potential energy U = mgH is maximum while v_y = 0 and v_x = u cos θ ≠ 0.',
  },
  {
    num: 30,
    topic: TOPIC_2,
    year: '2023',
    shift: '31 Jan · Shift 1',
    question:
      'The initial speed of a projectile fired from ground is u. At the highest point its speed is (√3/2)u. The time of flight of the projectile is:',
    options: ['u / g', '2u / g', 'u / (2g)', '√3 u / g'],
    key: 'A',
    solution: 'u cos θ = (√3/2)u ⟹ θ = 30°. T = 2u sin 30° / g = u/g.',
  },
  {
    num: 31,
    topic: TOPIC_2,
    year: '2023',
    shift: '29 Jan · Shift 1',
    question:
      'A stone is projected at angle 30° to the horizontal. The ratio of kinetic energy of the stone at point of projection to its kinetic energy at the highest point of flight will be:',
    options: ['1 : 4', '1 : 2', '4 : 3', '4 : 1'],
    key: 'C',
    solution: 'KE₀ / KE_top = 1 / cos² 30° = 1 / (3/4) = 4/3.',
  },
  {
    num: 32,
    topic: TOPIC_2,
    year: '2023',
    shift: '25 Jan · Shift 2',
    question:
      "Two objects are projected with same velocity 'u' however at different angles α and β with the horizontal. If α + β = 90°, the ratio of horizontal range of the first object to the 2nd object will be:",
    options: ['1 : 1', '2 : 1', '1 : 2', '4 : 1'],
    key: 'A',
    solution: 'Complementary angles with identical speeds yield identical horizontal ranges: 1 : 1.',
  },
  {
    num: 33,
    topic: TOPIC_2,
    year: '2023',
    shift: '24 Jan · Shift 1',
    question:
      'The maximum vertical height to which a man can throw a ball is 136 m. The maximum horizontal distance upto which he can throw the same ball is:',
    options: ['136 m', '272 m', '68 m', '192 m'],
    key: 'B',
    solution: 'H_max = u²/(2g) = 136 m ⟹ R_max = u²/g = 2H_max = 272 m.',
  },
  {
    num: 36,
    topic: TOPIC_2,
    year: '2022',
    shift: '27 Jul · Shift 2',
    question:
      'A body of mass 10 kg is projected at an angle of 45° with the horizontal. The trajectory of the body is observed to pass through a point (20, 10). If T is the time of flight, then its momentum vector, at time t = T/√2, is [Take g = 10 m/s²]:',
    options: [
      '100î + (100√2 − 200)ĵ',
      '100√2î + (100 − 200√2)ĵ',
      '100î + (100 − 200√2)ĵ',
      '100√2î + (100√2 − 200)ĵ',
    ],
    key: 'D',
    solution:
      'y = x tan 45° − gx²/(2u² cos² 45°) ⟹ 10 = 20 − 10(400)/u² ⟹ u² = 400 ⟹ u = 20 m/s. T = 2u sin 45° / g = 2√2 s ⟹ t = T/√2 = 2 s. p⃗ = m(u cos 45° î + (u sin 45° − gt)ĵ) = 10(10√2î + (10√2 − 20)ĵ) = 100√2î + (100√2 − 200)ĵ.',
  },
  {
    num: 37,
    topic: TOPIC_2,
    year: '2022',
    shift: '26 Jul · Shift 2',
    question:
      'Two projectiles are thrown with same initial velocity making an angle of 45° and 30° with the horizontal respectively. The ratio of their respective ranges will be:',
    options: ['1 : √2', '√2 : 1', '2 : √3', '√3 : 2'],
    key: 'C',
    solution: 'R₁/R₂ = sin 90° / sin 60° = 1 / (√3/2) = 2 / √3.',
  },
  {
    num: 38,
    topic: TOPIC_2,
    year: '2022',
    shift: '26 Jul · Shift 1',
    question:
      'Two projectiles thrown at 30° and 45° with the horizontal respectively, reach the maximum height in same time. The ratio of their initial velocities is:',
    options: ['1 : √2', '2 : 1', '√2 : 1', '1 : 2'],
    key: 'C',
    solution: 't_p = u sin θ / g is same ⟹ u₁ sin 30° = u₂ sin 45° ⟹ u₁/u₂ = (1/√2)/(1/2) = √2 : 1.',
  },
  {
    num: 39,
    topic: TOPIC_2,
    year: '2022',
    shift: '25 Jul · Shift 2',
    question:
      'A ball is projected from the ground with a speed 15 ms⁻¹ at an angle θ with horizontal so that its range and maximum height are equal, then tan θ will be equal to:',
    options: ['1/4', '1/2', '2', '4'],
    key: 'D',
    solution: 'R = H ⟹ 4 cot θ = 1 ⟹ tan θ = 4.',
  },
  {
    num: 41,
    topic: TOPIC_2,
    year: '2022',
    shift: '30 Jun · Shift 1',
    question:
      'Two projectiles P₁ and P₂ thrown with speed in the ratio √3 : √2, attain the same height during their motion. If P₂ is thrown at an angle of 60° with the horizontal, the angle of projection of P₁ with horizontal will be:',
    options: ['15°', '30°', '45°', '60°'],
    key: 'C',
    solution: 'u₁ sin θ₁ = u₂ sin 60° ⟹ √3 sin θ₁ = √2(√3/2) ⟹ sin θ₁ = 1/√2 ⟹ θ₁ = 45°.',
  },
  {
    num: 42,
    topic: TOPIC_2,
    year: '2022',
    shift: '29 Jun · Shift 2',
    question: 'A person can throw a ball upto a maximum range of 100 m. How high above the ground he can throw the same ball?',
    options: ['25 m', '50 m', '100 m', '200 m'],
    key: 'B',
    solution: 'H_max = R_max / 2 = 100 / 2 = 50 m.',
  },
  {
    num: 43,
    topic: TOPIC_2,
    year: '2022',
    shift: '27 Jun · Shift 1',
    question:
      "A projectile is launched at an angle 'α' with the horizontal with a velocity 20 ms⁻¹. After 10 s, its inclination with horizontal is 'β'. The value of tan β will be: (g = 10 ms⁻²)",
    options: ['tan α + 5 sec α', 'tan α − 5 sec α', '2 tan α − 5 sec α', '2 tan α + 5 sec α'],
    key: 'B',
    solution: 'tan β = v_y/v_x = (20 sin α − 10(10)) / (20 cos α) = tan α − 5 sec α.',
  },
  {
    num: 45,
    topic: TOPIC_2,
    year: '2022',
    shift: '25 Jun · Shift 2',
    question:
      "Given below are two statements. One is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: Two identical balls A and B thrown with same velocity 'u' at two different angles with horizontal attained the same range R. If A and B reached the maximum height h₁ and h₂ respectively, then R = 4√(h₁h₂).\nReason R: Product of said heights h₁h₂ = (u² sin²θ / (2g)) · (u² cos²θ / (2g)).\nChoose the correct answer:",
    options: [
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
      'A is true but R is false.',
      'A is false but R is true.',
    ],
    key: 'A',
    solution: 'h₁h₂ = u⁴ sin²θ cos²θ / (4g²) = (u² sin 2θ / g)² / 16 = R²/16 ⟹ R = 4√(h₁h₂).',
  },
  {
    num: 46,
    topic: TOPIC_2,
    year: '2022',
    shift: '24 Jun · Shift 1',
    question:
      'A projectile is projected with velocity of 25 m/s at an angle θ with the horizontal. After t seconds its inclination with horizontal becomes zero. If R represents horizontal range of the projectile, the value of θ will be: [use g = 10 m/s²]',
    options: ['(1/2) sin⁻¹(5t²/(4R))', '(1/2) sin⁻¹(4R/(5t²))', 'tan⁻¹(4t²/(5R))', 'cot⁻¹(R/(20t²))'],
    key: 'D',
    solution:
      't = u sin θ / g ⟹ u sin θ = gt. Also R = 2(u sin θ)(u cos θ)/g = 2t²g cot θ = 20t² cot θ ⟹ θ = cot⁻¹(R/(20t²)).',
  },
  {
    num: 47,
    topic: TOPIC_2,
    year: '2021',
    shift: '1 Sep · Shift 2',
    question:
      'The ranges and heights for two projectiles projected with the same initial velocity at angles 42° and 48° with the horizontal are R₁, R₂ and H₁, H₂ respectively. Choose the correct option:',
    options: ['R₁ > R₂ and H₁ = H₂', 'R₁ = R₂ and H₁ < H₂', 'R₁ < R₂ and H₁ < H₂', 'R₁ = R₂ and H₁ = H₂'],
    key: 'B',
    solution: '42° + 48° = 90° ⟹ R₁ = R₂. Since sin 42° < sin 48°, H₁ < H₂.',
  },
  {
    num: 49,
    topic: TOPIC_2,
    year: '2021',
    shift: '27 Aug · Shift 2',
    question:
      'A player kicks a football with an initial speed of 25 ms⁻¹ at an angle of 45° from the ground. What are the maximum height and the time taken by the football to reach at the highest point during motion? (Take g = 10 ms⁻²)',
    options: [
      'h_max = 10 m, T = 2.5 s',
      'h_max = 15.625 m, T = 3.54 s',
      'h_max = 15.625 m, T = 1.77 s',
      'h_max = 3.54 m, T = 0.125 s',
    ],
    key: 'C',
    solution: 'h_max = 25² sin² 45° / 20 = 625 / 40 = 15.625 m. T = 25 sin 45° / 10 = 2.5/√2 ≈ 1.77 s.',
  },
  {
    num: 59,
    topic: TOPIC_2,
    year: '2019',
    shift: '12 Apr · Shift 2',
    question:
      'Two particles are projected from the same point with the same speed u such that they have the same range R, but different maximum heights, h₁ and h₂. Which of the following is correct?',
    options: ['R² = h₁h₂', 'R² = 16h₁h₂', 'R² = 4h₁h₂', 'R² = 2h₁h₂'],
    key: 'B',
    solution: 'R = 4√(h₁h₂) ⟹ R² = 16h₁h₂.',
  },
  {
    num: 60,
    topic: TOPIC_2,
    year: '2019',
    shift: '12 Apr · Shift 1',
    question:
      'A shell is fired from a fixed artillery gun with an initial speed u such that it hits the target on the ground at a distance R from it. If t₁ and t₂ are the values of the time taken by it to hit the target in two possible ways, the product t₁t₂ is:',
    options: ['2R / g', 'R / g', 'R / (2g)', 'R / (4g)'],
    key: 'A',
    solution: 't₁t₂ = (2u sin θ / g)(2u cos θ / g) = (2/g)(u² sin 2θ / g) = 2R/g.',
  },
  {
    num: 66,
    topic: TOPIC_2,
    year: '2019',
    shift: '10 Jan · Slot 1',
    question:
      'Two guns A and B can fire bullets at speeds 1 km/s and 2 km/s respectively. From a point on a horizontal ground, they are fired in all possible directions. The ratio of maximum areas covered by the bullets fired by the two guns, on the ground is:',
    options: ['1 : 16', '1 : 8', '1 : 2', '1 : 4'],
    key: 'A',
    solution: 'Area = πR_max² ∝ u⁴ ⟹ A₁/A₂ = (1/2)⁴ = 1/16.',
  },
  {
    num: 73,
    topic: TOPIC_2,
    year: '2013',
    shift: '22 Apr · Slot 1',
    question:
      'A ball projected from ground at an angle of 45° just clears a wall in front. If point of projection is 4 m from the foot of wall and ball strikes the ground at a distance of 6 m on the other side of the wall, the height of the wall is:',
    options: ['4.4 m', '2.4 m', '3.6 m', '1.6 m'],
    key: 'B',
    solution: 'Range R = 4 + 6 = 10 m. Using y = x tan θ (1 − x/R) = 4(1)(1 − 4/10) = 4 × 0.6 = 2.4 m.',
  },
  {
    num: 75,
    topic: TOPIC_2,
    year: '2012',
    shift: 'AIEEE',
    question:
      'A boy can throw a stone up to a maximum height of 10 m. The maximum horizontal distance that the boy can throw the same stone up to will be:',
    options: ['20√2 m', '10 m', '10√2 m', '20 m'],
    key: 'D',
    solution: 'R_max = 2H_max = 2 × 10 = 20 m.',
  },
  {
    num: 76,
    topic: TOPIC_2,
    year: '2011',
    shift: 'AIEEE',
    question:
      'A water fountain on the ground sprinkles water all around it. If the speed of water coming out of the fountain is v, the total area around the fountain that gets wet is:',
    options: ['π v⁴ / g²', '(π/2) v⁴ / g²', 'π v² / g²', 'π v² / g'],
    key: 'A',
    solution: 'Maximum radius = R_max = v²/g ⟹ Area = πR_max² = π v⁴ / g².',
  },
  {
    num: 80,
    topic: TOPIC_2,
    year: '2005',
    shift: 'AIEEE',
    question:
      'A projectile can have the same range R for two angles of projection. If t₁ and t₂ be the times of flights in the two cases, then the product of the two time of flights is proportional to:',
    options: ['R²', '1 / R²', '1 / R', 'R'],
    key: 'D',
    solution: 't₁t₂ = 2R/g ∝ R.',
  },
  {
    num: 81,
    topic: TOPIC_2,
    year: '2004',
    shift: 'AIEEE',
    question:
      "A projectile can have the same range 'R' for two angles of projection. If T₁ and T₂ be the time of flights in the two cases, then the product of the two time of flights is directly proportional to:",
    options: ['R', '1 / R', '1 / R²', 'R²'],
    key: 'A',
    solution: 'T₁T₂ = 2R/g ∝ R.',
  },
  {
    num: 82,
    topic: TOPIC_2,
    year: '2004',
    shift: 'AIEEE',
    question:
      'A ball is thrown from a point with a speed v₀ at an angle of projection θ. From the same point and at the same instant a person starts running with a constant speed v₀/2 to catch the ball. Will the person be able to catch the ball? If yes, what should be the angle of projection θ?',
    options: ['No', 'Yes, 30°', 'Yes, 60°', 'Yes, 45°'],
    key: 'C',
    solution: 'Person catches ball if horizontal speed matches: v₀ cos θ = v₀/2 ⟹ cos θ = 1/2 ⟹ θ = 60°.',
  },
  {
    num: 83,
    topic: TOPIC_2,
    year: '2003',
    shift: 'AIEEE',
    question:
      'A boy playing on the roof of a 10 m high building throws a ball with a speed of 10 m/s at an angle of 30° with the horizontal. How far from the throwing point will the ball be at the height of 10 m from the ground? [g = 10 m/s², sin 30° = 1/2, cos 30° = √3/2]',
    options: ['5.20 m', '4.33 m', '2.60 m', '8.66 m'],
    key: 'D',
    solution: 'Height 10 m is the launch level, so distance equals horizontal range R = 10² sin 60° / 10 = 10 × (√3/2) = 8.66 m.',
  },
  {
    num: 84,
    topic: TOPIC_2,
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'A gun mounted on the ground fires bullets in all directions with same speed. The farthest distance the bullets could reach is 6.4 m. The speed of the bullets from the gun is ________ m/s (take g = 10 m/s²).',
    key: '8',
    solution: 'R_max = u²/g = 6.4 ⟹ u² = 64 ⟹ u = 8 m/s.',
  },
  {
    num: 86,
    topic: TOPIC_2,
    year: '2025',
    shift: '22 Jan · Shift 1',
    type: 'numerical',
    question:
      'A particle is projected at an angle of 30° from horizontal at a speed of 60 m/s. The height traversed by the particle in the first second is h₀ and height traversed in the last second, before it reaches the maximum height, is h₁. The ratio h₀ : h₁ is ________. [Take, g = 10 m/s²]',
    key: '5',
    solution:
      'u_y = 60 sin 30° = 30 m/s. h₀ = 30(1) − 5(1)² = 25 m. Last second before peak equals first second of fall: h₁ = 5(1)² = 5 m ⟹ h₀ : h₁ = 25 : 5 = 5.',
  },
  {
    num: 88,
    topic: TOPIC_2,
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'numerical',
    question:
      'The maximum height reached by a projectile is 64 m. If the initial velocity is halved, the new maximum height of the projectile is ________ m.',
    key: '16',
    solution: 'H ∝ u² ⟹ H_new = 64 / 4 = 16 m.',
  },
  {
    num: 91,
    topic: TOPIC_2,
    year: '2023',
    shift: '11 Apr · Shift 1',
    type: 'numerical',
    question:
      'A projectile fired at 30° to the ground is observed to be at same height at time 3 s and 5 s after projection, during its flight. The speed of projection of the projectile is ________ m s⁻¹ (Given g = 10 ms⁻²).',
    key: '80',
    solution: 'T = t₁ + t₂ = 3 + 5 = 8 s = 2u sin 30° / 10 ⟹ u = 80 ms⁻¹.',
  },
  {
    num: 92,
    topic: TOPIC_2,
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'numerical',
    question:
      'Two bodies are projected from ground with same speeds 40 ms⁻¹ at two different angles with respect to horizontal. The bodies were found to have same range. If one of the body was projected at an angle of 60°, with horizontal then sum of the maximum heights, attained by the two projectiles, is ________ m. (Given g = 10 ms⁻²)',
    key: '80',
    solution: 'H₁ + H₂ = u²(sin² 60° + sin² 30°)/(2g) = u²/(2g) = 1600/20 = 80 m.',
  },
  {
    num: 94,
    topic: TOPIC_2,
    year: '2022',
    shift: '30 Jul · Shift 2',
    type: 'numerical',
    question:
      'Two projectiles are thrown towards each other at 15° and 45° angles respectively with the horizontal at the same speed. The difference between the horizontal distances traveled by the two projectiles is 80 m. The initial speed of the projectiles is ________ ms⁻¹ [Given g = 10 m s⁻²].',
    key: '40',
    solution: 'R_45° − R_15° = (u²/g)(sin 90° − sin 30°) = (u²/10)(0.5) = 80 ⟹ u² = 1600 ⟹ u = 40 ms⁻¹.',
  },
  {
    num: 95,
    topic: TOPIC_2,
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'numerical',
    question:
      'An object is projected in the air with initial velocity u at an angle θ. The projectile motion is such that the horizontal range R, is maximum. Another object is projected in the air with a horizontal range half of the range of first object. The initial velocity remains same in both the cases. The value of the angle of projection, at which the second object is projected, will be ________ degree.',
    key: '15 or 75',
    solution: 'sin 2θ₂ = 1/2 ⟹ 2θ₂ = 30° or 150° ⟹ θ₂ = 15° or 75°.',
  },
  {
    num: 96,
    topic: TOPIC_2,
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'numerical',
    question:
      'A ball of mass m is thrown vertically upward. Another ball of mass 2m is thrown at an angle θ with the vertical. Both the balls stay in air for the same period of time. The ratio of the heights attained by the two balls respectively is 1/x. The value of x is ________.',
    key: '1',
    solution: 'Equal time of flight ⟹ equal vertical initial velocities ⟹ equal maximum heights ⟹ x = 1.',
  },
  {
    num: 99,
    topic: TOPIC_2,
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'numerical',
    question:
      'A body is projected from the ground at an angle of 45° with the horizontal. Its velocity after 2 s is 20 ms⁻¹. The maximum height reached by the body during its motion is ________ m. (use g = 10 ms⁻²)',
    key: '20',
    solution:
      'v² = (u cos 45°)² + (u sin 45° − 20)² = 400 ⟹ u²/2 + u²/2 − 20√2 u + 400 = 400 ⟹ u = 20√2 m/s. H = (20√2)² sin² 45° / 20 = 400 / 20 = 20 m.',
  },

  // =====================================================================
  // Topic 3: Projectile from Height & Inclined Plane (10 PYQs)
  // =====================================================================
  {
    num: 4,
    topic: TOPIC_3,
    year: '2026',
    shift: '24 Jan · Shift 1',
    question:
      'A boy throws a ball into air at 45° from the horizontal to land it on a roof of a building of height H. If the ball attains maximum height in 2 s and lands on the building in 3 s after launch, then value of H is ________ m (g = 10 m/s²).',
    options: ['20', '25', '10', '15'],
    key: 'D',
    solution: 't_p = u_y/g = 2 ⟹ u_y = 20 m/s. At t = 3 s, H = 20(3) − 5(3)² = 60 − 45 = 15 m.',
  },
  {
    num: 8,
    topic: TOPIC_3,
    year: '2025',
    shift: '7 Apr · Shift 2',
    question:
      "A helicopter flying horizontally with a speed of 360 km/h at an altitude of 2 km, drops an object at an instant. The object hits the ground at a point O, 20 s after it is dropped. Displacement of 'O' from the position of helicopter where the object was released is: (g = 10 m/s²)",
    options: ['7.2 km', '2√5 km', '2√2 km', '4 km'],
    key: 'C',
    solution: 'v_x = 100 m/s ⟹ x = 100 × 20 = 2000 m = 2 km. Vertical drop y = 2 km. Displacement = √(2² + 2²) = 2√2 km.',
  },
  {
    num: 20,
    topic: TOPIC_3,
    year: '2024',
    shift: '30 Jan · Shift 2',
    question:
      'Projectiles A and B are thrown at angles of 45° and 60° with vertical respectively from top of a 400 m high tower. If their ranges and times of flight are same, the ratio of their speeds of projection v_A : v_B is: [Take g = 10 ms⁻²]',
    options: ['1 : 2', '√2 : 1', '1 : √2', '1 : √3'],
    key: 'C',
    solution: 'Angles with horizontal are 45° and 30°. Same T ⟹ v_A sin 45° = v_B sin 30° ⟹ v_A/v_B = (1/2)/(1/√2) = 1/√2.',
  },
  {
    num: 29,
    topic: TOPIC_3,
    year: '2023',
    shift: '1 Feb · Shift 1',
    question:
      'A child stands on the edge of the cliff 10 m above the ground and throws a stone horizontally with an initial speed of 5 ms⁻¹. Neglecting the air resistance, the speed with which the stone hits the ground will be ________ ms⁻¹ (given, g = 10 ms⁻²).',
    options: ['20', '25', '30', '15'],
    key: 'D',
    solution: 'v = √(u² + 2gh) = √(5² + 2(10)(10)) = √225 = 15 ms⁻¹.',
  },
  {
    num: 48,
    topic: TOPIC_3,
    year: '2021',
    shift: '31 Aug · Shift 1',
    question:
      "A helicopter is flying horizontally with a speed 'v' at an altitude 'h' has to drop a food packet for a man on the ground. What is the distance of helicopter from the man when the food packet is dropped?",
    options: ['√((2ghv² + 1)/h²)', '√(2ghv² + h²)', '√(2v²h/g + h²)', '√(2gh/v² + h²)'],
    key: 'C',
    solution: 't = √(2h/g) ⟹ x = vt = v√(2h/g). Straight-line distance d = √(x² + h²) = √(2v²h/g + h²).',
  },
  {
    num: 62,
    topic: TOPIC_3,
    year: '2019',
    shift: '10 Apr · Shift 2',
    question:
      'A plane is inclined at an angle α = 30° with respect to the horizontal. A particle is projected with a speed u = 2 ms⁻¹, from the base of the plane, making an angle θ = 15° with respect to the plane as shown in the figure. The distance from the base, at which the particle hits the plane is close to: (Take g = 10 ms⁻²)\n\n[Schematic Figure — Projectile on Inclined Plane: Inclined plane at angle α = 30° to horizontal; particle launched up the incline at angle θ = 15° above the incline surface with speed u = 2 m/s.]',
    options: ['14 cm', '18 cm', '20 cm', '26 cm'],
    key: 'C',
    solution:
      'R_inc = [u²/(g cos²α)][sin(2θ + α) − sin α] = [4/(10(3/4))][sin 60° − sin 30°] = (16/30)(0.866 − 0.5) ≈ 0.195 m ≈ 20 cm.',
  },
  {
    num: 70,
    topic: TOPIC_3,
    year: '2014',
    shift: '11 Apr · Slot 1',
    question:
      'The initial speed of a bullet fired from a rifle is 630 m/s. The rifle is fired at the center of a target 700 m away at the same level as the target. How far above the center of the target the rifle must be aimed in order to hit the target?',
    options: ['1.0 m', '4.2 m', '6.1 m', '9.8 m'],
    key: 'C',
    solution: 't = 700/630 = 10/9 s. Vertical drop h = (1/2)(9.8)(10/9)² ≈ 6.05 m ≈ 6.1 m.',
  },
  {
    num: 71,
    topic: TOPIC_3,
    year: '2014',
    shift: '9 Apr · Slot 1',
    question:
      'The position of a projectile launched from the origin at t = 0 is given by r⃗ = (40î + 50ĵ) m at t = 2 s. If the projectile was launched at an angle θ from the horizontal, then θ is (take g = 10 ms⁻²):',
    options: ['tan⁻¹(2/3)', 'tan⁻¹(3/2)', 'tan⁻¹(7/4)', 'tan⁻¹(4/5)'],
    key: 'C',
    solution: 'u_x = 40/2 = 20 m/s. 50 = u_y(2) − 5(4) ⟹ 2u_y = 70 ⟹ u_y = 35 m/s. tan θ = 35/20 = 7/4.',
  },
  {
    num: 87,
    topic: TOPIC_3,
    year: '2024',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'A body of mass M thrown horizontally with velocity v from the top of the tower of height H touches the ground at a distance of 100 m from the foot of the tower. A body of mass 2M thrown at a velocity v/2 from the top of the tower of height 4H will touch the ground at a distance of ________ m.',
    key: '100',
    solution: 'R = v√(2H/g) (independent of mass). R₂ = (v/2)√(2(4H)/g) = v√(2H/g) = 100 m.',
  },
  {
    num: 89,
    topic: TOPIC_3,
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'A ball rolls off the top of a stairway with horizontal velocity u. The steps are 0.1 m high and 0.1 m wide. The minimum velocity u with which that ball just hits the step 5 of the stairway will be √x ms⁻¹ [use g = 10 m/s²]. The value of x is ________.',
    key: '2',
    solution:
      'To just hit the 5ᵗʰ step, the ball must clear the edge of the 4ᵗʰ step (x = 0.4 m, y = 0.4 m): 0.4 = (1/2)(10)(0.4/u)² ⟹ u² = (5 × 0.16)/0.4 = 2 ⟹ u = √2 ms⁻¹ ⟹ x = 2.',
  },

  // =====================================================================
  // Topic 4: Relative Motion in 2D, River-Boat & Rain-Man Problems (20 PYQs)
  // =====================================================================
  {
    num: 6,
    topic: TOPIC_4,
    year: '2026',
    shift: '21 Jan · Shift 2',
    question:
      'A river of width 200 m is flowing from west to east with a speed of 18 km/h. A boat, moving with speed of 36 km/h in still water, is made to travel one-round trip (bank to bank of the river). Minimum time taken by the boat for this journey and also the displacement along the river bank are ________ and ________ respectively:',
    options: ['20 s and 100 m', '40 s and 100 m', '40 s and 200 m', '40 s and 0 m'],
    key: 'C',
    solution:
      'v_r = 5 m/s, v_b = 10 m/s. For minimum time, boat heads perpendicular to bank: t_round = (2 × 200)/10 = 40 s. Drift = v_r × t_round = 5 × 40 = 200 m.',
  },
  {
    num: 12,
    topic: TOPIC_4,
    year: '2025',
    shift: '2 Apr · Shift 1',
    question:
      'A river is flowing from west to east direction with speed of 9 km h⁻¹. If a boat capable of moving at a maximum speed of 27 km h⁻¹ in still water, crosses the river in half a minute, while moving with maximum speed at an angle of 150° to direction of river flow, then the width of the river is:',
    options: ['112.5 m', '75 m', '300 m', '112.5 × √3 m'],
    key: 'A',
    solution:
      'v_b = 27 × (5/18) = 7.5 m/s. Perpendicular velocity component v_⊥ = 7.5 sin 150° = 3.75 m/s. Width d = 3.75 × 30 s = 112.5 m.',
  },
  {
    num: 35,
    topic: TOPIC_4,
    year: '2022',
    shift: '28 Jul · Shift 1',
    question:
      'An NCC parade is going at a uniform speed of 9 km/h under a mango tree on which a monkey is sitting at a height of 19.6 m. At any particular instant, the monkey drops a mango. A cadet will receive the mango whose distance from the tree at time of drop is: (Given g = 9.8 m/s²)',
    options: ['5 m', '10 m', '19.8 m', '24.5 m'],
    key: 'A',
    solution: 't = √(2(19.6)/9.8) = 2 s. Cadet speed v = 9 × (5/18) = 2.5 m/s ⟹ d = 2.5 × 2 = 5 m.',
  },
  {
    num: 44,
    topic: TOPIC_4,
    year: '2022',
    shift: '27 Jun · Shift 1',
    question:
      'A girl standing on road holds her umbrella at 45° with the vertical to keep the rain away. If she starts running without umbrella with a speed of 15√2 kmh⁻¹, the rain drops hit her head vertically. The speed of rain drops with respect to the moving girl is:',
    options: ['30 kmh⁻¹', '25 / √2 kmh⁻¹', '30 / √2 kmh⁻¹', '25 kmh⁻¹'],
    key: 'C',
    solution: 'v_rg = v_g cot 45° = 15√2 = 30 / √2 kmh⁻¹.',
  },
  {
    num: 50,
    topic: TOPIC_4,
    year: '2021',
    shift: '26 Aug · Shift 2',
    question:
      'A bomb is dropped by fighter plane flying horizontally. To an observer sitting in the plane, the trajectory of the bomb is a:',
    options: [
      'hyperbola',
      'parabola in the direction of motion of plane',
      'straight line vertically down the plane',
      'parabola in a direction opposite to the motion of plane',
    ],
    key: 'C',
    solution:
      'Relative horizontal velocity between bomb and plane is zero; relative vertical motion accelerates downward at g, so trajectory is a vertical straight line.',
  },
  {
    num: 51,
    topic: TOPIC_4,
    year: '2021',
    shift: '20 Jul · Shift 1',
    question:
      'A butterfly is flying with a velocity 4√2 m/s in North-East direction. Wind is slowly blowing at 1 m/s from North to South. The resultant displacement of the butterfly in 3 seconds is:',
    options: ['12√2 m', '20 m', '3 m', '15 m'],
    key: 'D',
    solution: 'v⃗_net = (4î + 4ĵ) − ĵ = 4î + 3ĵ m/s ⟹ |v⃗_net| = 5 m/s. Displacement in 3 s = 5 × 3 = 15 m.',
  },
  {
    num: 54,
    topic: TOPIC_4,
    year: '2020',
    shift: '6 Sep · Slot 2',
    question:
      'When a car is at rest, its driver sees rain drops falling on it vertically. When driving the car with speed v, he sees that rain drops are coming at an angle 60° from the horizontal. On further increasing the speed of the car to (1 + β)v, this angle changes to 45°. The value of β is close to:',
    options: ['0.50', '0.73', '0.37', '0.41'],
    key: 'B',
    solution: 'tan 60° = v_r/v ⟹ v_r = √3 v. At speed (1 + β)v: tan 45° = v_r / [(1 + β)v] = 1 ⟹ 1 + β = √3 ⟹ β = 1.732 − 1 = 0.73.',
  },
  {
    num: 55,
    topic: TOPIC_4,
    year: '2020',
    shift: '5 Sep · Slot 1',
    question:
      'A balloon is moving up in air vertically above a point A on the ground. When it is at a height h₁, a girl standing at a distance d (point B) from A (see figure) sees it at an angle 45° with respect to the vertical. When the balloon climbs up a further height h₂, it is seen at an angle 60° with respect to the vertical if the girl moves further by a distance 2.464d (point C). Then the height h₂ is (given tan 30° = 0.5774):\n\n[Schematic Figure — Balloon Elevation Geometry: Vertical line from A with heights h₁ and h₁ + h₂. Ground points B (AB = d) and C (BC = 2.464d) with angles to vertical 45° and 60° respectively.]',
    options: ['0.464d', 'd', '0.732d', '1.464d'],
    key: 'B',
    solution:
      'h₁ = d cot 45° = d. At point C, AC = 3.464d = 2√3 d. h₁ + h₂ = AC cot 60° = (2√3 d)(1/√3) = 2d ⟹ h₂ = 2d − d = d.',
  },
  {
    num: 63,
    topic: TOPIC_4,
    year: '2019',
    shift: '9 Apr · Shift 1',
    question:
      'The stream of a river is flowing with a speed of 2 km/h. A swimmer can swim at a speed of 4 km/h. What should be the direction of the swimmer with respect to the flow of the river to cross the river straight?',
    options: ['150°', '120°', '60°', '90°'],
    key: 'B',
    solution: 'For zero drift, v_s sin φ = v_r ⟹ sin φ = 2/4 = 1/2 ⟹ φ = 30° upstream. Angle with flow = 90° + 30° = 120°.',
  },
  {
    num: 64,
    topic: TOPIC_4,
    year: '2019',
    shift: '8 Apr · Shift 1',
    question:
      'Ship A is sailing towards north-east with velocity v⃗ = 30î + 50ĵ km/hr where î points east and ĵ north. Ship B is at a distance of 80 km east and 150 km north of Ship A and is sailing towards west at 10 km/hr. A will be at minimum distance from B in:',
    options: ['2.2 hrs', '4.2 hrs', '2.6 hrs', '3.2 hrs'],
    key: 'C',
    solution:
      'r⃗_BA = 80î + 150ĵ, v⃗_BA = (−10î) − (30î + 50ĵ) = −40î − 50ĵ. t_min = −(r⃗_BA · v⃗_BA)/|v⃗_BA|² = −[80(−40) + 150(−50)] / (40² + 50²) = (3200 + 7500) / 4100 = 107 / 41 ≈ 2.6 hrs.',
  },
  {
    num: 65,
    topic: TOPIC_4,
    year: '2019',
    shift: '12 Jan · Slot 1',
    question:
      'A person standing on an open ground hears the sound of a jet aeroplane, coming from north at an angle 60° with ground level. But he finds the aeroplane right vertically above his position. If v is speed of sound, speed of the plane is:',
    options: ['(√3/2) v', '2v / √3', 'v', 'v / 2'],
    key: 'D',
    solution: 'In time t, sound travels vt along hypotenuse while plane travels v_p t horizontally: cos 60° = (v_p t)/(vt) ⟹ v_p = v/2.',
  },
  {
    num: 69,
    topic: TOPIC_4,
    year: '2018',
    shift: '15 Apr · Shift 2',
    question:
      'A man in a car at location Q on a straight highway is moving with speed v. He decides to reach a point P in a field at a distance d from the highway (point M) as shown in the figure. Speed of the car in the field is half to that on the highway. What should be the distance RM, so that the time taken to reach P is minimum?\n\n[Schematic Figure — Minimum Time Path Q → R → P: Straight highway Q − R − M with perpendicular MP = d into field; car drives along QR at speed v and across field RP at speed v/2.]',
    options: ['d', 'd / √2', 'd / 2', 'd / √3'],
    key: 'D',
    solution:
      'Let QM = L and RM = x. t = (L − x)/v + √(x² + d²)/(v/2). Setting dt/dx = 0 ⟹ −1/v + 2x/(v√(x² + d²)) = 0 ⟹ 4x² = x² + d² ⟹ x = d/√3.',
  },
  {
    num: 72,
    topic: TOPIC_4,
    year: '2013',
    shift: '25 Apr · Slot 1',
    question:
      'The maximum range of a bullet fired from a toy pistol mounted on a car at rest is R₀ = 40 m. What will be the acute angle of inclination of the pistol for maximum range when the car is moving in the direction of firing with uniform velocity v = 20 m/s on a horizontal surface? (g = 10 m/s²)',
    options: ['30°', '60°', '75°', '45°'],
    key: 'B',
    solution:
      'u²/g = 40 ⟹ u = 20 m/s. Range on moving car R = (v + u cos θ)(2u sin θ / g) = (2u²/g)(1 + cos θ) sin θ. Maximizing (1 + cos θ) sin θ ⟹ cos θ + cos 2θ = 0 ⟹ 2 cos²θ + cos θ − 1 = 0 ⟹ cos θ = 1/2 ⟹ θ = 60°.',
  },
  {
    num: 85,
    topic: TOPIC_4,
    year: '2025',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'The maximum speed of a boat in still water is 27 km/h. Now this boat is moving downstream in a river flowing at 9 km/h. A man in the boat throws a ball vertically upwards with speed of 10 m/s. Range of the ball as observed by an observer at rest on the bank is ________ cm. (Take g = 10 m/s²)',
    key: '2000',
    solution: 'Horizontal speed of ball = 27 + 9 = 36 km/h = 10 m/s. T = 2(10)/10 = 2 s. R = 10 × 2 = 20 m = 2000 cm.',
  },
  {
    num: 93,
    topic: TOPIC_4,
    year: '2023',
    shift: '31 Jan · Shift 1',
    type: 'numerical',
    question:
      'The speed of a swimmer is 4 km h⁻¹ in still water. If the swimmer makes his strokes normal to the flow of river of width 1 km, he reaches a point 750 m down the stream on the opposite bank. The speed of the river water is ________ km h⁻¹.',
    key: '3',
    solution: 't = 1 km / (4 km/h) = 0.25 h. v_r = 0.75 km / 0.25 h = 3 km h⁻¹.',
  },
  {
    num: 98,
    topic: TOPIC_4,
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'numerical',
    question:
      'A fighter jet is flying horizontally at a certain altitude with a speed of 200 ms⁻¹. When it passes directly overhead an anti-aircraft gun, a bullet is fired from the gun, at an angle θ with the horizontal, to hit the jet. If the bullet speed is 400 m/s the value of θ will be ________°.',
    key: '60',
    solution: '400 cos θ = 200 ⟹ cos θ = 1/2 ⟹ θ = 60°.',
  },
  {
    num: 100,
    topic: TOPIC_4,
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'A swimmer wants to cross a river from point A to point B. Line AB makes an angle of 30° with the flow of river. Magnitude of velocity of the swimmer is same as that of the river. The angle θ with the line AB should be ________°, so that the swimmer reaches point B.\n\n[Schematic Figure — Swimmer Crossing Along Line AB: River flows horizontally to the right; line AB is inclined at 30° above river flow, and swimmer velocity v⃗_sr makes angle θ above line AB.]',
    key: '30',
    solution:
      'Since |v⃗_sr| = |v⃗_r|, the resultant v⃗_s = v⃗_sr + v⃗_r bisects the angle between v⃗_sr and v⃗_r. Thus θ = 30°.',
  },
  {
    num: 101,
    topic: TOPIC_4,
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'numerical',
    question:
      "A person is swimming with a speed of 10 m/s at an angle of 120° with the flow and reaches to a point directly opposite on the other side of the river. The speed of the flow is 'x' m/s. The value of 'x' to the nearest integer is ________.",
    key: '5',
    solution: 'x = 10 cos 60° = 5 m/s.',
  },
  {
    num: 102,
    topic: TOPIC_4,
    year: '2021',
    shift: '16 Mar · Shift 2',
    type: 'numerical',
    question:
      'A swimmer can swim with velocity of 12 km/h in still water. Water flowing in a river has velocity 6 km/h. The direction with respect to the direction of flow of river water he should swim in order to reach the point on the other bank just opposite to his starting point is ________° (Round off to the Nearest Integer).',
    key: '120',
    solution: 'sin φ = 6/12 = 1/2 ⟹ φ = 30°. Angle with river flow = 90° + 30° = 120°.',
  },
  {
    num: 103,
    topic: TOPIC_4,
    year: '2020',
    shift: '8 Jan · Slot 1',
    type: 'numerical',
    question:
      "A particle is moving along the x-axis with its coordinate with the time 't' given by x(t) = 10 + 8t − 3t². Another particle is moving along the y-axis with its coordinate as a function of time given by y(t) = 5 − 8t³. At t = 1 s, the speed of the second particle as measured in the frame of the first particle is given as √v. Then v (in m/s) is ________.",
    key: '580',
    solution: 'At t = 1 s: v₁ = (8 − 6(1))î = 2î m/s, v₂ = −24(1)²ĵ = −24ĵ m/s. |v⃗₂₁|² = (−2)² + (−24)² = 4 + 576 = 580 ⟹ v = 580.',
  },
];

export const MOTION_PLANE_PYQS: Question[] = RAW_MOTION_2D_PYQS.map((item) => {
  const id = `phy_k2d_${String(item.num).padStart(3, '0')}`;
  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Motion in a Plane Q1–Q103)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Kinematics',
      question: item.question,
      options: ['', '', '', ''],
      correctAnswer: null,
      questionType: 'numerical',
      numericalAnswer: item.key,
      answer: item.key,
      solution: item.solution,
      year: item.year,
      shift: item.shift,
    };
  }
  const correctIndex = LETTER_TO_INDEX[item.key];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Motion in a Plane Q1–Q103)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Kinematics',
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
