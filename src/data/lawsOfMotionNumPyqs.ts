import { RawLawsOfMotionQuestion } from './lawsOfMotionMcqPyqsPart1';

export const RAW_LOM_NUM_PYQS: RawLawsOfMotionQuestion[] = [
  {
    num: 141,
    type: 'numerical',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 6th April Evening Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'A block takes time t to slide down a plane inclined at 45° to the horizontal. If the surface is made smooth (frictionless), the block takes time t/2 to slide down the plane. The coefficient of friction between the block and the inclined plane is (α / 100). The value of α is ____.',
    options: ['', '', '', ''],
    key: '75',
    solution:
      'Time on rough incline is n = t / (t/2) = 2 times the smooth time.\nOn a 45° incline: μ = 1 − 1/n² = 1 − 1/4 = 3/4 = 0.75 = 75/100.\nHence α = 75.',
  },
  {
    num: 142,
    type: 'numerical',
    year: '2026',
    shift: 'JEE Main 2026 (Online) 24th January Morning Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'In the given figure the blocks A, B and C weigh 4 kg, 6 kg and 8 kg respectively. The co-efficient of sliding friction between any two surfaces is 0.5. The force F⃗ required to slide the block C with constant speed is ____ N. (Use g = 10 m/s²)',
    options: ['', '', '', ''],
    key: '190 or 210',
    solution:
      'Friction between B and C: f_BC = 0.5 × (4 + 6) × 10 = 50 N.\nFriction between C and ground: f_ground = 0.5 × (4 + 6 + 8) × 10 = 90 N.\nCase 1 (A moves along with B, no slip at A–B): Tension T = f_BC = 50 N, so F = T + f_BC + f_ground = 50 + 50 + 90 = 190 N.\nCase 2 (A held stationary / sliding relative to B): f_AB = 0.5 × 4 × 10 = 20 N, T = 50 + 20 = 70 N, so F = 70 + 50 + 90 = 210 N.\n(Official NTA key accepts 190 or 210).',
  },
  {
    num: 143,
    type: 'numerical',
    year: '2024',
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'Three blocks M₁, M₂, M₃ having masses 4 kg, 6 kg and 10 kg respectively are hanging from a smooth pulley using rope 1, 2 and 3 as shown in figure. The tension in the rope 1, T₁ when they are moving upward with acceleration of 2 ms⁻² is __________ N (if g = 10 m/s²).',
    options: ['', '', '', ''],
    key: '240',
    solution:
      'Rope 1 supports all three masses M₁ + M₂ + M₃ = 4 + 6 + 10 = 20 kg.\nMoving upward with acceleration a = 2 m/s²:\nT₁ = (M₁ + M₂ + M₃)(g + a) = 20 × (10 + 2) = 240 N.',
  },
  {
    num: 144,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'Two inclined planes are placed as shown in figure. A block is projected from the Point A of inclined plane AB along its surface with a velocity just sufficient to carry it to the top Point B at a height 10 m. After reaching the Point B the block slides down on inclined plane BC. Time it takes to reach to the point C from point A is t(√2 + 1) s. The value of t is ___________. (use g = 10 m/s²)',
    options: ['', '', '', ''],
    key: '2',
    solution:
      'On AB (45°, H = 10 m): s₁ = H / sin 45° = 10√2 m, a₁ = g sin 45° = 10/√2.\nt₁ = √(2s₁ / a₁) = √(20√2 × √2 / 10) = √4 = 2 s.\nOn BC (30°, H = 10 m): s₂ = H / sin 30° = 20 m, a₂ = g sin 30° = 5 m/s².\nt₂ = √(2s₂ / a₂) = √(40 / 5) = 2√2 s.\nTotal time T = t₁ + t₂ = 2 + 2√2 = 2(√2 + 1) s ⇒ t = 2.',
  },
  {
    num: 145,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th July Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'Four forces are acting at a point P in equilibrium as shown in figure. The ratio of force F₁ to F₂ is 1 : x where x = _____________.',
    options: ['', '', '', ''],
    key: '3',
    solution:
      'Balancing horizontal (x) forces:\nF₁ + 1 cos 45° = 2 cos 45° ⇒ F₁ = cos 45° = 1/√2 N.\nBalancing vertical (y) forces:\nF₂ = 2 sin 45° + 1 sin 45° = 3 sin 45° = 3/√2 N.\nRatio F₁ / F₂ = 1 / 3 ⇒ x = 3.',
  },
  {
    num: 146,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 28th June Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A hanging mass M is connected to a four times bigger mass by using a string-pulley arrangement, as shown in the figure. The bigger mass is placed on a horizontal ice-slab and being pulled by 2 Mg force. In this situation, tension in the string is (x/5) Mg for x = ______________. Neglect mass of the string and friction of the block (bigger mass) with ice slab. (Given g = acceleration due to gravity)',
    options: ['', '', '', ''],
    key: '6',
    solution:
      'Net driving force on (4M + M) system: 2Mg − Mg = Mg.\nAcceleration a = Mg / (4M + M) = g/5 (4M moves left, M rises up).\nFor hanging mass M: T − Mg = M a ⇒ T = M(g + g/5) = (6/5) Mg.\nThus x = 6.',
  },
  {
    num: 147,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A mass of 10 kg is suspended vertically by a rope of length 5 m from the roof. A force of 30 N is applied at the middle point of rope in horizontal direction. The angle made by upper half of the rope with vertical is θ = tan⁻¹(x × 10⁻¹). The value of x is ____________. (Given, g = 10 m/s²)',
    options: ['', '', '', ''],
    key: '3',
    solution:
      'At the midpoint: T cos θ = mg = 10 × 10 = 100 N and T sin θ = F = 30 N.\ntan θ = 30 / 100 = 0.3 = 3 × 10⁻¹ ⇒ x = 3.',
  },
  {
    num: 148,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 26th June Evening Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A system of 10 balls each of mass 2 kg are connected via massless and unstretchable string. The system is allowed to slip over the edge of a smooth table as shown in figure. Tension on the string between the 7ᵗʰ and 8ᵗʰ ball is __________ N when 6ᵗʰ ball just leaves the table.',
    options: ['', '', '', ''],
    key: '36',
    solution:
      'At this instant, 6 balls hang vertically and 4 balls remain on the smooth table.\nAcceleration of the 10-ball system: a = (6m g) / (10m) = 0.6 g = 6 m/s².\nThe string between the 7ᵗʰ and 8ᵗʰ ball pulls balls 8, 9, and 10 (3 balls, mass = 6 kg):\nT = (3 × 2) × 6 = 36 N.',
  },
  {
    num: 149,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A block of mass 200 g is kept stationary on a smooth inclined plane by applying a minimum horizontal force F = √x N as shown in figure.\nThe value of x = _____________.',
    options: ['', '', '', ''],
    key: '12',
    solution:
      'For equilibrium on a smooth 60° incline under horizontal force F:\nF cos 60° = mg sin 60° ⇒ F = mg tan 60° = 0.2 × 10 × √3 = 2√3 = √12 N.\nHence x = 12.',
  },
  {
    num: 150,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'A uniform chain of 6 m length is placed on a table such that a part of its length is hanging over the edge of the table. The system is at rest. The co-efficient of static friction between the chain and the surface of the table is 0.5, the maximum length of the chain hanging from the table is ___________ m.',
    options: ['', '', '', ''],
    key: '2',
    solution:
      'Maximum hanging length of uniform chain of total length L:\nl_max = (μ_s / (1 + μ_s)) L = (0.5 / 1.5) × 6 = (1/3) × 6 = 2 m.',
  },
  {
    num: 151,
    type: 'numerical',
    year: '2022',
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A force on an object of mass 100 g is (10î + 5ĵ) N. The position of that object at t = 2 s is (aî + bĵ) m after starting from rest. The value of a/b will be ___________.',
    options: ['', '', '', ''],
    key: '2',
    solution:
      'a⃗ = F⃗ / m = (10î + 5ĵ) / 0.1 = (100î + 50ĵ) m/s².\nSince direction of acceleration is constant from rest, a / b = a_x / a_y = 100 / 50 = 2.',
  },
  {
    num: 152,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 1st September Evening Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'When a body slides down from rest along a smooth inclined plane making an angle of 30° with the horizontal, it takes time T. When the same body slides down from the rest along a rough inclined plane making the same angle and through the same distance, it takes time αT, where α is a constant greater than 1. The co-efficient of friction between the body and the rough plane is (1/√x)((α² − 1)/α²) where x = __________.',
    options: ['', '', '', ''],
    key: '3',
    solution:
      'Ratio of accelerations: (g sin 30° − μ g cos 30°) / (g sin 30°) = 1/α².\n1 − μ cot 30° = 1/α² ⇒ μ √3 = 1 − 1/α² = (α² − 1)/α² ⇒ μ = (1/√3)((α² − 1)/α²).\nHence x = 3.',
  },
  {
    num: 153,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A car is moving on a plane inclined at 30° to the horizontal with an acceleration of 10 ms⁻² parallel to the plane upward. A bob is suspended by a string from the roof of the car. The angle in degrees which the string makes with the vertical is ______________. (Take g = 10 ms⁻²)',
    options: ['', '', '', ''],
    key: '30',
    solution:
      'In the car frame, two equal-magnitude forces act on the bob: mg = 10m vertically downward and pseudo force ma = 10m directed down the 30° incline (making 60° with vertical).\nSince mg = ma, their resultant bisects the 60° angle between them, making 30° with the vertical.',
  },
  {
    num: 154,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'The coefficient of static friction between two blocks is 0.5 and the table is smooth. The maximum horizontal force that can be applied to move the blocks together is .................. N. (take g = 10 ms⁻²)',
    options: ['', '', '', ''],
    key: '15',
    solution:
      'Maximum common acceleration: a_max = μ_s g = 0.5 × 10 = 5 m/s².\nF_max = (1 + 2) × 5 = 15 N.',
  },
  {
    num: 155,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 20th July Evening Shift',
    topic: 'Static & Kinetic Friction',
    question:
      "A body of mass 'm' is launched up on a rough inclined plane making an angle of 30° with the horizontal. The coefficient of friction between the body and plane is √x/5 if the time of ascent is half of the time of descent. The value of x is __________.",
    options: ['', '', '', ''],
    key: '3',
    solution:
      't_descent = 2 t_ascent ⇒ a_up = 4 a_down.\ng(sin 30° + μ cos 30°) = 4 g(sin 30° − μ cos 30°).\n5 μ cos 30° = 3 sin 30° ⇒ 5 μ (√3 / 2) = 3 / 2 ⇒ μ = 3 / (5√3) = √3 / 5.\nHence x = 3.',
  },
  {
    num: 156,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 18th March Morning Shift',
    topic: 'Impulse & Conservation of Momentum',
    question:
      "A bullet of mass 0.1 kg is fired on a wooden block to pierce through it, but it stops after moving a distance of 50 cm into it. If the velocity of bullet before hitting the wood is 10 m/s and it slows down with uniform deceleration, then the magnitude of effective retarding force on the bullet is 'x' N. The value of 'x' to the nearest integer is __________.",
    options: ['', '', '', ''],
    key: '10',
    solution:
      'Deceleration a = u² / (2s) = 10² / (2 × 0.50) = 100 m/s².\nRetarding force F = ma = 0.1 × 100 = 10 N.',
  },
  {
    num: 157,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'A boy of mass 4 kg is standing on a piece of wood having mass 5 kg. If the coefficient of friction between the wood and the floor is 0.5, the maximum force that the boy can exert on the rope so that the piece of wood does not move from its place is __________ N. (Round off to the Nearest Integer) [Take g = 10 ms⁻²]',
    options: ['', '', '', ''],
    key: '30',
    solution:
      'Let the force exerted on the rope (tension) be T.\nTension T pulls the boy upward and pulls the wood horizontally toward the ground pulley.\nNormal force from floor on (boy + wood): N = (4 + 5)g − T = 90 − T.\nLimiting condition before wood slips: T = μ N = 0.5(90 − T) = 45 − 0.5T ⇒ 1.5 T = 45 ⇒ T = 30 N.',
  },
  {
    num: 158,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'A body of mass 1 kg rests on a horizontal floor with which it has a coefficient of static friction 1/√3. It is desired to make the body move by applying the minimum possible force F N. The value of F will be ____________. (Round off to the Nearest Integer) [Take g = 10 ms⁻²]',
    options: ['', '', '', ''],
    key: '5',
    solution:
      'Minimum force to start motion on a rough horizontal floor:\nF_min = μ mg / √(1 + μ²) = [(1/√3) × 1 × 10] / √(1 + 1/3) = (10/√3) / (2/√3) = 5 N.',
  },
  {
    num: 159,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 17th March Morning Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'Two blocks (m = 0.5 kg and M = 4.5 kg) are arranged on a horizontal frictionless table as shown in figure. The coefficient of static friction between the two blocks is 3/7. Then the maximum horizontal force that can be applied on the larger block so that the blocks move together is ___________ N. (Round off to the Nearest Integer) [Take g as 9.8 ms⁻²]',
    options: ['', '', '', ''],
    key: '21',
    solution:
      'Maximum common acceleration: a_max = μ g = (3/7) × 9.8 = 4.2 m/s².\nF_max = (m + M) a_max = (0.5 + 4.5) × 4.2 = 5 × 4.2 = 21 N.',
  },
  {
    num: 160,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 16th March Evening Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A body of mass 2 kg moves under a force of (2î + 3ĵ + 5k̂) N. It starts from rest and was at the origin initially. After 4s, its new coordinates are (8, b, 20). The value of b is _____________. (Round off to the Nearest Integer)',
    options: ['', '', '', ''],
    key: '12',
    solution:
      'Acceleration along y-axis: a_y = F_y / m = 3 / 2 = 1.5 m/s².\nDisplacement after t = 4 s: b = ½ a_y t² = ½ × 1.5 × 4² = 12.',
  },
  {
    num: 161,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A person standing on a spring balance inside a stationary lift measures 60 kg. The weight of that person if the lift descends with uniform downward acceleration of 1.8 m/s² will be ______________ N. [g = 10 m/s²]',
    options: ['', '', '', ''],
    key: '492',
    solution:
      'Apparent weight = m(g − a) = 60 × (10 − 1.8) = 60 × 8.2 = 492 N.',
  },
  {
    num: 162,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    topic: 'Newton’s Laws & Equilibrium',
    question:
      'A boy pushes a box of mass 2 kg with a force F⃗ = (20î + 10ĵ) N on a frictionless surface. If the box was initially at rest, then ___________ m is displacement along the x-axis after 10s.',
    options: ['', '', '', ''],
    key: '500',
    solution:
      'a_x = F_x / m = 20 / 2 = 10 m/s².\nDisplacement along x-axis in 10 s: x = ½ a_x t² = ½ × 10 × 10² = 500 m.',
  },
  {
    num: 163,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'As shown in the figure, a block of mass √3 kg is kept on a horizontal rough surface of coefficient of friction 1/(3√3). The critical force to be applied on the vertical surface as shown at an angle 60° with horizontal such that it does not move, will be 3x. The value of x will be _________. [g = 10 m/s²; sin 60° = √3/2; cos 60° = 1/2]',
    options: ['', '', '', ''],
    key: '3.33',
    solution:
      'Horizontal push component: F cos 60° = F/2.\nDownward normal reaction: N = mg + F sin 60° = 10√3 + (√3/2) F.\nLimiting condition: F/2 = μ N = [1/(3√3)](10√3 + (√3/2)F) = 10/3 + F/6.\nF(1/2 − 1/6) = 10/3 ⇒ F/3 = 10/3 ⇒ F = 10 N.\nGiven F = 3x ⇒ x = 10/3 ≈ 3.33.',
  },
  {
    num: 164,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'An inclined plane is bent in such a way that the vertical cross-section is given by y = x²/4 where y is in vertical and x in horizontal direction. If the upper surface of this curved plane is rough with coefficient of friction μ = 0.5, the maximum height in cm at which a stationary block will not slip downward is _________ cm.',
    options: ['', '', '', ''],
    key: '25',
    solution:
      'At maximum height without slipping: tan θ = dy/dx = μ.\ndy/dx = x/2 = 0.5 ⇒ x = 1 m.\ny = x²/4 = 1/4 m = 0.25 m = 25 cm.',
  },
  {
    num: 165,
    type: 'numerical',
    year: '2021',
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    topic: 'Static & Kinetic Friction',
    question:
      'The coefficient of static friction between a wooden block of mass 0.5 kg and a vertical rough wall is 0.2. The magnitude of horizontal force that should be applied on the block to keep it adhere to the wall will be _________ N. [g = 10 ms⁻²]',
    options: ['', '', '', ''],
    key: '25',
    solution:
      'Static friction supports the weight: μ F = mg ⇒ 0.2 F = 0.5 × 10 = 5 ⇒ F = 5 / 0.2 = 25 N.',
  },
];
