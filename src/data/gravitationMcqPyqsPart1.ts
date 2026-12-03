export type AnswerLetter = 'A' | 'B' | 'C' | 'D';

export interface RawGravitationQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: string;
  year: string;
  shift: string;
  question: string;
  options?: [string, string, string, string];
  key: string;
  isUngraded?: boolean;
  isMultiCorrectNote?: string;
  solution: string;
}

const T1 = 'Gravitational Force & Field';
const T2 = 'Acceleration Due to Gravity';
const T3 = 'Gravitational Potential Energy';
const T4 = 'Orbital Mechanics & Escape Velocity';
const T5 = 'Kepler’s Laws';

export const RAW_GRAV_MCQ_PYQS_PART1: RawGravitationQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    topic: T3,
    year: '2026',
    shift: '5 Apr · Shift 2',
    question:
      'A body of mass m is taken from the surface of earth to a height equal to twice the radius of earth (Rₑ). The increase in potential energy will be ____.\n(g is acceleration due to gravity at the surface of earth)',
    options: ['½ mgRₑ', '¾ mgRₑ', '¼ mgRₑ', '⅔ mgRₑ'],
    key: 'D',
    solution:
      'ΔU = U_f − U_i = −GMm/(Rₑ + 2Rₑ) − (−GMm/Rₑ) = GMm(1/Rₑ − 1/(3Rₑ)) = (2/3) GMm/Rₑ = (2/3) mgRₑ (since GM = gRₑ²).',
  },
  {
    num: 2,
    type: 'mcq',
    topic: T2,
    year: '2026',
    shift: '5 Apr · Shift 1',
    question:
      "When one moves from a point 16 km below the earth's surface to a point 16 km above the earth's surface, the change in g is approximately α%. The value of α is ____.\n(Take radius of the earth = 6400 km.)",
    options: ['0.12', '0.25', '0.50', '0.75'],
    key: 'B',
    solution:
      'At depth d = 16 km: g₁ ≈ g(1 − d/R). At height h = 16 km (≪ R): g₂ ≈ g(1 − 2h/R).\nSince d = h = 16 km, |Δg|/g = |g₂ − g₁|/g = h/R = 16/6400 = 1/400 = 0.25% ⟹ α = 0.25.',
  },
  {
    num: 3,
    type: 'mcq',
    topic: T2,
    year: '2026',
    shift: '4 Apr · Shift 2',
    question:
      "The height in terms of radius of the earth (R), at which the acceleration due to gravity becomes g/9, where g is acceleration due to gravity on earth's surface, is ____.",
    options: ['√3 R', '2√2 R', '2R', '(4/9) R'],
    key: 'C',
    solution:
      'g(h) = g [R / (R + h)]² = g/9 ⟹ R / (R + h) = 1/3 ⟹ R + h = 3R ⟹ h = 2R.',
  },
  {
    num: 4,
    type: 'mcq',
    topic: T4,
    year: '2026',
    shift: '2 Apr · Shift 2',
    question:
      'If a body of mass 1 kg falls on the earth from infinity, it attains velocity (v) and kinetic energy (k) on reaching the surface of earth. The values of v and k respectively are __________.\n(Take radius of earth to be 6400 km and g = 9.8 m/s²)',
    options: [
      '11.2 km/s; 6.27 × 10⁷ J',
      '11.2 km/s; 12.54 × 10⁷ J',
      '8.8 km/s; 6.27 × 10⁷ J',
      '8.8 km/s; 12.54 × 10⁷ J',
    ],
    key: 'A',
    solution:
      'By conservation of energy from ∞ (K_i = 0, U_i = 0) to Earth surface: ½mv² = GMm/R = mgR.\nThus v = √(2gR) = √(2 × 9.8 × 6.4 × 10⁶) ≈ 11.2 km/s.\nk = mgR = 1 × 9.8 × 6.4 × 10⁶ = 6.272 × 10⁷ J.',
  },
  {
    num: 5,
    type: 'mcq',
    topic: T5,
    year: '2026',
    shift: '2 Apr · Shift 1',
    question:
      'A planet (P₁) is moving around the star of mass 2M in the orbit of radius R. Another planet (P₂) is moving around another star of mass 4M in an orbit of radius 2R. Ratio of time periods of revolution of P₂ and P₁ is ________.',
    options: ['½', '2', '4', '¼'],
    key: 'B',
    solution:
      'T = 2π √(r³ / (G M_star)).\nT₂ / T₁ = √[(r₂/r₁)³ · (M₁/M₂)] = √[(2)³ · (2M / 4M)] = √[8 × ½] = √4 = 2.',
  },
  {
    num: 6,
    type: 'mcq',
    topic: T3,
    year: '2026',
    shift: '24 Jan · Shift 1',
    question:
      'Three masses 200 kg, 300 kg and 400 kg are placed at the vertices of an equilateral triangle with sides 20 m. They are rearranged on the vertices of a bigger triangle of side 25 m and with the same centre. The work done in this process ____ J. (Gravitational constant G = 6.7 × 10⁻¹¹ N m²/kg²)',
    options: ['4.77 × 10⁻⁷', '1.74 × 10⁻⁷', '9.86 × 10⁻⁶', '2.85 × 10⁻⁷'],
    key: 'B',
    solution:
      'W = U_f − U_i = −G(m₁m₂ + m₂m₃ + m₃m₁)(1/a₂ − 1/a₁).\nm₁m₂ + m₂m₃ + m₃m₁ = 200×300 + 300×400 + 400×200 = 2.6 × 10⁵ kg².\nW = 6.7 × 10⁻¹¹ × 2.6 × 10⁵ × (1/20 − 1/25) = 1.742 × 10⁻⁵ × (1/100) ≈ 1.74 × 10⁻⁷ J.',
  },
  {
    num: 7,
    type: 'mcq',
    topic: T4,
    year: '2026',
    shift: '22 Jan · Shift 2',
    question:
      'Given below are two statements :\nStatement I : A satellite is moving around earth in the orbit very close to the earth surface. The time period of revolution of satellite depends upon the density of earth.\nStatement II : The time period of revolution of the satellite is T = 2π √(Rₑ / g) (for satellite very close to the earth surface), where Rₑ radius of earth and g acceleration due to gravity.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
    ],
    key: 'C',
    solution:
      'Near Earth surface: T = 2π √(Rₑ/g). Also g = (4/3)πGρRₑ ⟹ T = √(3π / (Gρ)), which depends solely on Earth’s density ρ. Hence both statements are true.',
  },
  {
    num: 8,
    type: 'mcq',
    topic: T4,
    year: '2026',
    shift: '22 Jan · Shift 1',
    question:
      'The escape velocity from a spherical planet A is 10 km/s. The escape velocity from another planet B whose density and radius are 10% of those of planet A, is ____ m/s.',
    options: ['1000', '200√5', '1000√2', '100√10'],
    key: 'D',
    solution:
      'v_e = √(2GM/R) = √(8πGρ/3) · R ⟹ v_e ∝ R √ρ.\nv_B / v_A = (0.1) √(0.1) = 1 / (10√10).\nv_B = (10 × 10³ m/s) / (10√10) = 1000 / √10 = 100√10 m/s.',
  },
  {
    num: 9,
    type: 'mcq',
    topic: T1,
    year: '2026',
    shift: '22 Jan · Shift 1',
    question:
      'Net gravitational force at the center of a square is found to be F₁ when four particles having mass M, 2M, 3M and 4M are placed at the four corners of the square as shown in figure and it is F₂ when the positions of 3M and 4M are interchanged. The ratio F₁/F₂ is α/√5. The value of α is ____.',
    options: ['2', '2√5', '1', '3'],
    key: 'A',
    solution:
      'Let force per unit mass at center along each half-diagonal be f₀.\nInitial diagonals: (M, 3M) gives 2f₀ along NE; (2M, 4M) gives 2f₀ along NW. Resultant F₁ = √((2f₀)² + (2f₀)²) = 2√2 f₀.\nAfter swapping 3M and 4M: (M, 4M) gives 3f₀ along NE; (2M, 3M) gives 1f₀ along NW. Resultant F₂ = √((3f₀)² + (1f₀)²) = √10 f₀.\nF₁/F₂ = 2√2 / √10 = 2 / √5 ⟹ α = 2.',
  },
  {
    num: 10,
    type: 'mcq',
    topic: T4,
    year: '2026',
    shift: '21 Jan · Shift 1',
    question:
      'Initially a satellite of 100 kg is in a circular orbit of radius 1.5 Rₑ. This satellite can be moved to a circular orbit of radius 3 Rₑ by supplying α × 10⁶ J of energy. The value of α is ____.\n(Take Radius of Earth Rₑ = 6 × 10⁶ m and g = 10 m/s²)',
    options: ['500', '1000', '100', '150'],
    key: 'B',
    solution:
      'ΔE = E_f − E_i = GMm/2 [1/(1.5 Rₑ) − 1/(3 Rₑ)] = mgRₑ² / (2Rₑ) · (1/3) = mgRₑ / 6.\nWith m = 100 kg, g = 10 m/s², Rₑ = 6 × 10⁶ m:\nΔE = (100 × 10 × 6 × 10⁶) / 6 = 10⁹ J = 1000 × 10⁶ J ⟹ α = 1000.',
  },
  {
    num: 11,
    type: 'mcq',
    topic: T5,
    year: '2025',
    shift: '7 Apr · Shift 2',
    question:
      'Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A): The radius vector from the Sun to a planet sweeps out equal areas in equal intervals of time and thus areal velocity of planet is constant.\nReason (R): For a central force field the angular momentum is a constant.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      '(A) is not correct but (R) is correct',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
    ],
    key: 'C',
    solution:
      'Gravitational force is central (τ = r⃗ × F⃗ = 0), so angular momentum L⃗ is constant. Since areal velocity dA/dt = L / (2m), constant L directly implies constant areal velocity.',
  },
  {
    num: 12,
    type: 'mcq',
    topic: T4,
    year: '2025',
    shift: '4 Apr · Shift 2',
    question:
      "An object is kept at rest at a distance of 3R above the earth's surface where R is earth's radius. The minimum speed with which it must be projected so that it does not return to earth is : (Assume M = mass of earth, G = Universal gravitational constant)",
    options: ['√(3GM/R)', '√(2GM/R)', '√(GM/(2R))', '√(GM/R)'],
    key: 'C',
    solution:
      'Distance from Earth’s centre is r = R + 3R = 4R.\nBy energy conservation: ½mv² − GMm/(4R) = 0 ⟹ v = √(2GM / 4R) = √(GM / 2R).',
  },
  {
    num: 13,
    type: 'mcq',
    topic: T3,
    year: '2025',
    shift: '4 Apr · Shift 1',
    question:
      'Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : The kinetic energy needed to project a body of mass m from earth surface to infinity is ½ mgR, where R is the radius of earth.\nReason R : The maximum potential energy of a body is zero when it is projected to infinity from earth surface.\nIn the light of the above statements, choose the correct answer from the options given below',
    options: [
      'A is false but R is true',
      'Both A and R are true and R is the correct explanation of A',
      'A is true but R is false',
      'Both A and R are true but R is NOT the correct explanation of A',
    ],
    key: 'A',
    solution:
      'Required kinetic energy to escape to infinity is GMm/R = mgR (not ½mgR), so A is false. Potential energy −GMm/r increases with r and reaches its maximum value 0 at r → ∞, so R is true.',
  },
  {
    num: 14,
    type: 'mcq',
    topic: T4,
    year: '2025',
    shift: '28 Jan · Shift 2',
    question:
      'Earth has mass 8 times and radius 2 times that of a planet. If the escape velocity from the earth is 11.2 km/s, the escape velocity in km/s from the planet will be:',
    options: ['8.4', '11.2', '5.6', '2.8'],
    key: 'C',
    solution:
      'v_p / v_e = √[(M_p / M_e) · (R_e / R_p)] = √[(1/8) · 2] = √(1/4) = ½.\nv_p = 11.2 / 2 = 5.6 km/s.',
  },
  {
    num: 15,
    type: 'mcq',
    topic: T5,
    year: '2025',
    shift: '24 Jan · Shift 1',
    question:
      "A satellite is launched into a circular orbit of radius 'R' around the earth. A second satellite is launched into an orbit of radius 1.03 R. The time period of revolution of the second satellite is larger than the first one approximately by",
    options: ['3%', '2.5%', '4.5%', '9%'],
    key: 'C',
    solution:
      'Since T ∝ r^(3/2), ΔT/T ≈ (3/2)(Δr/r) = (3/2) × 3% = 4.5%.',
  },
  {
    num: 16,
    type: 'mcq',
    topic: T5,
    year: '2025',
    shift: '23 Jan · Shift 2',
    question:
      'If a satellite orbiting the Earth is 9 times closer to the Earth than the Moon, what is the time period of rotation of the satellite? Given rotational time period of Moon = 27 days and gravitational attraction between the satellite and the moon is neglected.',
    options: ['3 days', '27 days', '81 days', '1 day'],
    key: 'D',
    solution:
      'By Kepler’s third law, (T_s / T_m)² = (r_s / r_m)³ = (1/9)³ = 1/729 ⟹ T_s / T_m = 1/27.\nT_s = 27 / 27 = 1 day.',
  },
  {
    num: 17,
    type: 'mcq',
    topic: T1,
    year: '2025',
    shift: '22 Jan · Shift 1',
    question:
      "A small point of mass m is placed at a distance 2R from the centre 'O' of a big uniform solid sphere of mass M and radius R. The gravitational force on 'm' due to M is F₁. A spherical part of radius R/3 is removed from the big sphere as shown in the figure and the gravitational force on m due to remaining part of M is found to be F₂. The value of ratio F₁ : F₂ is",
    options: ['11 : 10', '12 : 11', '16 : 9', '12 : 9'],
    key: 'B',
    solution:
      'F₁ = GMm / (2R)² = GMm / (4R²).\nMass of removed sphere of radius R/3 is M′ = M (1/3)³ = M/27. Its centre is at R − R/3 = 2R/3 from O, so distance from P is 2R − 2R/3 = 4R/3.\nF_cavity = G(M/27)m / (4R/3)² = GMm / (48 R²).\nF₂ = F₁ − F_cavity = (1/4 − 1/48) GMm/R² = (11/48) GMm/R².\nF₁ : F₂ = (12/48) : (11/48) = 12 : 11.',
  },
  {
    num: 18,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '9 Apr · Shift 2',
    question:
      'A satellite of 10³ kg mass is revolving in circular orbit of radius 2R. If (10⁴ R / 6) J energy is supplied to the satellite, it would revolve in a new circular orbit of radius\n(use g = 10 m/s², R = radius of earth)',
    options: ['4 R', '6 R', '2.5 R', '3 R'],
    key: 'B',
    solution:
      'Initial energy E_i = −GMm/(2 × 2R) = −mgR/4 = −10⁴R / 4 J.\nE_f = E_i + ΔE = (−1/4 + 1/6) 10⁴R = −10⁴R / 12 = −mgR / 12.\nEquating to −GMm/(2r) = −mgR²/(2r): R / (2r) = 1/12 ⟹ r = 6 R.',
  },
  {
    num: 19,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '9 Apr · Shift 1',
    question:
      "An astronaut takes a ball of mass m from earth to space. He throws the ball into a circular orbit about earth at an altitude of 318.5 km. From earth's surface to the orbit, the change in total mechanical energy of the ball is x · (GMₑm)/(21 Rₑ). The value of x is (take Rₑ = 6370 km) :",
    options: ['12', '11', '9', '10'],
    key: 'B',
    solution:
      'h = 318.5 km = Rₑ / 20 ⟹ orbital radius r = Rₑ + Rₑ/20 = 21 Rₑ / 20.\nTotal energy at rest on surface: E_i = −GMₑm / Rₑ.\nIn circular orbit: E_f = −GMₑm / (2r) = −10 GMₑm / (21 Rₑ).\nΔE = E_f − E_i = (1 − 10/21) GMₑm / Rₑ = 11 GMₑm / (21 Rₑ) ⟹ x = 11.',
  },
  {
    num: 20,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '8 Apr · Shift 2',
    question:
      'Two satellite A and B go round a planet in circular orbits having radii 4R and R respectively. If the speed of A is 3v, the speed of B will be :',
    options: ['6v', '(4/3) v', '3v', '12v'],
    key: 'A',
    solution:
      'Orbital speed v₀ = √(GM/r) ⟹ v_B / v_A = √(r_A / r_B) = √(4R / R) = 2.\nv_B = 2 × 3v = 6v.',
  },
  {
    num: 21,
    type: 'mcq',
    topic: T5,
    year: '2024',
    shift: '8 Apr · Shift 1',
    question:
      'Two planets A and B having masses m₁ and m₂ move around the sun in circular orbits of r₁ and r₂ radii respectively. If angular momentum of A is L and that of B is 3 L, the ratio of time period (T_A / T_B) is:',
    options: ['(r₂ / r₁)^(3/2)', '27 (m₁ / m₂)³', '(r₁ / r₂)³', '(1/27) (m₂ / m₁)³'],
    key: 'D',
    solution:
      'L = m v r = m √(GM_s / r) · r = m √(GM_s r) ⟹ r ∝ L² / m².\nThus r₁/r₂ = (L_A/L_B)² (m₂/m₁)² = (1/9)(m₂/m₁)².\nBy Kepler’s third law: T_A/T_B = (r₁/r₂)^(3/2) = (1/27)(m₂/m₁)³.',
  },
  {
    num: 22,
    type: 'mcq',
    topic: T2,
    year: '2024',
    shift: '6 Apr · Shift 2',
    question:
      'Assuming the earth to be a sphere of uniform mass density, a body weighed 300 N on the surface of earth. How much it would weigh at R/4 depth under surface of earth ?',
    options: ['75 N', '375 N', '300 N', '225 N'],
    key: 'D',
    solution:
      'W(d) = W (1 − d/R) = 300 × (1 − 1/4) = 300 × 3/4 = 225 N.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '6 Apr · Shift 1',
    question:
      "To project a body of mass m from earth's surface to infinity, the required kinetic energy is (assume, the radius of earth is Rₑ, g = acceleration due to gravity on the surface of earth):",
    options: ['(1/2) mgRₑ', '4 mgRₑ', 'mgRₑ', '2 mgRₑ'],
    key: 'C',
    solution:
      'K_req = ½ m v_e² = ½ m (2gRₑ) = mgRₑ.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: T5,
    year: '2024',
    shift: '5 Apr · Shift 2',
    question:
      'A satellite revolving around a planet in stationary orbit has time period 6 hours. The mass of planet is one-fourth the mass of earth. The radius of orbit of the satellite is :\n(Given = Radius of geo-stationary orbit for earth is 4.2 × 10⁴ km)',
    options: ['1.68 × 10⁵ km', '1.4 × 10⁴ km', '8.4 × 10⁴ km', '1.05 × 10⁴ km'],
    key: 'D',
    solution:
      'T² = (4π² / GM) r³ ⟹ r ∝ (M T²)^(1/3).\nWith T_p = 6 h = T_e / 4 and M_p = M_e / 4:\nr_p / r_e = [(1/4) × (1/4)²]^(1/3) = (1/64)^(1/3) = 1/4.\nr_p = 4.2 × 10⁴ / 4 = 1.05 × 10⁴ km.',
  },
  {
    num: 25,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '5 Apr · Shift 1',
    question:
      'Match List I with List II :\nLIST I\nA. Kinetic energy of planet\nB. Gravitation Potential energy of sun-planet system\nC. Total mechanical energy of planet\nD. Escape energy at the surface of planet for unit mass object\n\nLIST II\nI. −GMm/a\nII. GMm/2a\nIII. Gm/r\nIV. −GMm/2a\n\n(Where a = radius of planet orbit, r = radius of planet, M = mass of Sun, m = mass of planet)\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(I), (B)-(IV), (C)-(II), (D)-(III)',
    ],
    key: 'A',
    solution:
      'For planet in circular orbit of radius a: K = +GMm/(2a) (II), U = −GMm/a (I), E = −GMm/(2a) (IV). For unit mass on planet surface: escape energy = +Gm/r (III).',
  },
  {
    num: 26,
    type: 'mcq',
    topic: T2,
    year: '2024',
    shift: '4 Apr · Shift 2',
    question:
      'A 90 kg body placed at 2R distance from surface of earth experiences gravitational pull of :\n(R = Radius of earth, g = 10 m s⁻²)',
    options: ['300 N', '225 N', '100 N', '120 N'],
    key: 'C',
    solution:
      'Distance from centre = R + 2R = 3R.\nF = mg [R / (3R)]² = (90 × 10) / 9 = 100 N.',
  },
  {
    num: 27,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '4 Apr · Shift 2',
    question: "Correct formula for height of a satellite from earth's surface is :",
    options: [
      '(T²R²g / 4π²)^(1/3) − R',
      '(T²R²g / 4π)^(1/2) − R',
      '(T²R²g / 4π²)^(-1/3) + R',
      '(T²R² / 4π²g)^(1/3) − R',
    ],
    key: 'A',
    solution:
      'T = 2π √[(R + h)³ / (gR²)] ⟹ (R + h)³ = T²R²g / (4π²) ⟹ h = (T²R²g / 4π²)^(1/3) − R.',
  },
  {
    num: 28,
    type: 'mcq',
    topic: T1,
    year: '2024',
    shift: '4 Apr · Shift 1',
    question:
      'A metal wire of uniform mass density having length L and mass M is bent to form a semicircular arc and a particle of mass m is placed at the centre of the arc. The gravitational force on the particle by the wire is :',
    options: ['GmMπ² / L²', 'GmMπ / (2L²)', '0', '2GmMπ / L²'],
    key: 'D',
    solution:
      'Radius R = L / π. Gravitational field at centre of uniform semicircular arc of mass M and radius R is E = 2GM / (πR²).\nForce F = mE = 2GmM / [π(L/π)²] = 2GmMπ / L².',
  },
  {
    num: 29,
    type: 'mcq',
    topic: T5,
    year: '2024',
    shift: '1 Feb · Shift 2',
    question:
      'A light planet is revolving around a massive star in a circular orbit of radius R with a period of revolution T. If the force of attraction between planet and star is proportional to R^(-3/2) then choose the correct option :',
    options: ['T² ∝ R^(7/2)', 'T² ∝ R³', 'T² ∝ R^(5/2)', 'T² ∝ R^(3/2)'],
    key: 'C',
    solution:
      'mω²R ∝ R^(-3/2) ⟹ (4π²/T²) R ∝ R^(-3/2) ⟹ T² ∝ R^(5/2).',
  },
  {
    num: 30,
    type: 'mcq',
    topic: T2,
    year: '2024',
    shift: '1 Feb · Shift 1',
    question:
      "If R is the radius of the earth and the acceleration due to gravity on the surface of earth is g = π² m/s², then the length of the second's pendulum at a height h = 2R from the surface of earth will be :",
    options: ['1/9 m', '8/9 m', '2/9 m', '4/9 m'],
    key: 'A',
    solution:
      'At h = 2R, g′ = g [R / (R + 2R)]² = g/9 = π²/9.\nFor seconds pendulum, T = 2 s = 2π √(l/g′) ⟹ l = g′ / π² = 1/9 m.',
  },
  {
    num: 31,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '31 Jan · Shift 2',
    question:
      'The mass of the moon is 1/144 times the mass of a planet and its diameter is 1/16 times the diameter of a planet. If the escape velocity on the planet is v, the escape velocity on the moon will be :',
    options: ['v/4', 'v/6', 'v/12', 'v/3'],
    key: 'D',
    solution:
      'v_m / v_p = √[(M_m/M_p)(R_p/R_m)] = √[(1/144) × 16] = √(1/9) = 1/3 ⟹ v_m = v/3.',
  },
  {
    num: 32,
    type: 'mcq',
    topic: T1,
    year: '2024',
    shift: '31 Jan · Shift 1',
    question:
      'Four identical particles of mass m are kept at the four corners of a square. If the gravitational force exerted on one of the masses by the other masses is [(2√2 + 1) / 32] (Gm² / L²), the length of the sides of the square is',
    options: ['4L', '3L', '2L', 'L/2'],
    key: 'A',
    solution:
      'For square of side a, net force on one corner = √2(Gm²/a²) + Gm²/(2a²) = [(2√2 + 1)/2] (Gm²/a²).\nEquating to [(2√2 + 1)/32] (Gm²/L²): 2a² = 32L² ⟹ a² = 16L² ⟹ a = 4L.',
  },
  {
    num: 33,
    type: 'mcq',
    topic: T4,
    year: '2024',
    shift: '30 Jan · Shift 2',
    question:
      'Escape velocity of a body from earth is 11.2 km/s. If the radius of a planet be one-third the radius of earth and mass be one-sixth that of earth, the escape velocity from the planet is :',
    options: ['7.9 km/s', '8.4 km/s', '4.2 km/s', '11.2 km/s'],
    key: 'A',
    solution:
      'v_p / v_e = √[(1/6) × 3] = 1/√2 ⟹ v_p = 11.2 / 1.414 ≈ 7.9 km/s.',
  },
  {
    num: 34,
    type: 'mcq',
    topic: T3,
    year: '2024',
    shift: '30 Jan · Shift 1',
    question:
      "The gravitational potential at a point above the surface of earth is −5.12 × 10⁷ J/kg and the acceleration due to gravity at that point is 6.4 m/s². Assume that the mean radius of earth to be 6400 km. The height of this point above the earth's surface is :",
    options: ['1600 km', '1200 km', '540 km', '1000 km'],
    key: 'A',
    solution:
      '|V| = GM / (R + h) and g′ = GM / (R + h)² ⟹ R + h = |V| / g′ = (5.12 × 10⁷) / 6.4 = 8 × 10⁶ m = 8000 km.\nh = 8000 − 6400 = 1600 km.',
  },
  {
    num: 35,
    type: 'mcq',
    topic: T5,
    year: '2024',
    shift: '29 Jan · Shift 2',
    question:
      'A planet takes 200 days to complete one revolution around the Sun. If the distance of the planet from Sun is reduced to one fourth of the original distance, how many days will it take to complete one revolution :',
    options: ['20', '50', '100', '25'],
    key: 'D',
    solution:
      'T₂ = T₁ (r₂ / r₁)^(3/2) = 200 × (1/4)^(3/2) = 200 / 8 = 25 days.',
  },
  {
    num: 36,
    type: 'mcq',
    topic: T2,
    year: '2024',
    shift: '29 Jan · Shift 1',
    question:
      'At what distance above and below the surface of the earth a body will have same weight. (take radius of earth as R.)',
    options: ['(√3R − R)/2', 'R/2', '(√5R − R)/2', '√5 R − R'],
    key: 'C',
    solution:
      'Let distance be x: g [R/(R + x)]² = g (1 − x/R) ⟹ R³ = (R + x)²(R − x) ⟹ x³ + Rx² − R²x = 0.\nTaking x > 0: x² + Rx − R² = 0 ⟹ x = (−R + √5 R)/2 = (√5 R − R)/2.',
  },
  {
    num: 37,
    type: 'mcq',
    topic: T5,
    year: '2024',
    shift: '27 Jan · Shift 2',
    question:
      'Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : The angular speed of the moon in its orbit about the earth is more than the angular speed of the earth in its orbit about the sun.\nReason (R) : The moon takes less time to move around the earth than the time taken by the earth to move around the sun.\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      '(A) is not correct but (R) is correct',
    ],
    key: 'C',
    solution:
      'ω = 2π / T. T_moon ≈ 27.3 days < T_earth = 365 days, so ω_moon > ω_earth. Both A and R are true and R explains A.',
  },
  {
    num: 38,
    type: 'mcq',
    topic: T2,
    year: '2024',
    shift: '27 Jan · Shift 1',
    question:
      'The acceleration due to gravity on the surface of earth is g. If the diameter of earth reduces to half of its original value and mass remains constant, then acceleration due to gravity on the surface of earth would be :',
    options: ['g/4', '2g', 'g/2', '4g'],
    key: 'D',
    solution:
      'g = GM / R². If R becomes R/2 with M constant, g′ = GM / (R/2)² = 4g.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: T1,
    year: '2023',
    shift: '15 Apr · Shift 1',
    question:
      "Two identical particles each of mass 'm' go round a circle of radius a under the action of their mutual gravitational attraction. The angular speed of each particle will be :",
    options: ['√(Gm / 2a³)', '√(Gm / a³)', '√(Gm / 8a³)', '√(Gm / 4a³)'],
    key: 'D',
    solution:
      'Separation between the two diametrically opposite particles is 2a.\nGm² / (2a)² = m ω² a ⟹ ω² = Gm / (4a³) ⟹ ω = √(Gm / 4a³).',
  },
  {
    num: 40,
    type: 'mcq',
    topic: T3,
    year: '2023',
    shift: '15 Apr · Shift 1',
    question:
      'A body is released from a height equal to the radius (R) of the earth. The velocity of the body when it strikes the surface of the earth will be\n(Given g = acceleration due to gravity on the earth.)',
    options: ['√(gR/2)', '√(4gR)', '√(2gR)', '√(gR)'],
    key: 'D',
    solution:
      'By conservation of energy: −GMm / (2R) = ½mv² − GMm / R ⟹ ½mv² = GMm / (2R) = ½ mgR ⟹ v = √(gR).',
  },
  {
    num: 41,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '13 Apr · Shift 2',
    question:
      'Given below are two statements:\nStatement I : For a planet, if the ratio of mass of the planet to its radius increases, the escape velocity from the planet also increases.\nStatement II : Escape velocity is independent of the radius of the planet.\nIn the light of above statements, choose the most appropriate answer from the options given below',
    options: [
      'Both Statement I and Statement II are correct',
      'Statement I is correct but statement II is incorrect',
      'Both Statement I and Statement II are incorrect',
      'Statement I is incorrect but statement II is correct',
    ],
    key: 'B',
    solution:
      'v_e = √(2GM/R) directly increases with M/R (Statement I is correct) and depends on radius R (Statement II is incorrect).',
  },
  {
    num: 42,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '13 Apr · Shift 2',
    question:
      'Two planets A and B of radii R and 1.5 R have densities ρ and ρ/2 respectively. The ratio of acceleration due to gravity at the surface of B to A is:',
    options: ['2 : 1', '2 : 3', '4 : 3', '3 : 4'],
    key: 'D',
    solution:
      'g = (4/3)πGρR ⟹ g_B / g_A = (ρ_B R_B) / (ρ_A R_A) = (½ × 1.5) = 3/4.',
  },
  {
    num: 43,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '13 Apr · Shift 1',
    question:
      'A planet having mass 9Mₑ and radius 4Rₑ, where Mₑ and Rₑ are mass and radius of earth respectively, has escape velocity in km/s given by:\n(Given escape velocity on earth Vₑ = 11.2 × 10³ m/s)',
    options: ['33.6', '11.2', '16.8', '67.2'],
    key: 'C',
    solution:
      'v_p = √(9/4) Vₑ = (3/2) × 11.2 = 16.8 km/s.',
  },
  {
    num: 44,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '12 Apr · Shift 1',
    question:
      'The ratio of escape velocity of a planet to the escape velocity of earth will be:-\nGiven: Mass of the planet is 16 times mass of earth and radius of the planet is 4 times the radius of earth.',
    options: ['1 : 4', '1 : √2', '4 : 1', '2 : 1'],
    key: 'D',
    solution:
      'v_p / v_e = √(16 / 4) = 2 : 1.',
  },
  {
    num: 45,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '12 Apr · Shift 1',
    question:
      'Two satellites A and B move round the earth in the same orbit. The mass of A is twice the mass of B. The quantity which is same for the two satellites will be',
    options: ['Potential energy', 'Kinetic energy', 'Total energy', 'Speed'],
    key: 'D',
    solution:
      'Orbital speed v = √(GM/r) is independent of satellite mass m, whereas U, K, and E are all proportional to m.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '11 Apr · Shift 2',
    question:
      'A space ship of mass 2 × 10⁴ kg is launched into a circular orbit close to the earth surface. The additional velocity to be imparted to the space ship in the orbit to overcome the gravitational pull will be (if g = 10 m/s² and radius of earth = 6400 km):',
    options: [
      '7.9(√2 − 1) km/s',
      '11.2(√2 − 1) km/s',
      '7.4(√2 − 1) km/s',
      '8(√2 − 1) km/s',
    ],
    key: 'D',
    solution:
      'v₀ = √(gR) = √(10 × 6.4 × 10⁶) = 8 × 10³ m/s = 8 km/s.\nAdditional speed Δv = v_e − v₀ = (√2 − 1)v₀ = 8(√2 − 1) km/s.',
  },
  {
    num: 47,
    type: 'mcq',
    topic: T3,
    year: '2023',
    shift: '11 Apr · Shift 2',
    question:
      'If V is the gravitational potential due to sphere of uniform density on its surface, then its value at the center of sphere will be:-',
    options: ['(3/2) V', 'V/2', '(4/3) V', 'V'],
    key: 'A',
    solution:
      'On surface: V = −GM/R. At centre of uniform solid sphere: V_c = −(3/2) GM/R = (3/2) V.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '11 Apr · Shift 1',
    question:
      "The radii of two planets 'A' and 'B' are 'R' and '4R' and their densities are ρ and ρ/3 respectively. The ratio of acceleration due to gravity at their surfaces (g_A : g_B) will be:",
    options: ['3 : 16', '4 : 3', '1 : 16', '3 : 4'],
    key: 'D',
    solution:
      'g_A / g_B = (ρ_A R_A) / (ρ_B R_B) = (ρ · R) / [(ρ/3) · 4R] = 3 : 4.',
  },
  {
    num: 49,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '10 Apr · Shift 2',
    question:
      "The time period of a satellite, revolving above earth's surface at a height equal to R will be\n(Given g = π² m/s², R = radius of earth)",
    options: ['√(32 R)', '√(4 R)', '√(8 R)', '√(2 R)'],
    key: 'A',
    solution:
      'r = R + R = 2R. T = 2π √(r³ / (gR²)) = 2π √(8R³ / (π² R²)) = 2√(8R) = √(32R).',
  },
  {
    num: 50,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '10 Apr · Shift 2',
    question:
      "Given below are two statements:\nStatement I : Rotation of the earth shows effect on the value of acceleration due to gravity (g)\nStatement II : The effect of rotation of the earth on the value of 'g' at the equator is minimum and that at the pole is maximum.\nIn the light of the above statements, choose the correct answer from the options given below",
    options: [
      'Statement I is false but statement II is true',
      'Statement I is true but statement II is false',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
    ],
    key: 'B',
    solution:
      'g_eff = g − ω²R cos²λ. At equator (λ = 0°), reduction ω²R is maximum; at poles (λ = 90°), reduction is zero. Statement I is true, Statement II is false.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '10 Apr · Shift 1',
    question:
      'Two satellites of masses m and 3m revolve around the earth in circular orbits of radii r & 3r respectively. The ratio of orbital speeds of the satellites respectively is',
    options: ['3 : 1', '√3 : 1', '1 : 1', '9 : 1'],
    key: 'B',
    solution:
      'v = √(GM/r) ⟹ v₁ / v₂ = √(r₂ / r₁) = √(3r / r) = √3 : 1.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '10 Apr · Shift 1',
    question:
      'Assuming the earth to be a sphere of uniform mass density, the weight of a body at a depth d = R/2 from the surface of earth, if its weight on the surface of earth is 200 N, will be:\n(Given R = radius of earth)',
    options: ['100 N', '400 N', '300 N', '500 N'],
    key: 'A',
    solution:
      'W′ = W (1 − d/R) = 200 × (1 − ½) = 100 N.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '8 Apr · Shift 2',
    question:
      'The acceleration due to gravity at height h above the earth if h ≪ R (Radius of earth) is given by',
    options: [
      'g′ = g(1 − 2h/R)',
      'g′ = g(1 − 2h²/R²)',
      'g′ = g(1 − h²/(2R²))',
      'g′ = g(1 − h/(2R))',
    ],
    key: 'A',
    solution:
      'g′ = g (1 + h/R)⁻² ≈ g(1 − 2h/R) for h ≪ R.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '8 Apr · Shift 2',
    question:
      'The orbital angular momentum of a satellite is L, when it is revolving in a circular orbit at height h from earth surface. If the distance of satellite from the earth centre is increased by eight times to its initial value, then the new angular momentum will be -',
    options: ['9L', '8L', '4L', '3L'],
    key: 'D',
    solution:
      'L = m v r = m √(GMr). Increasing distance by 8 times means r′ = r + 8r = 9r.\nL′ / L = √(9r / r) = 3 ⟹ L′ = 3L.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '8 Apr · Shift 1',
    question:
      'Given below are two statements:\nStatement I: If E be the total energy of a satellite moving around the earth, then its potential energy will be E/2.\nStatement II: The kinetic energy of a satellite revolving in an orbit is equal to the half the magnitude of total energy E.\nIn the light of the above statements, choose the most appropriate answer from the options given below',
    options: [
      'Both Statement I and Statement II are incorrect',
      'Statement I is incorrect but Statement II is correct',
      'Statement I is correct but Statement II is incorrect',
      'Both Statement I and Statement II are correct',
    ],
    key: 'A',
    solution:
      'For a satellite in circular orbit: U = 2E and K = −E = |E|. Thus both Statement I and Statement II are incorrect.',
  },
  {
    num: 56,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '8 Apr · Shift 1',
    question:
      'The weight of a body on the earth is 400 N. Then weight of the body when taken to a depth half of the radius of the earth will be:',
    options: ['300 N', '200 N', '100 N', 'Zero'],
    key: 'B',
    solution:
      'W′ = 400 × (1 − ½) = 200 N.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '6 Apr · Shift 2',
    question:
      'The weight of a body on the surface of the earth is 100 N. The gravitational force on it when taken at a height, from the surface of earth, equal to one-fourth the radius of the earth is:',
    options: ['50 N', '64 N', '25 N', '100 N'],
    key: 'B',
    solution:
      'W′ = W [R / (R + R/4)]² = 100 × (4/5)² = 100 × 16/25 = 64 N.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: T5,
    year: '2023',
    shift: '6 Apr · Shift 2',
    question: 'Choose the incorrect statement from the following:',
    options: [
      'The linear speed of a planet revolving around the sun remains constant.',
      'When a body falls towards earth, the displacement of earth towards the body is negligible.',
      'The speed of satellite in a given circular orbit remains constant.',
      'For a planet revolving around the sun in an elliptical orbit, the total energy of the planet remains constant.',
    ],
    key: 'A',
    solution:
      'In an elliptical orbit, speed varies (fastest at perihelion, slowest at aphelion) because angular momentum mvr sinθ is conserved. Statement (A) is incorrect.',
  },
  {
    num: 59,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '6 Apr · Shift 1',
    question:
      "Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : Earth has atmosphere whereas moon doesn't have any atmosphere.\nReason R : The escape velocity on moon is very small as compared to that on earth.\nIn the light of the above statements, choose the correct answer from the options given below:",
    options: [
      'A is false but R is true',
      'Both A and R are correct but R is NOT the correct explanation of A',
      'Both A and R are correct and R is the correct explanation of A',
      'A is true but R is false',
    ],
    key: 'C',
    solution:
      'Because escape velocity on the Moon (~2.38 km/s) is much smaller than on Earth (11.2 km/s), gas molecules easily exceed escape speed and leak into space.',
  },
  {
    num: 60,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '6 Apr · Shift 1',
    question:
      'A planet has double the mass of the earth. Its average density is equal to that of the earth. An object weighing W on earth will weigh on that planet:',
    options: ['2^(2/3) W', 'W', '2 W', '2^(1/3) W'],
    key: 'D',
    solution:
      'For equal density, M ∝ R³ ⟹ R_p = 2^(1/3) R.\ng = (4/3)πGρR ⟹ g_p / g = R_p / R = 2^(1/3) ⟹ W_p = 2^(1/3) W.',
  },
  {
    num: 61,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '1 Feb · Shift 2',
    question:
      'The escape velocities of two planets A and B are in the ratio 1 : 2. If the ratio of their radii respectively is 1 : 3, then the ratio of acceleration due to gravity of planet A to the acceleration of gravity of planet B will be :',
    options: ['4/3', '2/3', '3/4', '3/2'],
    key: 'C',
    solution:
      'v_e = √(2gR) ⟹ g ∝ v_e² / R.\ng_A / g_B = (v_A/v_B)² · (R_B/R_A) = (1/2)² × 3 = 3/4.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: T4,
    year: '2023',
    shift: '1 Feb · Shift 1',
    question:
      'If earth has a mass nine times and radius twice to that of a planet P. Then (vₑ/3)√x ms⁻¹ will be the minimum velocity required by a rocket to pull out of gravitational force of P, where vₑ is escape velocity on earth. The value of x is',
    options: ['1', '3', '2', '18'],
    key: 'C',
    solution:
      'v_p = vₑ √[(M_p/M_e)(R_e/R_p)] = vₑ √(2/9) = (vₑ / 3) √2 ⟹ x = 2.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '1 Feb · Shift 1',
    question:
      "Given below are two statements:\nStatement I: Acceleration due to gravity is different at different places on the surface of earth.\nStatement II: Acceleration due to gravity increases as we go down below the earth's surface.\nIn the light of the above statements, choose the correct answer from the options given below",
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    key: 'D',
    solution:
      'Due to Earth’s oblate shape and rotation, g varies by latitude (Statement I true). Going below the surface decreases g as g(1 − d/R) (Statement II false).',
  },
  {
    num: 64,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '31 Jan · Shift 2',
    question:
      "A body weight W, is projected vertically upwards from earth's surface to reach a height above the earth which is equal to nine times the radius of earth. The weight of the body at that height will be :",
    options: ['W/91', 'W/3', 'W/100', 'W/9'],
    key: 'C',
    solution:
      'r = R + 9R = 10R ⟹ W′ = W (R/10R)² = W / 100.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '31 Jan · Shift 1',
    question:
      'At a certain depth "d" below surface of earth, value of acceleration due to gravity becomes four times that of its value at a height 3R above earth surface. Where R is Radius of earth (Take R = 6400 km). The depth d is equal to',
    options: ['5260 km', '2560 km', '640 km', '4800 km'],
    key: 'D',
    solution:
      'g(h = 3R) = g [R / (4R)]² = g/16.\ng(d) = 4(g/16) = g/4 = g(1 − d/R) ⟹ d = (3/4)R = (3/4) × 6400 = 4800 km.',
  },
  {
    num: 66,
    type: 'mcq',
    topic: T3,
    year: '2023',
    shift: '30 Jan · Shift 2',
    question:
      "An object is allowed to fall from a height R above the earth, where R is the radius of earth. Its velocity when it strikes the earth's surface, ignoring air resistance, will be",
    options: ['√(gR/2)', '√(gR)', '√(2gR)', '2√(gR)'],
    key: 'B',
    solution:
      '½mv² = GMm(1/R − 1/2R) = GMm/(2R) = ½ mgR ⟹ v = √(gR).',
  },
  {
    num: 67,
    type: 'mcq',
    topic: T3,
    year: '2023',
    shift: '30 Jan · Shift 1',
    question:
      'If the gravitational field in the space is given as (−K/r²). Taking the reference point to be at r = 2 cm with gravitational potential V = 10 J/kg. Find the gravitational potential at r = 3 cm in SI unit (Given, that K = 6 Jcm/kg)',
    options: ['9', '11', '10', '12'],
    key: 'B',
    solution:
      'dV = −E dr = (K / r²) dr.\nV(3) − V(2) = ∫₂³ (K / r²) dr = K (1/2 − 1/3) = 6 × (1/6) = 1 J/kg.\nV(3) = 10 + 1 = 11 J/kg.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: T5,
    year: '2023',
    shift: '29 Jan · Shift 2',
    question:
      'The time period of a satellite of earth is 24 hours. If the separation between the earth and the satellite is decreased to one fourth of the previous value, then its new time period will become.',
    options: ['12 hours', '3 hours', '6 hours', '4 hours'],
    key: 'B',
    solution:
      'T₂ = T₁ (1/4)^(3/2) = 24 / 8 = 3 hours.',
  },
  {
    num: 69,
    type: 'mcq',
    topic: T1,
    year: '2023',
    shift: '29 Jan · Shift 1',
    question:
      "Two particles of equal mass 'm' move in a circle of radius 'r' under the action of their mutual gravitational attraction. The speed of each particle will be :",
    options: ['√(Gm / 4r)', '√(Gm / 2r)', '√(Gm / r)', '√(4Gm / r)'],
    key: 'A',
    solution:
      'mv² / r = Gm² / (2r)² ⟹ v² = Gm / (4r) ⟹ v = √(Gm / 4r).',
  },
  {
    num: 70,
    type: 'mcq',
    topic: T5,
    year: '2023',
    shift: '25 Jan · Shift 2',
    question:
      'Every planet revolves around the sun in an elliptical orbit :-\nA. The force acting on a planet is inversely proportional to square of distance from sun.\nB. Force acting on planet is inversely proportional to product of the masses of the planet and the sun.\nC. The Centripetal force acting on the planet is directed away from the sun.\nD. The square of time period of revolution of planet around sun is directly proportional to cube of semi-major axis of elliptical orbit.\nChoose the correct answer from the options given below :',
    options: ['C and D only', 'B and C only', 'A and D only', 'A and C only'],
    key: 'C',
    solution:
      'Force is directly proportional to m₁m₂ (so B false) and directed towards the sun (C false). A and D are true.',
  },
  {
    num: 71,
    type: 'mcq',
    topic: T3,
    year: '2023',
    shift: '25 Jan · Shift 2',
    question:
      'A body of mass m is taken from earth surface to the height h equal to twice the radius of earth (Rₑ), the increase in potential energy will be :\n(g = acceleration due to gravity on the surface of Earth)',
    options: ['½ mgRₑ', '3 mgRₑ', '⅓ mgRₑ', '⅔ mgRₑ'],
    key: 'D',
    solution:
      'ΔU = mgh / (1 + h/Rₑ) = mg(2Rₑ) / (1 + 2) = (2/3) mgRₑ.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '25 Jan · Shift 1',
    question:
      'Assume that the earth is a solid sphere of uniform density and a tunnel is dug along its diameter throughout the earth. It is found that when a particle is released in this tunnel, it executes a simple harmonic motion. The mass of the particle is 100 g. The time period of the motion of the particle will be (approximately)\n(Take g = 10 m s⁻², radius of earth = 6400 km)',
    options: ['12 hours', '1 hour 24 minutes', '24 hours', '1 hour 40 minutes'],
    key: 'B',
    solution:
      'T = 2π √(R / g) = 2π √(6.4 × 10⁶ / 10) = 2π × 800 s ≈ 5024 s ≈ 84 min = 1 hour 24 minutes.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '24 Jan · Shift 2',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : A pendulum clock when taken to Mount Everest becomes fast.\nReason R : The value of g (acceleration due to gravity) is less at Mount Everest than its value on the surface of earth.\nIn the light of the above statements, choose the most appropriate answer from the options given below',
    options: [
      'Both A and R are correct but R is NOT the correct explanation of A',
      'A is correct but R is not correct',
      'Both A and R are correct and R is the correct explanation of A',
      'A is not correct but R is correct',
    ],
    key: 'D',
    solution:
      'T = 2π√(l/g). Since g is smaller at Mount Everest, T increases and the pendulum clock runs slow (A is false, R is true).',
  },
  {
    num: 74,
    type: 'mcq',
    topic: T5,
    year: '2023',
    shift: '24 Jan · Shift 2',
    question:
      'If the distance of the earth from Sun is 1.5 × 10⁶ km. Then the distance of an imaginary planet from Sun, if its period of revolution is 2.83 years is :',
    options: ['6 × 10⁶ km', '3 × 10⁷ km', '6 × 10⁷ km', '3 × 10⁶ km'],
    key: 'D',
    solution:
      'T_p / T_e = 2.83 ≈ 2√2 = 2^(3/2).\nSince T ∝ r^(3/2), r_p / r_e = (T_p / T_e)^(2/3) = 2.\nr_p = 2 × 1.5 × 10⁶ = 3 × 10⁶ km.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '24 Jan · Shift 2',
    question:
      "Given below are two statements:\nStatement I : Acceleration due to earth's gravity decreases as you go 'up' or 'down' from earth's surface.\nStatement II : Acceleration due to earth's gravity is same at a height 'h' and depth 'd' from earth's surface, if h = d.\nIn the light of above statements, choose the most appropriate answer from the options given below",
    options: [
      'Statement I is correct but statement II is incorrect',
      'Both Statement I and II are correct',
      'Statement I is incorrect but statement II is correct',
      'Both Statement I and Statement II are incorrect',
    ],
    key: 'A',
    solution:
      'Both going up and going down reduce g (Statement I true). For small heights/depths, g(h) = g(d) requires d = 2h, not h = d (Statement II false).',
  },
  {
    num: 76,
    type: 'mcq',
    topic: T2,
    year: '2023',
    shift: '24 Jan · Shift 1',
    question:
      "The weight of a body at the surface of earth is 18 N. The weight of the body at an altitude of 3200 km above the earth's surface is (given, radius of earth Rₑ = 6400 km) :",
    options: ['9.8 N', '4.9 N', '19.6 N', '8 N'],
    key: 'D',
    solution:
      'h = 3200 km = Rₑ/2 ⟹ r = 3Rₑ/2.\nW′ = W (Rₑ / r)² = 18 × (2/3)² = 18 × 4/9 = 8 N.',
  },
  {
    num: 77,
    type: 'mcq',
    topic: T5,
    year: '2022',
    shift: '30 Jul · Shift 2',
    question:
      'The time period of X planet of our solar system is 8 years. The distance of earth from the sun is 1.5 × 10¹¹ m. The distance of the X planet from the sun will be :',
    options: ['3√2 × 10¹¹ m', '3 × 10¹¹ m', '6 × 10¹¹ m', '12 × 10¹¹ m'],
    key: 'C',
    solution:
      'r_X = r_e (T_X / T_e)^(2/3) = 1.5 × 10¹¹ × (8)^(2/3) = 1.5 × 10¹¹ × 4 = 6 × 10¹¹ m.',
  },
  {
    num: 78,
    type: 'mcq',
    topic: T3,
    year: '2022',
    shift: '29 Jul · Shift 2',
    question:
      'An object of mass 1 kg is taken to a height from the surface of earth which is equal to three times the radius of earth. The gain in potential energy of the object will be [If, g = 10 ms⁻² and radius of earth = 6400 km]',
    options: ['48 MJ', '24 MJ', '36 MJ', '12 MJ'],
    key: 'A',
    solution:
      'ΔU = mgh / (1 + h/R) = mg(3R) / 4 = 3/4 × 1 × 10 × 6.4 × 10⁶ = 4.8 × 10⁷ J = 48 MJ.',
  },
  {
    num: 79,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '28 Jul · Shift 1',
    question:
      "If the radius of earth shrinks by 2% while its mass remains same. The acceleration due to gravity on the earth's surface will approximately :",
    options: ['decrease by 2%', 'decrease by 4%', 'increase by 2%', 'increase by 4%'],
    key: 'D',
    solution:
      'g = GM / R² ⟹ Δg/g ≈ −2(ΔR/R) = −2(−2%) = +4% (increases by 4%).',
  },
  {
    num: 80,
    type: 'mcq',
    topic: T4,
    year: '2022',
    shift: '27 Jul · Shift 2',
    question:
      'A body of mass m is projected with velocity λvₑ in vertically upward direction from the surface of the earth into space. It is given that vₑ is escape velocity and λ < 1. If air resistance is considered to be negligible, then the maximum height from the centre of earth, to which the body can go, will be : (R : radius of earth)',
    options: ['R / (1 + λ²)', 'R / (1 − λ²)', 'R / (1 − λ)', 'λ²R / (1 − λ²)'],
    key: 'B',
    solution:
      '½m(λ√(2GM/R))² − GMm/R = −GMm/r_max ⟹ λ²/R − 1/R = −1/r_max ⟹ r_max = R / (1 − λ²).',
  },
  {
    num: 81,
    type: 'mcq',
    topic: T4,
    year: '2022',
    shift: '27 Jul · Shift 1',
    question:
      'Two satellites A and B, having masses in the ratio 4 : 3, are revolving in circular orbits of radii 3r and 4r respectively around the earth. The ratio of total mechanical energy of A to B is :',
    options: ['9 : 16', '16 : 9', '1 : 1', '4 : 3'],
    key: 'B',
    solution:
      'E = −GMm / (2r) ⟹ E_A / E_B = (m_A/m_B)(r_B/r_A) = (4/3) × (4/3) = 16 : 9.',
  },
  {
    num: 82,
    type: 'mcq',
    topic: T4,
    year: '2022',
    shift: '26 Jul · Shift 2',
    question:
      'A body is projected vertically upwards from the surface of earth with a velocity equal to one third of escape velocity. The maximum height attained by the body will be :\n(Take radius of earth = 6400 km and g = 10 ms⁻²)',
    options: ['800 km', '1600 km', '2133 km', '4800 km'],
    key: 'A',
    solution:
      'h_max = R · [λ² / (1 − λ²)] with λ = 1/3.\nh_max = 6400 × (1/9) / (8/9) = 6400 / 8 = 800 km.',
  },
  {
    num: 83,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '26 Jul · Shift 1',
    question:
      'The percentage decrease in the weight of a rocket, when taken to a height of 32 km above the surface of earth will, be :\n(Radius of earth = 6400 km)',
    options: ['1%', '3%', '4%', '0.5%'],
    key: 'A',
    solution:
      'For h ≪ R, % decrease in weight = (2h / R) × 100 = (2 × 32 / 6400) × 100 = 1%.',
  },
  {
    num: 84,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '25 Jul · Shift 2',
    question:
      'The length of a seconds pendulum at a height h = 2R from earth surface will be:\n(Given R = Radius of earth and acceleration due to gravity at the surface of earth, g = π² ms⁻²)',
    options: ['2/9 m', '4/9 m', '8/9 m', '1/9 m'],
    key: 'D',
    solution:
      'g′ = g / (1 + h/R)² = π² / 9. For T = 2 s = 2π √(l/g′): l = g′ / π² = 1/9 m.',
  },
  {
    num: 85,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '25 Jul · Shift 2',
    question:
      'An object is taken to a height above the surface of earth at a distance (5/4) R from the centre of the earth. Where radius of earth, R = 6400 km. The percentage decrease in the weight of the object will be :',
    options: ['36%', '50%', '64%', '25%'],
    key: 'A',
    solution:
      'W′ / W = (R / r)² = (4/5)² = 16/25 = 0.64.\n% decrease = (1 − 0.64) × 100 = 36%.',
  },
  {
    num: 86,
    type: 'mcq',
    topic: T1,
    year: '2022',
    shift: '25 Jul · Shift 1',
    question:
      'Three identical particles A, B and C of mass 100 kg each are placed in a straight line with AB = BC = 13 m. The gravitational force on a fourth particle P of the same mass is F, when placed at a distance 13 m from the particle B on the perpendicular bisector of the line AC. The value of F will be approximately :',
    options: ['21 G', '100 G', '59 G', '42 G'],
    key: 'B',
    solution:
      'AP = CP = 13√2 m. Forces from A and C combine along PB: F_AC = 2 · [G(100)² / (13√2)²] cos 45° = (10⁴ G / 169) · (1/√2).\nForce from B along PB: F_B = 10⁴ G / 169.\nTotal F = (10⁴ G / 169)(1 + 1/√2) ≈ 101 G ≈ 100 G.',
  },
  {
    num: 87,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '30 Jun · Shift 1',
    question:
      'The radii of two planets A and B are in the ratio 2 : 3. Their densities are 3ρ and 5ρ respectively. The ratio of their acceleration due to gravity is :',
    options: ['9 : 4', '9 : 8', '9 : 10', '2 : 5'],
    key: 'D',
    solution:
      'g_A / g_B = (R_A ρ_A) / (R_B ρ_B) = (2 × 3) / (3 × 5) = 2 : 5.',
  },
  {
    num: 88,
    type: 'mcq',
    topic: T5,
    year: '2022',
    shift: '29 Jun · Shift 2',
    question:
      'The time period of a satellite revolving around earth in a given orbit is 7 hours. If the radius of orbit is increased to three times its previous value, then approximate new time period of the satellite will be',
    options: ['40 hours', '36 hours', '30 hours', '25 hours'],
    key: 'B',
    solution:
      'T₂ = 7 × 3^(3/2) = 7 × 5.196 ≈ 36.4 hours ≈ 36 hours.',
  },
  {
    num: 89,
    type: 'mcq',
    topic: T4,
    year: '2022',
    shift: '29 Jun · Shift 1',
    question:
      "The escape velocity of a body on a planet 'A' is 12 kms⁻¹. The escape velocity of the body on another planet 'B', whose density is four times and radius is half of the planet 'A', is :",
    options: ['12 kms⁻¹', '24 kms⁻¹', '36 kms⁻¹', '6 kms⁻¹'],
    key: 'A',
    solution:
      'v_e ∝ R √ρ.\nv_B / v_A = (1/2) × √4 = 1 ⟹ v_B = 12 km s⁻¹.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: T1,
    year: '2022',
    shift: '28 Jun · Shift 2',
    question:
      'Two objects of equal masses placed at certain distance from each other attracts each other with a force of F. If one-third mass of one object is transferred to the other object, then the new force will be :',
    options: ['(2/9) F', '(16/9) F', '(8/9) F', 'F'],
    key: 'C',
    solution:
      'New masses: (2m/3) and (4m/3).\nF′ = G (2m/3)(4m/3) / r² = (8/9) Gm²/r² = (8/9) F.',
  },
  {
    num: 91,
    type: 'mcq',
    topic: T5,
    year: '2022',
    shift: '28 Jun · Shift 1',
    question:
      'Two planets A and B of equal mass are having their period of revolutions T_A and T_B such that T_A = 2 T_B. These planets are revolving in the circular orbits of radii r_A and r_B respectively. Which out of the following would be the correct relationship of their orbits?',
    options: [
      '2 r_A² = r_B³',
      'r_A³ = 2 r_B³',
      'r_A³ = 4 r_B³',
      'T_A² − T_B² = (π² / GM)(r_B³ − 4 r_A³)',
    ],
    key: 'C',
    solution:
      'By Kepler’s third law: (r_A / r_B)³ = (T_A / T_B)² = 4 ⟹ r_A³ = 4 r_B³.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: T1,
    year: '2022',
    shift: '27 Jun · Shift 2',
    question:
      'The distance of the Sun from earth is 1.5 × 10¹¹ m and its angular diameter is (2000)″ when observed from the earth. The diameter of the Sun will be :',
    options: ['2.45 × 10¹⁰ m', '1.45 × 10¹⁰ m', '1.45 × 10⁹ m', '0.14 × 10⁹ m'],
    key: 'C',
    solution:
      'θ = 2000″ = (2000 / 3600) × (π / 180) rad = 9.696 × 10⁻³ rad.\nD = R · θ = 1.5 × 10¹¹ × 9.696 × 10⁻³ ≈ 1.45 × 10⁹ m.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: T3,
    year: '2022',
    shift: '27 Jun · Shift 2',
    question:
      'Four spheres each of mass m form a square of side d (as shown in figure). A fifth sphere of mass M is situated at the centre of square. The total gravitational potential energy of the system is :',
    options: [
      '−(Gm/d)[(4 + √2)m + 4√2 M]',
      '−(Gm/d)[(4 + √2)M + 4√2 m]',
      '−(Gm/d)[3m² + 4√2 M]',
      '−(Gm/d)[6m² + 4√2 M]',
    ],
    key: 'A',
    solution:
      '4 corner-edge pairs (−Gm²/d) + 2 diagonal pairs (−Gm²/(√2 d)) + 4 corner-centre pairs (−GMm/(d/√2)).\nU = −(Gm/d) [4m + √2 m + 4√2 M] = −(Gm/d)[(4 + √2)m + 4√2 M].',
  },
  {
    num: 94,
    type: 'mcq',
    topic: T1,
    year: '2022',
    shift: '27 Jun · Shift 1',
    question:
      'Given below are two statements :\nStatement I : The law of gravitation holds good for any pair of bodies in the universe.\nStatement II : The weight of any person becomes zero when the person is at the centre of the earth.\nIn the light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    key: 'A',
    solution:
      'Newton’s universal law of gravitation applies to all pairs of point masses, and g = 0 at Earth’s centre so weight mg = 0 there. Both statements are true.',
  },
  {
    num: 95,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '26 Jun · Shift 2',
    question:
      'Given below are two statements : One is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A : If we move from poles to equator, the direction of acceleration due to gravity of earth always points towards the center of earth without any variation in its magnitude.\nReason R : At equator, the direction of acceleration due to the gravity is towards the center of earth.\nIn the light of above statements, choose the correct answer from the options given below:',
    options: [
      'Both A and R are true and R is the correct explanation of A.',
      'Both A and R are true but R is NOT the correct explanation of A.',
      'A is true but R is false.',
      'A is false but R is true.',
    ],
    key: 'D',
    solution:
      'Both magnitude and direction of effective g vary with latitude due to Earth’s rotation (so A is false), whereas at equator centrifugal force is purely radial outward so g_eff points directly towards Earth’s centre (R is true).',
  },
  {
    num: 96,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '26 Jun · Shift 1',
    question:
      'The variation of acceleration due to gravity (g) with distance (r) from the center of the earth is correctly represented by :\n(Given R = radius of earth)',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'A',
    solution:
      'Inside uniform solid Earth (r ≤ R): g ∝ r (linear through origin). Outside (r > R): g ∝ 1/r² (inverse-square curve). This matches Graph (A).',
  },
  {
    num: 97,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '25 Jun · Shift 1',
    question:
      'The height of any point P above the surface of earth is equal to diameter of earth. The value of acceleration due to gravity at point P will be : (Given g = acceleration due to gravity at the surface of earth).',
    options: ['g/2', 'g/4', 'g/3', 'g/9'],
    key: 'D',
    solution:
      'h = 2R ⟹ r = R + 2R = 3R ⟹ g_P = g (R / 3R)² = g/9.',
  },
  {
    num: 98,
    type: 'mcq',
    topic: T5,
    year: '2022',
    shift: '24 Jun · Shift 2',
    question:
      'The distance between Sun and Earth is R. The duration of year if the distance between Sun and Earth becomes 3R will be :',
    options: ['√3 years', '3 years', '9 years', '3√3 years'],
    key: 'D',
    solution:
      'T′ = T (3R / R)^(3/2) = 1 × 3√3 = 3√3 years.',
  },
  {
    num: 99,
    type: 'mcq',
    topic: T2,
    year: '2022',
    shift: '24 Jun · Shift 1',
    question:
      'The approximate height from the surface of earth at which the weight of the body becomes ⅓ of its weight on the surface of earth is :\n[Radius of earth R = 6400 km and √3 = 1.732]',
    options: ['3840 km', '4685 km', '2133 km', '4267 km'],
    key: 'B',
    solution:
      '[R / (R + h)]² = 1/3 ⟹ R + h = √3 R ⟹ h = (1.732 − 1) × 6400 = 0.732 × 6400 ≈ 4685 km.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: T1,
    year: '2021',
    shift: '1 Sep · Shift 2',
    question:
      'Four particles each of mass M, move along a circle of radius R under the action of their mutual gravitational attraction as shown in figure. The speed of each particle is :',
    options: [
      '½ √[GM / (R(2√2 + 1))]',
      '½ √[(GM / R)(2√2 + 1)]',
      '½ √[(GM / R)(2√2 − 1)]',
      '√(GM / R)',
    ],
    key: 'B',
    solution:
      'Side of inscribed square = √2 R, diagonal = 2R.\nNet inward force on one particle: F = 2 · [GM² / (√2 R)²] cos 45° + GM² / (2R)² = (GM² / R²)[1/√2 + 1/4] = (GM² / 4R²)(2√2 + 1).\nSetting equal to Mv² / R: v = ½ √[(GM/R)(2√2 + 1)].',
  },
];
