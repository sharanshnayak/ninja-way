import { RawGravitationQuestion } from './gravitationMcqPyqsPart1';

const T1 = 'Gravitational Force & Field';
const T2 = 'Acceleration Due to Gravity';
const T3 = 'Gravitational Potential Energy';
const T4 = 'Orbital Mechanics & Escape Velocity';
const T5 = 'Kepler’s Laws';

export const RAW_GRAV_NUM_PYQS: RawGravitationQuestion[] = [
  {
    num: 202,
    type: 'numerical',
    topic: T1,
    year: '2025',
    shift: '3 Apr · Shift 1',
    question:
      'Three identical spheres of mass m, are placed at the vertices of an equilateral triangle of length a. When released, they interact only through gravitational force and collide after a time T = 4 seconds. If the sides of the triangle are increased to length 2a and also the masses of the spheres are made 2m, then they will collide after __________ seconds.',
    key: '8',
    solution:
      'By dimensional/dynamical scaling for pure mutual gravitation, collapse time T ∝ √(a³ / (Gm)).\nDoubling both side length (a → 2a) and mass (m → 2m): T′ = T √(2³ / 2) = 4 × √4 = 8 seconds.',
  },
  {
    num: 203,
    type: 'numerical',
    topic: T4,
    year: '2025',
    shift: '2 Apr · Shift 2',
    question:
      "A satellite of mass 1000 kg is launched to revolve around the earth in an orbit at a height of 270 km from the earth's surface. Kinetic energy of the satellite in this orbit is ____________ × 10¹⁰ J.\n(Mass of earth = 6 × 10²⁴ kg, Radius of earth = 6.4 × 10⁶ m, Gravitational constant = 6.67 × 10⁻¹¹ Nm² kg⁻²)",
    key: '3',
    solution:
      'Orbital radius r = 6.4 × 10⁶ + 0.27 × 10⁶ = 6.67 × 10⁶ m.\nK = GMm / (2r) = (6.67 × 10⁻¹¹ × 6 × 10²⁴ × 1000) / (2 × 6.67 × 10⁶) = 3 × 10¹⁰ J ⟹ answer = 3.',
  },
  {
    num: 204,
    type: 'numerical',
    topic: T4,
    year: '2025',
    shift: '29 Jan · Shift 2',
    question:
      'Two planets, A and B are orbiting a common star in circular orbits of radii R_A and R_B, respectively, with R_B = 2 R_A. The planet B is 4√2 times more massive than planet A. The ratio (L_B / L_A) of angular momentum (L_B) of planet B to that of planet A (L_A) is closest to integer ________.',
    key: '8',
    solution:
      'L = m √(GM_star R) ⟹ L_B / L_A = (m_B / m_A) √(R_B / R_A) = 4√2 × √2 = 8.',
  },
  {
    num: 205,
    type: 'numerical',
    topic: T2,
    year: '2025',
    shift: '24 Jan · Shift 2',
    question:
      "Acceleration due to gravity on the surface of earth is 'g'. If the diameter of earth is reduced to one third of its original value and mass remains unchanged, then the acceleration due to gravity on the surface of the earth is ________ g.",
    key: '9',
    solution:
      'g = GM / R². Reducing R to R/3 with constant M gives g′ = GM / (R/3)² = 9g.',
  },
  {
    num: 206,
    type: 'numerical',
    topic: T4,
    year: '2025',
    shift: '23 Jan · Shift 2',
    question:
      'A satellite of mass M/2 is revolving around earth in a circular orbit at a height of R/3 from earth surface. The angular momentum of the satellite is M √(GMR / x). The value of x is _________ , where M and R are the mass and radius of earth, respectively. (G is the gravitational constant)',
    key: '3',
    solution:
      'r = R + R/3 = 4R/3.\nL = (M/2) √(G M r) = (M/2) √(4GMR / 3) = M √(GMR / 3) ⟹ x = 3.',
  },
  {
    num: 207,
    type: 'numerical',
    topic: T2,
    year: '2024',
    shift: '30 Jan · Shift 2',
    question:
      "A simple pendulum is placed at a place where its distance from the earth's surface is equal to the radius of the earth. If the length of the string is 4 m, then the time period of small oscillations will be __________ s. [take g = π² m s⁻²]",
    key: '8',
    solution:
      'At height h = R, g′ = g [R / (2R)]² = g/4 = π² / 4.\nT = 2π √(l / g′) = 2π √[4 / (π²/4)] = 2π × (4 / π) = 8 s.',
  },
  {
    num: 208,
    type: 'numerical',
    topic: T2,
    year: '2022',
    shift: '29 Jul · Shift 1',
    question:
      'If the acceleration due to gravity experienced by a point mass at a height h above the surface of earth is same as that of the acceleration due to gravity at a depth αh (h ≪ Rₑ) from the earth surface. The value of α will be _________.\n(use Rₑ = 6400 km)',
    key: '2',
    solution:
      'g(1 − 2h / Rₑ) = g(1 − αh / Rₑ) ⟹ α = 2.',
  },
  {
    num: 209,
    type: 'numerical',
    topic: T4,
    year: '2022',
    shift: '25 Jun · Shift 2',
    question:
      'Two satellites S₁ and S₂ are revolving in circular orbits around a planet with radius R₁ = 3200 km and R₂ = 800 km respectively. The ratio of speed of satellite S₁ to the speed of satellite S₂ in their respective orbits would be 1/x where x = ___________.',
    key: '2',
    solution:
      'v₁ / v₂ = √(R₂ / R₁) = √(800 / 3200) = √(1/4) = 1/2 ⟹ x = 2.',
  },
  {
    num: 210,
    type: 'numerical',
    topic: T5,
    year: '2021',
    shift: '1 Sep · Shift 2',
    question:
      'Two satellites revolve around a planet in coplanar circular orbits in anticlockwise direction. Their period of revolutions are 1 hour and 8 hours respectively. The radius of the orbit of nearer satellite is 2 × 10³ km. The angular speed of the farther satellite as observed from the nearer satellite at the instant when both the satellites are closest is π/x rad h⁻¹ where x is ____________.',
    key: '3',
    solution:
      'r₂ / r₁ = (T₂ / T₁)^(2/3) = 8^(2/3) = 4 ⟹ r₂ = 4 r₁.\nv₁ = 2πr₁ / 1 = 2πr₁ km/h, v₂ = 2π(4r₁) / 8 = πr₁ km/h.\nAt closest approach, ω_rel = (v₁ − v₂) / (r₂ − r₁) = (2πr₁ − πr₁) / (4r₁ − r₁) = π / 3 rad h⁻¹ ⟹ x = 3.',
  },
  {
    num: 211,
    type: 'numerical',
    topic: T3,
    year: '2021',
    shift: '27 Aug · Shift 1',
    question:
      'A body of mass (2M) splits into four masses {m, M − m, m, M − m}, which are rearranged to form a square as shown in the figure. The ratio of M/m for which, the gravitational potential energy of the system becomes maximum is x : 1. The value of x is ............ .',
    key: '2',
    solution:
      'U = −(G/d)[4m(M − m) + (m² + (M − m)²)/√2].\nSetting dU/dm = 0 gives (4 − √2)(M − 2m) = 0 ⟹ M / m = 2 ⟹ x = 2.',
  },
  {
    num: 212,
    type: 'numerical',
    topic: T3,
    year: '2021',
    shift: '27 Jul · Shift 1',
    question:
      "Suppose two planets (spherical in shape) in radii R and 2R, but mass M and 9M respectively have a centre to centre separation 8R as shown in the figure. A satellite of mass 'm' is projected from the surface of the planet of mass 'M' directly towards the centre of the second planet. The minimum speed 'v' required for the satellite to reach the surface of the second planet is √[(a/7)(GM/R)] then the value of 'a' is ____________.\n[Given : The two planets are fixed in their position]",
    key: '4',
    solution:
      'Neutral point P where field vanishes: GM/x² = G(9M)/(8R − x)² ⟹ x = 2R from M (6R from 9M).\nConservation of energy from surface of M (r₁ = R, r₂ = 7R) to neutral point:\n½mv² − GMm/R − 9GMm/(7R) = 0 − GMm/(2R) − 9GMm/(6R)\n½v² = (16/7 − 2)(GM/R) = (2/7)(GM/R) ⟹ v = √[(4/7)(GM/R)] ⟹ a = 4.',
  },
  {
    num: 213,
    type: 'numerical',
    topic: T4,
    year: '2021',
    shift: '17 Mar · Shift 1',
    question:
      'The radius in kilometer to which the present radius of earth (R = 6400 km) to be compressed so that the escape velocity is increased 10 times is ___________.',
    key: '64',
    solution:
      'v_e = √(2GM / R) ⟹ v_e ∝ 1 / √R.\nTo increase v_e by 10×, R must decrease by 100×: R′ = 6400 / 100 = 64 km.',
  },
  {
    num: 214,
    type: 'numerical',
    topic: T3,
    year: '2021',
    shift: '16 Mar · Shift 2',
    question:
      'If one wants to remove all the mass of the earth to infinity in order to break it up completely.\nThe amount of energy that needs to be supplied will be (x/5)(GM²/R) where x is __________ (Round off to the Nearest Integer) (M is the mass of earth, R is the radius of earth, G is the gravitational constant)',
    key: '3',
    solution:
      'Gravitational self-potential energy of a uniform solid sphere is −(3/5) GM² / R.\nThus binding energy required to disperse to infinity is +(3/5) GM² / R ⟹ x = 3.',
  },
  {
    num: 215,
    type: 'numerical',
    topic: T2,
    year: '2021',
    shift: '26 Feb · Shift 2',
    question:
      'In the reported figure of earth, the value of acceleration due to gravity is same at point A and C but it is smaller than that of its value at point B (surface of the earth). The value of OA : AB will be x : y. The value of x is ________.',
    key: '4',
    solution:
      'At point C (height h = 3200 km = R/2), distance from O is 3R/2, so g_C = g (2/3)² = 4g/9.\nInside at A: g_A = g (OA / R) = 4g/9 ⟹ OA = 4R/9 and AB = R − 4R/9 = 5R/9.\nOA : AB = 4 : 5 ⟹ x = 4.',
  },
  {
    num: 216,
    type: 'numerical',
    topic: T4,
    year: '2021',
    shift: '25 Feb · Shift 2',
    question:
      'The initial velocity vᵢ required to project a body vertically upward from the surface of the earth to reach a height of 10R, where R is the radius of the earth, may be described in terms of escape velocity vₑ such that vᵢ = √(x/y) × vₑ. The value of x will be ____________.',
    key: '10',
    solution:
      '½mvᵢ² − GMm/R = −GMm/(11R) ⟹ vᵢ² = (10/11)(2GM/R) = (10/11)vₑ² ⟹ x/y = 10/11 ⟹ x = 10.',
  },
  {
    num: 217,
    type: 'numerical',
    topic: T3,
    year: '2020',
    shift: '8 Jan · Shift 2',
    question:
      'An asteroid is moving directly towards the centre of the earth. When at a distance of 10R (R is the radius of the earth) from the earths centre, it has a speed of 12 km/s. Neglecting the effect of earths atmosphere, what will be the speed of the asteroid when it hits the surface of the earth (escape velocity from the earth is 11.2 km/s) ? Give your answer to the nearest integer in kilometer/s _____.',
    key: '16',
    solution:
      '½v² − GM/R = ½u² − GM/(10R).\nUsing 2GM/R = v_e² = (11.2)²:\nv² = 12² + 0.9 × (11.2)² = 144 + 112.9 = 256.9 ⟹ v ≈ 16.03 ≈ 16 km/s.',
  },
];
