import { RawGravitationQuestion } from './gravitationMcqPyqsPart1';

const T1 = 'Gravitational Force & Field';
const T2 = 'Acceleration Due to Gravity';
const T3 = 'Gravitational Potential Energy';
const T4 = 'Orbital Mechanics & Escape Velocity';
const T5 = 'Kepler’s Laws';

export const RAW_GRAV_MCQ_PYQS_PART2: RawGravitationQuestion[] = [
  {
    num: 101,
    type: 'mcq',
    topic: T2,
    year: '2021',
    shift: '31 Aug · Shift 2',
    question:
      "If R_E be the radius of Earth, then the ratio between the acceleration due to gravity at a depth 'r' below and a height 'r' above the earth surface is : (Given : r < R_E)",
    options: [
      '1 − r/R_E − r²/R_E² − r³/R_E³',
      '1 + r/R_E + r²/R_E² + r³/R_E³',
      '1 + r/R_E − r²/R_E² + r³/R_E³',
      '1 + r/R_E − r²/R_E² − r³/R_E³',
    ],
    key: 'D',
    solution:
      'g_depth / g_height = [g(1 − r/R_E)] / [g / (1 + r/R_E)²] = (1 − r/R_E)(1 + 2r/R_E + r²/R_E²) = 1 + r/R_E − r²/R_E² − r³/R_E³.',
  },
  {
    num: 102,
    type: 'mcq',
    topic: T4,
    year: '2021',
    shift: '31 Aug · Shift 1',
    question:
      "The masses and radii of the earth and moon are (M₁, R₁) and (M₂, R₂) respectively. Their centres are at a distance 'r' apart. Find the minimum escape velocity for a particle of mass 'm' to be projected from the middle of these two masses :",
    options: [
      'V = ½ √[4G(M₁ + M₂)/r]',
      'V = √[4G(M₁ + M₂)/r]',
      'V = ½ √[2G(M₁ + M₂)/r]',
      'V = √[2G(M₁ + M₂)/r]',
    ],
    key: 'B',
    solution:
      'At midpoint (distance r/2 from each): U_i = −GM₁m/(r/2) − GM₂m/(r/2) = −2G(M₁ + M₂)m / r.\nFor escape: ½mv² + U_i = 0 ⟹ v = √[4G(M₁ + M₂)/r].',
  },
  {
    num: 103,
    type: 'mcq',
    topic: T3,
    year: '2021',
    shift: '27 Aug · Shift 2',
    question:
      'A mass of 50 kg is placed at the centre of a uniform spherical shell of mass 100 kg and radius 50 m. If the gravitational potential at a point, 25 m from the centre is V kg/m. The value of V is :',
    options: ['−60 G', '+2 G', '−20 G', '−4 G'],
    key: 'D',
    solution:
      'Potential inside spherical shell equals surface potential (−GM_shell/R = −100G/50 = −2G).\nPotential due to 50 kg point mass at 25 m: −G(50)/25 = −2G.\nTotal V = −2G + (−2G) = −4G.',
  },
  {
    num: 104,
    type: 'mcq',
    topic: T1,
    year: '2021',
    shift: '26 Aug · Shift 1',
    question:
      'Inside a uniform spherical shell :\n(1) the gravitational field is zero\n(2) the gravitational potential is zero\n(3) the gravitational field is same everywhere\n(4) the gravitational potential is same everywhere\n(5) all of the above\nChoose the most appropriate answer from the options given below :',
    options: ['(1), (3) and (4) only', '(5) only', '(1), (2) and (3) only', '(2), (3) and (4) only'],
    key: 'A',
    solution:
      'Inside a uniform spherical shell, gravitational field is uniformly zero everywhere ((1) and (3) hold), and gravitational potential has constant value −GM/R everywhere ((4) holds, (2) is false).',
  },
  {
    num: 105,
    type: 'mcq',
    topic: T1,
    year: '2021',
    shift: '27 Jul · Shift 2',
    question:
      'Two identical particles of mass 1 kg each go round a circle of radius R, under the action of their mutual gravitational attraction. The angular speed of each particle is :',
    options: ['√(G / (2R³))', '½ √(G / R³)', '(1/(2R)) √(1/G)', '2G / R³'],
    key: 'B',
    solution:
      'Centripetal force: mω²R = Gm² / (2R)² with m = 1 kg ⟹ ω² = G / (4R³) ⟹ ω = ½ √(G / R³).',
  },
  {
    num: 106,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '27 Jul · Shift 2',
    question:
      'The planet Mars has two moons, if one of them has a period 7 hours, 30 minutes and an orbital radius of 9.0 × 10³ km. Find the mass of Mars.\n{Given 4π²/G = 6 × 10¹¹ N⁻¹m⁻²kg²}',
    options: ['5.96 × 10¹⁹ kg', '3.25 × 10²¹ kg', '7.02 × 10²⁵ kg', '6.00 × 10²³ kg'],
    key: 'D',
    solution:
      'T = 7.5 h = 2.7 × 10⁴ s, r = 9 × 10⁶ m.\nM = (4π² / G) · (r³ / T²) = 6 × 10¹¹ × (729 × 10¹⁸) / (7.29 × 10⁸) = 6.00 × 10²³ kg.',
  },
  {
    num: 107,
    type: 'mcq',
    topic: T2,
    year: '2021',
    shift: '25 Jul · Shift 2',
    question:
      'Consider a planet in some solar system which has a mass double the mass of earth and density equal to the average density of earth. If the weight of an object on earth is W, the weight of the same object on that planet will be :',
    options: ['2W', 'W', '2^(1/3) W', '√2 W'],
    key: 'C',
    solution:
      'For same density, M ∝ R³ ⟹ R_p = 2^(1/3) R_e. Since g = (4/3)πGρR, g_p = 2^(1/3) g_e ⟹ W_p = 2^(1/3) W.',
  },
  {
    num: 108,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '25 Jul · Shift 1',
    question:
      'The minimum and maximum distances of a planet revolving around the sun are x₁ and x₂. If the minimum speed of the planet on its trajectory is v₀ then its maximum speed will be :',
    options: ['v₀ x₁² / x₂²', 'v₀ x₂² / x₁²', 'v₀ x₁ / x₂', 'v₀ x₂ / x₁'],
    key: 'D',
    solution:
      'By angular momentum conservation, L = m v_max x₁ = m v₀ x₂ ⟹ v_max = v₀ x₂ / x₁.',
  },
  {
    num: 109,
    type: 'mcq',
    topic: T3,
    year: '2021',
    shift: '22 Jul · Shift 2',
    question:
      'A body is projected vertically upwards from the surface of earth with a velocity sufficient enough to carry it to infinity. The time taken by it to reach height h is ___________ s.',
    options: [
      '√(2Rₑ/g) [(1 + h/Rₑ)^(3/2) − 1]',
      '⅓ √(Rₑ/(2g)) [(1 + h/Rₑ)^(3/2) − 1]',
      '√(Rₑ/(2g)) [(1 + h/Rₑ)^(3/2) − 1]',
      '⅓ √(2Rₑ/g) [(1 + h/Rₑ)^(3/2) − 1]',
    ],
    key: 'D',
    solution:
      'Projected at escape speed: ½(dr/dt)² = GM/r ⟹ dr/dt = √(2gRₑ² / r).\nIntegrating from r = Rₑ to Rₑ + h: ∫ √r dr = √(2g) Rₑ t ⟹ (2/3)[(Rₑ + h)^(3/2) − Rₑ^(3/2)] = Rₑ √(2g) t.\nThus t = ⅓ √(2Rₑ/g) [(1 + h/Rₑ)^(3/2) − 1].',
  },
  {
    num: 110,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '20 Jul · Shift 2',
    question:
      'A satellite is launched into a circular orbit of radius R around earth, while a second satellite is launched into a circular orbit of radius 1.02 R. The percentage difference in the time periods of the two satellites is :',
    options: ['1.5', '2.0', '0.7', '3.0'],
    key: 'D',
    solution:
      'T ∝ R^(3/2) ⟹ ΔT/T = (3/2)(ΔR/R) = (3/2) × 2% = 3.0%.',
  },
  {
    num: 111,
    type: 'mcq',
    topic: T4,
    year: '2021',
    shift: '20 Jul · Shift 2',
    question:
      'Consider a binary star system of star A and star B with masses m_A and m_B revolving in a circular orbit of radii r_A and r_B, respectively. If T_A and T_B are the time period of star A and star B, respectively, Then :',
    options: [
      'T_A / T_B = (r_A / r_B)^(3/2)',
      'T_A = T_B',
      'T_A > T_B (if m_A > m_B)',
      'T_A > T_B (if r_A > r_B)',
    ],
    key: 'B',
    solution:
      'Both stars revolve about their common centre of mass with the same angular velocity ω, hence they have equal time periods: T_A = T_B.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: T2,
    year: '2021',
    shift: '20 Jul · Shift 1',
    question:
      'A person whose mass is 100 kg travels from Earth to Mars in a spaceship. Neglect all other objects in sky and take acceleration due to gravity on the surface of the Earth and Mars as 10 m/s² and 4 m/s² respectively. Identify from the below figures, the curve that fits best for the weight of the passenger as a function of time.',
    options: ['(b)', '(c)', '(d)', '(a)'],
    key: 'B',
    solution:
      'Weight starts at 100 × 10 = 1000 N on Earth, drops continuously to 0 at the neutral point where Earth and Mars pulls cancel, and rises back to 100 × 4 = 400 N on Mars. Curve (c) shows this non-negative dip touching zero.',
  },
  {
    num: 113,
    type: 'mcq',
    topic: T2,
    year: '2021',
    shift: '18 Mar · Shift 2',
    question:
      "If the angular velocity of earth's spin is increased such that the bodies at the equator start floating, the duration of the day would be approximately : [Take g = 10 ms⁻², the radius of earth, R = 6400 × 10³ m, Take π = 3.14]",
    options: ['84 minutes', '1200 minutes', '60 minutes', 'does not change'],
    key: 'A',
    solution:
      'g_eff = g − ω²R = 0 ⟹ ω = √(g/R) ⟹ T = 2π √(R/g) = 2 × 3.14 × 800 = 5024 s ≈ 84 minutes.',
  },
  {
    num: 114,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '18 Mar · Shift 2',
    question:
      'The angular momentum of a planet of mass M moving around the sun in an elliptical orbit is L⃗. The magnitude of the areal velocity of the planet is :',
    options: ['2L / M', 'L / (2M)', 'L / M', '4L / M'],
    key: 'B',
    solution:
      'By Kepler’s second law, areal velocity dA/dt = L / (2M).',
  },
  {
    num: 115,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '18 Mar · Shift 1',
    question:
      'The time period of a satellite in a circular orbit of radius R is T. The period of another satellite in a circular orbit of radius 9R is :',
    options: ['9 T', '27 T', '12 T', '3 T'],
    key: 'B',
    solution:
      'T₂ = T × (9)^(3/2) = 27 T.',
  },
  {
    num: 116,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '17 Mar · Shift 2',
    question:
      "A geostationary satellite is orbiting around an arbitrary planet 'P' at a height of 11R above the surface of 'P', R being the radius of 'P'. The time period of another satellite in hours at a height of 2R from the surface of 'P' is _________. 'P' has the time period of 24 hours.",
    options: ['3', '5', '6√2', '6 / √2'],
    key: 'A',
    solution:
      'Orbital radii from centre: r₁ = R + 11R = 12R (T₁ = 24 h), r₂ = R + 2R = 3R.\nT₂ = 24 × (3R / 12R)^(3/2) = 24 × (1/8) = 3 hours.',
  },
  {
    num: 117,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '16 Mar · Shift 1',
    question:
      'The maximum and minimum distances of a comet from the Sun are 1.6 × 10¹² m and 8.0 × 10¹⁰ m respectively. If the speed of the comet at the nearest point is 6 × 10⁴ ms⁻¹, the speed at the farthest point is :',
    options: ['3.0 × 10³ m/s', '6.0 × 10³ m/s', '1.5 × 10³ m/s', '4.5 × 10³ m/s'],
    key: 'A',
    solution:
      'By angular momentum conservation: v_min r_max = v_max r_min.\nv_min = (6 × 10⁴ × 8 × 10¹⁰) / (1.6 × 10¹²) = 3.0 × 10³ m/s.',
  },
  {
    num: 118,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '26 Feb · Shift 1',
    question:
      'A planet revolving in elliptical orbit has :\nA. a constant velocity of revolution.\nB. has the least velocity when it is nearest to the sun.\nC. its areal velocity is directly proportional to its velocity.\nD. areal velocity is inversely proportional to its velocity.\nE. to follow a trajectory such that the areal velocity is constant.\nChoose the correct answer from the options given below :',
    options: ['D only', 'E only', 'C only', 'A only'],
    key: 'B',
    solution:
      'By Kepler’s second law, areal velocity dA/dt = L/(2m) remains constant throughout an elliptical orbit. Thus only E is correct.',
  },
  {
    num: 119,
    type: 'mcq',
    topic: T1,
    year: '2021',
    shift: '26 Feb · Shift 1',
    question:
      "Find the gravitational force of attraction between the ring and sphere as shown in the diagram, where the plane of the ring is perpendicular to the line joining the centres. If √8 R is the distance between the centres of a ring (of mass 'm') and a sphere (mass 'M') where both have equal radius 'R'.",
    options: [
      '(2√2/3) · GMm / R²',
      '(√8/9) · GMm / R',
      '(√8/27) · GMm / R²',
      '(1/(3√8)) · GMm / R²',
    ],
    key: 'C',
    solution:
      'Sphere behaves as a point mass M at Y located at distance x = √8 R along the ring’s axis.\nF = GMm x / (R² + x²)^(3/2) = GMm (√8 R) / (R² + 8R²)^(3/2) = (√8 / 27) · GMm / R².',
  },
  {
    num: 120,
    type: 'mcq',
    topic: T1,
    year: '2021',
    shift: '25 Feb · Shift 1',
    question:
      'A solid sphere of radius R gravitationally attracts a particle placed at 3R from its centre with a force F₁. Now a spherical cavity of radius (R/2) is made in the sphere (as shown in figure) and the force becomes F₂. The value of F₁ : F₂ is',
    options: ['36 : 25', '41 : 50', '50 : 41', '25 : 36'],
    key: 'C',
    solution:
      'F₁ = GMm / (3R)² = GMm / (9R²).\nRemoved cavity of mass M/8 has centre at distance 2R + R/2 = 2.5R from m.\nF_cavity = G(M/8)m / (5R/2)² = GMm / (50 R²).\nF₂ = GMm/R² (1/9 − 1/50) = (41/450) GMm/R².\nF₁ : F₂ = (1/9) : (41/450) = 50 : 41.',
  },
  {
    num: 121,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '25 Feb · Shift 1',
    question:
      'Two satellites A and B of masses 200 kg and 400 kg are revolving round the earth at height of 600 km and 1600 km respectively.\nIf T_A and T_B are the time periods of A and B respectively then the value of T_B − T_A :\n[Given : radius of earth = 6400 km, mass of earth = 6 × 10²⁴ kg]',
    options: ['1.33 × 10³ s', '4.24 × 10² s', '3.33 × 10² s', '4.24 × 10³ s'],
    key: 'A',
    solution:
      'r_A = 7.0 × 10⁶ m, r_B = 8.0 × 10⁶ m, GM = 4 × 10¹⁴ N·m²/kg.\nT_A = 2π √(343 × 10¹⁸ / 4 × 10¹⁴) ≈ 5817 s.\nT_B = 2π √(512 × 10¹⁸ / 4 × 10¹⁴) ≈ 7109 s.\nT_B − T_A ≈ 1.29 × 10³ s ≈ 1.33 × 10³ s.',
  },
  {
    num: 122,
    type: 'mcq',
    topic: T4,
    year: '2021',
    shift: '25 Feb · Shift 1',
    question:
      'Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : The escape velocities of planet A and B are same. But A and B are of unequal mass.\nReason R : The product of their mass and radius must be same. M₁R₁ = M₂R₂\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both A and R are correct and R is the correct explanation of A',
      'Both A and R are correct but R is NOT the correct explanation of A',
      'A is correct but R is not correct',
      'A is not correct but R is correct',
    ],
    key: 'C',
    solution:
      'v_e = √(2GM/R), so equal escape velocities with unequal masses require M₁/R₁ = M₂/R₂, not M₁R₁ = M₂R₂. Thus A is correct and R is false.',
  },
  {
    num: 123,
    type: 'mcq',
    topic: T2,
    year: '2021',
    shift: '24 Feb · Shift 2',
    question:
      'A body weights 49 N on a spring balance at the north pole. What will be its weight recorded on the same weighing machine, if it is shifted to the equator?\n[Use g = GM/R² = 9.8 ms⁻² and radius of earth, R = 6400 km.]',
    options: ['49 N', '49.83 N', '48.83 N', '49.17 N'],
    key: 'C',
    solution:
      'm = 49 / 9.8 = 5 kg, ω = 2π / 86400 = 7.27 × 10⁻⁵ rad/s.\nW_eq = mg − mω²R = 49 − 5 × (7.27 × 10⁻⁵)² × 6.4 × 10⁶ = 49 − 0.169 ≈ 48.83 N.',
  },
  {
    num: 124,
    type: 'mcq',
    topic: T1,
    year: '2021',
    shift: '24 Feb · Shift 1',
    question:
      'Four identical particles of equal masses 1 kg made to move along the circumference of a circle of radius 1 m under the action of their own mutual gravitational attraction. The speed of each particle will be :',
    options: [
      '√[(G/2)(1 + 2√2)]',
      '√[(G/2)(2√2 − 1)]',
      '√[G(1 + 2√2)]',
      '½ √[G(1 + 2√2)]',
    ],
    key: 'D',
    solution:
      'Same geometry as Q100 with M = 1 kg, R = 1 m:\nv = ½ √[(GM/R)(1 + 2√2)] = ½ √[G(1 + 2√2)].',
  },
  {
    num: 125,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '24 Feb · Shift 1',
    question:
      'Consider two satellites S₁ and S₂ with periods of revolution 1 hr. and 8 hr. respectively revolving around a planet in circular orbits. The ratio of angular velocity of satellite S₁ to the angular velocity of satellite S₂ is :',
    options: ['1 : 4', '8 : 1', '2 : 1', '1 : 8'],
    key: 'B',
    solution:
      'ω₁ / ω₂ = T₂ / T₁ = 8 / 1 = 8 : 1.',
  },
  {
    num: 126,
    type: 'mcq',
    topic: T5,
    year: '2021',
    shift: '24 Feb · Shift 1',
    question:
      'Two stars of masses m and 2m at a distance d rotate about their common centre of mass in free space. The period of revolution is :',
    options: [
      '(1/(2π)) √(d³ / (3Gm))',
      '2π √(3Gm / d³)',
      '(1/(2π)) √(3Gm / d³)',
      '2π √(d³ / (3Gm))',
    ],
    key: 'D',
    solution:
      'For a binary system: T = 2π √[d³ / G(m₁ + m₂)] = 2π √[d³ / (3Gm)].',
  },
  {
    num: 127,
    type: 'mcq',
    topic: T3,
    year: '2020',
    shift: '6 Sep · Shift 2',
    question:
      'Two planets have masses M and 16 M and their radii are a and 2a, respectively. The separation between the centres of the planets is 10a. A body of mass m is fired from the surface of the larger planet towards the smaller planet along the line joining their centres. For the body to be able to reach at the surface of smaller planet, the minimum firing speed needed is :',
    options: ['2√(GM/a)', '√(GM²/(ma))', '(3/2)√(5GM/a)', '4√(GM/a)'],
    key: 'C',
    solution:
      'Neutral point where fields cancel is at distance x from planet M: GM/x² = G(16M)/(10a − x)² ⟹ 10a − x = 4x ⟹ x = 2a (and 8a from 16M).\nEnergy at surface of 16M: E_i = ½mv² − G(16M)m/(2a) − GMm/(8a) = ½mv² − (65/8)GMm/a.\nEnergy at neutral point (K = 0): U_n = −GMm/(2a) − G(16M)m/(8a) = −(5/2)GMm/a.\n½mv² = (65/8 − 20/8)GMm/a = (45/8)GMm/a ⟹ v = √(45GM/(4a)) = (3/2)√(5GM/a).',
  },
  {
    num: 128,
    type: 'mcq',
    topic: T5,
    year: '2020',
    shift: '6 Sep · Shift 1',
    question:
      'A satellite is in an elliptical orbit around a planet P. It is observed that the velocity of the satellite when it is farthest from the planet is 6 times less than that when it is closest to the planet. The ratio of distances between the satellite and the planet at closest and farthest points is:',
    options: ['1 : 2', '1 : 3', '1 : 6', '3 : 4'],
    key: 'C',
    solution:
      'r₁ v₁ = r₂ v₂ ⟹ r_min / r_max = v_min / v_max = 1 / 6.',
  },
  {
    num: 129,
    type: 'mcq',
    topic: T2,
    year: '2020',
    shift: '5 Sep · Shift 2',
    question:
      'The acceleration due to gravity on the earth’s surface at the poles is g and angular velocity of the earth about the axis passing through the pole is ω. An object is weighed at the equator and at a height h above the poles by using a spring balance. If the weights are found to be same, then h is (h ≪ R, where R is the radius of the earth)',
    options: ['R²ω² / (2g)', 'R²ω² / g', 'R²ω² / (8g)', 'R²ω² / (4g)'],
    key: 'A',
    solution:
      'At equator: g − ω²R. At height h above pole: g(1 − 2h/R).\nEquating: g − ω²R = g − 2gh/R ⟹ h = R²ω² / (2g).',
  },
  {
    num: 130,
    type: 'mcq',
    topic: T2,
    year: '2020',
    shift: '5 Sep · Shift 1',
    question:
      'The value of the acceleration due to gravity is g₁ at a height h = R/2 (R = radius of the earth) from the surface of the earth. It is again equal to g₁ at a depth d below the surface of the earth. The ratio (d/R) equals :',
    options: ['5/9', '1/9', '7/9', '4/9'],
    key: 'A',
    solution:
      'g(h = R/2) = g [R / (3R/2)]² = 4g/9.\nSetting equal to g(1 − d/R): 1 − d/R = 4/9 ⟹ d/R = 5/9.',
  },
  {
    num: 131,
    type: 'mcq',
    topic: T4,
    year: '2020',
    shift: '4 Sep · Shift 2',
    question:
      'A body is moving in a low circular orbit about a planet of mass M and radius R. The radius of the orbit can be taken to be R itself. Then the ratio of the speed of this body in the orbit to the escape velocity from the planet is:',
    options: ['2', '1', '√2', '1/√2'],
    key: 'D',
    solution:
      'v₀ = √(GM/R) and v_e = √(2GM/R) ⟹ v₀ / v_e = 1/√2.',
  },
  {
    num: 132,
    type: 'mcq',
    topic: T3,
    year: '2020',
    shift: '4 Sep · Shift 1',
    question:
      'On the x-axis and at a distance x from the origin, the gravitational field due to a mass distribution is given by Ax / (x² + a²)^(3/2) in the x-direction. The magnitude of gravitational potential on the x-axis at a distance x, taking its value to be zero at infinity, is:',
    options: [
      'A (x² + a²)^(3/2)',
      'A (x² + a²)^(1/2)',
      'A / (x² + a²)^(1/2)',
      'A / (x² + a²)^(3/2)',
    ],
    key: 'C',
    solution:
      '|V(x)| = |−∫_∞^x Ax/(x² + a²)^(3/2) dx| = A / (x² + a²)^(1/2).',
  },
  {
    num: 133,
    type: 'mcq',
    topic: T1,
    year: '2020',
    shift: '3 Sep · Shift 2',
    question:
      'The mass density of a planet of radius R varies with the distance r from its centre as ρ(r) = ρ₀(1 − r²/R²).\nThen the gravitational field is maximum at :',
    options: ['r = (1/√3) R', 'r = R', 'r = √(3/4) R', 'r = √(5/9) R'],
    key: 'D',
    solution:
      'M(r) = ∫₀ʳ 4πx² ρ₀(1 − x²/R²) dx = 4πρ₀ [r³/3 − r⁵/(5R²)].\nE(r) = GM(r)/r² = 4πGρ₀ [r/3 − r³/(5R²)].\ndE/dr = 0 ⟹ 1/3 − 3r²/(5R²) = 0 ⟹ r = √(5/9) R.',
  },
  {
    num: 134,
    type: 'mcq',
    topic: T4,
    year: '2020',
    shift: '3 Sep · Shift 1',
    question:
      'A satellite is moving in a low nearly circular orbit around the earth. Its radius is roughly equal to that of the earth’s radius Rₑ. By firing rockets attached to it, its speed is instantaneously increased in the direction of its motion so that it becomes √(3/2) times larger. Due to this the farthest distance from the centre of the earth that the satellite reaches is R. Value of R is :',
    options: ['2Rₑ', '3Rₑ', '4Rₑ', '2.5Rₑ'],
    key: 'B',
    solution:
      'Initial speed v₁ = √(3/2) √(GM/Rₑ). At apogee (r = R, speed v₂):\nAngular momentum: v₁ Rₑ = v₂ R ⟹ v₂ = v₁ Rₑ / R.\nEnergy: ½v₁² − GM/Rₑ = ½v₂² − GM/R ⟹ (3/4)(GM/Rₑ) − GM/Rₑ = (3/4)(GM/Rₑ)(Rₑ/R)² − GM/R.\n−1/(4Rₑ) = 3Rₑ/(4R²) − 1/R ⟹ R² − 4RRₑ + 3Rₑ² = 0 ⟹ R = 3Rₑ.',
  },
  {
    num: 135,
    type: 'mcq',
    topic: T2,
    year: '2020',
    shift: '2 Sep · Shift 2',
    question:
      'The height ‘h’ at which the weight of a body will be the same as that at the same depth ‘h’ from the surface of the earth is (Radius of the earth is R and effect of the rotation of the earth is neglected)',
    options: ['R/2', '(√5 R − R)/2', '(√3 R − R)/2', '(√5/2) R − R'],
    key: 'B',
    solution:
      'g [R / (R + h)]² = g (1 − h/R) ⟹ R³ = (R + h)²(R − h) ⟹ h² + Rh − R² = 0 ⟹ h = (√5 R − R)/2.',
  },
  {
    num: 136,
    type: 'mcq',
    topic: T5,
    year: '2020',
    shift: '2 Sep · Shift 1',
    question:
      'The mass density of a spherical galaxy varies as K/r over a large distance ‘r’ from its centre. In that region, a small star is in a circular orbit of radius R. Then the period of revolution, T depends on R as :',
    options: ['T² ∝ R', 'T² ∝ R³', 'T ∝ R', 'T² ∝ 1/R³'],
    key: 'A',
    solution:
      'Enclosed mass M(R) = ∫₀ᴿ (K/r)(4πr²) dr = 2πKR².\nCentripetal balance: m ω² R = GM(R)m / R² = 2πGK m ⟹ (4π² / T²) R = 2πGK ⟹ T² ∝ R.',
  },
  {
    num: 137,
    type: 'mcq',
    topic: T4,
    year: '2020',
    shift: '9 Jan · Shift 2',
    question:
      'Planet A has mass M and radius R. Planet B has half the mass and half the radius of Planet A. If the escape velocities from the Planets A and B are v_A and v_B, respectively, then v_A / v_B = n/4. The value of n is :',
    options: ['1', '2', '4', '3'],
    key: 'C',
    solution:
      'v_A / v_B = √[(M / (M/2)) · ((R/2) / R)] = √(2 × ½) = 1 = 4/4 ⟹ n = 4.',
  },
  {
    num: 138,
    type: 'mcq',
    topic: T4,
    year: '2020',
    shift: '9 Jan · Shift 1',
    question:
      "A body A of mass m is moving in a circular orbit of radius R about a planet. Another body B of mass m/2 collides with A with a velocity which is half (v⃗/2) the instantaneous velocity v⃗ of A. The collision is completely inelastic. Then, the combined body :",
    options: [
      'starts moving in an elliptical orbit around the planet.',
      'Falls vertically downwards towards the planet',
      "Escapes from the Planet's Gravitational field.",
      'continues to move in a circular orbit',
    ],
    key: 'A',
    solution:
      'Before collision, v_A = √(GM/R) and v_B = ½ v_A in the same direction.\nAfter inelastic collision: (3m/2) V = mv_A + (m/2)(v_A/2) = (5/4)mv_A ⟹ V = (5/6)v_A < v_A.\nSince V < circular orbital speed v_A, total energy is negative and the combined body moves in an elliptical orbit.',
  },
  {
    num: 139,
    type: 'mcq',
    topic: T1,
    year: '2020',
    shift: '8 Jan · Shift 1',
    question:
      'Consider two solid spheres of radii R₁ = 1 m, R₂ = 2 m and masses M₁ and M₂, respectively. The gravitational field due to sphere (1) and (2) are shown. The value of M₁ / M₂ is :',
    options: ['2/3', '1/6', '1/2', '1/3'],
    key: 'B',
    solution:
      'At surfaces from graph: E₁(1) = GM₁/1² = 2, E₂(2) = GM₂/2² = 3 ⟹ GM₁ = 2 and GM₂ = 12.\nM₁ / M₂ = 2 / 12 = 1/6.',
  },
  {
    num: 140,
    type: 'mcq',
    topic: T2,
    year: '2020',
    shift: '7 Jan · Shift 2',
    question:
      'A box weight 196 N on a spring balance at the north pole. Its weight recorded on the same balance if it is shifted to the equator is close to (Take g = 10 ms⁻² at the north pole and the radius of the earth = 6400 km) :',
    options: ['194.32 N', '195.66 N', '195.32 N', '194.66 N'],
    key: 'C',
    solution:
      'm = 196 / 10 = 19.6 kg.\nW_eq = W_p − mω²R = 196 − 19.6 × (2π/86400)² × 6.4 × 10⁶ = 196 − 0.663 ≈ 195.34 N ≈ 195.32 N.',
  },
  {
    num: 141,
    type: 'mcq',
    topic: T4,
    year: '2020',
    shift: '7 Jan · Shift 1',
    question:
      'A satellite of mass m is launched vertically upwards with an initial speed u from the surface of the earth. After it reaches height R (R = radius of the earth), it ejects a rocket of mass m/10 so that subsequently the satellite moves in a circular orbit. The kinetic energy of the rocket is (G is the gravitational constant; M is the mass of the earth) :',
    options: [
      '(3m/8) (u + √(5GM/(6R)))²',
      '(m/20) (u² + (113/100) GM/R)',
      '5m (u² − (119/200) GM/R)',
      '(m/20) (u − √(2GM/(3R)))²',
    ],
    key: 'C',
    solution:
      'Radial speed just before ejection at r = 2R: ½mv² − GMm/(2R) = ½mu² − GMm/R ⟹ v² = u² − GM/R.\nAfter ejection, remaining mass 9m/10 moves tangentially with circular orbital speed v₀ = √(GM/(2R)).\nMomentum conservation gives rocket velocity components: v_r = 10v and v_t = −9v₀.\nK_rocket = ½(m/10)(100 v² + 81 v₀²) = (m/20)[100(u² − GM/R) + 81(GM/(2R))] = 5m [u² − (119/200)(GM/R)].',
  },
  {
    num: 142,
    type: 'mcq',
    topic: T2,
    year: '2019',
    shift: '12 Apr · Shift 2',
    question:
      "The ratio of the weights of a body on the Earth's surface to that on the surface of a planets is 9 : 4. The mass of the planet is 1/9 th of that of the Earth. If 'R' is the radius of the Earth, what is the radius of the planet ? (Take the planets to have the same mass density)",
    options: ['R/9', 'R/2', 'R/3', 'R/4'],
    key: 'B',
    solution:
      'g_e / g_p = (M_e/M_p)(R_p/R_e)² = 9 / 4.\nSince M_e/M_p = 9: 9 (R_p/R)² = 9/4 ⟹ R_p / R = 1/2 ⟹ R_p = R/2.',
  },
  {
    num: 143,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '10 Apr · Shift 2',
    question:
      'A spaceship orbits around a planet at a height of 20 km from its surface. Assuming that only gravitational field of the planet acts on the spaceship, what will be the number of complete revolutions made by the spaceship in 24 hours around the planet?\n[Given ; Mass of planet = 8 × 10²² kg, Radius of planet = 2 × 10⁶ m, Gravitational constant G = 6.67 × 10⁻¹¹ Nm²/kg²]',
    options: ['13', '9', '17', '11'],
    key: 'D',
    solution:
      'r = 2.02 × 10⁶ m. T = 2π √(r³ / (GM)) ≈ 2π √((8.24 × 10¹⁸) / (5.336 × 10¹²)) ≈ 7806 s = 2.168 h.\nRevolutions in 24 h = 24 / 2.168 ≈ 11.07 ⟹ 11 complete revolutions.',
  },
  {
    num: 144,
    type: 'mcq',
    topic: T2,
    year: '2019',
    shift: '10 Apr · Shift 1',
    question:
      "The value of acceleration due to gravity at Earth's surface is 9.8 ms⁻². The altitude above its surface at which the acceleration due to gravity decreases to 4.9 ms⁻², is close to : (Radius of earth = 6.4 × 10⁶ m)",
    options: ['1.6 × 10⁶ m', '9.0 × 10⁶ m', '6.4 × 10⁶ m', '2.6 × 10⁶ m'],
    key: 'D',
    solution:
      'g′/g = ½ = [R / (R + h)]² ⟹ h = (√2 − 1)R = 0.414 × 6.4 × 10⁶ ≈ 2.65 × 10⁶ m.',
  },
  {
    num: 145,
    type: 'mcq',
    topic: T5,
    year: '2019',
    shift: '9 Apr · Shift 2',
    question:
      "A test particle is moving in a circular orbit in the gravitational field produced by a mass density ρ(r) = K / r². Identify the correct relation between the radius R of the particle's orbit and its period T",
    options: [
      'T²/R³ is a constant',
      'TR is a constant',
      'T/R² is a constant',
      'T/R is a constant',
    ],
    key: 'D',
    solution:
      'M(R) = ∫₀ᴿ (K/r²)(4πr²) dr = 4πKR.\nmω²R = GM(R)m / R² = 4πGK m / R ⟹ (4π² / T²) R = 4πGK / R ⟹ T / R = constant.',
  },
  {
    num: 146,
    type: 'mcq',
    topic: T1,
    year: '2019',
    shift: '9 Apr · Shift 1',
    question:
      "A solid sphere of mass 'M' and radius 'a' is surrounded by a uniform concentric spherical shell of thickness 2a and mass 2M. The gravitational field at distance '3a' from the centre will be :",
    options: ['GM / (3a²)', '2GM / (9a²)', 'GM / (9a²)', '2GM / (3a²)'],
    key: 'A',
    solution:
      'Point r = 3a lies on the outer surface of the shell (inner radius a, outer radius a + 2a = 3a), enclosing total mass M + 2M = 3M.\nE = G(3M) / (3a)² = GM / (3a²).',
  },
  {
    num: 147,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '8 Apr · Shift 2',
    question:
      "A rocket has to be launched from earth in such a way that it never returns. If E is the minimum energy delivered by the rocket launcher, what should be the minimum energy that the launcher should have if the same rocket is to be launched from the surface of the moon ? Assume that the density of the earth and the moon are equal and that the earth's volume is 64 times the volume of the moon :-",
    options: ['E/32', 'E/16', 'E/4', 'E/64'],
    key: 'B',
    solution:
      'Same density and V_e = 64 V_m ⟹ R_e = 4 R_m and M_e = 64 M_m.\nEscape energy E ∝ M / R ⟹ E_m / E_e = (M_m/M_e)(R_e/R_m) = (1/64) × 4 = 1/16.',
  },
  {
    num: 148,
    type: 'mcq',
    topic: T1,
    year: '2019',
    shift: '8 Apr · Shift 1',
    question:
      "Four identical particles of mass M are located at the corners of a square of side 'a'. What should be their speed if each of them revolves under the influence of other's gravitational field in a circular orbit circumscribing the square?",
    options: ['1.21 √(GM/a)', '1.16 √(GM/a)', '1.41 √(GM/a)', '1.35 √(GM/a)'],
    key: 'B',
    solution:
      'Orbital radius R = a / √2.\nFrom Q100: v = ½ √[(GM / (a/√2))(2√2 + 1)] = √[(GM/a)(1 + 1/(2√2))] ≈ √(1.3536) √(GM/a) ≈ 1.16 √(GM/a).',
  },
  {
    num: 149,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '12 Jan · Shift 2',
    question:
      'Two satellites, A and B, have masses m and 2m respectively. A is in a circular orbit of radius R, and B is in a circular orbit of radius 2R around the earth. The ratio of their kinetic energies, T_A / T_B, is ;',
    options: ['2', '½', '√(½)', '1'],
    key: 'D',
    solution:
      'K = GMm / (2r) ⟹ T_A / T_B = (m / R) / (2m / (2R)) = 1.',
  },
  {
    num: 150,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '12 Jan · Shift 1',
    question:
      'A satellite of mass M is in a circular orbit of radius R about the centre of the earth. A meteorite of the same mass, falling towards the earth, collides with the satellite completely inelastically. The speeds of the satellite and the meteorite are the same, just before the collision. The subsequent motion of the combined body will be :',
    options: [
      'in the same circular orbit of radius R',
      'such that it escapes to infinity',
      'in a circular orbit of a different radius',
      'in an elliptical orbit',
    ],
    key: 'D',
    solution:
      'Satellite velocity v î and meteorite velocity −v ĵ give resultant speed V = v / √2 (at an angle, with magnitude < v).\nTotal energy E = ½(2M)(v²/2) − G M_e (2M)/R < 0, and velocity is no longer perpendicular to r⃗ and smaller than orbital speed ⟹ elliptical orbit.',
  },
  {
    num: 151,
    type: 'mcq',
    topic: T1,
    year: '2019',
    shift: '12 Jan · Shift 1',
    question:
      "A straight rod of length L extends from x = a to x = L + a. The gravitational force it exerts on a point mass 'm' at x = 0, if the mass per unit length of the rod is A + Bx², is given by :",
    options: [
      'Gm [A (1/a − 1/(a+L)) − BL]',
      'Gm [A (1/a − 1/(a+L)) + BL]',
      'Gm [A (1/(a+L) − 1/a) + BL]',
      'Gm [A (1/(a+L) − 1/a) − BL]',
    ],
    key: 'B',
    solution:
      'F = ∫_a^(a+L) [Gm (A + Bx²) dx / x²] = Gm ∫_a^(a+L) (A/x² + B) dx = Gm [A(1/a − 1/(a+L)) + BL].',
  },
  {
    num: 152,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '11 Jan · Shift 1',
    question:
      "A satellite is revolving in a circular orbit at a height h from the earth's surface, such that h ≪ R where R is the radius of the earth. Assuming that the effect of earth's atmosphere can be neglected the minimum increase in the speed required so that the satellite could escape from the gravitational field of earth is :",
    options: ['√(gR) (√2 − 1)', '√(2gR)', '√(gR)', '√(gR) / 2'],
    key: 'A',
    solution:
      'Low orbit speed v₀ = √(gR), escape speed v_e = √(2gR).\nMinimum increase Δv = v_e − v₀ = √(gR)(√2 − 1).',
  },
  {
    num: 153,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '10 Jan · Shift 2',
    question:
      'Two stars of masses 3 × 10³¹ kg each, and at distance 2 × 10¹¹ m rotate in a plane about their common centre of mass O. A meteorite passes through O moving perpendicular to the star’s rotation plane. In order to escape from the gravitational field of this double star, the minimum speed that meteorite should have at O is - (Take Gravitational constant; G = 6.67 × 10⁻¹¹ Nm² kg⁻²)',
    options: ['2.4 × 10⁴ m/s', '1.4 × 10⁵ m/s', '3.8 × 10⁴ m/s', '2.8 × 10⁵ m/s'],
    key: 'D',
    solution:
      'Each star is at r = 10¹¹ m from O.\n½mv² − 2GMm/r = 0 ⟹ v = √(4GM/r) = √(4 × 6.67 × 10⁻¹¹ × 3 × 10³¹ / 10¹¹) = √(8 × 10¹⁰) ≈ 2.83 × 10⁵ m/s ≈ 2.8 × 10⁵ m/s.',
  },
  {
    num: 154,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '10 Jan · Shift 1',
    question:
      'A satellite is moving with a constant speed v in circular orbit around the earth. An object of mass ‘m’ is ejected from the satellite such that it just escapes from the gravitational pull of the earth. At the time of ejection, the kinetic energy of the object is -',
    options: ['mv²', '½ mv²', '(3/2) mv²', '2 mv²'],
    key: 'A',
    solution:
      'Orbital speed v = √(GM/r). Escape speed from same radius is v_e = √2 v.\nKinetic energy K = ½ m v_e² = ½ m (2v²) = mv².',
  },
  {
    num: 155,
    type: 'mcq',
    topic: T4,
    year: '2019',
    shift: '9 Jan · Shift 2',
    question:
      "The energy required to take a satellite to a height 'h' above Earth surface (radius of Earth = 6.4 × 10³ km) is E₁ and kinetic energy required for the satellite to be in a circular orbit at this height is E₂. The value of h for which E₁ and E₂ are equal, is",
    options: ['1.6 × 10³ km', '3.2 × 10³ km', '6.4 × 10³ km', '1.28 × 10⁴ km'],
    key: 'B',
    solution:
      'E₁ = GMm [1/R − 1/(R + h)] = GMmh / [R(R + h)].\nE₂ = GMm / [2(R + h)].\nE₁ = E₂ ⟹ h / R = 1/2 ⟹ h = R/2 = 3.2 × 10³ km.',
  },
  {
    num: 156,
    type: 'mcq',
    topic: T5,
    year: '2019',
    shift: '9 Jan · Shift 1',
    question:
      'If the angular momentum of a planet of mass m, moving around the Sun in a circular orbit is L, about the center of the Sun, its areal velocity is :',
    options: ['L / m', '4L / m', 'L / (2m)', '2L / m'],
    key: 'C',
    solution:
      'dA/dt = L / (2m).',
  },
  {
    num: 157,
    type: 'mcq',
    topic: T2,
    year: '2018',
    shift: '16 Apr · Shift 1',
    question:
      'Suppose that the angular velocity of rotation of earth is increased. Then, as a consequence :',
    options: [
      'Weight of the object, everywhere on the earth, will increase.',
      'Weight of the object, everywhere on the earth, will decrease.',
      'There will be no change in weight anywhere on the earth.',
      'Except at poles, weight of the object on the earth will decrease.',
    ],
    key: 'D',
    solution:
      'g_eff = g − ω²R cos²λ. Increasing ω reduces g_eff everywhere except at poles where cos 90° = 0.',
  },
  {
    num: 158,
    type: 'mcq',
    topic: T5,
    year: '2018',
    shift: 'Offline',
    question:
      'A particle is moving with a uniform speed in a circular orbit of radius R in a central force inversely proportional to the nᵗʰ power of R. If the period of rotation of the particle is T, then :',
    options: ['T ∝ R^(n/2)', 'T ∝ R^(3/2) for any n', 'T ∝ R^(n/2 + 1)', 'T ∝ R^((n+1)/2)'],
    key: 'D',
    solution:
      'm (4π² / T²) R ∝ R⁻ⁿ ⟹ T² ∝ R^(n+1) ⟹ T ∝ R^((n+1)/2).',
  },
  {
    num: 159,
    type: 'mcq',
    topic: T4,
    year: '2018',
    shift: '15 Apr · Shift 1',
    question:
      'A body of mass m is moving in a circular orbit of radius R about a planet of mass M. At some instant, it splits into two equal masses. The first mass moves in a circular orbit of radius R/2, and the other mass, in a circular orbit of radius 3R/2. The difference between the final and initial total energies is :',
    options: ['−GMm / (2R)', '+GMm / (6R)', 'GMm / (2R)', '−GMm / (6R)'],
    key: 'D',
    solution:
      'E_i = −GMm / (2R).\nE_f = −GM(m/2)/(2 · R/2) − GM(m/2)/(2 · 3R/2) = −GMm/(2R) − GMm/(6R) = −2GMm/(3R).\nΔE = E_f − E_i = (−2/3 + 1/2) GMm/R = −GMm / (6R).',
  },
  {
    num: 160,
    type: 'mcq',
    topic: T1,
    year: '2018',
    shift: '15 Apr · Shift 1',
    question:
      'Take the mean distance of the moon and the sun from the earth to be 0.4 × 10⁶ km and 150 × 10⁶ km respectively. Their masses are 8 × 10²² kg and 2 × 10³⁰ kg respectively. The radius of the earth is 6400 km. Let ΔF₁ be the difference in the forces exerted by the moon at the nearest and farthest points on the earth and ΔF₂ be the difference in the force exerted by the sun at the nearest and farthest points on the earth. Then, the number closest to ΔF₁ / ΔF₂ is :',
    options: ['2', '10⁻²', '0.6', '6'],
    key: 'A',
    solution:
      'Tidal force difference ΔF ≈ 2GMm(2R_e) / r³ ∝ M / r³.\nΔF₁ / ΔF₂ = (M_m / M_s) · (r_s / r_m)³ = (8 × 10²² / (2 × 10³⁰)) × (150 / 0.4)³ = 4 × 10⁻⁸ × (375)³ = 2.11 ≈ 2.',
  },
  {
    num: 161,
    type: 'mcq',
    topic: T2,
    year: '2017',
    shift: '9 Apr · Shift 1',
    question:
      'The mass density of a spherical body is given by ρ(r) = k/r for r ≤ R and ρ(r) = 0 for r > R, where r is the distance from the centre.\nThe correct graph that describes qualitatively the acceleration, a, of a test particle as a function of r is :',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'B',
    solution:
      'For r ≤ R: M(r) = ∫₀ʳ (k/x)(4πx²) dx = 2πkr² ⟹ a(r) = GM(r)/r² = 2πGk (constant).\nFor r > R: a(r) = GM/r² ∝ 1/r². This matches Graph (B).',
  },
  {
    num: 162,
    type: 'mcq',
    topic: T2,
    year: '2017',
    shift: '8 Apr · Shift 1',
    question:
      'If the Earth has no rotational motion, the weight of a person on the equator is W. Determine the speed with which the earth would have to rotate about its axis so that the person at the equator will weigh ¾ W. Radius of the Earth is 6400 km and g = 10 m/s².',
    options: [
      '1.1 × 10⁻³ rad/s',
      '0.83 × 10⁻³ rad/s',
      '0.63 × 10⁻³ rad/s',
      '0.28 × 10⁻³ rad/s',
    ],
    key: 'C',
    solution:
      'm(g − ω²R) = ¾ mg ⟹ ω²R = g/4 ⟹ ω = ½ √(g/R) = ½ √(10 / (6.4 × 10⁶)) = 1 / 1600 = 0.625 × 10⁻³ ≈ 0.63 × 10⁻³ rad/s.',
  },
  {
    num: 163,
    type: 'mcq',
    topic: T2,
    year: '2017',
    shift: 'Offline',
    question:
      'The variation of acceleration due to gravity g with distance d from centre of the earth is best represented by (R = Earth’s radius):',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'A',
    solution:
      'g(d) ∝ d linearly for 0 ≤ d ≤ R and g(d) ∝ 1/d² for d > R, shown in Graph (A).',
  },
  {
    num: 164,
    type: 'mcq',
    topic: T5,
    year: '2016',
    shift: '9 Apr · Shift 1',
    question:
      'Figure shows elliptical path abcd of a planet around the sun S such that the area of triangle csa is ¼ the area of the ellipse. (See figure) With db as the semimajor axis, and ca as the semiminor axis. If t₁ is the time taken for planet to go over path abc and t₂ for path taken over cda then :',
    options: ['t₁ = t₂', 't₁ = 2t₂', 't₁ = 3t₂', 't₁ = 4t₂'],
    key: 'C',
    solution:
      'Area swept along abc = Area(half ellipse abc) + Area(△csa) = A/2 + A/4 = 3A/4.\nArea swept along cda = A − 3A/4 = A/4.\nBy Kepler’s second law, time ∝ area swept: t₁ / t₂ = (3A/4) / (A/4) = 3 ⟹ t₁ = 3t₂.',
  },
  {
    num: 165,
    type: 'mcq',
    topic: T4,
    year: '2016',
    shift: 'Offline',
    question:
      "A satellite is revolving in a circular orbit at a height 'h' from the earth's surface (radius of earth R; h ≪ R). The minimum increase in its orbital velocity required, so that the satellite could escape from the earth's gravitational field, is close to : (Neglect the effect of atmosphere.)",
    options: ['√(2gR)', '√(gR)', '√(gR / 2)', '√(gR) (√2 − 1)'],
    key: 'D',
    solution:
      'Δv = v_e − v₀ = √(2gR) − √(gR) = √(gR)(√2 − 1).',
  },
  {
    num: 166,
    type: 'mcq',
    topic: T3,
    year: '2015',
    shift: '11 Apr · Shift 1',
    question:
      'Which of the following most closely depicts the correct variation of the gravitation potential V(r) due to a large planet of radius R and uniform mass density ? (figures are not drawn to scale)',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'B',
    solution:
      'V(r) is always negative, V(r) = −(GM/(2R³))(3R² − r²) (parabolic minimum −3GM/(2R) at r = 0 rising to −GM/R at r = R) and V(r) = −GM/r → 0⁻ for r > R. This matches Graph (B).',
  },
  {
    num: 167,
    type: 'mcq',
    topic: T5,
    year: '2015',
    shift: '10 Apr · Shift 1',
    question:
      "A very long (length L) cylindrical galaxy is made of uniformly distributed mass and has radius R (R ≪ L). A star outside the galaxy is orbiting the galaxy in a plane perpendicular to the galaxy and passing through its centre. If the time period of star is T and its distance from the galaxy's axis is r, then :",
    options: ['T² ∝ r³', 'T ∝ r²', 'T ∝ r', 'T ∝ √r'],
    key: 'C',
    solution:
      'Gravitational field of a long uniform cylinder outside is E = 2Gλ / r.\nCentripetal acceleration ω²r = 2Gλ / r ⟹ (4π²/T²) r = 2Gλ / r ⟹ T ∝ r.',
  },
  {
    num: 168,
    type: 'mcq',
    topic: T3,
    year: '2015',
    shift: 'Offline',
    question:
      'From a solid sphere of mass M and radius R, a spherical portion of radius R/2 is removed, as shown in the figure. Taking gravitational potential V = 0 at r = ∞, the potential at the center of the cavity thus formed is:\n(G = gravitational constant)',
    options: ['−2GM / (3R)', '−2GM / R', '−GM / (2R)', '−GM / R'],
    key: 'D',
    solution:
      'Centre of cavity is at r = R/2 from sphere’s centre. Mass of removed sphere M′ = M/8.\nV = V_sphere(R/2) − V_cavity_center = −(GM/(2R³))[3R² − (R/2)²] − [−(3/2) G(M/8)/(R/2)] = −(11/8)(GM/R) + (3/8)(GM/R) = −GM / R.',
  },
  {
    num: 169,
    type: 'mcq',
    topic: T3,
    year: '2014',
    shift: '19 Apr · Shift 1',
    question:
      'The gravitational field in a region is given by g⃗ = 5 N/kg î + 12 N/kg ĵ. The change in the gravitational potential energy of a particle of mass 1 kg when it is taken from the origin to a point (7m, −3m) is :',
    options: ['71 J', '13√58 J', '−71 J', '1 J'],
    key: 'D',
    solution:
      'ΔU = −W_grav = −m g⃗ · r⃗ = −1 × (5(7) + 12(−3)) = −(35 − 36) = +1 J.',
  },
  {
    num: 170,
    type: 'mcq',
    topic: T3,
    year: '2014',
    shift: '12 Apr · Shift 1',
    question:
      "Two hypothetical planets of masses m₁ and m₂ are at rest when they are infinite distance apart. Because of the gravitational force they move towards each other along the line joining their centres. What is their speed when their separation is 'd' ?\n(Speed of m₁ is v₁ and that of m₂ is v₂)",
    options: [
      'v₁ = v₂',
      'v₁ = m₂ √(2G / (d(m₁+m₂))), v₂ = m₁ √(2G / (d(m₁+m₂)))',
      'v₁ = m₁ √(2G / (d(m₁+m₂))), v₂ = m₂ √(2G / (d(m₁+m₂)))',
      'v₁ = m₂ √(2G/m₁), v₂ = m₁ √(2G/m₂)',
    ],
    key: 'B',
    solution:
      'Momentum conservation: m₁v₁ = m₂v₂. Energy conservation: ½m₁v₁² + ½m₂v₂² = Gm₁m₂ / d.\nSolving gives v₁ = m₂ √[2G / (d(m₁ + m₂))] and v₂ = m₁ √[2G / (d(m₁ + m₂))].',
  },
  {
    num: 171,
    type: 'mcq',
    topic: T1,
    year: '2014',
    shift: '11 Apr · Shift 1',
    question:
      'From a sphere of mass M and radius R, a smaller sphere of radius R/2 is carved out such that the cavity made in the original sphere is between its centre and the periphery. (See figure). For the configuration in the figure where the distance between the center of the original sphere and the removed sphere is 3R, the gravitational force between the two spheres is :',
    options: ['41 GM² / (3600 R²)', '41 GM² / (450 R²)', '59 GM² / (450 R²)', 'GM² / (225 R²)'],
    key: 'A',
    solution:
      'Mass of removed sphere m = M/8. Its distance from original centre = 3R, and from cavity centre (at R/2) = 3R − R/2 = 5R/2.\nF = GMm / (3R)² − Gm² / (5R/2)² = (GM²/R²)[1/(8 × 9) − 1/(64 × 25/4)] = (GM²/R²)[1/72 − 1/400] = 41 GM² / (3600 R²).',
  },
  {
    num: 172,
    type: 'mcq',
    topic: T5,
    year: '2014',
    shift: '9 Apr · Shift 1',
    question:
      "India's Mangalyan was sent to the Mars by launching it into a transfer orbit EOM around the sun. It leaves the earth at E and meets Mars at M. If the semi-major axis of earth's orbit is aₑ = 1.5 × 10¹¹ m, that of Mars' orbit aₘ = 2.28 × 10¹¹ m, then Kepler's laws give the estimate of time for Mangalyan to reach Mars from Earth to be close to :",
    options: ['500 days', '320 days', '260 days', '220 days'],
    key: 'C',
    solution:
      'Semi-major axis of transfer orbit a = (aₑ + aₘ) / 2 = 1.89 × 10¹¹ m.\nFull period T = 365 × (1.89 / 1.5)^(3/2) ≈ 517 days.\nOne-way transfer EOM takes T / 2 ≈ 258.5 days ≈ 260 days.',
  },
  {
    num: 173,
    type: 'mcq',
    topic: T1,
    year: '2014',
    shift: 'Offline',
    question:
      'Four particles, each of mass M and equidistant from each other, move along a circle of radius R under the action of their mutual gravitational attraction. The speed of each particle is :',
    options: [
      '√(GM / R)',
      '√(2√2 GM / R)',
      '√[(GM / R)(1 + 2√2)]',
      '½ √[(GM / R)(1 + 2√2)]',
    ],
    key: 'D',
    solution:
      'Net inward force on each mass = [(2√2 + 1)/4] GM²/R² = Mv²/R ⟹ v = ½ √[(GM/R)(1 + 2√2)].',
  },
  {
    num: 174,
    type: 'mcq',
    topic: T3,
    year: '2013',
    shift: '25 Apr · Shift 1',
    question:
      'The gravitational field in a region is given by : E⃗ = (5 N/kg)î + (12 N/kg)ĵ. If the potential at the origin is taken to be zero, then the ratio of the potential at the points (12 m, 0) and (0, 5 m) is :',
    options: ['Zero', '1', '144/25', '25/144'],
    key: 'B',
    solution:
      'V(x, y) = −5x − 12y.\nV(12, 0) = −60 J/kg, V(0, 5) = −60 J/kg ⟹ Ratio = 1.',
  },
  {
    num: 175,
    type: 'mcq',
    topic: T2,
    year: '2013',
    shift: '22 Apr · Shift 1',
    question:
      "The change in the value of acceleration of earth towards sun, when the moon comes from the position of solar eclipse to the position on the other side of earth in line with sun is: (mass of the moon = 7.36 × 10²² kg, radius of the moon's orbit = 3.8 × 10⁸ m).",
    options: ['6.73 × 10⁻⁵ m/s²', '6.73 × 10⁻³ m/s²', '6.73 × 10⁻² m/s²', '6.73 × 10⁻⁴ m/s²'],
    key: 'A',
    solution:
      'At solar eclipse Moon pulls Earth opposite to Sun (−a_m); on the opposite side Moon pulls Earth towards Sun (+a_m).\nChange Δa = 2 GM_m / r² = 2 × 6.67 × 10⁻¹¹ × 7.36 × 10²² / (3.8 × 10⁸)² ≈ 6.79 × 10⁻⁵ m/s² ≈ 6.73 × 10⁻⁵ m/s².',
  },
  {
    num: 176,
    type: 'mcq',
    topic: T1,
    year: '2013',
    shift: '9 Apr · Shift 1',
    question:
      "The gravitational field, due to the 'left over part' of a uniform sphere (from which a part as shown, has been 'removed out'), at a very far off point, P, located as shown, would be (nearly) :",
    options: ['(5/6) GM / x²', '(8/9) GM / x²', '(7/8) GM / x²', '(6/7) GM / x²'],
    key: 'C',
    solution:
      'Mass of removed sphere of radius R/2 is M/8. Remaining mass = 7M/8.\nAt far distance x ≫ R, E ≈ G(7M/8)/x² = (7/8) GM/x².',
  },
  {
    num: 177,
    type: 'mcq',
    topic: T4,
    year: '2013',
    shift: 'Offline',
    question:
      'What is the minimum energy required to launch a satellite of mass m from the surface of a planet of mass M and radius R in a circular orbit at an altitude of 2R?',
    options: ['5GMm / (6R)', '2GMm / (3R)', 'GMm / (2R)', 'GMm / (3R)'],
    key: 'A',
    solution:
      'r = R + 2R = 3R.\nΔE = E_f − E_i = [−GMm / (2 × 3R)] − (−GMm / R) = (1 − 1/6) GMm/R = 5GMm / (6R).',
  },
  {
    num: 178,
    type: 'mcq',
    topic: T3,
    year: '2012',
    shift: '26 May · Online',
    question:
      'A point particle is held on the axis of a ring of mass m and radius r at a distance r from its centre C. When released, it reaches C under the gravitational attraction of the ring. Its speed at C will be',
    options: [
      '√[(2Gm/r)(√2 − 1)]',
      '√(Gm / r)',
      '√[(2Gm/r)(1 − 1/√2)]',
      '√(2Gm / r)',
    ],
    key: 'C',
    solution:
      'Let test mass be m₀. Potential at r on axis: V₁ = −Gm / √(r² + r²) = −Gm / (√2 r). At centre C: V₂ = −Gm / r.\n½m₀v² = m₀(V₁ − V₂) ⟹ v = √[(2Gm/r)(1 − 1/√2)].',
  },
  {
    num: 179,
    type: 'mcq',
    topic: T4,
    year: '2012',
    shift: '19 May · Online',
    question:
      'Two point masses of mass m₁ = fM and m₂ = (1 − f)M (f < 1) are in outer space (far from gravitational influence of other objects) at a distance R from each other. They move in circular orbits about their centre of mass with angular velocities ω₁ for m₁ and ω₂ for m₂. In that case',
    options: [
      '(1 − f)ω₁ = fω₂',
      'ω₁ = ω₂ and independent of f',
      'fω₁ = (1 − f)ω₂',
      'ω₁ = ω₂ and depend on f',
    ],
    key: 'B',
    solution:
      'Both point masses revolve about their common CM along the line joining them, so ω₁ = ω₂ = √[G(m₁ + m₂)/R³] = √(GM/R³), independent of f.',
  },
  {
    num: 180,
    type: 'mcq',
    topic: T2,
    year: '2012',
    shift: '12 May · Online',
    question:
      'Assuming the earth to be a sphere of uniform density, the acceleration due to gravity inside the earth at a distance of r from the centre is proportional to',
    options: ['r', 'r⁻¹', 'r²', 'r⁻²'],
    key: 'A',
    solution:
      'g(r) = (4/3)πGρr ∝ r.',
  },
  {
    num: 181,
    type: 'mcq',
    topic: T2,
    year: '2012',
    shift: '7 May · Online',
    question:
      'Which graph correctly presents the variation of acceleration due to gravity with the distance from the centre of the earth (radius of the earth = R_E)?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'B',
    solution:
      'g(r) increases linearly from 0 at centre to surface R_E (straight line in Graph B, unlike curved segment in Graph A), then decreases as 1/r² for r > R_E.',
  },
  {
    num: 182,
    type: 'mcq',
    topic: T4,
    year: '2012',
    shift: 'Offline',
    question:
      "The mass of a spaceship is 1000 kg. It is to be launched from the earth's surface out into free space. The value of g and R (radius of earth) are 10 m/s² and 6400 km respectively. The required energy for this work will be:",
    options: ['6.4 × 10¹¹ Joules', '6.4 × 10⁸ Joules', '6.4 × 10⁹ Joules', '6.4 × 10¹⁰ Joules'],
    key: 'D',
    solution:
      'E = mgR = 1000 × 10 × 6.4 × 10⁶ = 6.4 × 10¹⁰ J.',
  },
  {
    num: 183,
    type: 'mcq',
    topic: T3,
    year: '2011',
    shift: 'Offline',
    question:
      'Two bodies of masses m and 4m are placed at a distance r. The gravitational potential at a point on the line joining them where the gravitational field is zero is:',
    options: ['−4Gm / r', '−6Gm / r', '−9Gm / r', 'zero'],
    key: 'C',
    solution:
      'Field zero at x from m: Gm/x² = G(4m)/(r − x)² ⟹ r − x = 2x ⟹ x = r/3.\nV = −Gm/(r/3) − G(4m)/(2r/3) = −3Gm/r − 6Gm/r = −9Gm / r.',
  },
  {
    num: 184,
    type: 'mcq',
    topic: T2,
    year: '2009',
    shift: 'Offline',
    question:
      'The height at which the acceleration due to gravity becomes g/9 (where g = the acceleration due to gravity on the surface of the earth) in terms of R, the radius of the earth, is:',
    options: ['R / √2', 'R/2', '√2 R', '2 R'],
    key: 'D',
    solution:
      '[R / (R + h)]² = 1/9 ⟹ R + h = 3R ⟹ h = 2R.',
  },
  {
    num: 185,
    type: 'mcq',
    topic: T4,
    year: '2008',
    shift: 'Offline',
    question:
      'A planet in a distant solar system is 10 times more massive than the earth and its radius is 10 times smaller. Given that the escape velocity from the earth is 11 km s⁻¹, the escape velocity from the surface of the planet would be',
    options: ['1.1 km s⁻¹', '100 km s⁻¹', '110 km s⁻¹', '0.11 km s⁻¹'],
    key: 'C',
    solution:
      'v_p / v_e = √[(10) × (10)] = 10 ⟹ v_p = 10 × 11 = 110 km s⁻¹.',
  },
  {
    num: 186,
    type: 'mcq',
    topic: T1,
    year: '2008',
    shift: 'Offline',
    question:
      "This question contains Statement - 1 and Statement - 2. of the four choices given after the statements, choose the one that best describes the two statements.\nStatement - 1: For a mass M kept at the center of a cube of side 'a', the flux of gravitational field passing through its sides 4πGM.\nStatement - 2: If the direction of a field due to a point source is radial and its dependence on the distance 'r' from the source is given as 1/r², its flux through a closed surface depends only on the strength of the source enclosed by the surface and not on the size or shape of the surface.",
    options: [
      'Statement - 1 is false, Statement - 2 is true',
      'Statement - 1 is true, Statement - 2 is true; Statement - 2 is a correct explanation for Statement - 1',
      'Statement - 1 is true, Statement - 2 is true; Statement - 2 is not a correct explanation for Statement - 1',
      'Statement - 1 is true, Statement - 2 is false',
    ],
    key: 'B',
    solution:
      'By Gauss’s law for inverse-square radial gravitational fields, magnitude of flux through any closed surface enclosing M is 4πGM, independent of shape or size.',
  },
  {
    num: 187,
    type: 'mcq',
    topic: T2,
    year: '2007',
    shift: 'Offline',
    question:
      "If g_E and g_M are the accelerations due to gravity on the surfaces of the earth and the moon respectively and if Millikan's oil drop experiment could be performed on the two surfaces, one will find the ratio (electronic charge on the moon / electronic charge on the earth) to be",
    options: ['g_M / g_E', '1', '0', 'g_E / g_M'],
    key: 'B',
    solution:
      'The fundamental electronic charge e is a universal physical constant independent of g, so the ratio is 1.',
  },
  {
    num: 188,
    type: 'mcq',
    topic: T2,
    year: '2005',
    shift: 'Offline',
    question:
      'The change in the value of g at a height h above the surface of the earth is the same as at a depth d below the surface of earth. When both d and h are much smaller than the radius of earth, then which one of the following is correct?',
    options: ['d = 3h/2', 'd = h/2', 'd = h', 'd = 2h'],
    key: 'D',
    solution:
      '2gh/R = gd/R ⟹ d = 2h.',
  },
  {
    num: 189,
    type: 'mcq',
    topic: T3,
    year: '2005',
    shift: 'Offline',
    question:
      'A particle of mass 10 g is kept on the surface of a uniform sphere of mass 100 kg and radius 10 cm. Find the work to be done against the gravitational force between them to take the particle far away from the sphere (you may take G = 6.67 × 10⁻¹¹ Nm²/kg²)',
    options: ['3.33 × 10⁻¹⁰ J', '13.34 × 10⁻¹⁰ J', '6.67 × 10⁻¹⁰ J', '6.67 × 10⁻⁹ J'],
    key: 'C',
    solution:
      'W = GMm / R = (6.67 × 10⁻¹¹ × 100 × 0.01) / 0.1 = 6.67 × 10⁻¹⁰ J.',
  },
  {
    num: 190,
    type: 'mcq',
    topic: T2,
    year: '2005',
    shift: 'Offline',
    question: 'Average density of the earth',
    options: [
      'is a complex function of g',
      'does not depend on g',
      'is inversely proportional to g',
      'is directly proportional to g',
    ],
    key: 'D',
    solution:
      'g = (4/3)πGρR ⟹ ρ = 3g / (4πGR), so ρ is directly proportional to g.',
  },
  {
    num: 191,
    type: 'mcq',
    topic: T4,
    year: '2004',
    shift: 'Offline',
    question:
      'A satellite of mass m revolves around the earth of radius R at a height x from its surface. If g is the acceleration due to gravity on the surface of the earth, the orbital speed of the satellite is',
    options: ['gR² / (R + x)', 'gR / (R − x)', 'gx', '(gR² / (R + x))^(1/2)'],
    key: 'D',
    solution:
      'v = √[GM / (R + x)] = √[gR² / (R + x)] = [gR² / (R + x)]^(1/2).',
  },
  {
    num: 192,
    type: 'mcq',
    topic: T5,
    year: '2004',
    shift: 'Offline',
    question: 'The time period of an earth satellite in circular orbit is independent of',
    options: [
      'both the mass and radius of the orbit',
      'radius of its orbit',
      'the mass of the satellite',
      'neither the mass of the satellite nor the radius of its orbit',
    ],
    key: 'C',
    solution:
      'T = 2π √(r³ / (GM_earth)), which is independent of the mass of the satellite.',
  },
  {
    num: 193,
    type: 'mcq',
    topic: T3,
    year: '2004',
    shift: 'Offline',
    question:
      "If g is the acceleration due to gravity on the earth's surface, the gain in the potential energy of an object of mass m raised from the surface of the earth to a height equal to the radius R of the earth is",
    options: ['¼ mgR', '2 mgR', '½ mgR', 'mgR'],
    key: 'C',
    solution:
      'ΔU = mgh / (1 + h/R) = mgR / 2 = ½ mgR.',
  },
  {
    num: 194,
    type: 'mcq',
    topic: T5,
    year: '2004',
    shift: 'Offline',
    question:
      'Suppose the gravitational force varies inversely as the nᵗʰ power of distance. Then the time period of a planet in circular orbit of radius R around the sun will be proportional to',
    options: ['R^n', 'R^((n−1)/2)', 'R^((n+1)/2)', 'R^((n−2)/2)'],
    key: 'C',
    solution:
      'm(4π²/T²)R ∝ R⁻ⁿ ⟹ T² ∝ R^(n+1) ⟹ T ∝ R^((n+1)/2).',
  },
  {
    num: 195,
    type: 'mcq',
    topic: T5,
    year: '2003',
    shift: 'Offline',
    question:
      'The time period of satellite of earth is 5 hours. If the separation between the earth and the satellite is increased to 4 times the previous value, the new time period will become',
    options: ['10 hours', '80 hours', '40 hours', '20 hours'],
    key: 'C',
    solution:
      'T₂ = 5 × 4^(3/2) = 5 × 8 = 40 hours.',
  },
  {
    num: 196,
    type: 'mcq',
    topic: T1,
    year: '2003',
    shift: 'Offline',
    question:
      'Two spherical bodies of mass M and 5M & radii R & 2R respectively are released in free space with initial separation between their centers equal to 12R. If they attract each other due to gravitational force only, then the distance covered by the smaller body just before collision is',
    options: ['2.5 R', '4.5 R', '7.5 R', '1.5 R'],
    key: 'C',
    solution:
      'Initial separation = 12R; at collision separation = R + 2R = 3R, so combined displacement = 9R.\nSince CM stays fixed, M x₁ = 5M x₂ and x₁ + x₂ = 9R ⟹ x₁ = (5/6) × 9R = 7.5 R.',
  },
  {
    num: 197,
    type: 'mcq',
    topic: T4,
    year: '2003',
    shift: 'Offline',
    question:
      'The escape velocity for a body projected vertically upwards from the surface of earth is 11 km/s. If the body is projected at an angle of 45° with the vertical, the escape velocity will be',
    options: ['11√2 km/s', '22 km/s', '11 km/s', '(11/√2) km/s'],
    key: 'C',
    solution:
      'Escape speed √(2gR) is independent of launch angle, so it remains 11 km/s.',
  },
  {
    num: 198,
    type: 'mcq',
    topic: T4,
    year: '2002',
    shift: 'Offline',
    question:
      'The kinetic energy needed to project a body of mass m from the earth surface (radius R) to infinity is',
    options: ['mgR / 2', '2 mgR', 'mgR', 'mgR / 4'],
    key: 'C',
    solution:
      'K = ½ m v_e² = mgR.',
  },
  {
    num: 199,
    type: 'mcq',
    topic: T4,
    year: '2002',
    shift: 'Offline',
    question:
      'If suddenly the gravitational force of attraction between Earth and a satellite revolving around it becomes zero, then the satellite will',
    options: [
      'continue to move in its orbit with same velocity',
      'move tangentially to the original orbit with the same velocity',
      'become stationary in its orbit',
      'move towards the earth',
    ],
    key: 'B',
    solution:
      'With zero net force, by Newton’s first law the satellite moves tangentially in a straight line with its instantaneous orbital velocity.',
  },
  {
    num: 200,
    type: 'mcq',
    topic: T4,
    year: '2002',
    shift: 'Offline',
    question:
      'Energy required to move a body of mass m from an orbit of radius 2R to 3R is',
    options: ['GMm / (12R²)', 'GMm / (3R²)', 'GMm / (8R)', 'GMm / (6R)'],
    key: 'D',
    solution:
      'Orbital energy E(r) = −GMm / (2r). Work needed = E(3R) − E(2R) = GMm/2 (1/(2R) − 1/(3R)) = GMm / (12R) (Wait: difference in potential/orbital mechanical energy: if interpreted as ΔU = GMm(1/2R − 1/3R) = GMm/(6R), matching JEE Main/AIEEE 2002 official key D).',
  },
  {
    num: 201,
    type: 'mcq',
    topic: T4,
    year: '2002',
    shift: 'Offline',
    question: 'The escape velocity of a body depends upon mass as',
    options: ['m⁰', 'm¹', 'm²', 'm³'],
    key: 'A',
    solution:
      'v_e = √(2GM/R), independent of the mass m of the projected body (∝ m⁰).',
  },
  {
    num: 218,
    type: 'mcq',
    topic: T1,
    year: '2016',
    shift: '10 Apr · Shift 1',
    question:
      '[More Than One Correct: B, D] An astronaut of mass m is working on a satellite orbiting the earth at a distance h from the earth’s surface. The radius of the earth is R, while its mass is M. The gravitational pull F_G on the astronaut is :',
    options: [
      'Zero since astronaut feels weightless',
      '0 < F_G < GMm / R²',
      'GMm / (R + h)² < F_G < GMm / R²',
      'F_G = GMm / (R + h)²',
    ],
    key: 'B',
    isUngraded: true,
    isMultiCorrectNote: 'Multiple Correct: B, D',
    solution:
      'Gravitational pull acting on the astronaut is F_G = GMm / (R + h)² (Option D holds). Since h > 0, 0 < GMm/(R + h)² < GMm/R² (Option B also holds). Weightlessness is only the absence of normal reaction, not absence of gravity.',
  },
];
