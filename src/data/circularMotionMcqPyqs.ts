export type AnswerLetter = 'A' | 'B' | 'C' | 'D';

export interface RawCircularQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  year: string;
  shift: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  key: AnswerLetter | string;
  solution: string;
  isMultiCorrectNote?: string;
}

export const RAW_CIRCULAR_MCQ_PYQS: RawCircularQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 8th April Evening Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A car moving with a speed of 54 km/h takes a turn of radius 20 m. A simple pendulum is suspended from the ceiling of the car. Determine the angle made by the string of the pendulum with the vertical during the turning. (Take g = 10 m/s²)',
    options: ['tan⁻¹(0.5)', 'tan⁻¹(0.75)', 'tan⁻¹(1.125)', 'tan⁻¹(0.25)'],
    key: 'C',
    solution:
      'Speed v = 54 × (5/18) = 15 m/s.\nIn the car frame, pseudo (centrifugal) force mv²/R acts horizontally and mg acts vertically downward.\nAt equilibrium angle θ with the vertical: tan θ = v² / (R g) = 15² / (20 × 10) = 225 / 200 = 1.125.\nHence θ = tan⁻¹(1.125).',
  },
  {
    num: 2,
    type: 'mcq',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 6th April Morning Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A smooth inclined plane ends in a vertical circular loop, as shown in the figure. A small body is released from height h as shown. If the body exerts a force of three times its weight on the plane at the highest point of circle then the height h = αR. The value of α is ____',
    options: ['2', '4', '3', '6'],
    key: 'B',
    solution:
      'At the highest point of the loop (height 2R), the normal force exerted is N = 3mg.\nBy Newton’s 2nd law radially downward: N + mg = m v_top² / R ⇒ 4mg = m v_top² / R ⇒ v_top² = 4gR.\nUsing mechanical energy conservation from release height h to top of loop:\nmgh = mg(2R) + ½ m v_top² = 2mgR + ½ m(4gR) = 4mgR ⇒ h = 4R.\nThus α = 4.',
  },
  {
    num: 3,
    type: 'mcq',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 2nd April Evening Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A 0.5 kg mass is in contact against the inner wall of a cylindrical drum of radius 4 m rotating about its vertical axis. The minimum rotational speed of the drum to enable the mass to remain stuck to the wall (without falling) is 5 rad/s. The coefficient of friction between the drum’s inner wall surface and mass is _________. (Take g = 10 m/s²)',
    options: ['0.1', '0.5', '0.7', '0.3'],
    key: 'A',
    solution:
      'Normal reaction by wall provides centripetal force: N = m ω² R.\nFor the mass not to slip down, limiting friction balances weight: μ N = mg.\n⇒ μ (m ω² R) = mg ⇒ μ = g / (ω² R) = 10 / (5² × 4) = 10 / 100 = 0.1.',
  },
  {
    num: 4,
    type: 'mcq',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 2nd April Morning Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A particle is rotating in a circular path and at any instant its motion can be described as θ = (5t⁴)/40 − t³/3.\nThe angular acceleration of the particle after 10 seconds is _________ rad/s².',
    options: ['150', '120', '130', '170'],
    key: 'C',
    solution:
      'Given θ(t) = (1/8)t⁴ − (1/3)t³.\nAngular velocity ω(t) = dθ/dt = (1/2)t³ − t².\nAngular acceleration α(t) = dω/dt = (3/2)t² − 2t.\nAt t = 10 s: α = 1.5(100) − 2(10) = 150 − 20 = 130 rad/s².',
  },
  {
    num: 5,
    type: 'mcq',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      'In case of vertical circular motion of a particle by a thread of length r if the tension in the thread is zero at an angle 30° shown in figure, the velocity at the bottom point (A) of the circular path is (g = gravitational acceleration)',
    options: ['√((7/2)gr)', '√(4gr)', '√((5/2)gr)', '√(5gr)'],
    key: 'A',
    solution:
      'At the point 30° above the horizontal, height above bottom A is h = r + r sin 30° = 3r/2.\nWhen tension T = 0, the radial component of weight provides centripetal force:\nmg sin 30° = m v² / r ⇒ v² = gr / 2.\nBy conservation of energy from A to this point:\n½ m v_A² = mg(3r/2) + ½ m(gr/2) ⇒ v_A² = 3gr + gr/2 = (7/2)gr ⇒ v_A = √((7/2)gr).',
  },
  {
    num: 6,
    type: 'mcq',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 21st January Evening Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A large drum having radius R is spinning around its axis with angular velocity ω, as shown in figure. The minimum value of ω so that a body of mass M remains stuck to the inner wall of the drum, taking the coefficient of friction between the drum surface and mass M as μ, is :',
    options: ['√(2g / μR)', '√(g / 2μR)', '√(μg / R)', '√(g / μR)'],
    key: 'D',
    solution:
      'Normal force from drum wall: N = M ω² R.\nVertical equilibrium condition: f_max = μ N ≥ M g.\n⇒ μ M ω² R ≥ M g ⇒ ω_min = √(g / (μR)).',
  },
  {
    num: 7,
    type: 'mcq',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 29th January Morning Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A body of mass ‘m’ connected to a massless and unstretchable string goes in vertical circle of radius ‘R’ under gravity g. The other end of the string is fixed at the center of circle. If velocity at top of circular path is n√(gR), where, n ≥ 1, then ratio of kinetic energy of the body at bottom to that at top of the circle is :',
    options: ['(n² + 4) / n²', '(n + 4) / n', 'n² / (n² + 4)', 'n / (n + 4)'],
    key: 'A',
    solution:
      'Given v_top = n√(gR) ⇒ v_top² = n² g R.\nBy conservation of energy between bottom and top (vertical separation 2R):\nv_bottom² = v_top² + 4gR = (n² + 4) g R.\nRatio K_bottom / K_top = v_bottom² / v_top² = (n² + 4) / n².',
  },
  {
    num: 8,
    type: 'mcq',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 24th January Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      "A car of mass 'm' moves on a banked road having radius 'r' and banking angle θ. To avoid slipping from banked road, the maximum permissible speed of the car is v₀. The coefficient of friction μ between the wheels of the car and the banked road is",
    options: [
      'μ = (v₀² + rg tan θ) / (rg + v₀² tan θ)',
      'μ = (v₀² − rg tan θ) / (rg − v₀² tan θ)',
      'μ = (v₀² − rg tan θ) / (rg + v₀² tan θ)',
      'μ = (v₀² + rg tan θ) / (rg − v₀² tan θ)',
    ],
    key: 'C',
    solution:
      'Maximum permissible speed on a rough banked road is:\nv₀² = r g (tan θ + μ) / (1 − μ tan θ).\nCross-multiplying: v₀² − μ v₀² tan θ = r g tan θ + μ r g.\n⇒ μ (r g + v₀² tan θ) = v₀² − r g tan θ.\n⇒ μ = (v₀² − rg tan θ) / (rg + v₀² tan θ).',
  },
  {
    num: 9,
    type: 'mcq',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 22nd January Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A body of mass 100 g is moving in circular path of radius 2 m on vertical plane as shown in figure. The velocity of the body at point A is 10 m/s. The ratio of its kinetic energies at point B and C is :\n(Take acceleration due to gravity as 10 m/s²)',
    options: ['(3 − √2) / 2', '(2 + √3) / 3', '(2 + √2) / 3', '(3 + √3) / 2'],
    key: 'D',
    solution:
      'At lowest point A: R = 2 m, v_A = 10 m/s ⇒ v_A² = 100.\nAt point B (30° from vertical downward OA): height above A is h_B = R(1 − cos 30°) = 2(1 − √3/2) = 2 − √3 m.\nSo v_B² = 100 − 2(10)(2 − √3) = 60 + 20√3 = 20(3 + √3).\nAt point C (90° beyond OB, i.e., 120° from OA or 30° above horizontal): height above A is h_C = R + R sin 30° = 2 + 1 = 3 m.\nSo v_C² = 100 − 2(10)(3) = 40.\nRatio K_B / K_C = v_B² / v_C² = 20(3 + √3) / 40 = (3 + √3) / 2.',
  },
  {
    num: 10,
    type: 'mcq',
    year: '2025',
    shift: 'JEE Main 2025 (Online) 22nd January Morning Shift',
    topic: 'Vertical Circular Motion',
    question:
      "A bob of mass m is suspended at a point O by a light string of length l and left to perform vertical motion (circular) as shown in figure. Initially, by applying horizontal velocity v₀ at the point 'A', the string becomes slack when, the bob reaches at the point 'D'. The ratio of the kinetic energy of the bob at the points B and C is _________.",
    options: ['4', '1', '2', '3'],
    key: 'C',
    solution:
      'Since the string just becomes slack at the topmost point D: v_D² = g l.\nAt C (60° from top OD): drop from D is Δh_C = l(1 − cos 60°) = l/2.\nSo v_C² = g l + 2g(l/2) = 2 g l.\nAt B (60° from bottom OA, i.e., 120° from top OD): drop from D is Δh_B = l(1 − cos 120°) = 3l/2.\nSo v_B² = g l + 2g(3l/2) = 4 g l.\nTherefore K_B / K_C = v_B² / v_C² = 4gl / 2gl = 2.',
  },
  {
    num: 11,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 8th April Morning Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A clock has 75 cm, 60 cm long second hand and minute hand respectively. In 30 minutes duration the tip of second hand will travel x distance more than the tip of minute hand. The value of x in meter is nearly (Take π = 3.14) :',
    options: ['118.9', '140.5', '139.4', '220.0'],
    key: 'C',
    solution:
      'In 30 minutes:\nSecond hand completes 30 revolutions, radius r_s = 0.75 m:\nd_s = 30 × 2π r_s = 30 × 2 × 3.14 × 0.75 = 141.3 m.\nMinute hand completes 0.5 revolution, radius r_m = 0.60 m:\nd_m = 0.5 × 2π r_m = 3.14 × 0.60 = 1.884 m.\nDifference x = d_s − d_m = 141.3 − 1.884 = 139.416 ≈ 139.4 m.',
  },
  {
    num: 12,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A car of 800 kg is taking turn on a banked road of radius 300 m and angle of banking 30°. If coefficient of static friction is 0.2 then the maximum speed with which car can negotiate the turn safely: (g = 10 m/s², √3 = 1.73)',
    options: ['51.4 m/s', '102.8 m/s', '70.4 m/s', '264 m/s'],
    key: 'A',
    solution:
      'tan 30° = 1/√3 = 1/1.73 ≈ 0.578.\nv_max = √[ R g (μ + tan 30°) / (1 − μ tan 30°) ]\n= √[ 300 × 10 × (0.2 + 0.578) / (1 − 0.2 × 0.578) ]\n= √[ 3000 × 0.778 / 0.8844 ] ≈ √2639 ≈ 51.37 m/s ≈ 51.4 m/s.',
  },
  {
    num: 13,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A man carrying a monkey on his shoulder does cycling smoothly on a circular track of radius 9 m and completes 120 revolutions in 3 minutes. The magnitude of centripetal acceleration of monkey is (in m/s²) :',
    options: ['4π² ms⁻²', '16π² ms⁻²', '57600π² ms⁻²', 'Zero'],
    key: 'B',
    solution:
      'Frequency f = 120 revolutions / (3 × 60 s) = 120 / 180 = 2/3 rev/s.\nAngular speed ω = 2π f = 4π/3 rad/s.\nCentripetal acceleration a_c = ω² r = (4π/3)² × 9 = (16π² / 9) × 9 = 16π² m/s².',
  },
  {
    num: 14,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 4th April Evening Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A cyclist starts from the point P of a circular ground of radius 2 km and travels along its circumference to the point S. The displacement of a cyclist is:',
    options: ['√8 km', '4 km', '6 km', '8 km'],
    key: 'A',
    solution:
      'Points P, Q, R, S divide the circle into four 90° quadrants clockwise.\nFrom P (top) to S (left), the central angle between OP and OS is 90°.\nDisplacement |PS| = √(R² + R²) = R√2 = 2√2 = √8 km.',
  },
  {
    num: 15,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A ball of mass 0.5 kg is attached to a string of length 50 cm. The ball is rotated on a horizontal circular path about its vertical axis. The maximum tension that the string can bear is 400 N. The maximum possible value of angular velocity of the ball in rad/s is :',
    options: ['1600', '20', '40', '1000'],
    key: 'C',
    solution:
      'T_max = m ω_max² L ⇒ 400 = 0.5 × ω_max² × 0.5 = 0.25 ω_max².\n⇒ ω_max² = 1600 ⇒ ω_max = 40 rad/s.',
  },
  {
    num: 16,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A coin is placed on a disc. The coefficient of friction between the coin and the disc is μ. If the distance of the coin from the center of the disc is r, the maximum angular velocity which can be given to the disc, so that the coin does not slip away, is :',
    options: ['√(r / μg)', '√(μg / r)', 'μg / r', 'μ / √(rg)'],
    key: 'B',
    solution:
      'For the coin not to slip: m ω² r ≤ μ m g ⇒ ω_max = √(μg / r).',
  },
  {
    num: 17,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A stone of mass 900 g is tied to a string and moved in a vertical circle of radius 1 m making 10 rpm. The tension in the string, when the stone is at the lowest point is (if π² = 9.8 and g = 9.8 m/s²) :',
    options: ['17.8 N', '97 N', '9.8 N', '8.82 N'],
    key: 'C',
    solution:
      'm = 0.9 kg, r = 1 m, ω = 2π(10/60) = π/3 rad/s ⇒ ω² = π²/9 = 9.8 / 9.\nAt the lowest point, T = m g + m ω² r = 0.9 × (9.8 + 9.8/9) = 0.9 × 9.8 × (10/9) = 9.8 N.',
  },
  {
    num: 18,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      "A bob of mass 'm' is suspended by a light string of length 'L'. It is imparted a minimum horizontal velocity at the lowest point A such that it just completes half circle reaching the top most position B. The ratio of kinetic energies (K.E)_A / (K.E)_B is :",
    options: ['5 : 1', '3 : 2', '1 : 5', '2 : 5'],
    key: 'A',
    solution:
      'To just complete the vertical circle, V_A = √(5gL) and V_B = √(gL).\nRatio of kinetic energies: (K.E)_A / (K.E)_B = (½ m V_A²) / (½ m V_B²) = 5gL / gL = 5 : 1.',
  },
  {
    num: 19,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'If the radius of curvature of the path of two particles of same mass are in the ratio 3 : 4, then in order to have constant centripetal force, their velocities will be in the ratio of :',
    options: ['1 : √3', '2 : √3', '√3 : 2', '√3 : 1'],
    key: 'C',
    solution:
      'Since F_c = m v² / r is constant and mass m is identical, v² ∝ r.\nTherefore v₁ / v₂ = √(r₁ / r₂) = √(3 / 4) = √3 : 2.',
  },
  {
    num: 20,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A ball suspended by a thread swings in a vertical plane so that its magnitude of acceleration in the extreme position and lowest position are equal. The angle (θ) of thread deflection in the extreme position will be :',
    options: ['tan⁻¹(1/2)', '2 tan⁻¹(1/2)', '2 tan⁻¹(1/√5)', 'tan⁻¹(√2)'],
    key: 'B',
    solution:
      'At extreme position (v = 0, a_c = 0): tangential acceleration is a_ext = g sin θ.\nAt lowest position (a_t = 0): centripetal acceleration is a_low = v_low² / L = 2 g L(1 − cos θ) / L = 2 g(1 − cos θ).\nEquating magnitudes: sin θ = 2(1 − cos θ) ⇒ 2 sin(θ/2) cos(θ/2) = 4 sin²(θ/2).\nSince sin(θ/2) ≠ 0, tan(θ/2) = 1/2 ⇒ θ = 2 tan⁻¹(1/2).',
  },
  {
    num: 21,
    type: 'mcq',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A train is moving with a speed of 12 m/s on rails which are 1.5 m apart. To negotiate a curve of radius 400 m, the height by which the outer rail should be raised with respect to the inner rail is (Given, g = 10 m/s²) :',
    options: ['6.0 cm', '5.4 cm', '4.8 cm', '4.2 cm'],
    key: 'B',
    solution:
      'For small banking angle θ: tan θ ≈ h / d = v² / (R g).\n⇒ h = (v² d) / (R g) = (12² × 1.5) / (400 × 10) = (144 × 1.5) / 4000 = 216 / 4000 = 0.054 m = 5.4 cm.',
  },
  {
    num: 22,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 13th April Evening Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A vehicle of mass 200 kg is moving along a levelled curved road of radius 70 m with angular velocity of 0.2 rad/s. The centripetal force acting on the vehicle is:',
    options: ['560 N', '14 N', '2800 N', '2240 N'],
    key: 'A',
    solution:
      'F_c = m ω² R = 200 × (0.2)² × 70 = 200 × 0.04 × 70 = 560 N.',
  },
  {
    num: 23,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 11th April Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A coin placed on a rotating table just slips when it is placed at a distance of 1 cm from the center. If the angular velocity of the table is halved, it will just slip when placed at a distance of _________ from the centre :',
    options: ['1 cm', '8 cm', '4 cm', '2 cm'],
    key: 'C',
    solution:
      'Limiting condition for slipping: m ω² r = μ m g ⇒ ω² r = constant.\nSo r₂ / r₁ = (ω₁ / ω₂)² = (2)² = 4 ⇒ r₂ = 4 × 1 cm = 4 cm.',
  },
  {
    num: 24,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'As shown in the figure, a particle is moving with constant speed π m/s. Considering its motion from A to B, the magnitude of the average velocity is :',
    options: ['π m/s', '1.5√3 m/s', '√3 m/s', '2√3 m/s'],
    key: 'B',
    solution:
      'Central angle θ = 120° = 2π/3 rad.\nDisplacement magnitude |Δr| = 2 R sin(120°/2) = 2 R sin 60° = R√3.\nDistance = R θ = (2π/3) R, so time t = (2πR / 3) / π = 2R / 3.\nMagnitude of average velocity = |Δr| / t = (R√3) / (2R / 3) = (3√3 / 2) m/s = 1.5√3 m/s.',
  },
  {
    num: 25,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A child of mass 5 kg is going round a merry-go-round that makes 1 rotation in 3.14 s. The radius of the merry-go-round is 2 m. The centrifugal force on the child will be',
    options: ['50 N', '80 N', '100 N', '40 N'],
    key: 'D',
    solution:
      'Time period T = 3.14 s ≈ π s ⇒ ω = 2π / T = 2 rad/s.\nCentrifugal force F = m ω² r = 5 × 2² × 2 = 40 N.',
  },
  {
    num: 26,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A particle is moving with constant speed in a circular path. When the particle turns by an angle 90°, the ratio of instantaneous velocity to its average velocity is π : x√2. The value of x will be -',
    options: ['1', '7', '5', '2'],
    key: 'D',
    solution:
      'For θ = 90° = π/2 rad at constant speed v:\nDisplacement = √(R² + R²) = R√2, and time t = (πR/2) / v.\nAverage velocity magnitude v_avg = (R√2) / (πR / 2v) = (2√2 v) / π.\nRatio v / v_avg = π / (2√2).\nComparing with π : x√2 gives x = 2.',
  },
  {
    num: 27,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A small block of mass 100 g is tied to a spring of spring constant 7.5 N/m and length 20 cm. The other end of spring is fixed at a particular point A. If the block moves in a circular path on a smooth horizontal surface with constant angular velocity 5 rad/s about point A, then tension in the spring is -',
    options: ['0.50 N', '1.5 N', '0.75 N', '0.25 N'],
    key: 'C',
    solution:
      'Let elongation be x, so radius r = L₀ + x = 0.2 + x.\nSpring force provides centripetal force: k x = m ω² (L₀ + x).\n7.5 x = 0.1 × 25 × (0.2 + x) = 0.5 + 2.5 x ⇒ 5 x = 0.5 ⇒ x = 0.1 m.\nTension T = k x = 7.5 × 0.1 = 0.75 N.',
  },
  {
    num: 28,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A stone of mass 1 kg is tied to end of a massless string of length 1 m. If the breaking tension of the string is 400 N, then maximum linear velocity, the stone can have without breaking the string, while rotating in horizontal plane, is :',
    options: ['20 ms⁻¹', '40 ms⁻¹', '400 ms⁻¹', '10 ms⁻¹'],
    key: 'A',
    solution:
      'T_max = m v_max² / L ⇒ 400 = 1 × v_max² / 1 ⇒ v_max = 20 m/s.',
  },
  {
    num: 29,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A body is moving with constant speed, in a circle of radius 10 m. The body completes one revolution in 4 s. At the end of 3rd second, the displacement of body (in m) from its starting point is :',
    options: ['15π', '30', '10√2', '5π'],
    key: 'C',
    solution:
      'T = 4 s ⇒ at t = 3 s, the body has completed 3/4 of a revolution (angular displacement 270°, so shortest angle from start is 90°).\nDisplacement magnitude = √(R² + R²) = R√2 = 10√2 m.',
  },
  {
    num: 30,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 29th January Evening Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      "An object moves at a constant speed along a circular path in a horizontal plane with center at the origin. When the object is at x = +2 m, its velocity is −4ĵ m/s. The object's velocity (v) and acceleration (a) at x = −2 m will be",
    options: [
      'v = 4î m/s, a = 8ĵ m/s²',
      'v = 4ĵ m/s, a = 8î m/s²',
      'v = −4î m/s, a = −8ĵ m/s²',
      'v = −4ĵ m/s, a = 8î m/s²',
    ],
    key: 'B',
    solution:
      'At x = +2 m, velocity is −4ĵ (clockwise rotation in xy-plane), radius R = 2 m and speed v = 4 m/s.\nAt the diametrically opposite point x = −2 m, velocity reverses direction: v = +4ĵ m/s.\nCentripetal acceleration points toward the origin (+x direction):\na = (v² / R) î = (16 / 2) î = 8î m/s².',
  },
  {
    num: 31,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A car is moving on a horizontal curved road with radius 50 m. The approximate maximum speed of car will be, if the coefficient of friction between tyres and road is 0.34. [take g = 10 ms⁻²]',
    options: ['3.4 ms⁻¹', '13 ms⁻¹', '22.4 ms⁻¹', '17 ms⁻¹'],
    key: 'B',
    solution:
      'v_max = √(μ R g) = √(0.34 × 50 × 10) = √170 ≈ 13.04 m/s ≈ 13 ms⁻¹.',
  },
  {
    num: 32,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 25th January Morning Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A car is moving with a constant speed of 20 m/s in a circular horizontal track of radius 40 m. A bob is suspended from the roof of the car by a massless string. The angle made by the string with the vertical will be : (Take g = 10 m/s²)',
    options: ['π/2', 'π/6', 'π/4', 'π/3'],
    key: 'C',
    solution:
      'tan θ = v² / (R g) = 20² / (40 × 10) = 400 / 400 = 1 ⇒ θ = π/4.',
  },
  {
    num: 33,
    type: 'mcq',
    year: '2023',
    shift: 'JEE Main 2023 (Online) 24th January Evening Shift',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A body of mass 200g is tied to a spring of spring constant 12.5 N/m, while the other end of spring is fixed at point O. If the body moves about O in a circular path on a smooth horizontal surface with constant angular speed 5 rad/s, then the ratio of extension in the spring to its natural length will be :',
    options: ['1 : 2', '2 : 3', '2 : 5', '1 : 1'],
    key: 'B',
    solution:
      'k x = m ω² (L₀ + x) ⇒ 12.5 x = 0.2 × 5² × (L₀ + x) = 5(L₀ + x).\n⇒ 7.5 x = 5 L₀ ⇒ x / L₀ = 5 / 7.5 = 2 / 3 (i.e., 2 : 3).',
  },
  {
    num: 34,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 30th July Evening Shift',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A mass of 0.5 kg is attached to one end of a massless spring whose natural length is 1 m and spring constant is 800 N/m. The other end of the spring is fixed while the mass moves in a circular path in a horizontal plane with an angular speed of 20 rad/s. The extension in the length of the spring will be :',
    options: ['1/10 m', '1/4 m', '1/3 m', '1/5 m'],
    key: 'C',
    solution:
      'k x = m ω² (L₀ + x) ⇒ 800 x = 0.5 × 20² × (1 + x) = 200 (1 + x).\n⇒ 600 x = 200 ⇒ x = 1/3 m.',
  },
  {
    num: 35,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 29th July Morning Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A smooth circular groove has a smooth vertical wall as shown in figure. A block of mass m moves against the wall with a speed v. Which of the following curve represents the correct relation between the normal reaction on the block by the wall (N) and speed of the block (v) ? (Refer to graphs A–D in diagram)',
    options: [
      'Graph (A): Upward opening parabola passing through origin (N ∝ v²)',
      'Graph (B): Straight line with positive slope passing through origin (N ∝ v)',
      'Graph (C): Horizontal line independent of speed (N = constant)',
      'Graph (D): Concave-down curve increasing with v (N ∝ √v)',
    ],
    key: 'A',
    solution:
      'The horizontal normal reaction N by the smooth vertical wall provides the centripetal force: N = m v² / R.\nSince m and R are constant, N ∝ v², which is a parabola opening upward about the N-axis passing through (0, 0). This corresponds to Graph (A).',
  },
  {
    num: 36,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th July Morning Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A person moved from A to B on a circular path as shown in figure. If the distance travelled by him is 60 m, then the magnitude of displacement would be : (Given cos 135° = −0.7)',
    options: ['42 m', '47 m', '19 m', '40 m'],
    key: 'B',
    solution:
      'θ = 135° = 3π/4 rad. Arc length s = R θ = 60 m ⇒ R = 240 / (3π) = 80 / π m.\nMagnitude of displacement = √(R² + R² − 2 R² cos 135°) = R √(2(1 + 0.7)) = R √3.4.\nWith π ≈ 3.14, d = (80 / 3.14) × 1.844 ≈ 47 m.',
  },
  {
    num: 37,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'One end of a massless spring of spring constant k and natural length l₀ is fixed while the other end is connected to a small object of mass m lying on a frictionless table. The spring remains horizontal on the table. If the object is made to rotate at an angular velocity ω about an axis passing through fixed end, then the elongation of the spring will be :',
    options: [
      '(k − mω²l₀) / (mω²)',
      '(mω²l₀) / (k + mω²)',
      '(mω²l₀) / (k − mω²)',
      '(k + mω²l₀) / (mω²)',
    ],
    key: 'C',
    solution:
      'For elongation x, k x = m ω² (l₀ + x) ⇒ (k − m ω²) x = m ω² l₀.\nHence x = (m ω² l₀) / (k − m ω²).',
  },
  {
    num: 38,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A stone tied to a string of length L is whirled in a vertical circle with the other end of the string at the centre. At a certain instant of time, the stone is at its lowest position and has a speed u. The magnitude of change in its velocity, as it reaches a position where the string is horizontal, is √(x(u² − gL)). The value of x is -',
    options: ['3', '2', '1', '5'],
    key: 'B',
    solution:
      'At the horizontal position, speed v satisfies: ½ m v² = ½ m u² − m g L ⇒ v² = u² − 2gL.\nSince velocity at bottom is horizontal (u î) and at the side position is vertical (v ĵ), they are perpendicular:\n|Δv| = √(u² + v²) = √(u² + u² − 2gL) = √(2(u² − gL)).\nComparing with √(x(u² − gL)) gives x = 2.',
  },
  {
    num: 39,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A ball is released from rest from point P of a smooth semi-spherical vessel as shown in figure. The ratio of the centripetal force and normal reaction on the ball at point Q is A while angular position of point Q is α with respect to point P. Which of the following graphs represent the correct relation between A and α when ball goes from Q to R? (Refer to graphs A–D in diagram)',
    options: [
      'Graph (A): Hyperbolic decay of A with α',
      'Graph (B): Concave-down increasing curve starting from 0',
      'Graph (C): Constant horizontal line (A = 2/3, independent of α)',
      'Graph (D): Concave-down decreasing curve dropping to 0',
    ],
    key: 'C',
    solution:
      'When the ball descends angle α below the horizontal rim P, vertical fall is h = R sin α.\nBy energy conservation: ½ m v² = m g R sin α ⇒ centripetal force F_c = m v² / R = 2 m g sin α.\nRadially inward: N − m g sin α = m v² / R ⇒ N = 3 m g sin α.\nThus A = F_c / N = (2 m g sin α) / (3 m g sin α) = 2/3, which is constant independent of α. This matches Graph (C).',
  },
  {
    num: 40,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A disc with a flat small bottom beaker placed on it at a distance R from its center is revolving about an axis passing through the center and perpendicular to its plane with an angular velocity ω. The coefficient of static friction between the bottom of the beaker and the surface of the disc is μ. The beaker will revolve with the disc if :',
    options: ['R ≤ μg / (2ω²)', 'R ≤ μg / ω²', 'R ≥ μg / (2ω²)', 'R ≥ μg / ω²'],
    key: 'B',
    solution:
      'Required centripetal force m ω² R must not exceed maximum static friction μ m g:\nm ω² R ≤ μ m g ⇒ R ≤ μg / ω².',
  },
  {
    num: 41,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'For a particle in uniform circular motion, the acceleration a⃗ at any point P(R, θ) on the circular path of radius R is (when θ is measured from the positive x-axis and v is uniform speed) :',
    options: [
      '−(v²/R) sin θ î + (v²/R) cos θ ĵ',
      '−(v²/R) cos θ î + (v²/R) sin θ ĵ',
      '−(v²/R) cos θ î − (v²/R) sin θ ĵ',
      '−(v²/R) î + (v²/R) ĵ',
    ],
    key: 'C',
    solution:
      'In uniform circular motion, acceleration has magnitude v²/R and points radially inward along −r̂ = −(cos θ î + sin θ ĵ).\nHence a⃗ = −(v²/R) cos θ î − (v²/R) sin θ ĵ.',
  },
  {
    num: 42,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 24th June Evening Shift',
    topic: 'Vertical Circular Motion',
    question:
      'A stone of mass m, tied to a string is being whirled in a vertical circle with a uniform speed. The tension in the string is',
    options: [
      'the same throughout the motion.',
      'minimum at the highest position of the circular path.',
      'minimum at the lowest position of the circular path.',
      'minimum when the rope is in the horizontal position.',
    ],
    key: 'B',
    solution:
      'At angular position θ measured from the lowest point, T − mg cos θ = mv²/L ⇒ T = mv²/L + mg cos θ.\nWith uniform speed v, T is minimum when cos θ = −1 (at θ = 180°, the highest position): T_min = mv²/L − mg.',
  },
  {
    num: 43,
    type: 'mcq',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 24th June Morning Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A boy ties a stone of mass 100 g to the end of a 2 m long string and whirls it around in a horizontal plane. The string can withstand the maximum tension of 80 N. If the maximum speed with which the stone can revolve is K/π rev./min. The value of K is :\n(Assume the string is massless and unstretchable)',
    options: ['400', '300', '600', '800'],
    key: 'C',
    solution:
      'T_max = m ω_max² L ⇒ 80 = 0.1 × ω_max² × 2 = 0.2 ω_max² ⇒ ω_max² = 400 ⇒ ω_max = 20 rad/s.\nIn rev/min: n = (ω_max / 2π) × 60 = (20 / 2π) × 60 = 600 / π rev/min.\nThus K = 600.',
  },
  {
    num: 44,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 27th August Morning Shift',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A huge circular arc of length 4.4 ly subtends an angle of 4″ (4 seconds of arc) at the centre of the circle. How long it would take for a body to complete 4 revolutions if its speed is 8 AU per second?\nGiven : 1 ly = 9.46 × 10¹⁵ m, 1 AU = 1.5 × 10¹¹ m',
    options: ['4.1 × 10⁸ s', '4.5 × 10¹⁰ s', '3.5 × 10⁶ s', '7.2 × 10⁸ s'],
    key: 'B',
    solution:
      'θ = 4″ = (4 / 3600) × (π / 180) rad = π / 162000 rad.\nArc length s = 4.4 ly = R θ ⇒ total circumference C = 2π R = 2π (s / θ) = 2 × 162000 × 4.4 ly.\nFor 4 revolutions: distance D = 4 C = 8 × 162000 × 4.4 × 9.46 × 10¹⁵ m.\nSpeed v = 8 AU/s = 8 × 1.5 × 10¹¹ m/s = 1.2 × 10¹² m/s.\nTime t = D / v = (8 × 162000 × 4.4 × 9.46 × 10¹⁵) / (1.2 × 10¹²) ≈ 4.5 × 10¹⁰ s.',
  },
  {
    num: 45,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A particle of mass m is suspended from a ceiling through a string of length L. The particle moves in a horizontal circle of radius r such that r = L / √2. The speed of particle will be :',
    options: ['√(rg)', '√(2rg)', '2√(rg)', '√(rg / 2)'],
    key: 'A',
    solution:
      'In this conical pendulum, sin θ = r / L = 1 / √2 ⇒ θ = 45°.\nSince T sin θ = m v² / r and T cos θ = m g ⇒ v = √(r g tan θ) = √(r g tan 45°) = √(rg).',
  },
  {
    num: 46,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      "The normal reaction 'N' for a vehicle of 800 kg mass, negotiating a turn on a 30° banked road at maximum possible speed without skidding is ____________ × 10³ kg m/s². [Given cos 30° = 0.87, μ_s = 0.2]",
    options: ['12.4', '7.2', '6.96', '10.2'],
    key: 'D',
    solution:
      'At maximum possible speed, static friction f_s = μ_s N acts down the incline.\nVertical equilibrium: N cos 30° − μ_s N sin 30° = mg.\n⇒ N (0.87 − 0.2 × 0.5) = 800 × 9.8 ⇒ 0.77 N = 7840 ⇒ N ≈ 10182 N ≈ 10.2 × 10³ kg·m/s².',
  },
  {
    num: 47,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 18th March Evening Shift',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      "A particle of mass m moves in a circular orbit under the central potential field, U(r) = −C/r, where C is a positive constant. The correct radius − velocity graph of the particle's motion is : (Refer to graphs A–D in diagram)",
    options: [
      'Graph (A): Straight line through origin (r ∝ v)',
      'Graph (B): Decreasing hyperbolic curve (r ∝ 1/v²)',
      'Graph (C): Upward opening parabola (r ∝ v²)',
      'Graph (D): Concave-down decreasing curve',
    ],
    key: 'B',
    solution:
      'Force magnitude F = |−dU/dr| = C / r² acts radially inward.\nFor circular orbit: m v² / r = C / r² ⇒ r = C / (m v²).\nThus r is inversely proportional to v², giving the asymptotic hyperbola-like decay in Graph (B).',
  },
  {
    num: 48,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Morning Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A modern grand-prix racing car of mass m is travelling on a flat track in a circular arc of radius R with a speed v. If the coefficient of static friction between the tyres and the track is μ_s, then the magnitude of negative lift F_L acting downwards on the car is : (Assume forces on the four tyres are identical and g = acceleration due to gravity)',
    options: [
      'm (g − v²/(μ_s R))',
      '−m (g + v²/(μ_s R))',
      'm (v²/(μ_s R) − g)',
      'm (v²/(μ_s R) + g)',
    ],
    key: 'C',
    solution:
      'Total normal reaction N = m g + F_L.\nTo negotiate the turn without skidding: μ_s N = m v² / R ⇒ μ_s (m g + F_L) = m v² / R.\nSolving for F_L gives F_L = m (v² / (μ_s R) − g).',
  },
  {
    num: 49,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 16th March Evening Shift',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'Statement I : A cyclist is moving on an unbanked road with a speed of 7 kmh⁻¹ and takes a sharp circular turn along a path of radius of 2 m without reducing the speed. The static friction coefficient is 0.2. The cyclist will not slip and pass the curve. (g = 9.8 m/s²)\n\nStatement II : If the road is banked at an angle of 45°, cyclist can cross the curve of 2 m radius with the speed of 18.5 kmh⁻¹ without slipping.\n\nIn the light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Statement I is incorrect and statement II is correct',
      'Both statement I and statement II are true',
      'Statement I is correct and statement II is incorrect',
      'Both statement I and statement II are false',
    ],
    key: 'B',
    solution:
      'Statement I: Max safe speed on flat road v_max = √(μ R g) = √(0.2 × 2 × 9.8) = √3.92 = 1.98 m/s ≈ 7.13 km/h.\nSince cyclist speed 7 km/h < 7.13 km/h, Statement I is true.\nStatement II: Ideal banking speed at 45° is v₀ = √(R g tan 45°) = √(2 × 9.8 × 1) = √19.6 ≈ 4.427 m/s ≈ 15.94 km/h, and with μ = 0.2 on banked road v_max = √[2×9.8×(1+0.2)/(1−0.2)] = √29.4 ≈ 5.42 m/s = 19.5 km/h.\nSince 18.5 km/h < 19.5 km/h, cyclist passes without slipping. Thus both Statement I and Statement II are true.',
  },
  {
    num: 50,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 16th March Morning Shift',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A block of 200 g mass moves with a uniform speed in a horizontal circular groove, with vertical side walls of radius 20 cm. If the block takes 40 s to complete one round, the normal force by the side walls of the groove is :',
    options: ['9.859 × 10⁻² N', '0.0314 N', '9.859 × 10⁻⁴ N', '6.28 × 10⁻³ N'],
    key: 'C',
    solution:
      'm = 0.2 kg, R = 0.2 m, T = 40 s.\nω = 2π / 40 = π / 20 rad/s.\nNormal force N = m ω² R = 0.2 × (π² / 400) × 0.2 = 10⁻⁴ π² ≈ 9.859 × 10⁻⁴ N.',
  },
  {
    num: 51,
    type: 'mcq',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A particle is moving with uniform speed along the circumference of a circle of radius R under the action of a central fictitious force F which is inversely proportional to R³. Its time period of revolution will be given by :',
    options: ['T ∝ R^(4/3)', 'T ∝ R^(5/2)', 'T ∝ R^(3/2)', 'T ∝ R²'],
    key: 'D',
    solution:
      'F = k / R³ provides centripetal force m ω² R ⇒ m (2π / T)² R = k / R³.\n⇒ T² ∝ R⁴ ⇒ T ∝ R².',
  },
  {
    num: 52,
    type: 'mcq',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 6th September Morning Slot',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      "A clock has a continuously moving second's hand of 0.1 m length. The average acceleration of the tip of the hand (in units of ms⁻²) is of the order of :",
    options: ['10⁻³', '10⁻¹', '10⁻²', '10⁻⁴'],
    key: 'A',
    solution:
      'Speed of tip v = (2π R) / T = (2π × 0.1) / 60 ≈ 0.0105 m/s.\nNote: for Δt = 30 s (half cycle), |Δv| = 2v ⇒ |a_avg| = 2v / 30 = 2(0.0105)/30 ≈ 0.7 × 10⁻³ m/s² (or over quarter cycle ≈ 10⁻³ m/s²). Order of magnitude is 10⁻³.',
  },
  {
    num: 53,
    type: 'mcq',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 2nd September Morning Slot',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A bead of mass m stays at point P(a, b) on a wire bent in the shape of a parabola y = 4Cx² and rotating with angular speed ω (see figure). The value of ω is (neglect friction) :',
    options: ['2√(2gC)', '2√(gC)', '√(2gC / ab)', '√(2g / C)'],
    key: 'A',
    solution:
      'At point P(a, b), slope tan θ = dy/dx = 8 C x = 8 C a.\nEquilibrium of the bead in rotating frame:\nN cos θ = m g and N sin θ = m ω² a.\nDividing gives ω² a = g tan θ = g (8 C a) ⇒ ω² = 8 g C ⇒ ω = 2√(2gC).',
  },
  {
    num: 54,
    type: 'mcq',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 9th January Evening Slot',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A spring mass system (mass m, spring constant k and natural length l) rests in equilibrium on a horizontal disc. The free end of the spring is fixed at the centre of the disc. If the disc together with spring mass system, rotates about its axis with an angular velocity ω, (k ≫ mω²) the relative change in the length of the spring is best given by the option :',
    options: ['mω² / (3k)', 'mω² / k', '2mω² / k', '√((2/3)(mω²/k))'],
    key: 'B',
    solution:
      'k Δl = m ω² (l + Δl) ⇒ Δl / l = m ω² / (k − m ω²).\nSince k ≫ m ω², Δl / l ≈ m ω² / k.',
  },
  {
    num: 55,
    type: 'mcq',
    year: '2020',
    shift: 'JEE Main 2020 (Online) 8th January Morning Slot',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A particle of mass m is fixed to one end of a light spring having force constant k and unstretched length ℓ. The other end is fixed. The system is given an angular speed ω about the fixed end of the spring such that it rotates in a circle in gravity free space. Then the stretch in the spring is :',
    options: ['mlω² / (k − mω²)', 'mlω² / (k − mω)', 'mlω² / (k + mω²)', 'mlω² / (k + mω)'],
    key: 'A',
    solution:
      'Spring force k x balances centrifugal force m ω² (ℓ + x):\nk x = m ω² ℓ + m ω² x ⇒ x (k − m ω²) = m ℓ ω² ⇒ x = mlω² / (k − mω²).',
  },
  {
    num: 56,
    type: 'mcq',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 12th April Evening Slot',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      'A smooth wire of length 2πr is bent into a circle and kept in a vertical plane. A bead can slide smoothly on the wire. When the circle is rotating with angular speed ω about the vertical diameter AB, as shown in figure, the bead is at rest with respect to the circular ring at position P as shown. Then the value of ω² is equal to -',
    options: ['(√3 g) / (2r)', '2g / (r√3)', '(g√3) / r', '2g / r'],
    key: 'B',
    solution:
      'From the figure, horizontal radius of bead circle at P is r/2, so sin θ = (r/2)/r = 1/2 ⇒ θ = 30° from lower vertical OB.\nEquilibrium equations: N cos θ = mg and N sin θ = m ω² (r sin θ).\n⇒ N = m ω² r ⇒ (m ω² r) cos 30° = mg ⇒ ω² = g / (r cos 30°) = 2g / (r√3).',
  },
  {
    num: 57,
    type: 'mcq',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A particle is moving along a circular path with a constant speed of 10 ms⁻¹. What is the magnitude of the change in velocity of the particle, when it moves through an angle of 60° around the centre of the circle?',
    options: ['zero', '10 m/s', '10√2 m/s', '10√3 m/s'],
    key: 'B',
    solution:
      'Magnitude of change in velocity when rotating by angle θ at constant speed v is:\n|Δv| = 2 v sin(θ/2) = 2 × 10 × sin 30° = 20 × 0.5 = 10 m/s.',
  },
  {
    num: 58,
    type: 'mcq',
    year: '2019',
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'A body is projected at t = 0 with a velocity 10 ms⁻¹ at an angle of 60° with the horizontal. The radius of curvature of its trajectory at t = 1 s is R. Neglecting air resistance and taking acceleration due to gravity g = 10 ms⁻², the value of R is :',
    options: ['2.8 m', '5.1 m', '2.5 m', '10.3 m'],
    key: 'A',
    solution:
      'v_x = 10 cos 60° = 5 m/s (constant).\nv_y(1 s) = 10 sin 60° − 10(1) = 5√3 − 10 ≈ −1.34 m/s.\nSpeed at t = 1 s: v = √(5² + (−1.34)²) = √26.8 m/s.\nNormal acceleration a_n = g cos α = g (v_x / v).\nRadius of curvature R = v² / a_n = v³ / (g v_x) = (26.8)^(3/2) / (10 × 5) ≈ 138.7 / 50 ≈ 2.77 m ≈ 2.8 m.',
  },
  {
    num: 59,
    type: 'mcq',
    year: '2018',
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'A disc rotates about its axis of symmetry in a horizontal plane at a steady rate of 3.5 revolutions per second. A coin placed at a distance of 1.25 cm from the axis of rotation remains at rest on the disc. The coefficient of friction between the coin and the disc is : (g = 10 m/s²)',
    options: ['0.5', '0.3', '0.7', '0.6'],
    key: 'D',
    solution:
      'ω = 2π f = 2π × 3.5 = 7π rad/s.\nLimiting condition: μ m g = m ω² r ⇒ μ = ω² r / g = (49 π² × 0.0125) / 10 ≈ (49 × 9.87 × 0.0125) / 10 ≈ 0.604 ≈ 0.6.',
  },
  {
    num: 60,
    type: 'mcq',
    year: '2017',
    shift: 'JEE Main 2017 (Online) 9th April Morning Slot',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'A conical pendulum of length l makes an angle θ = 45° w.r.t. Z-axis and moves in a circle in the XY plane. The radius of the circle is 0.4 m and its center is vertically below O. The speed of the pendulum, in its circular path, will be: (Take g = 10 ms⁻²)',
    options: ['0.4 m/s', '4 m/s', '0.2 m/s', '2 m/s'],
    key: 'D',
    solution:
      'For a conical pendulum: tan θ = v² / (r g) ⇒ v = √(r g tan θ).\nGiven θ = 45°, r = 0.4 m, g = 10 m/s²:\nv = √(0.4 × 10 × tan 45°) = √4 = 2 m/s.',
  },
  {
    num: 61,
    type: 'mcq',
    year: '2016',
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    topic: 'Vertical Circular Motion',
    question:
      'Concrete mixture is made by mixing cement, stone and sand in a rotating cylindrical drum. If the drum rotates too fast, the ingredients remain stuck to the wall of the drum and proper mixing of ingredients does not take place. The maximum rotational speed of the drum in revolutions per minute(rpm) to ensure proper mixing is close to :\n(Take the radius of the drum to be 1.25 m and its axle to be horizontal) :',
    options: ['0.4', '1.3', '8.0', '27.0'],
    key: 'D',
    solution:
      'For ingredients to fall near the highest point (proper mixing), ω ≤ ω_c = √(g / R) = √(9.8 / 1.25) = √7.84 = 2.8 rad/s.\nIn rpm: N_max = (ω_c × 60) / (2π) = (2.8 × 60) / (2 × 3.1416) ≈ 26.74 ≈ 27.0 rpm.',
  },
  {
    num: 62,
    type: 'mcq',
    year: '2015',
    shift: 'JEE Main 2015 (Online) 10th April Morning Slot',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'If a body moving in a circular path maintains constant speed of 10 ms⁻¹, then which of the following correctly describes relation between acceleration and radius ? (Refer to graphs A–D in diagram)',
    options: [
      'Graph (A): Constant horizontal line (a independent of r)',
      'Graph (B): Straight line through origin (a ∝ r)',
      'Graph (C): Rectangular hyperbola (a ∝ 1/r)',
      'Graph (D): Concave-down increasing curve',
    ],
    key: 'C',
    solution:
      'At constant speed v = 10 m/s, centripetal acceleration a = v² / r = 100 / r.\nSince a ∝ 1/r, the a–r graph is a decreasing rectangular hyperbola (Graph C).',
  },
  {
    num: 63,
    type: 'mcq',
    year: '2014',
    shift: 'JEE Main 2014 (Online) 19th April Morning Slot',
    topic: 'Vertical Circular Motion',
    question:
      'A particle is released on a vertical smooth semicircular track from point X so that OX makes angle θ from the vertical (see figure). The normal reaction of the track on the particle vanishes at point Y where OY makes angle φ with the horizontal. Then :',
    options: [
      'sin φ = cos θ',
      'sin φ = (1/2) cos θ',
      'sin φ = (2/3) cos θ',
      'sin φ = (3/4) cos θ',
    ],
    key: 'C',
    solution:
      'Height at X is R cos θ and at Y is R sin φ.\nBy energy conservation: ½ m v² = mg R (cos θ − sin φ) ⇒ v² = 2 g R (cos θ − sin φ).\nWhen normal reaction vanishes at Y: mg sin φ = m v² / R ⇒ v² = g R sin φ.\nEquating both: g R sin φ = 2 g R (cos θ − sin φ) ⇒ 3 sin φ = 2 cos θ ⇒ sin φ = (2/3) cos θ.',
  },
  {
    num: 64,
    type: 'mcq',
    year: '2013',
    shift: 'JEE Main 2013 (Online) 23rd April Morning Slot',
    topic: 'Dynamics with Variable Radius, Springs & Central Forces',
    question:
      "A body of mass 'm' is tied to one end of a spring and whirled round in a horizontal plane with a constant angular velocity. The elongation in the spring is 1 cm. If the angular velocity is doubled, the elongation in the spring is 5 cm. The original length of the spring is :",
    options: ['15 cm', '12 cm', '16 cm', '10 cm'],
    key: 'A',
    solution:
      'In first case: k(1) = m ω² (L₀ + 1).\nIn second case: k(5) = m (2ω)² (L₀ + 5) = 4 m ω² (L₀ + 5).\nDividing the two equations: 5 / 1 = 4(L₀ + 5) / (L₀ + 1).\n⇒ 5 L₀ + 5 = 4 L₀ + 20 ⇒ L₀ = 15 cm.',
  },
  {
    num: 65,
    type: 'mcq',
    year: '2012',
    shift: 'AIEEE 2012',
    topic: 'Centripetal Force, Horizontal Circle & Conical Pendulum',
    question:
      'Two cars of masses m₁ and m₂ are moving in circles of radii r₁ and r₂, respectively. Their speeds are such that they make complete circles in the same time t. The ratio of their centripetal acceleration is',
    options: ['m₁r₁ : m₂r₂', 'm₁ : m₂', 'r₁ : r₂', '1 : 1'],
    key: 'C',
    solution:
      'Since time period t is the same for both cars, their angular velocity ω = 2π / t is identical.\nCentripetal acceleration a_c = ω² r ⇒ a₁ / a₂ = (ω² r₁) / (ω² r₂) = r₁ : r₂.',
  },
  {
    num: 66,
    type: 'mcq',
    year: '2010',
    shift: 'AIEEE 2010',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'For a particle in uniform circular motion the acceleration a⃗ at a point P(R, θ) on the circle of radius R is (here θ is measured from the x-axis)',
    options: [
      '−(v²/R) cos θ î + (v²/R) sin θ ĵ',
      '−(v²/R) sin θ î + (v²/R) cos θ ĵ',
      '−(v²/R) cos θ î − (v²/R) sin θ ĵ',
      '(v²/R) î + (v²/R) ĵ',
    ],
    key: 'C',
    solution:
      'Centripetal acceleration always points toward the center of the circle along −r̂ = −cos θ î − sin θ ĵ.\nThus a⃗ = −(v²/R) cos θ î − (v²/R) sin θ ĵ.',
  },
  {
    num: 67,
    type: 'mcq',
    year: '2010',
    shift: 'AIEEE 2010',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      "A point P moves in counter-clockwise direction on a circular path as shown in the figure. The movement of P is such that it sweeps out a length s = t³ + 5, where s is in metres and t is in seconds. The radius of the path is 20 m. The acceleration of 'P' when t = 2 s is nearly.",
    options: ['13 m/s²', '12 m/s²', '7.2 m/s²', '14 m/s²'],
    key: 'D',
    solution:
      's = t³ + 5.\nSpeed v = ds/dt = 3 t² ⇒ at t = 2 s, v = 3(4) = 12 m/s.\nTangential acceleration a_t = dv/dt = 6 t ⇒ at t = 2 s, a_t = 12 m/s².\nCentripetal acceleration a_c = v² / R = 12² / 20 = 144 / 20 = 7.2 m/s².\nTotal acceleration a = √(a_t² + a_c²) = √(12² + 7.2²) = √195.84 ≈ 13.99 ≈ 14 m/s².',
  },
  {
    num: 68,
    type: 'mcq',
    year: '2004',
    shift: 'AIEEE 2004',
    topic: 'Uniform & Non-Uniform Circular Kinematics',
    question:
      'Which of the following statements is FALSE for a particle moving in a circle with a constant angular speed?',
    options: [
      'The velocity vector is tangent to the circle.',
      'The acceleration vector is tangent to the circle.',
      'The acceleration vector points to the centre of the circle.',
      'The velocity and acceleration vectors are perpendicular to each other.',
    ],
    key: 'B',
    solution:
      'With constant angular speed, tangential acceleration a_t = 0, and net acceleration is purely centripetal (pointing toward the center of the circle). Hence statement (B) is FALSE.',
  },
  {
    num: 69,
    type: 'mcq',
    year: '2002',
    shift: 'AIEEE 2002',
    topic: 'Friction on Circular Paths & Banking of Roads',
    question:
      'The maximum velocity (in ms⁻¹) with which a car driver must traverse a flat curve of radius 150 m and coefficient of friction 0.6 to avoid skidding is',
    options: ['60', '30', '15', '25'],
    key: 'B',
    solution:
      'v_max = √(μ R g) = √(0.6 × 150 × 10) = √900 = 30 m/s.',
  },
];
