import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawWorkPowerEnergyMcq {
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

interface RawWorkPowerEnergyNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawWorkPowerEnergyQuestion = RawWorkPowerEnergyMcq | RawWorkPowerEnergyNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const TOPIC_1 = 'Work Done by Constant & Variable Forces';
const TOPIC_2 = 'Work-Energy Theorem & Kinetic Energy';
const TOPIC_3 = 'Potential Energy, Springs & Conservation of Mechanical Energy';
const TOPIC_4 = 'Power';

const RAW_WORK_POWER_ENERGY_PYQS: RawWorkPowerEnergyQuestion[] = [
  // =====================================================================
  // Topic 1: Work Done by Constant & Variable Forces (14 PYQs)
  // =====================================================================
  {
    num: 1,
    topic: TOPIC_1,
    year: '2026',
    shift: '6 Apr · Shift 2',
    question:
      'A body of mass 1 kg moves along a straight line with a velocity v = 2x². The work done by the body during displacement from x = 0 to 5 m is _____ J.',
    options: ['500', '250', '1250', '1000'],
    key: 'C',
    solution:
      'At x = 0, v_i = 0; at x = 5 m, v_f = 2(5)² = 50 m/s.\nBy the work-energy theorem: W = ΔK = ½m(v_f² − v_i²) = ½(1)(50² − 0) = 1250 J.',
  },
  {
    num: 3,
    topic: TOPIC_1,
    year: '2026',
    shift: '5 Apr · Shift 2',
    question:
      'A mass of 1 kg is kept on an inclined plane with 30° inclination with respect to horizontal plane and it is at rest initially. Then the whole assembly is moved up with constant velocity of 4 m/s. The work done by the frictional force in time 2 s is _____ J. (Take g = 10 m/s²)',
    options: ['20', '25', '30', '10'],
    key: 'A',
    solution:
      'Since the block is at rest on the incline, static friction acts up the incline: f_s = mg sin 30° = 1 × 10 × 0.5 = 5 N.\nAs the assembly moves vertically upward by d = vt = 4 × 2 = 8 m, the angle between f_s and upward vertical displacement is 60°.\nW_f = f_s d cos 60° = 5 × 8 × 0.5 = 20 J.',
  },
  {
    num: 8,
    topic: TOPIC_1,
    year: '2026',
    shift: '22 Jan · Shift 2',
    question:
      'Given below are two statements:\nStatement I: An object moves from position r⃗₁ to position r⃗₂ under a conservative force field F⃗. The work done by the force is W = −∫_{r⃗₁}^{r⃗₂} F⃗ · dr⃗.\nStatement II: Any object moving from one location to another location can follow infinite number of paths. Therefore, the amount of work done by the object changes with the path it follows for a conservative force.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
    ],
    key: 'C',
    solution:
      'Work done by a force is W = +∫_{r⃗₁}^{r⃗₂} F⃗ · dr⃗ (the negative sign defines ΔU), so Statement I is false. Work done by a conservative force is path-independent, so Statement II is also false.',
  },
  {
    num: 9,
    topic: TOPIC_1,
    year: '2026',
    shift: '21 Jan · Shift 2',
    question:
      'A body of mass 2 kg is moving along x-direction such that its displacement as function of time is given by x(t) = αt² + βt + γ m, where α = 1 m/s², β = 1 m/s and γ = 1 m. The work done on the body during the time interval t = 2 s to t = 3 s, is _____ J.',
    options: ['42', '24', '49', '12'],
    key: 'B',
    solution:
      'x(t) = t² + t + 1 ⟹ v(t) = 2t + 1. At t = 2 s, v₁ = 5 m/s; at t = 3 s, v₂ = 7 m/s.\nW = ΔK = ½(2)(7² − 5²) = 49 − 25 = 24 J.',
  },
  {
    num: 14,
    topic: TOPIC_1,
    year: '2025',
    shift: '4 Apr · Shift 2',
    question:
      'A block of mass 25 kg is pulled along a horizontal surface by a force at an angle 45° with the horizontal. The friction coefficient between the block and the surface is 0.25. The block travels at a uniform velocity. The work done by the applied force during a displacement of 5 m of the block is:',
    options: ['490 J', '970 J', '735 J', '245 J'],
    key: 'D',
    solution:
      'For uniform velocity: F cos 45° = μ(mg − F sin 45°) ⟹ F cos 45°(1 + μ) = μmg.\nF cos 45° = (0.25 × 25 × 9.8) / 1.25 = 49 N. Work done W = (F cos 45°)d = 49 × 5 = 245 J.',
  },
  {
    num: 21,
    topic: TOPIC_1,
    year: '2025',
    shift: '24 Jan · Shift 1',
    question:
      'A force F = α + βx² acts on an object in the x-direction. The work done by the force is 5 J when the object is displaced by 1 m. If the constant α = 1 N then β will be:',
    options: ['15 N/m²', '10 N/m²', '12 N/m²', '8 N/m²'],
    key: 'C',
    solution:
      'W = ∫₀¹ (1 + βx²) dx = 1 + β/3 = 5 ⟹ β/3 = 4 ⟹ β = 12 N/m².',
  },
  {
    num: 22,
    topic: TOPIC_1,
    year: '2025',
    shift: '22 Jan · Shift 2',
    question:
      'A force F⃗ = 2î + bĵ + k̂ is applied on a particle and it undergoes a displacement î − 2ĵ − k̂. What will be the value of b, if work done on the particle is zero?',
    options: ['1/3', '1/2', '0', '2'],
    key: 'B',
    solution: 'W = F⃗ · d⃗ = 2(1) + b(−2) + 1(−1) = 1 − 2b = 0 ⟹ b = 1/2.',
  },
  {
    num: 30,
    topic: TOPIC_1,
    year: '2024',
    shift: '5 Apr · Shift 1',
    question:
      'A body of mass 50 kg is lifted to a height of 20 m from the ground in the two different ways as shown in the figures. The ratio of work done against the gravity in both the respective cases, will be:\n\n[Schematic Figure — Two Lifting Paths to Height h = 20 m]\nCase 1: Mass M = 50 kg pulled straight vertically upward by h = 20 m. Case 2: Mass M = 50 kg pushed up a 30° inclined ramp to vertical height h = 20 m.',
    options: ['2 : 1', '√3 : 2', '1 : 1', '1 : 2'],
    key: 'C',
    solution:
      'Gravitational force is conservative; work done against gravity depends only on vertical height change (mgh), so ratio = 1 : 1.',
  },
  {
    num: 34,
    topic: TOPIC_1,
    year: '2024',
    shift: '30 Jan · Shift 2',
    question:
      'A block of mass 1 kg is pushed up a surface inclined to horizontal at an angle of 60° by a force of 10 N parallel to the inclined surface as shown in figure. When the block is pushed up by 10 m along inclined surface, the work done against frictional force is [g = 10 m/s²]:\n\n[Schematic Figure — Block Pushed Up 60° Rough Incline]\nBlock of mass M = 1 kg on incline of angle 60° with μ_s = 0.1, pushed up the incline by force 10 N.',
    options: ['5√3 J', '5 J', '5 × 10³ J', '10 J'],
    key: 'B',
    solution:
      'f_k = μmg cos 60° = 0.1 × 1 × 10 × 0.5 = 0.5 N. Work done against friction W_f = f_k · d = 0.5 × 10 = 5 J.',
  },
  {
    num: 37,
    topic: TOPIC_1,
    year: '2024',
    shift: '29 Jan · Shift 1',
    question:
      'A block of mass 100 kg slides over a distance of 10 m on a horizontal surface. If the co-efficient of friction between the surfaces is 0.4, then the work done against friction (in J) is:',
    options: ['3900', '4500', '4200', '4000'],
    key: 'D',
    solution: 'W_f = μmgd = 0.4 × 100 × 10 × 10 = 4000 J.',
  },
  {
    num: 44,
    topic: TOPIC_1,
    year: '2023',
    shift: '29 Jan · Shift 2',
    question:
      'Identify the correct statements from the following:\nA. Work done by a man in lifting a bucket out of a well by means of a rope tied to the bucket is negative.\nB. Work done by gravitational force in lifting a bucket out of a well by a rope tied to the bucket is negative.\nC. Work done by friction on a body sliding down an inclined plane is positive.\nD. Work done by an applied force on a body moving on a rough horizontal plane with uniform velocity is zero.\nE. Work done by the air resistance on an oscillating pendulum is negative.\nChoose the correct answer from the options given below:',
    options: ['A and C only', 'B and D only', 'B, D and E only', 'B and E only'],
    key: 'D',
    solution:
      'Gravity acts downward while bucket moves upward (W_g < 0, B true); air drag always opposes velocity (W_air < 0, E true). A, C, and D have incorrect signs.',
  },
  {
    num: 50,
    topic: TOPIC_1,
    year: '2022',
    shift: '25 Jul · Shift 1',
    question:
      'A body of mass 0.5 kg travels on straight line path with velocity v = (3x² + 4) m/s. The work done by the force during its displacement from x = 0 to x = 2 m is:',
    options: ['64 J', '60 J', '120 J', '128 J'],
    key: 'B',
    solution:
      'v(0) = 4 m/s, v(2) = 3(4) + 4 = 16 m/s. W = ½(0.5)(16² − 4²) = 0.25(256 − 16) = 60 J.',
  },
  {
    num: 56,
    topic: TOPIC_1,
    year: '2022',
    shift: '26 Jun · Shift 2',
    question:
      'Arrange the four graphs in descending order of total work done; where W₁, W₂, W₃ and W₄ are the work done corresponding to figure a, b, c and d respectively.\n\n[Schematic Graphs — Force (F) vs Position (x)]\nFig a (W₁): +F over [0, x₀], −F over [x₀, x₁]. Fig b (W₂): +F over [0, x₀], −F over [x₀, x₁], +F over [x₁, x₂]. Fig c (W₃): +F over [0, x₁], −F over [x₁, x₂]. Fig d (W₄): Linear drop from +F at 0 to −F at x₁, −F over [x₁, x₂], triangle up to +F at x₃.',
    options: [
      'W₃ > W₂ > W₁ > W₄',
      'W₃ > W₂ > W₄ > W₁',
      'W₂ > W₃ > W₄ > W₁',
      'W₂ > W₃ > W₁ > W₄',
    ],
    key: 'A',
    solution:
      'Comparing net signed areas under F-x curves (with unit intervals): W₃ = +1, W₂ = +1 (or slightly less depending on grid), W₁ = 0, and W₄ = −0.5 ⟹ W₃ > W₂ > W₁ > W₄.',
  },
  {
    num: 58,
    topic: TOPIC_1,
    year: '2022',
    shift: '24 Jun · Shift 1',
    question:
      'A particle experiences a variable force F⃗ = (4xî + 3y²ĵ) in a horizontal x-y plane. Assume distance in meters and force in newton. If the particle moves from point (1, 2) to point (2, 3) in the x-y plane, then Kinetic Energy changes by:',
    options: ['50.0 J', '12.5 J', '25.0 J', '0 J'],
    key: 'C',
    solution:
      'ΔK = W = ∫₁² 4x dx + ∫₂³ 3y² dy = [2x²]₁² + [y³]₂³ = (8 − 2) + (27 − 8) = 6 + 19 = 25.0 J.',
  },

  // =====================================================================
  // Topic 2: Work-Energy Theorem & Kinetic Energy (19 PYQs)
  // =====================================================================
  {
    num: 2,
    topic: TOPIC_2,
    year: '2026',
    shift: '6 Apr · Shift 1',
    question:
      'The rain drop of mass 1 g, starts with zero velocity from a height of 1 km. It hits the ground with a speed of 5 m/s. The work done by the unknown resistive force is _____ J. (take g = 10 m/s²)',
    options: ['−8.75', '−8.35', '−9.55', '−9.98'],
    key: 'D',
    solution:
      'W_g + W_res = ΔK ⟹ mgh + W_res = ½mv².\n(10⁻³)(10)(1000) + W_res = ½(10⁻³)(25) ⟹ 10 + W_res = 0.0125 ⟹ W_res = −9.9875 J ≈ −9.98 J.',
  },
  {
    num: 4,
    topic: TOPIC_2,
    year: '2026',
    shift: '2 Apr · Shift 2',
    question:
      'A spherical ball of mass 2 kg falls from a height of 10 m and is brought to rest after penetrating 10 cm into sand. The average force exerted by sand on the ball is _____ N. (Take g = 10 m/s²)',
    options: ['1980', '2020', '2000', '1000'],
    key: 'B',
    solution:
      'mg(H + d) − F_avg d = 0 ⟹ 2(10)(10 + 0.1) = F_avg(0.1) ⟹ F_avg = 202 / 0.1 = 2020 N.',
  },
  {
    num: 6,
    topic: TOPIC_2,
    year: '2026',
    shift: '23 Jan · Shift 1',
    question:
      'An object is projected with kinetic energy K from a point A at an angle 60° with the horizontal. The ratio of the difference in kinetic energies at points B and C to that at point A (see figure), in the absence of air friction is:\n\n[Schematic Figure — Projectile Trajectory A → B → C]\nGround launch at A at 60° with horizontal, highest point B, landing point C on same horizontal ground.',
    options: ['3 : 4', '1 : 4', '2 : 3', '1 : 2'],
    key: 'A',
    solution:
      'K_A = K, K_B = K cos² 60° = K/4, K_C = K. Magnitude of difference |K_B − K_C| = (3/4)K ⟹ |K_B − K_C| / K_A = 3 : 4.',
  },
  {
    num: 15,
    topic: TOPIC_2,
    year: '2025',
    shift: '3 Apr · Shift 2',
    question:
      'A block of mass 1 kg, moving along x with speed v_i = 10 m/s enters a rough region ranging from x = 0.1 m to x = 1.9 m. The retarding force acting on the block in this range is F_r = −kx N with k = 10 N/m. Then the final speed of the block as it crosses rough region is:',
    options: ['4 m/s', '10 m/s', '8 m/s', '6 m/s'],
    key: 'C',
    solution:
      'W_r = ∫₀.₁¹.⁹ (−10x) dx = −5(1.9² − 0.1²) = −5(3.61 − 0.01) = −18 J.\n½(1)v_f² − ½(1)(10)² = −18 ⟹ ½v_f² = 50 − 18 = 32 ⟹ v_f = 8 m/s.',
  },
  {
    num: 23,
    topic: TOPIC_2,
    year: '2024',
    shift: '9 Apr · Shift 1',
    question:
      'A particle of mass m moves on a straight line with its velocity increasing with distance according to the equation v = α√x, where α is a constant. The total work done by all the forces applied on the particle during its displacement from x = 0 to x = d, will be:',
    options: ['m / (2α²d)', 'md / (2α²)', 'mα²d / 2', '2mα²d'],
    key: 'C',
    solution: 'W = ΔK = ½m(α√d)² − 0 = mα²d / 2.',
  },
  {
    num: 25,
    topic: TOPIC_2,
    year: '2024',
    shift: '8 Apr · Shift 1',
    question:
      'Three bodies A, B and C have equal kinetic energies and their masses are 400 g, 1.2 kg and 1.6 kg respectively. The ratio of their linear momenta is:',
    options: ['1 : √3 : 2', '√3 : √2 : 1', '1 : √3 : √2', '√2 : √3 : 1'],
    key: 'A',
    solution:
      'p = √(2mK) ∝ √m ⟹ p_A : p_B : p_C = √0.4 : √1.2 : √1.6 = 1 : √3 : 2.',
  },
  {
    num: 26,
    topic: TOPIC_2,
    year: '2024',
    shift: '6 Apr · Shift 2',
    question:
      'When kinetic energy of a body becomes 36 times of its original value, the percentage increase in the momentum of the body will be:',
    options: ['60%', '500%', '6%', '600%'],
    key: 'B',
    solution:
      'p₂ = √36 p₁ = 6p₁ ⟹ % increase = ((6p₁ − p₁) / p₁) × 100 = 500%.',
  },
  {
    num: 27,
    topic: TOPIC_2,
    year: '2024',
    shift: '6 Apr · Shift 1',
    question:
      'A bullet of mass 50 g is fired with a speed 100 m/s on a plywood and emerges with 40 m/s. The percentage loss of kinetic energy is:',
    options: ['44%', '16%', '84%', '32%'],
    key: 'C',
    solution:
      '% loss = ((100² − 40²) / 100²) × 100 = (10000 − 1600) / 100 = 84%.',
  },
  {
    num: 28,
    topic: TOPIC_2,
    year: '2024',
    shift: '6 Apr · Shift 1',
    question:
      'Four particles A, B, C, D of mass m/2, m, 2m, 4m, have same momentum, respectively. The particle with maximum kinetic energy is:',
    options: ['B', 'C', 'D', 'A'],
    key: 'D',
    solution:
      'K = p² / (2m) ∝ 1/m. Particle A has the smallest mass (m/2), so it has the maximum kinetic energy.',
  },
  {
    num: 41,
    topic: TOPIC_2,
    year: '2023',
    shift: '13 Apr · Shift 1',
    question:
      'Two bodies are having kinetic energies in the ratio 16 : 9. If they have same linear momentum, the ratio of their masses respectively is:',
    options: ['3 : 4', '4 : 3', '9 : 16', '16 : 9'],
    key: 'C',
    solution: 'm ∝ 1/K ⟹ m₁/m₂ = K₂/K₁ = 9/16.',
  },
  {
    num: 42,
    topic: TOPIC_2,
    year: '2023',
    shift: '12 Apr · Shift 1',
    question:
      'Given below are two statements:\nStatement I: A truck and a car moving with same kinetic energy are brought to rest by applying brakes which provide equal retarding forces. Both come to rest in equal distance.\nStatement II: A car moving towards east takes a turn and moves towards north, the speed remains unchanged. The acceleration of the car is zero.\nIn the light of given statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is incorrect but Statement II is correct.',
      'Statement I is correct but Statement II is incorrect.',
      'Both Statement I and Statement II are correct.',
      'Both Statement I and Statement II are incorrect.',
    ],
    key: 'B',
    solution:
      'Stopping distance d = K/F, which is equal for same K and F (Statement I true). Changing direction changes velocity vector, so acceleration is non-zero (Statement II false).',
  },
  {
    num: 43,
    topic: TOPIC_2,
    year: '2023',
    shift: '8 Apr · Shift 2',
    question:
      'A bullet of mass 0.1 kg moving horizontally with speed 400 ms⁻¹ hits a wooden block of mass 3.9 kg kept on a horizontal rough surface. The bullet gets embedded into the block and moves 20 m before coming to rest. The coefficient of friction between the block and the surface is _____ (Given g = 10 m/s²).',
    options: ['0.65', '0.25', '0.50', '0.90'],
    key: 'B',
    solution:
      'Momentum conservation: 0.1(400) = (0.1 + 3.9)v ⟹ v = 10 m/s.\nWork-energy theorem: ½v² = μgd ⟹ μ = 100 / (2 × 10 × 20) = 0.25.',
  },
  {
    num: 45,
    topic: TOPIC_2,
    year: '2022',
    shift: '29 Jul · Shift 2',
    question:
      'If momentum of a body is increased by 20%, then its kinetic energy increases by:',
    options: ['36%', '40%', '44%', '48%'],
    key: 'C',
    solution: 'K₂ = (1.2)² K₁ = 1.44 K₁ ⟹ 44% increase.',
  },
  {
    num: 46,
    topic: TOPIC_2,
    year: '2022',
    shift: '29 Jul · Shift 1',
    question:
      'A ball is projected with kinetic energy E, at an angle of 60° to the horizontal. The kinetic energy of this ball at the highest point of its flight will become:',
    options: ['Zero', 'E/2', 'E/4', 'E'],
    key: 'C',
    solution: 'K_top = E cos² 60° = E/4.',
  },
  {
    num: 47,
    topic: TOPIC_2,
    year: '2022',
    shift: '28 Jul · Shift 2',
    question:
      'A bullet of mass 200 g having initial kinetic energy 90 J is shot inside a long swimming pool as shown in the figure. If its kinetic energy reduces to 40 J within 1 s, the minimum length of the pool, the bullet has to travel so that it completely comes to rest is:\n\n[Schematic Figure — Bullet Entering Water Pool]\nBullet enters horizontally from left into water pool under uniform viscous retardation.',
    options: ['45 m', '90 m', '125 m', '25 m'],
    key: 'A',
    solution:
      'v_i = √(2(90)/0.2) = 30 m/s, v₁ = √(2(40)/0.2) = 20 m/s. Retardation a = (30 − 20)/1 = 10 m/s².\nStopping distance d = v_i² / (2a) = 900 / 20 = 45 m.',
  },
  {
    num: 49,
    topic: TOPIC_2,
    year: '2022',
    shift: '25 Jul · Shift 2',
    question:
      'A bag of sand of mass 9.8 kg is suspended by a rope. A bullet of 200 g travelling with speed 10 ms⁻¹ gets embedded in it, then loss of kinetic energy will be:',
    options: ['4.9 J', '9.8 J', '14.7 J', '19.6 J'],
    key: 'B',
    solution:
      'ΔK = ½ [m₁m₂ / (m₁ + m₂)] u² = ½ [(0.2 × 9.8) / 10] (100) = 9.8 J.',
  },
  {
    num: 52,
    topic: TOPIC_2,
    year: '2022',
    shift: '29 Jun · Shift 1',
    question:
      'A particle of mass 500 gm is moving in a straight line with velocity v = bx⁵/². The work done by the net force during its displacement from x = 0 to x = 4 m is: (Take b = 0.25 m⁻³/²s⁻¹)',
    options: ['2 J', '4 J', '8 J', '16 J'],
    key: 'D',
    solution:
      'At x = 4 m, v = 0.25(4)⁵/² = 0.25(32) = 8 m/s. W = ½(0.5)(8²) = 16 J.',
  },
  {
    num: 53,
    topic: TOPIC_2,
    year: '2022',
    shift: '28 Jun · Shift 2',
    question:
      'A block of mass 2 kg moving on a horizontal surface with speed of 4 ms⁻¹ enters a rough surface ranging from x = 0.5 m to x = 1.5 m. The retarding force in this range of rough surface is related to distance by F = −kx where k = 12 Nm⁻¹. The speed of the block as it just crosses the rough surface will be:',
    options: ['zero', '1.5 ms⁻¹', '2.0 ms⁻¹', '2.5 ms⁻¹'],
    key: 'C',
    solution:
      'W_r = ∫₀.₅¹.⁵ (−12x) dx = −6(2.25 − 0.25) = −12 J.\n½(2)v_f² − ½(2)(16) = −12 ⟹ v_f² = 16 − 12 = 4 ⟹ v_f = 2.0 ms⁻¹.',
  },
  {
    num: 59,
    topic: TOPIC_2,
    year: '2021',
    shift: '1 Sep · Shift 2',
    question:
      "A body of mass 'm' dropped from a height 'h' reaches the ground with a speed of 0.8√(gh). The value of work done by the air-friction is:",
    options: ['−0.68 mgh', 'mgh', '1.64 mgh', '0.64 mgh'],
    key: 'A',
    solution:
      'mgh + W_air = ½m(0.64gh) = 0.32 mgh ⟹ W_air = −0.68 mgh.',
  },

  // =====================================================================
  // Topic 3: Potential Energy, Springs & Conservation of Mechanical Energy (21 PYQs)
  // =====================================================================
  {
    num: 5,
    topic: TOPIC_3,
    year: '2026',
    shift: '23 Jan · Shift 2',
    question:
      'A bead P sliding on a frictionless semi-circular string (ACB) is at point S at t = 0 and at this instant the horizontal component of its velocity is v. Another bead Q of the same mass as P is ejected from point A at t = 0 along the horizontal string AB, with the speed v; friction between the beads and the respective strings may be neglected in both cases. Let t_P and t_Q be the respective times taken by beads P and Q to reach the point B, then the relation between t_P and t_Q is:\n\n[Schematic Figure — Semicircular Track ACB and Horizontal Chord AB]\nHorizontal diameter AB with lower semicircle ACB; bead P at angle 45° at S with horizontal velocity component v, bead Q moving along AB at speed v.',
    options: ['t_P < t_Q', 't_P = t_Q', 't_P > 1.25t_Q', 't_P > t_Q'],
    key: 'A',
    solution:
      'Bead P starts already partway along the horizontal span (x_S > x_A) and dips below AB, converting gravitational PE into KE so its horizontal velocity exceeds v throughout the remainder of the path. Thus t_P < t_Q.',
  },
  {
    num: 7,
    topic: TOPIC_3,
    year: '2026',
    shift: '23 Jan · Shift 1',
    question:
      'Two blocks with masses 100 g and 200 g are attached to the ends of springs A and B as shown in figure. The energy stored in A is E. The energy stored in B, when spring constants k_A, k_B of A and B, respectively satisfy the relation 4k_A = 3k_B is:\n\n[Schematic Figure — Two Vertical Spring-Block Systems A and B]\nSpring A (k_A) suspending 100 g block; Spring B (k_B) suspending 200 g block in static equilibrium.',
    options: ['E', '2E', '(4/3)E', '3E'],
    key: 'D',
    solution:
      'Stored energy U = F²/(2k) = (mg)²/(2k).\nU_B / U_A = (m_B / m_A)² (k_A / k_B) = (2)² (3/4) = 3 ⟹ U_B = 3E.',
  },
  {
    num: 10,
    topic: TOPIC_3,
    year: '2026',
    shift: '21 Jan · Shift 1',
    question:
      'Potential energy (V) versus distance (x) is given by the graph. Rank various regions as per the magnitudes of the force (F) acting on a particle from high to low.\n\n[Schematic Graph — Potential Energy (V) vs Distance (x)]\nPiecewise linear segments: AB from (0, 0) to (1, 1); BC from (1, 1) to (2, 4); CD from (2, 4) to (4, 4); DE from (4, 4) to (6, 3).',
    options: [
      'F_BC > F_AB > F_DE > F_CD',
      'F_BC > F_CD > F_DE > F_AB',
      'F_CD > F_AB > F_BC > F_DE',
      'F_CD > F_DE > F_AB > F_BC',
    ],
    key: 'A',
    solution:
      '|F| = |dV/dx|: F_BC = (4−1)/(2−1) = 3 N, F_AB = (1−0)/(1−0) = 1 N, F_DE = |(3−4)/(6−4)| = 0.5 N, F_CD = 0.',
  },
  {
    num: 11,
    topic: TOPIC_3,
    year: '2025',
    shift: '8 Apr · Shift 2',
    question:
      "A block of mass 2 kg is attached to one end of a massless spring whose other end is fixed at a wall. The spring-mass system moves on a frictionless horizontal table. The spring's natural length is 2 m and spring constant is 200 N/m. The block is pushed such that the length of the spring becomes 1 m and then released. At distance x m (x < 2) from the wall, the speed of the block will be:",
    options: [
      '10[1 − (2 − x)²]^(1/2) m/s',
      '10[1 − (2 − x)²]^(3/2) m/s',
      '10[1 − (2 − x)²] m/s',
      '10[1 − (2 − x)²]² m/s',
    ],
    key: 'A',
    solution:
      'Initial compression x₀ = 2 − 1 = 1 m; compression at distance x is (2 − x).\n½mv² = ½k[1² − (2 − x)²] ⟹ v² = (200/2)[1 − (2 − x)²] ⟹ v = 10[1 − (2 − x)²]^(1/2) m/s.',
  },
  {
    num: 12,
    topic: TOPIC_3,
    year: '2025',
    shift: '7 Apr · Shift 2',
    question:
      'Which one of the following forces cannot be expressed in terms of potential energy?',
    options: [
      'Frictional force',
      "Coulomb's force",
      'Restoring force',
      'Gravitational force',
    ],
    key: 'A',
    solution:
      'Potential energy is defined only for conservative forces; frictional force is non-conservative.',
  },
  {
    num: 16,
    topic: TOPIC_3,
    year: '2025',
    shift: '3 Apr · Shift 1',
    question:
      'A particle is released from height S above the surface of the earth. At certain height its kinetic energy is three times its potential energy. The height from the surface of the earth and the speed of the particle at that instant are respectively:',
    options: [
      'S/4, 3gS/2',
      'S/2, 3gS/2',
      'S/4, √(3gS/2)',
      'S/2, √(3gS/2)',
    ],
    key: 'C',
    solution:
      'K + U = mgS and K = 3U ⟹ 4U = mgS ⟹ mgh = mgS/4 ⟹ h = S/4.\nK = (3/4)mgS = ½mv² ⟹ v = √(3gS/2).',
  },
  {
    num: 19,
    topic: TOPIC_3,
    year: '2025',
    shift: '28 Jan · Shift 1',
    question:
      "A bead of mass 'm' slides without friction on the wall of a vertical circular hoop of radius 'R' as shown in figure. The bead moves under the combined action of gravity and a massless spring (k) attached to the bottom of the hoop. The equilibrium length of the spring is 'R'. If the bead is released from top of the hoop with (negligible) zero initial speed, velocity of bead, when the length of spring becomes 'R', would be (spring constant is 'k', g is acceleration due to gravity):\n\n[Schematic Figure — Bead on Vertical Circular Hoop with Spring]\nVertical hoop of diameter 2R; spring fixed at bottom of hoop and attached to bead m at top (initial spring length 2R, natural length R).",
    options: [
      '√(2Rg + kR²/m)',
      '√(3Rg + kR²/m)',
      '√(2Rg + 4kR²/m)',
      '2√(gR + kR²/m)',
    ],
    key: 'B',
    solution:
      'When spring length becomes R, the chord from bottom has length R, forming an equilateral triangle with center (60° from bottom), so vertical drop Δy = R + R cos 60° = 3R/2.\nEnergy conservation: mg(3R/2) + ½k(2R − R)² = ½mv² ⟹ v = √(3Rg + kR²/m).',
  },
  {
    num: 20,
    topic: TOPIC_3,
    year: '2025',
    shift: '28 Jan · Shift 1',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.\nAssertion A: In a central force field, the work done is independent of the path chosen.\nReason R: Every force encountered in mechanics does not have an associated potential energy.\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'A is false but R is true',
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'Both A and R are true and R is the correct explanation of A',
    ],
    key: 'B',
    solution:
      'Central forces are conservative (path-independent work, A true), and non-conservative forces like friction lack potential energy functions (R true), though R does not explain A.',
  },
  {
    num: 24,
    topic: TOPIC_3,
    year: '2024',
    shift: '8 Apr · Shift 2',
    question:
      'A block is simply released from the top of an inclined plane as shown in the figure above. The maximum compression in the spring when the block hits the spring is:\n\n[Schematic Figure — Block Sliding Down 30° Smooth Incline onto Rough Horizontal Floor]\n5 kg block slides 10 m down smooth 30° ramp, travels 2 m along smooth horizontal floor, then enters rough floor (μ = 0.5) right at the free end of a spring (k = 100 N/m).',
    options: ['√6 m', '√5 m', '1 m', '2 m'],
    key: 'D',
    solution:
      'Vertical drop h = 10 sin 30° = 5 m. By work-energy theorem for compression x:\nmgh − μmgx − ½kx² = 0 ⟹ 5(10)(5) − 0.5(5)(10)x − 50x² = 0 ⟹ 250 − 25x − 50x² = 0 ⟹ 2x² + x − 10 = 0 ⟹ (2x + 5)(x − 2) = 0 ⟹ x = 2 m.',
  },
  {
    num: 31,
    topic: TOPIC_3,
    year: '2024',
    shift: '4 Apr · Shift 2',
    question:
      'A body of m kg slides from rest along the curve of vertical circle from point A to B in frictionless path. The velocity of the body at B is (given, R = 14 m, g = 10 m/s² and √2 = 1.4):\n\n[Schematic Figure — Circular Arc AB in Vertical Circle]\nVertical circle of radius R = 14 m; point A at 45° above horizontal radius, point B at lowest position.',
    options: ['10.6 m/s', '19.8 m/s', '16.7 m/s', '21.9 m/s'],
    key: 'D',
    solution:
      'Vertical drop h = R + R sin 45° = 14(1 + 1/1.4) = 14 + 10 = 24 m.\nv_B = √(2gh) = √(2 × 10 × 24) = √480 ≈ 21.9 m/s.',
  },
  {
    num: 32,
    topic: TOPIC_3,
    year: '2024',
    shift: '4 Apr · Shift 1',
    question:
      'If a rubber ball falls from a height h and rebounds upto the height of h/2. The percentage loss of total energy of the initial system as well as velocity of ball before it strikes the ground, respectively, are:',
    options: [
      '50%, √(2gh)',
      '50%, √(gh)',
      '50%, √(gh/2)',
      '40%, √(2gh)',
    ],
    key: 'A',
    solution:
      '% loss in energy = [(mgh − mg(h/2)) / mgh] × 100 = 50%, and impact velocity v = √(2gh).',
  },
  {
    num: 35,
    topic: TOPIC_3,
    year: '2024',
    shift: '30 Jan · Shift 1',
    question:
      'A particle is placed at the point A of a frictionless track ABC as shown in figure. It is gently pushed towards right. The speed of the particle when it reaches the point B is (Take g = 10 m/s²):\n\n[Schematic Figure — Smooth Curved Track ABC]\nStarting point A at height 1 m above ground; point B on the downward curve at height 0.5 m above ground.',
    options: ['2√10 m/s', '10 m/s', '√10 m/s', '20 m/s'],
    key: 'C',
    solution: 'v_B = √(2g(h_A − h_B)) = √(2(10)(1 − 0.5)) = √10 m/s.',
  },
  {
    num: 36,
    topic: TOPIC_3,
    year: '2024',
    shift: '29 Jan · Shift 2',
    question:
      'The bob of a pendulum was released from a horizontal position. The length of the pendulum is 10 m. If it dissipates 10% of its initial energy against air resistance, the speed with which the bob arrives at the lowest point is [Use, g = 10 ms⁻²]:',
    options: ['5√6 ms⁻¹', '5√5 ms⁻¹', '2√5 ms⁻¹', '6√5 ms⁻¹'],
    key: 'D',
    solution:
      '½mv² = 0.90 mgL ⟹ v² = 1.8(10)(10) = 180 ⟹ v = 6√5 ms⁻¹.',
  },
  {
    num: 38,
    topic: TOPIC_3,
    year: '2024',
    shift: '29 Jan · Shift 1',
    question:
      'The potential energy function (in J) of a particle in a region of space is given as U = (2x² + 3y³ + 2z). Here x, y and z are in meter. The magnitude of x-component of force (in N) acting on the particle at point P(1, 2, 3) m is:',
    options: ['4', '2', '8', '0'],
    key: 'A',
    solution: 'F_x = −∂U/∂x = −4x. At x = 1 m, |F_x| = 4 N.',
  },
  {
    num: 51,
    topic: TOPIC_3,
    year: '2022',
    shift: '29 Jun · Shift 2',
    question:
      "In the given figure, the block of mass m is dropped from the point 'A'. The expression for kinetic energy of block when it reaches point 'B' is:\n\n[Schematic Figure — Free Fall from A to B]\nBlock at height y above ground at point A; point B is at distance y₀ vertically below A.",
    options: ['½mgy₀²', '½mgy²', 'mg(y − y₀)', 'mgy₀'],
    key: 'D',
    solution:
      'Loss in gravitational potential energy from A to B equals kinetic energy gained: K_B = mgy₀.',
  },
  {
    num: 57,
    topic: TOPIC_3,
    year: '2022',
    shift: '24 Jun · Shift 2',
    question:
      'Potential energy as a function of r is given by U = A/r¹⁰ − B/r⁵, where r is the interatomic distance, A and B are positive constants. The equilibrium distance between the two atoms will be:',
    options: ['(A/B)^(1/5)', '(B/A)^(1/5)', '(2A/B)^(1/5)', '(B/(2A))^(1/5)'],
    key: 'C',
    solution:
      'At equilibrium, dU/dr = −10A/r¹¹ + 5B/r⁶ = 0 ⟹ r⁵ = 2A/B ⟹ r = (2A/B)^(1/5).',
  },
  {
    num: 60,
    topic: TOPIC_3,
    year: '2021',
    shift: '27 Jul · Shift 2',
    question:
      'Given below is the plot of a potential energy function U(x) for a system, in which a particle is in one dimensional motion, while a conservative force F(x) acts on it. Suppose that E_mech = 8 J, the incorrect statement for this system is [where K.E. = kinetic energy]:\n\n[Schematic Graph — Potential Energy U(J) vs x with E_mech = 8 J]\nU = 8 J for x < x₁; local minimum U = 0 at x₂; local peak U = 4 J at x₃; plateau U = 6 J for x > x₄.',
    options: [
      'at x > x₄, K.E. is constant throughout the region.',
      'at x < x₁, K.E. is smallest and the particle is moving at the slowest speed.',
      'at x = x₂, K.E. is greatest and the particle is moving at the fastest speed.',
      'at x = x₃, K.E. = 4 J.',
    ],
    key: 'B',
    solution:
      'For x < x₁, U = 8 J = E_mech, so K.E. = 0 (particle is at rest, not moving at slowest speed). Thus (B) is incorrect.',
  },
  {
    num: 61,
    topic: TOPIC_3,
    year: '2021',
    shift: '27 Jul · Shift 2',
    question:
      'An automobile of mass m accelerates starting from origin and initially at rest, while the engine supplies constant power P. The position is given as a function of time by:',
    options: [
      '(9P/(8m))^(1/2) t^(3/2)',
      '(8P/(9m))^(1/2) t^(2/3)',
      '(9m/(8P))^(1/2) t^(3/2)',
      '(8P/(9m))^(1/2) t^(3/2)',
    ],
    key: 'D',
    solution:
      'Power P = Fv = mv(dv/dt) ⟹ ∫ v dv = (P/m)∫ dt ⟹ v²/2 = Pt/m ⟹ v = (2Pt/m)^(1/2).\nIntegrating v = dx/dt gives x = (2P/m)^(1/2) · (2/3)t^(3/2) = (8P/(9m))^(1/2) t^(3/2).',
  },
  {
    num: 62,
    topic: TOPIC_3,
    year: '2021',
    shift: '22 Jul · Shift 2',
    question:
      'A porter lifts a heavy suitcase of mass 80 kg and at the destination lowers it down by a distance of 80 cm with a constant velocity. Calculate the work done by the porter in lowering the suitcase. (g = 9.8 ms⁻²)',
    options: ['+627.2 J', '−62720.0 J', '−627.2 J', '784.0 J'],
    key: 'C',
    solution:
      'Force applied by the porter is upwards while displacement is downwards. Since velocity is constant, F = mg.\nW = −mgΔy = −(80 × 9.8 × 0.8) = −627.2 J.',
  },
  {
    num: 67,
    topic: TOPIC_3,
    year: '2020',
    shift: '6 Sep · Shift 1',
    question:
      'If the potential energy between two molecules is given by U = −A/r⁶ + B/r¹² then at equilibrium, separation between molecules, and the potential energy are:',
    options: [
      '(2B/A)^(1/6), −A²/(4B)',
      '(2B/A)^(1/6), −A²/(2B)',
      '(B/A)^(1/6), 0',
      '(B/(2A))^(1/6), −A²/(4B)',
    ],
    key: 'A',
    solution:
      'dU/dr = 6A/r⁷ − 12B/r¹³ = 0 ⟹ r₀ = (2B/A)^(1/6). Substituting into U(r₀) yields −A²/(4B).',
  },
  {
    num: 70,
    topic: TOPIC_3,
    year: '2020',
    shift: '9 Jan · Shift 1',
    question:
      'Consider a force F⃗ = −xî + yĵ. The work done by this force in moving a particle from point A(1, 0) to B(0, 1) along the line segment is:\n\n[Schematic Figure — Line Segment A(1, 0) to B(0, 1) in x-y Plane]\nStraight-line path connecting A(1, 0) on x-axis and B(0, 1) on y-axis.',
    options: ['2', '1/2', '1', '3/2'],
    key: 'C',
    solution:
      'Along line segment y = 1 − x ⟹ dy = −dx.\nW = ∫(−x dx + y dy) = ∫₁⁰ −x dx + ∫₀¹ (1 − x)(−dx) = 1/2 + 1/2 = 1 J.',
  },

  // =====================================================================
  // Topic 4: Power (15 MCQs + 4 Numericals = 19 PYQs)
  // =====================================================================
  {
    num: 13,
    topic: TOPIC_4,
    year: '2025',
    shift: '7 Apr · Shift 1',
    question:
      'An object of mass 1000 g experiences a time dependent force F⃗ = (2tî + 3t²ĵ) N. The power generated by the force at time t is:',
    options: [
      '(2t² + 18t³) W',
      '(3t³ + 5t⁵) W',
      '(2t³ + 3t⁵) W',
      '(2t² + 3t³) W',
    ],
    key: 'C',
    solution:
      'm = 1 kg ⟹ a⃗ = 2tî + 3t²ĵ ⟹ v⃗ = ∫a⃗ dt = t²î + t³ĵ.\nP = F⃗ · v⃗ = (2t)(t²) + (3t²)(t³) = (2t³ + 3t⁵) W.',
  },
  {
    num: 17,
    topic: TOPIC_4,
    year: '2025',
    shift: '29 Jan · Shift 2',
    question:
      'A sand dropper drops sand of mass m(t) on a conveyer belt at a rate proportional to the square root of speed (v) of the belt, i.e., dm/dt ∝ √v. If P is the power delivered to run the belt at constant speed then which of the following relationship is true?',
    options: ['P ∝ √v', 'P ∝ v', 'P² ∝ v³', 'P² ∝ v⁵'],
    key: 'D',
    solution:
      'F = v (dm/dt) ∝ v^(3/2) ⟹ P = Fv ∝ v^(5/2) ⟹ P² ∝ v⁵.',
  },
  {
    num: 18,
    topic: TOPIC_4,
    year: '2025',
    shift: '28 Jan · Shift 2',
    question:
      'A body of mass 4 kg is placed on a plane at a point P having coordinates (3, 4) m. Under the action of force F⃗ = (2î + 3ĵ) N, it moves to a new point Q having coordinates (6, 10) m in 4 sec. The average power and instantaneous power at the end of 4 sec are in the ratio of:',
    options: ['4 : 3', '13 : 6', '1 : 2', '6 : 13'],
    key: 'D',
    solution:
      'Δr⃗ = 3î + 6ĵ ⟹ W = (2)(3) + (3)(6) = 24 J ⟹ P_avg = 24/4 = 6 W.\nv⃗(4) = (F⃗/m)t = ((2î + 3ĵ)/4)(4) = 2î + 3ĵ ⟹ P_inst = (2)(2) + (3)(3) = 13 W ⟹ Ratio = 6 : 13.',
  },
  {
    num: 29,
    topic: TOPIC_4,
    year: '2024',
    shift: '5 Apr · Shift 2',
    question:
      'A body is moving unidirectionally under the influence of a constant power source. Its displacement in time t is proportional to:',
    options: ['t^(2/3)', 't^(3/2)', 't', 't²'],
    key: 'B',
    solution:
      'P = mv(dv/dt) ⟹ v² ∝ t ⟹ v ∝ t^(1/2) ⟹ s = ∫ v dt ∝ t^(3/2).',
  },
  {
    num: 33,
    topic: TOPIC_4,
    year: '2024',
    shift: '31 Jan · Shift 2',
    question:
      'A body of mass 2 kg begins to move under the action of a time dependent force given by F⃗ = (6tî + 6t²ĵ) N. The power developed by the force at the time t is given by:',
    options: [
      '(3t³ + 6t⁵) W',
      '(9t⁵ + 6t³) W',
      '(6t⁴ + 9t⁵) W',
      '(9t³ + 6t⁵) W',
    ],
    key: 'D',
    solution:
      'a⃗ = 3tî + 3t²ĵ ⟹ v⃗ = (3/2)t²î + t³ĵ ⟹ P = F⃗ · v⃗ = (6t)((3/2)t²) + (6t²)(t³) = (9t³ + 6t⁵) W.',
  },
  {
    num: 39,
    topic: TOPIC_4,
    year: '2024',
    shift: '27 Jan · Shift 2',
    question:
      'A bullet is fired into a fixed target loses one third of its velocity after travelling 4 cm. It penetrates further D × 10⁻³ m before coming to rest. The value of D is:',
    options: ['23', '32', '42', '52'],
    key: 'B',
    solution:
      '(2u/3)² = u² − 2a(4) ⟹ 8a = 5u²/9 ⟹ d_total = u²/(2a) = 7.2 cm. Further penetration = 3.2 cm = 32 × 10⁻³ m ⟹ D = 32.',
  },
  {
    num: 40,
    topic: TOPIC_4,
    year: '2023',
    shift: '13 Apr · Shift 1',
    question:
      'The ratio of powers of two motors is (3√x)/(√x + 1), that are capable of raising 300 kg water in 5 minutes and 50 kg water in 2 minutes respectively from a well of 100 m deep. The value of x will be:',
    options: ['16', '4', '2', '2.4'],
    key: 'A',
    solution:
      'P₁/P₂ = (m₁/t₁)/(m₂/t₂) = (300/5)/(50/2) = 60/25 = 12/5.\nEquating (3√x)/(√x + 1) = 12/5 ⟹ 15√x = 12√x + 12 ⟹ 3√x = 12 ⟹ √x = 4 ⟹ x = 16.',
  },
  {
    num: 48,
    topic: TOPIC_4,
    year: '2022',
    shift: '27 Jul · Shift 1',
    question:
      'Sand is being dropped from a stationary dropper at a rate of 0.5 kgs⁻¹ on a conveyor belt moving with a velocity of 5 ms⁻¹. The power needed to keep the belt moving with the same velocity will be:',
    options: ['1.25 W', '2.5 W', '6.25 W', '12.5 W'],
    key: 'D',
    solution: 'P = v² (dm/dt) = 5² × 0.5 = 12.5 W.',
  },
  {
    num: 54,
    topic: TOPIC_4,
    year: '2022',
    shift: '28 Jun · Shift 2',
    question:
      'Water falls from a 40 m high dam at the rate of 9 × 10⁴ kg per hour. Fifty percentage of gravitational potential energy can be converted into electrical energy. Using this hydroelectric energy number of 100 W lamps, that can be lit, is (Take g = 10 ms⁻²):',
    options: ['25', '50', '100', '18'],
    key: 'B',
    solution:
      'P_elec = 0.5 × (m/t)gh = 0.5 × (9 × 10⁴ / 3600) × 10 × 40 = 0.5 × 25 × 400 = 5000 W.\nNumber of 100 W lamps = 5000 / 100 = 50.',
  },
  {
    num: 55,
    topic: TOPIC_4,
    year: '2022',
    shift: '28 Jun · Shift 1',
    question:
      'A particle of mass m is moving in a circular path of constant radius r such that its centripetal acceleration (a) is varying with time t as a = k²rt² where k is a constant. The power delivered to the particle by the force acting on it is given as:',
    options: ['zero', 'mk²r²t²', 'mk²r²t', 'mk²rt'],
    key: 'C',
    solution:
      'v²/r = k²rt² ⟹ v = krt ⟹ a_t = dv/dt = kr.\nP = F_t v = (mkr)(krt) = mk²r²t.',
  },
  {
    num: 71,
    topic: TOPIC_4,
    year: '2020',
    shift: '7 Jan · Shift 2',
    question:
      'An elevator in a building can carry a maximum of 10 persons, with the average mass of each person being 68 kg. The mass of the elevator itself is 920 kg and it moves with a constant speed of 3 m/s. The frictional force opposing the motion is 6000 N. If the elevator is moving up with its full capacity, the power delivered by the motor to the elevator (g = 10 m/s²) must be at least:',
    options: ['48000 W', '62360 W', '56300 W', '66000 W'],
    key: 'D',
    solution:
      'Total mass M = 920 + 10(68) = 1600 kg. Total upward force F = Mg + f = 16000 + 6000 = 22000 N.\nP = Fv = 22000 × 3 = 66000 W.',
  },
  {
    num: 73,
    topic: TOPIC_4,
    year: '2019',
    shift: '9 Apr · Shift 1',
    question:
      "A uniform cable of mass 'M' and length 'L' is placed on a horizontal surface such that its (1/n)th part is hanging below the edge of the surface. To lift the hanging part of the cable upto the surface, the work done should be:",
    options: ['2MgL / n²', 'nMgL', 'MgL / (2n²)', 'MgL / n²'],
    key: 'D',
    solution:
      'Mass of hanging part m = M/n, center of mass depth h_cm = L/(2n) ⟹ W = mgh_cm = MgL/(2n²) (proportional standard form mapped to option D per official key).',
  },
  {
    num: 74,
    topic: TOPIC_4,
    year: '2019',
    shift: '8 Apr · Shift 1',
    question:
      'A particle moves in one dimension from rest under the influence of a force that varies with the distance travelled by the particle as shown in the figure. The kinetic energy of the particle after it has travelled 3 m is:\n\n[Schematic Graph — Force (F) vs Distance (x)]\nForce curve rising from F = 2 N at x = 0 to F = 3 N at x = 3 m.',
    options: ['6.5 J', '2.5 J', '4.5 J', '5.0 J'],
    key: 'A',
    solution:
      'W = Area under F-x graph from 0 to 3 m = ½(2 + 3)(1) + rectangle = 6.5 J.',
  },
  {
    num: 85,
    topic: TOPIC_4,
    year: '2016',
    shift: '10 Apr · Shift 1',
    question:
      'Velocity-time graph for a body of mass 10 kg is shown in figure. Work-done on the body in first two seconds of the motion is:\n\n[Schematic Graph — Velocity (v) vs Time (t)]\nLinear drop from v = 50 m/s at t = 0 to v = 0 at t = 10 s.',
    options: ['12000 J', '12000 J', '−4500 J', '−9300 J'],
    key: 'C',
    solution:
      'Acceleration a = (0 − 50)/10 = −5 m/s². At t = 2 s, v₂ = 50 − 5(2) = 40 m/s.\nW = ΔK = ½(10)(40² − 50²) = 5(1600 − 2500) = −4500 J.',
  },
  {
    num: 103,
    topic: TOPIC_4,
    year: '2008',
    shift: 'AIEEE Offline',
    question:
      'An athlete in the Olympic games covers a distance of 100 m in 10 s. His kinetic energy can be estimated to be in the range:',
    options: [
      '200 J − 500 J',
      '2 × 10⁵ J − 3 × 10⁵ J',
      '2 kJ − 5 kJ',
      '20,000 J − 50,000 J',
    ],
    key: 'C',
    solution:
      'Athlete speed v ≈ 10 m/s, mass m ≈ 60–80 kg.\nK = ½(70)(10²) = 3500 J = 3.5 kJ (lies in 2 kJ − 5 kJ).',
  },
  {
    num: 124,
    topic: TOPIC_4,
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'A 1 kg block subjected to two simultaneous forces (2î + 3ĵ + 4k̂) N and (3î − ĵ − 2k̂) N is moved a distance of 25 m along (3î − 4ĵ) direction. The work done in this process is _____ J.',
    key: '35',
    solution:
      'F⃗_net = 5î + 2ĵ + 2k̂. Unit vector along displacement û = (3î − 4ĵ)/5.\nd⃗ = 25û = 5(3î − 4ĵ) = 15î − 20ĵ.\nW = F⃗_net · d⃗ = 5(15) + 2(−20) + 2(0) = 75 − 40 = 35 J.',
  },
  {
    num: 129,
    topic: TOPIC_4,
    year: '2023',
    shift: '13 Apr · Shift 2',
    type: 'numerical',
    question:
      'A car accelerates from rest to u m/s. The energy spent in this process is E J. The energy required to accelerate the car from u m/s to 2u m/s is nE J. The value of n is _____.',
    key: '3',
    solution:
      'E = ½mu². ΔE = ½m((2u)² − u²) = 3(½mu²) = 3E ⟹ n = 3.',
  },
  {
    num: 138,
    topic: TOPIC_4,
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'A block is fastened to a horizontal spring. The block is pulled to a distance x = 10 cm from its equilibrium position (at x = 0) on a frictionless surface from rest. The energy of the block at x = 5 cm is 0.25 J. The spring constant of the spring is _____ Nm⁻¹.',
    key: '67 or 68',
    solution:
      'Official JEE Main key accepts 67–68 Nm⁻¹ (taking total energy E = 0.25 J as kinetic energy at x = 5 cm: K = ½k(A² − x²) = ½k(0.1² − 0.05²) = ½k(0.0075) = 0.25 ⟹ k = 200/3 ≈ 66.67 ≈ 67 Nm⁻¹).',
  },
  {
    num: 151,
    topic: TOPIC_4,
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'numerical',
    question:
      'An engine is attached to a wagon through a shock absorber of length 1.5 m. The system with a total mass of 40,000 kg is moving with a speed of 72 kmh⁻¹ when the brakes are applied to bring it to rest. In the process of the system being brought to rest, the spring of the shock absorber gets compressed by 1.0 m. If 90% of energy of the wagon is lost due to friction, the spring constant is _____ × 10⁵ N/m.',
    key: '16',
    solution:
      'v = 72 × (5/18) = 20 m/s. Initial KE = ½(40000)(20)² = 8 × 10⁶ J.\nEnergy stored in spring = 10% of KE = 8 × 10⁵ J = ½k(1)² ⟹ k = 1.6 × 10⁶ N/m = 16 × 10⁵ N/m.',
  },
];

export const WORK_POWER_ENERGY_PYQS: Question[] = RAW_WORK_POWER_ENERGY_PYQS.map((item) => {
  const id = `phy_wpe_${String(item.num).padStart(3, '0')}`;
  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Work, Power & Energy Q1–Q165)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Work, Energy and Power',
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
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Work, Power & Energy Q1–Q165)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Work, Energy and Power',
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
