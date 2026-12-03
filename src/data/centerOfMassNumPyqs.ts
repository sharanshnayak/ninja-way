import {
  COM_TOPIC_1,
  COM_TOPIC_2,
  COM_TOPIC_3,
  COM_TOPIC_4,
  COM_TOPIC_5,
  RawComNumerical,
} from './centerOfMassMcqPyqs';

const T1 = COM_TOPIC_1;
const T2 = COM_TOPIC_2;
const T3 = COM_TOPIC_3;
const T4 = COM_TOPIC_4;
const T5 = COM_TOPIC_5;

export const RAW_COM_NUM_PYQS: RawComNumerical[] = [
  {
    num: 117,
    topic: T1,
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'numerical',
    question:
      'A uniform thin metal plate of mass 10 kg with dimensions is shown. The ratio of x and y coordinates of center of mass of plate is n/9. The value of n is ________.',
    key: '15',
    solution:
      'Treat the plate as a 3×2 full rectangle (area 6, CM at (1.5, 1.0)) minus a 1×1 cutout [1, 2]×[1, 2] (area 1, CM at (1.5, 1.5)).\nRemaining area = 5.\nx_cm = 1.5 = 3/2.\ny_cm = (6×1.0 − 1×1.5)/5 = 4.5/5 = 9/10.\nRatio x_cm / y_cm = (3/2) / (9/10) = 15/9 ⟹ n = 15.',
  },
  {
    num: 118,
    topic: T1,
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'In a system two particles of masses m₁ = 3 kg and m₂ = 2 kg are placed at certain distance from each other. The particle of mass m₁ is moved towards the center of mass of the system through a distance 2 cm. In order to keep the center of mass of the system at the original position, the particle of mass m₂ should move towards the center of mass by the distance _________ cm.',
    key: '3',
    solution:
      'For unchanged centre of mass: m₁ Δr₁ = m₂ Δr₂ ⟹ 3 × 2 = 2 × d₂ ⟹ d₂ = 3 cm.',
  },
  {
    num: 119,
    topic: T1,
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'numerical',
    question:
      'Three identical spheres each of mass 2M are placed at the corners of a right angled triangle with mutually perpendicular sides equal to 4 m each. Taking point of intersection of these two sides as origin, the magnitude of position vector of the centre of mass of the system is (4√2)/x, where the value of x is ___________ .',
    key: '3',
    solution:
      'Coordinates of the three identical masses: (0, 0), (4, 0), (0, 4).\nx_cm = (0 + 4 + 0)/3 = 4/3 m, y_cm = (0 + 0 + 4)/3 = 4/3 m.\n|r⃗_cm| = √[(4/3)² + (4/3)²] = (4√2)/3 m ⟹ x = 3.',
  },
  {
    num: 120,
    topic: T2,
    year: '2023',
    shift: '8 Apr · Shift 1',
    type: 'numerical',
    question:
      'The momentum of a body is increased by 50%. The percentage increase in the kinetic energy of the body is ___________ %.',
    key: '125',
    solution:
      'K = p² / (2m). Since p′ = 1.5 p, K′ = (1.5)² K = 2.25 K.\nPercentage increase = (2.25 − 1) × 100 = 125%.',
  },
  {
    num: 121,
    topic: T5,
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'numerical',
    question:
      'A ball is dropped from a height of 20 m. If the coefficient of restitution for the collision between ball and floor is 0.5, after hitting the floor, the ball rebounds to a height of ________ m.',
    key: '5',
    solution:
      'Rebound height h′ = e² h = (0.5)² × 20 = 0.25 × 20 = 5 m.',
  },
  {
    num: 122,
    topic: T4,
    year: '2023',
    shift: '25 Jan · Shift 2',
    type: 'numerical',
    question:
      'A body of mass 1 kg collides head on elastically with a stationary body of mass 3 kg. After collision, the smaller body reverses its direction of motion and moves with a speed of 2 m/s. The initial speed of the smaller body before collision is ___________ ms⁻¹.',
    key: '4',
    solution:
      'Using 1D elastic formula v₁ = [(m₁ − m₂)/(m₁ + m₂)] u:\n−2 = [(1 − 3)/(1 + 3)] u = −(2/4) u ⟹ u = 4 m/s.',
  },
  {
    num: 123,
    topic: T3,
    year: '2022',
    shift: '30 Jul · Shift 2',
    type: 'numerical',
    question:
      'A body moving horizontally on a smooth surface with a speed of 20 ms⁻¹ splits into two parts and continue to move in the same direction. The masses of two parts are in the ratio of 1 : 2. The smaller part moves with a speed of 30 ms⁻¹. The fractional change in the kinetic energy is given by 1/x. The value of x is _______',
    key: '8',
    solution:
      'Let masses be m and 2m (total 3m). Momentum conservation: 3m(20) = m(30) + 2m(v₂) ⟹ v₂ = 15 m/s.\nK_i = ½(3m)(20²) = 600m.\nK_f = ½m(30²) + ½(2m)(15²) = 450m + 225m = 675m.\nΔK / K_i = 75/600 = 1/8 ⟹ x = 8.',
  },
  {
    num: 124,
    topic: T1,
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'numerical',
    question:
      'The distance of centre of mass from end A of a one dimensional rod (AB) having mass density ρ = ρ₀(1 − x²/L²) kg/m and length L (in meter) is 3L/α m. The value of α is ___________. (where x is the distance from end A)',
    key: '8',
    solution:
      'M = ∫₀ᴸ ρ₀(1 − x²/L²) dx = ρ₀ [L − L/3] = (2/3) ρ₀ L.\n∫₀ᴸ x ρ₀(1 − x²/L²) dx = ρ₀ [L²/2 − L²/4] = ρ₀ L² / 4.\nx_cm = (ρ₀ L²/4) / [(2/3) ρ₀ L] = 3L / 8 ⟹ α = 8.',
  },
  {
    num: 125,
    topic: T1,
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'Three identical spheres each of mass M are placed at the corners of a right angled triangle with mutually perpendicular sides equal to 3 m each. Taking point of intersection of mutually perpendicular sides as origin, the magnitude of position vector of centre of mass of the system will be √x m. The value of x is ____________.',
    key: '2',
    solution:
      'Coordinates: (0, 0), (3, 0), (0, 3).\nx_cm = (0 + 3 + 0)/3 = 1 m, y_cm = (0 + 0 + 3)/3 = 1 m.\n|r⃗_cm| = √(1² + 1²) = √2 m ⟹ x = 2.',
  },
  {
    num: 126,
    topic: T5,
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'numerical',
    question:
      'A man of 60 kg is running on the road and suddenly jumps into a stationary trolly car of mass 120 kg. Then, the trolly car starts moving with velocity 2 ms⁻¹. The velocity of the running man was ___________ ms⁻¹, when he jumps into the car.',
    key: '6',
    solution:
      'By conservation of linear momentum: 60 v = (60 + 120) × 2 = 360 ⟹ v = 6 m/s.',
  },
  {
    num: 127,
    topic: T2,
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'numerical',
    question:
      'A batsman hits back a ball of mass 0.4 kg straight in the direction of the bowler without changing its initial speed of 15 ms⁻¹. The impulse imparted to the ball is ___________ Ns.',
    key: '12',
    solution:
      'Impulse magnitude = m |v − (−v)| = 2 m v = 2 × 0.4 × 15 = 12 N·s.',
  },
  {
    num: 128,
    topic: T3,
    year: '2021',
    shift: '31 Aug · Shift 1',
    type: 'numerical',
    question:
      'A block moving horizontally on a smooth surface with a speed of 40 ms⁻¹ splits into two equal parts. If one of the parts moves at 60 ms⁻¹ in the same direction, then the fractional change in the kinetic energy will be x : 4 where x = ___________.',
    key: '1',
    solution:
      'Let each half have mass m (total 2m). Momentum: 2m(40) = m(60) + m(v₂) ⟹ v₂ = 20 m/s.\nK_i = ½(2m)(40²) = 1600m; K_f = ½m(60² + 20²) = 2000m.\nΔK / K_i = 400 / 1600 = 1 / 4 ⟹ x = 1.',
  },
  {
    num: 129,
    topic: T4,
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'numerical',
    question:
      'A bullet of 10 g, moving with velocity v, collides head-on with the stationary bob of a pendulum and recoils with velocity 100 m/s. The length of the pendulum is 0.5 m and mass of the bob is 1 kg. The minimum value of v = ____________ m/s so that the pendulum describes a circle. (Assume the string to be inextensible and g = 10 m/s²)',
    key: '400',
    solution:
      'Minimum velocity of bob to complete vertical circle: V = √(5gl) = √(5 × 10 × 0.5) = 5 m/s.\nMomentum conservation (bullet recoils backward at 100 m/s):\n0.01 v = −0.01(100) + 1(5) = 4 ⟹ v = 400 m/s.',
  },
  {
    num: 130,
    topic: T4,
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'numerical',
    question:
      'A body of mass 2 kg moving with a speed of 4 m/s makes an elastic collision with another body at rest and continues to move in the original direction but with one fourth of its initial speed. The speed of the two body centre of mass is x/10 m/s. Then the value of x is ___________.',
    key: '25',
    solution:
      'v₁ = [(m₁ − m₂)/(m₁ + m₂)] u₁ ⟹ 1/4 = (2 − m₂)/(2 + m₂) ⟹ 2 + m₂ = 8 − 4m₂ ⟹ m₂ = 1.2 kg.\nv_cm = (m₁ u₁) / (m₁ + m₂) = (2 × 4) / (2 + 1.2) = 8 / 3.2 = 2.5 m/s = 25/10 m/s ⟹ x = 25.',
  },
  {
    num: 131,
    topic: T1,
    year: '2021',
    shift: '22 Jul · Shift 2',
    type: 'numerical',
    question:
      "The position of the centre of mass of a uniform semi-circular wire of radius 'R' placed in x-y plane with its centre at the origin and the line joining its ends as x-axis is given by (0, xR/π). Then, the value of | x | is ______________.",
    key: '2',
    solution:
      'For a uniform semi-circular wire of radius R, the centre of mass lies on the axis of symmetry at y_cm = 2R/π. Hence |x| = 2.',
  },
  {
    num: 132,
    topic: T2,
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'numerical',
    question:
      'The projectile motion of a particle of mass 5 g is shown in the figure.\nThe initial velocity of the particle is 5√2 ms⁻¹ and the air resistance is assumed to be negligible. The magnitude of the change in momentum between the points A and B is x × 10⁻² kgms⁻¹. The value of x, to the nearest integer, is __________.',
    key: '5',
    solution:
      'Horizontal momentum does not change; vertical momentum reverses from +m u sin 45° to −m u sin 45°.\n|Δp| = 2 m u sin 45° = 2 × (0.005) × (5√2) × (1/√2) = 0.05 = 5 × 10⁻² kg·m/s ⟹ x = 5.',
  },
  {
    num: 133,
    topic: T2,
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'numerical',
    question:
      'A ball of mass 10 kg moving with a velocity 10√3 m/s along the x-axis, hits another ball of mass 20 kg which is at rest. After the collision, first ball comes to rest while the second ball disintegrates into two equal pieces. One piece starts moving along y-axis with a speed of 10 m/s. The second piece starts moving at an angle of 30° with respect to the x-axis. The velocity of the ball moving at 30° with x-axis is x m/s. The configuration of pieces after collision is shown in the figure below. The value of x to the nearest integer is ____________.',
    key: '20',
    solution:
      'Both pieces have mass 10 kg each.\nConservation of momentum along y-axis: 0 = 10(10) − 10 v₂ sin 30° ⟹ v₂ = 10 / 0.5 = 20 m/s.\n(x-axis check: 10(10√3) = 10(20 cos 30°) = 100√3, consistent.)',
  },
  {
    num: 134,
    topic: T1,
    year: '2021',
    shift: '17 Mar · Shift 2',
    type: 'numerical',
    question:
      'The disc of mass M with uniform surface mass density σ is shown in the figure. The centre of mass of the quarter disc (the shaded area) is at the position (x/3)(a/π), (x/3)(a/π) where x is _____________. (Round off to the Nearest Integer).\n[a is radius as shown in the figure]',
    key: '4',
    solution:
      'For a uniform quarter disc of radius a in the first quadrant:\nx_cm = y_cm = 4a / (3π) = (4/3)(a/π) ⟹ x = 4.',
  },
  {
    num: 135,
    topic: T2,
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'numerical',
    question:
      'A ball of mass 10 kg moving with a velocity 10√3 ms⁻¹ along X-axis, hits another ball of mass 20 kg which is at rest. After collision, the first ball comes to rest and the second one disintegrates into two equal pieces. One of the pieces starts moving along Y-axis at a speed of 10 m/s. The second piece starts moving at a speed of 20 m/s at an angle θ (degree) with respect to the X-axis.\nThe configuration of pieces after collision is shown in the figure.\nThe value of θ to the nearest integer is ____________.',
    key: '30',
    solution:
      'Each piece has mass 10 kg.\ny-momentum conservation: 10(10) − 10(20) sin θ = 0 ⟹ sin θ = 1/2 ⟹ θ = 30°.',
  },
  {
    num: 136,
    topic: T2,
    year: '2021',
    shift: '24 Feb · Shift 2',
    type: 'numerical',
    question:
      'Two solids A and B of mass 1 kg and 2 kg respectively are moving with equal linear momentum. The ratio of their kinetic energies (K.E.)_A : (K.E.)_B will be A/1, so the value of A will be ________.',
    key: '2',
    solution:
      'Since K = p² / (2m) and momenta are equal:\n(K.E.)_A / (K.E.)_B = m_B / m_A = 2 / 1 ⟹ A = 2.',
  },
  {
    num: 137,
    topic: T4,
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'numerical',
    question:
      'A ball with a speed of 9 m/s collides with another identical ball at rest. After the collision, the direction of each ball makes an angle of 30° with the original direction. The ratio of velocities of the balls after collision is x : y, where x is __________.',
    key: '1',
    solution:
      'Perpendicular momentum conservation: m v₁ sin 30° = m v₂ sin 30° ⟹ v₁ = v₂.\nHence v₁ : v₂ = 1 : 1 ⟹ x = 1.',
  },
  {
    num: 138,
    topic: T1,
    year: '2020',
    shift: '6 Sep · Shift 2',
    type: 'numerical',
    question:
      'The centre of mass of solid hemisphere of radius 8 cm is x from the centre of the flat surface. Then value of x is __________.',
    key: '3',
    solution:
      'For a solid uniform hemisphere of radius R, the centre of mass is at distance 3R/8 from the centre of the flat base:\nx = (3 × 8)/8 = 3 cm.',
  },
  {
    num: 139,
    topic: T5,
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'numerical',
    question:
      'Two bodies of the same mass are moving with the same speed, but in different directions in a plane. They have a completely inelastic collision and move together thereafter with a final speed which is half of their initial speed. The angle between the initial velocities of the two bodies (in degree) is ________.',
    key: '120',
    solution:
      'By vector momentum conservation: |p⃗₁ + p⃗₂| = 2m(v/2) = mv.\n√[(mv)² + (mv)² + 2(mv)² cos θ] = mv ⟹ 2 + 2 cos θ = 1 ⟹ cos θ = −1/2 ⟹ θ = 120°.',
  },
  {
    num: 140,
    topic: T1,
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'numerical',
    question:
      "A square shaped hole of side l = a/2 is carved out at a distance d = a/2 from the centre 'O' of a uniform circular disk of radius a. If the distance of the centre of mass of the remaining portion from O is −a/X, value of X (to the nearest integer) is :",
    key: '23',
    solution:
      'Area of disk A₁ = πa² (at x = 0). Area of square hole A₂ = (a/2)² = a²/4 (at x = a/2).\nx_cm = [0 − (a²/4)(a/2)] / [πa² − a²/4] = −(a/8) / (π − 0.25) ≈ −a / (8 × 2.8916) = −a / 23.13.\nHence X = 23 (to the nearest integer).',
  },
  {
    num: 141,
    topic: T4,
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'numerical',
    question:
      'A particle of mass m is moving along the x-axis with initial velocity uî. It collides elastically with a particle of mass 10 m at rest and then moves with half its initial kinetic energy (see figure). If sin θ₁ = √n sin θ₂ then value of n is ________.',
    key: '10',
    solution:
      'For mass m after collision: ½ m v₁² = ½ (½ m u²) ⟹ v₁ = u/√2.\nBy energy conservation for 10m: ½(10m)v₂² = ½ m u² − ¼ m u² = ¼ m u² ⟹ v₂ = u/(2√5).\ny-momentum conservation: m v₁ sin θ₁ = 10m v₂ sin θ₂.\n(u/√2) sin θ₁ = 10 [u/(2√5)] sin θ₂ = √5 u sin θ₂ ⟹ sin θ₁ = √10 sin θ₂ ⟹ n = 10.',
  },
  {
    num: 142,
    topic: T4,
    year: '2020',
    shift: '8 Jan · Shift 1',
    type: 'numerical',
    question:
      'A body A, of mass m = 0.1 kg has an initial velocity of 3î ms⁻¹. It collides elastically with another body, B of the same mass which has an initial velocity of 5ĵ ms⁻¹. After collision, A moves with a velocity v⃗ = 4(î + ĵ). The energy of B after collision is written as x/10. The value of x is ___________.',
    key: '1',
    solution:
      'Since collision is elastic with equal masses, total KE is conserved:\nK_initial = ½(0.1)(3² + 5²) = 0.05 × 34 = 1.7 J.\nK_A_final = ½(0.1)(4² + 4²) = 0.05 × 32 = 1.6 J.\nK_B_final = 1.7 − 1.6 = 0.1 J = 1/10 J ⟹ x = 1.\n(Momentum check: v⃗_B = (3î + 5ĵ) − (4î + 4ĵ) = −î + ĵ ⟹ K_B = ½(0.1)(1 + 1) = 0.1 J.)',
  },
];
