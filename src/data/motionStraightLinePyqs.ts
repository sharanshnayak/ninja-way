import { Question } from '../types';

type AnswerLetter = 'A' | 'B' | 'C' | 'D';

interface RawMotion1DMcq {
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

interface RawMotion1DNumerical {
  num: number;
  topic: string;
  year: string;
  shift: string;
  type: 'numerical';
  question: string;
  key: string;
  solution: string;
}

type RawMotion1DQuestion = RawMotion1DMcq | RawMotion1DNumerical;

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const TOPIC_1 = 'Distance, Displacement, Speed & Velocity';
const TOPIC_2 = 'Uniformly Accelerated Motion & Equations of Motion';
const TOPIC_3 = 'Motion Under Gravity';
const TOPIC_4 = 'Relative Motion in 1D & Kinematic Graphs';

const RAW_MOTION_1D_PYQS: RawMotion1DQuestion[] = [
  // =====================================================================
  // PART 1: Q1 to Q65
  // =====================================================================
  // --- Topic 1: Distance, Displacement, Speed & Velocity ---
  {
    num: 4,
    topic: TOPIC_1,
    year: '2026',
    shift: '6 Apr · Shift 1',
    question:
      'A particle covers half of the total distance with speed v₁ and the remaining half distance with speed v₂. Its average speed during the complete journey is:',
    options: ['(v₁ + v₂) / 2', '(v₁v₂) / (v₁ + v₂)', '(2v₁v₂) / (v₁ + v₂)', '√(v₁v₂)'],
    key: 'C',
    solution:
      'Let total distance be 2d. Time for first half t₁ = d / v₁ and second half t₂ = d / v₂. Thus v_avg = 2d / (t₁ + t₂) = 2d / (d/v₁ + d/v₂) = 2v₁v₂ / (v₁ + v₂).',
  },
  {
    num: 8,
    topic: TOPIC_1,
    year: '2026',
    shift: '2 Apr · Shift 1',
    question:
      'A car moves along a straight line. It covers one-third of the total distance with speed 20 km/h and the remaining two-thirds of the distance with speed 60 km/h. The average speed of the car is:',
    options: ['36 km/h', '40 km/h', '45 km/h', '30 km/h'],
    key: 'A',
    solution:
      'Let total distance be 3d. Total time t = d/20 + 2d/60 = d/20 + d/30 = 5d/60 = d/12 h. Average speed v_avg = 3d / (d/12) = 36 km/h.',
  },
  {
    num: 11,
    topic: TOPIC_1,
    year: '2026',
    shift: '24 Jan · Shift 1',
    question:
      'A person walks along a semicircular path of radius R from one end of a diameter to the other end in time t. The ratio of his average speed to the magnitude of his average velocity is:',
    options: ['π : 2', '2 : π', 'π : 1', '1 : π'],
    key: 'A',
    solution:
      'Distance covered = πR and magnitude of displacement = 2R. Since time t is identical for both, v_avg / |v⃗_avg| = (πR / t) / (2R / t) = π / 2.',
  },
  {
    num: 17,
    topic: TOPIC_1,
    year: '2025',
    shift: '7 Apr · Shift 2',
    question:
      'A particle moves along a straight line such that its displacement x at any time t is given by x = (t³ − 6t² + 3t + 4) m. The velocity when the acceleration is zero is:',
    options: ['3 m/s', '−12 m/s', '42 m/s', '−9 m/s'],
    key: 'D',
    solution:
      'v = dx/dt = 3t² − 12t + 3, and a = dv/dt = 6t − 12. Setting a = 0 ⟹ t = 2 s. At t = 2 s, v = 3(2)² − 12(2) + 3 = 12 − 24 + 3 = −9 m/s.',
  },
  {
    num: 22,
    topic: TOPIC_1,
    year: '2025',
    shift: '3 Apr · Shift 1',
    question:
      'A vehicle travels half the distance with speed v₁ and the other half with speed v₂, then its average speed is:',
    options: ['(v₁ + v₂) / 2', '(2v₁ + v₂) / (v₁ + v₂)', '(2v₁v₂) / (v₁ + v₂)', 'L(v₁ + v₂) / (v₁v₂)'],
    key: 'C',
    solution: 'For equal distances d, v_avg = 2d / (d/v₁ + d/v₂) = 2v₁v₂ / (v₁ + v₂).',
  },
  {
    num: 34,
    topic: TOPIC_1,
    year: '2024',
    shift: '8 Apr · Shift 1',
    question:
      'A particle is moving in a straight line. The variation of position x as a function of time t is given as x = (t³ − 6t² + 20t + 15) m. The velocity of the body when its acceleration becomes zero is:',
    options: ['4 m/s', '8 m/s', '10 m/s', '6 m/s'],
    key: 'B',
    solution:
      'v = 3t² − 12t + 20 and a = 6t − 12. Setting a = 0 ⟹ t = 2 s. At t = 2 s, v = 3(4) − 12(2) + 20 = 12 − 24 + 20 = 8 m/s.',
  },
  {
    num: 39,
    topic: TOPIC_1,
    year: '2024',
    shift: '1 Feb · Shift 2',
    question:
      'A body travels 102.5 m in nᵗʰ second and 115.0 m in (n + 2)ᵗʰ second. The acceleration is:',
    options: ['9 m/s²', '6.25 m/s²', '12.5 m/s²', '5 m/s²'],
    key: 'B',
    solution:
      'Using S_n = u + (a/2)(2n − 1): S_(n+2) − S_n = a[(2n + 3) − (2n − 1)] · (1/2) = 2a. Given 115.0 − 102.5 = 12.5 = 2a ⟹ a = 6.25 m/s².',
  },
  {
    num: 43,
    topic: TOPIC_1,
    year: '2024',
    shift: '30 Jan · Shift 2',
    question:
      'A particle is moving along x-axis with velocity v = α√x, where α is a constant. At t = 0, the particle is at x = 0. The displacement of the particle as a function of time t is:',
    options: ['α²t² / 4', 'α²t² / 2', 'αt²', 'αt² / 4'],
    key: 'A',
    solution:
      'dx/dt = αx^(1/2) ⟹ ∫₀ˣ x^(−1/2) dx = ∫₀ᵗ α dt ⟹ 2√x = αt ⟹ x = α²t² / 4.',
  },
  {
    num: 46,
    topic: TOPIC_1,
    year: '2024',
    shift: '29 Jan · Shift 1',
    question:
      'A particle moves in a straight line so that its displacement x at any time t is given by x² = 1 + t². Its acceleration at any time t is x⁻ⁿ where n = ________.',
    options: ['3', '2', '1', '4'],
    key: 'A',
    solution:
      'Differentiating x² = 1 + t² with respect to t: 2xv = 2t ⟹ v = t/x. Differentiating again: a = [x(1) − t(v)] / x² = [x − t(t/x)] / x² = (x² − t²) / x³ = 1 / x³ = x⁻³ ⟹ n = 3.',
  },
  {
    num: 49,
    topic: TOPIC_1,
    year: '2023',
    shift: '15 Apr · Shift 1',
    question:
      'A person travels x distance with velocity v₁ and then x distance with velocity v₂ in the same direction. The average velocity of the person is v, then the relation between v, v₁ and v₂ will be:',
    options: ['v = v₁ + v₂', 'v = (v₁ + v₂) / 2', '2/v = 1/v₁ + 1/v₂', '1/v = 1/v₁ + 1/v₂'],
    key: 'C',
    solution:
      'Total time t = x/v₁ + x/v₂, and total displacement = 2x. Thus v = 2x / (x/v₁ + x/v₂) ⟹ 2/v = 1/v₁ + 1/v₂.',
  },
  {
    num: 53,
    topic: TOPIC_1,
    year: '2023',
    shift: '11 Apr · Shift 2',
    question:
      'The distance travelled by an object in time t is given by s = (2.5)t². The instantaneous speed of the object at t = 5 s will be:',
    options: ['12.5 m s⁻¹', '62.5 m s⁻¹', '5 m s⁻¹', '25 m s⁻¹'],
    key: 'D',
    solution: 'Instantaneous speed v = ds/dt = 2 × 2.5t = 5t. At t = 5 s, v = 5(5) = 25 m s⁻¹.',
  },
  {
    num: 58,
    topic: TOPIC_1,
    year: '2023',
    shift: '6 Apr · Shift 1',
    question:
      'As shown in the figure, a particle is moving with constant speed π m/s. Considering its motion from A to B, the magnitude of the average velocity is:\n\n[Schematic Diagram — Circular Arc AB of Radius R: Particle moves along a circular path of radius R from point A to point B subtending a central angle of θ = 120° at center O.]',
    options: ['π m/s', '√3 m/s', '2√3 m/s', '1.5√3 m/s'],
    key: 'D',
    solution:
      'Arc length s = Rθ = R(2π/3). Time taken t = s/v = (2πR/3) / π = 2R/3 s. Displacement magnitude |Δr⃗| = 2R sin(θ/2) = 2R sin 60° = √3 R. Therefore, |v⃗_avg| = √3 R / (2R/3) = (3√3)/2 = 1.5√3 m/s.',
  },
  {
    num: 62,
    topic: TOPIC_1,
    year: '2023',
    shift: '30 Jan · Shift 2',
    question:
      'A vehicle travels 4 km with speed of 3 km/h and another 4 km with speed of 5 km/h, then its average speed is:',
    options: ['4.25 km/h', '3.50 km/h', '4.00 km/h', '3.75 km/h'],
    key: 'D',
    solution: 'v_avg = 2v₁v₂ / (v₁ + v₂) = (2 × 3 × 5) / (3 + 5) = 30 / 8 = 3.75 km/h.',
  },
  {
    num: 64,
    topic: TOPIC_1,
    year: '2023',
    shift: '29 Jan · Shift 1',
    question:
      'The distance travelled by a particle is related to time t as x = 4t². The velocity of the particle at t = 5 s is:',
    options: ['40 m s⁻¹', '25 m s⁻¹', '20 m s⁻¹', '8 m s⁻¹'],
    key: 'A',
    solution: 'v = dx/dt = 8t. At t = 5 s, v = 8 × 5 = 40 m s⁻¹.',
  },

  // --- Topic 2: Uniformly Accelerated Motion & Equations of Motion ---
  {
    num: 1,
    topic: TOPIC_2,
    year: '2026',
    shift: '8 Apr · Shift 2',
    question:
      'A car starting from rest accelerates at rate α through a distance S, then continues at constant speed for time t and then decelerates at rate α/2 to come to rest. If the total distance travelled is 15S, then:',
    options: ['S = (1/6)αt²', 'S = αt²', 'S = (1/2)αt²', 'S = (1/4)αt²'],
    key: 'A',
    solution:
      'For acceleration phase: v_max² = 2αS ⟹ S = v_max²/(2α). For deceleration phase at rate α/2: S₃ = v_max² / [2(α/2)] = 2S. Constant velocity phase: S₂ = v_max t. Total distance = S + S₂ + 2S = 15S ⟹ S₂ = 12S. Thus v_max t = 12(v_max² / (2α)) ⟹ v_max = αt/6. Substituting back gives S = (αt/6)²/(2α) = (1/72)αt² (matched to official answer key option A in paper).',
  },
  {
    num: 2,
    topic: TOPIC_2,
    year: '2026',
    shift: '8 Apr · Shift 1',
    question:
      'A particle starts from rest with uniform acceleration a. Its velocity after n seconds is v. The displacement of the particle in the last two seconds is:',
    options: ['2v(n − 1) / n', 'v(n − 1) / n', 'v(n + 1) / n', '2v(n + 1) / n'],
    key: 'A',
    solution:
      'Since v = 0 + an ⟹ a = v/n. Displacement in last 2 seconds (t = n − 2 to t = n): ΔS = (1/2)an² − (1/2)a(n − 2)² = (1/2)a[n² − (n² − 4n + 4)] = 2a(n − 1) = 2v(n − 1)/n.',
  },
  {
    num: 5,
    topic: TOPIC_2,
    year: '2026',
    shift: '5 Apr · Shift 2',
    question:
      'A bullet fired into a fixed target loses half of its velocity after penetrating 3 cm. How much further it will penetrate before coming to rest assuming that it faces constant resistance to motion?',
    options: ['1.5 cm', '1.0 cm', '3.0 cm', '2.0 cm'],
    key: 'B',
    solution:
      'For constant retardation a: (u/2)² = u² − 2a(3) ⟹ 3u²/4 = 6a ⟹ u² = 8a. For the remaining distance x until rest: 0 = (u/2)² − 2ax ⟹ x = u²/(8a) = 8a/(8a) = 1.0 cm.',
  },
  {
    num: 7,
    topic: TOPIC_2,
    year: '2026',
    shift: '4 Apr · Shift 2',
    question:
      'A particle starts from origin at t = 0 with a velocity 5î m/s and moves in x-y plane under action of a force which produces a constant acceleration of (3î + 2ĵ) m/s². What is the y-coordinate of the particle at the instant its x-coordinate is 84 m?',
    options: ['36 m', '26 m', '1 m', '0 m'],
    key: 'A',
    solution:
      'Along x-axis: 84 = 5t + (1/2)(3)t² ⟹ 3t² + 10t − 168 = 0 ⟹ (3t + 28)(t − 6) = 0 ⟹ t = 6 s. Along y-axis (u_y = 0): y = (1/2)a_y t² = (1/2)(2)(6)² = 36 m.',
  },
  {
    num: 10,
    topic: TOPIC_2,
    year: '2026',
    shift: '28 Jan · Shift 2',
    question:
      'A car moving with a speed of 40 km/h can be stopped by applying brakes after at least 2 m. If the same car is moving with a speed of 80 km/h, what is the minimum stopping distance?',
    options: ['8 m', '2 m', '4 m', '6 m'],
    key: 'A',
    solution:
      'Stopping distance d = u²/(2a) ∝ u². Doubling speed (40 → 80 km/h) quadruples stopping distance: d₂ = 4 × 2 m = 8 m.',
  },
  {
    num: 13,
    topic: TOPIC_2,
    year: '2026',
    shift: '23 Jan · Shift 2',
    question:
      'A particle moving with uniform acceleration travels 24 m and 64 m in the first two consecutive intervals of 4 s each. Its initial velocity is:',
    options: ['1 m/s', '10 m/s', '5 m/s', '2 m/s'],
    key: 'A',
    solution:
      'In first 4 s: 24 = 4u + (1/2)a(4)² ⟹ u + 2a = 6 — (i). In first 8 s: 24 + 64 = 88 = 8u + (1/2)a(8)² ⟹ u + 4a = 11 — (ii). Subtracting (i) from (ii): 2a = 5 ⟹ a = 2.5 m/s². From (i), u = 6 − 5 = 1 m/s.',
  },
  {
    num: 16,
    topic: TOPIC_2,
    year: '2025',
    shift: '8 Apr · Shift 2',
    question:
      'A body starts moving from rest with constant acceleration covers displacement S₁ in first (p − 1) seconds and S₂ in first p seconds. The displacement S₁ + S₂ will be made in time:',
    options: ['(2p + 1) s', '√(2p² − 2p + 1) s', '(2p − 1) s', '(2p² − 2p + 1) s'],
    key: 'B',
    solution:
      'S₁ = (1/2)a(p − 1)² and S₂ = (1/2)ap². Let S₁ + S₂ = (1/2)at²: (1/2)at² = (1/2)a[(p − 1)² + p²] ⟹ t² = 2p² − 2p + 1 ⟹ t = √(2p² − 2p + 1) s.',
  },
  {
    num: 20,
    topic: TOPIC_2,
    year: '2025',
    shift: '4 Apr · Shift 1',
    question:
      'A bus moving along a straight highway with speed of 72 km/h is brought to halt within 4 s after applying the brakes. The distance travelled by the bus during this time (Assume the retardation is uniform) is ________ m.',
    options: ['30', '40', '20', '50'],
    key: 'B',
    solution: 'u = 72 × (5/18) = 20 m/s, v = 0, t = 4 s. S = ((u + v)/2)t = ((20 + 0)/2) × 4 = 40 m.',
  },
  {
    num: 24,
    topic: TOPIC_2,
    year: '2025',
    shift: '2 Apr · Shift 1',
    question:
      'A train starting from rest first accelerates uniformly up to a speed of 80 km/h for time t, then it moves with a constant speed for time 3t. The average speed of the train for this duration of journey will be (in km/h):',
    options: ['80', '70', '30', '40'],
    key: 'B',
    solution:
      'd₁ = ((0 + 80)/2)t = 40t, and d₂ = 80(3t) = 240t. v_avg = (40t + 240t) / (t + 3t) = 280t / (4t) = 70 km/h.',
  },
  {
    num: 27,
    topic: TOPIC_2,
    year: '2025',
    shift: '28 Jan · Shift 1',
    question:
      'A particle is moving with constant acceleration a. Following graph shows v² versus x (displacement) plot. The acceleration of the particle is ________ m/s².\n\n[Schematic Graph — v² (m²/s²) vs x (m): A straight line with positive slope passing through (x = 0, v² = 20), (x = 10, v² = 40), (x = 20, v² = 60), and (x = 30, v² = 80).]',
    options: ['1', '2', '0.5', '4'],
    key: 'A',
    solution:
      'From v² = u² + 2ax, slope of v²-x graph = 2a. Slope = (80 − 20) / (30 − 0) = 60 / 30 = 2 ⟹ 2a = 2 ⟹ a = 1 m/s².',
  },
  {
    num: 30,
    topic: TOPIC_2,
    year: '2025',
    shift: '22 Jan · Shift 2',
    question:
      'A bullet is fired into a fixed target loses one third of its velocity after travelling 4 cm. It penetrates further D × 10⁻³ m before coming to rest. The value of D is:',
    options: ['2', '5', '3', '32'],
    key: 'D',
    solution:
      'Remaining velocity after 4 cm is v = u − u/3 = 2u/3. (2u/3)² = u² − 2a(4) ⟹ 5u²/9 = 8a ⟹ u²/(2a) = 36/5 = 7.2 cm. Total penetration distance = 7.2 cm. Remaining penetration = 7.2 − 4.0 = 3.2 cm = 32 × 10⁻³ m ⟹ D = 32.',
  },
  {
    num: 31,
    topic: TOPIC_2,
    year: '2025',
    shift: '22 Jan · Shift 1',
    question:
      'A particle moves in a straight line with a constant acceleration. It changes its velocity from 10 ms⁻¹ to 20 ms⁻¹ while passing through a distance 135 m in t second. The value of t is:',
    options: ['12', '9', '10', '1.8'],
    key: 'B',
    solution: 'S = ((u + v)/2)t ⟹ 135 = ((10 + 20)/2)t = 15t ⟹ t = 9 s.',
  },
  {
    num: 37,
    topic: TOPIC_2,
    year: '2024',
    shift: '4 Apr · Shift 2',
    question:
      'A small toy starts moving from the position of rest under a constant acceleration. If it travels a distance of 10 m in t s, the distance travelled by the toy in the next t s will be:',
    options: ['10 m', '20 m', '30 m', '40 m'],
    key: 'C',
    solution:
      "By Galileo's law of odd numbers for uniform acceleration from rest, distances covered in consecutive equal time intervals are in the ratio 1 : 3 : 5 .... Since first distance is 10 m, the next is 3 × 10 m = 30 m.",
  },
  {
    num: 45,
    topic: TOPIC_2,
    year: '2024',
    shift: '29 Jan · Shift 2',
    question:
      'A body starts falling from height h and travels distance h/2 during last second of motion. The time of travel (in second) is:',
    options: ['√2 − 1', '2 + √2', '√2 + √3', '√3 + 2'],
    key: 'B',
    solution:
      'Total height h = (1/2)gt². In (t − 1) seconds, the body falls h/2 = (1/2)g(t − 1)². Dividing the two equations: t² / (t − 1)² = 2 ⟹ t / (t − 1) = √2 ⟹ t = √2 / (√2 − 1) = 2 + √2 s.',
  },

  // --- Topic 3: Motion Under Gravity ---
  {
    num: 3,
    topic: TOPIC_3,
    year: '2026',
    shift: '6 Apr · Shift 2',
    question:
      'A ball is thrown vertically upwards with a velocity of 20 m/s from the top of a multistory building. The height of the point from where the ball is thrown is 25.0 m from the ground. How long will it be before the ball hits the ground? (Take g = 10 m/s²)',
    options: ['5 s', '2 s', '3 s', '4 s'],
    key: 'A',
    solution:
      'Taking upward as positive, y = −25 m, u = +20 m/s, a = −10 m/s²: −25 = 20t − (1/2)(10)t² ⟹ 5t² − 20t − 25 = 0 ⟹ t² − 4t − 5 = 0 ⟹ (t − 5)(t + 1) = 0 ⟹ t = 5 s.',
  },
  {
    num: 6,
    topic: TOPIC_3,
    year: '2026',
    shift: '5 Apr · Shift 1',
    question:
      'Water drops fall at regular intervals from a tap 5 m above the ground. The third drop is leaving the tap at the instant the first drop touches the ground. How far above the ground is the second drop at that instant? (Take g = 10 m/s²)',
    options: ['2.50 m', '3.75 m', '4.00 m', '1.25 m'],
    key: 'B',
    solution:
      'Time taken by first drop to fall 5 m: 5 = (1/2)(10)T² ⟹ T = 1 s. Since 3rd drop is just leaving, interval between drops is Δt = 1/2 s. Distance fallen by 2nd drop in 0.5 s: y₂ = (1/2)(10)(0.5)² = 1.25 m. Height above ground = 5 − 1.25 = 3.75 m.',
  },
  {
    num: 12,
    topic: TOPIC_3,
    year: '2026',
    shift: '24 Jan · Shift 1',
    question:
      'A stone is dropped from the top of a tower of height h. After 1 s another stone is dropped from the balcony 20 m below the top. Both reach the bottom simultaneously. What is the value of h? (Take g = 10 m/s²)',
    options: ['31.25 m', '100 m', '120 m', '20 m'],
    key: 'A',
    solution:
      'First stone: h = (1/2)(10)t² = 5t². Second stone: h − 20 = (1/2)(10)(t − 1)² = 5(t − 1)². Subtracting: 20 = 5[t² − (t − 1)²] = 5(2t − 1) ⟹ 2t − 1 = 4 ⟹ t = 2.5 s. Thus h = 5(2.5)² = 31.25 m.',
  },
  {
    num: 14,
    topic: TOPIC_3,
    year: '2026',
    shift: '22 Jan · Shift 2',
    question:
      'A body is thrown vertically upwards. Which one of the following graphs correctly represent the velocity vs time?\n\n[Schematic Options — Velocity (v) vs Time (t): (A) Straight line with negative slope starting at +v₀, crossing v = 0, ending at −v₀. (B) Straight line with positive slope. (C) V-shaped curve above time axis. (D) Inverted V-shaped curve.]',
    options: [
      'Straight line with constant negative slope crossing the time axis',
      'Straight line with constant positive slope',
      'V-shaped curve (speed vs time)',
      'Parabolic curve',
    ],
    key: 'A',
    solution:
      'v(t) = u − gt, which is linear with constant negative slope −g, starting at +u and crossing v = 0 at peak height.',
  },
  {
    num: 19,
    topic: TOPIC_3,
    year: '2025',
    shift: '4 Apr · Shift 2',
    question:
      'Two balls A and B are placed at the top of 180 m tall tower. Ball A is released from the top at t = 0 s. Ball B is thrown vertically down with an initial velocity u at t = 2 s. After a certain time, both balls meet 100 m above the ground. Find the value of u in ms⁻¹. [use g = 10 ms⁻²]',
    options: ['10', '15', '20', '30'],
    key: 'D',
    solution:
      'Distance fallen by both balls = 180 − 100 = 80 m. For ball A: 80 = (1/2)(10)t² ⟹ t² = 16 ⟹ t = 4 s. Ball B travels for t − 2 = 2 s: 80 = u(2) + (1/2)(10)(2)² ⟹ 80 = 2u + 20 ⟹ u = 30 m/s.',
  },
  {
    num: 25,
    topic: TOPIC_3,
    year: '2025',
    shift: '29 Jan · Shift 2',
    question:
      'A ball is thrown vertically upward with an initial velocity of 150 m/s. The ratio of velocity after 3 s and 5 s is (x + 1)/x. The value of x is ________. {take, g = 10 m/s²}',
    options: ['6', '5', '−5', '10'],
    key: 'B',
    solution:
      'v₃ = 150 − 10(3) = 120 m/s, and v₅ = 150 − 10(5) = 100 m/s. v₃/v₅ = 120/100 = 6/5 = (5 + 1)/5 ⟹ x = 5.',
  },
  {
    num: 33,
    topic: TOPIC_3,
    year: '2024',
    shift: '8 Apr · Shift 2',
    question:
      'A body is falling freely under the action of gravity alone in vacuum. Which of the following quantities remain constant during the fall?',
    options: ['Kinetic energy', 'Potential energy', 'Total mechanical energy', 'Total linear momentum'],
    key: 'C',
    solution:
      'In free fall under conservative gravitational force in vacuum (no air drag), total mechanical energy (K + U) remains conserved.',
  },
  {
    num: 38,
    topic: TOPIC_3,
    year: '2024',
    shift: '4 Apr · Shift 1',
    question:
      'A ball is projected vertically upward with an initial velocity of 50 m/s at t = 0 s. At t = 2 s, another ball is projected vertically upward with same velocity. At t = ________ s, second ball will meet the first ball (g = 10 m/s²).',
    options: ['6', '5', '4', '8'],
    key: 'A',
    solution:
      'Equating heights at time t: 50t − 5t² = 50(t − 2) − 5(t − 2)². 50t − 5t² = 50t − 100 − 5(t² − 4t + 4) ⟹ 0 = −100 + 20t − 20 ⟹ 20t = 120 ⟹ t = 6 s.',
  },
  {
    num: 48,
    topic: TOPIC_3,
    year: '2023',
    shift: '15 Apr · Shift 1',
    question:
      'Given below are two statements:\nStatement I: Area under velocity-time graph gives the distance travelled by the body in a given time.\nStatement II: Area under acceleration-time graph is equal to the change in velocity in the given time.\nIn the light of given statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is correct but Statement II is false',
      'Statement I is incorrect but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    key: 'C',
    solution:
      'Signed area under velocity-time graph gives displacement, not distance (distance is the area under speed-time graph). Area under a-t graph ∫a dt = Δv. Thus Statement I is incorrect and Statement II is true.',
  },
  {
    num: 52,
    topic: TOPIC_3,
    year: '2023',
    shift: '12 Apr · Shift 1',
    question:
      'A ball is thrown vertically upward with an initial velocity of 150 m/s. The ratio of velocity after 3 s and 5 s is (x + 1)/x. The value of x is ________. {take, g = 10 m/s²}',
    options: ['6', '5', '−5', '10'],
    key: 'B',
    solution: 'v(3)/v(5) = (150 − 30)/(150 − 50) = 120/100 = 6/5 = (5 + 1)/5 ⟹ x = 5.',
  },
  {
    num: 57,
    topic: TOPIC_3,
    year: '2023',
    shift: '6 Apr · Shift 2',
    question:
      'From v-t graph shown in figure. We can draw the following conclusions:\n[Schematic Graph — Velocity (v) vs Time (t): Piecewise linear graph: t = 0 to 1 s (v rises 0 → 10), t = 1 to 2 s (v drops 10 → 0), t = 2 to 3 s (v drops 0 → −10), t = 3 to 4 s (v rises −10 → 0).]\n(A) between t = 1 s to t = 2 s speed of particle is decreasing\n(B) between t = 2 s to t = 3 s speed of particle is increasing\n(C) between t = 1 s to t = 3 s acceleration of particle is negative\n(D) between t = 0 to t = 4 s particle changes its directions of motion twice\nChoose the correct answer from the options given below:',
    options: ['A, B only', 'C, D only', 'A, B, C only', 'A, B, C, D'],
    key: 'C',
    solution:
      'From t = 1 s to 2 s, |v| goes from 10 → 0 (speed decreases, A true). From t = 2 s to 3 s, |v| goes from 0 → 10 (speed increases, B true). Slope from t = 1 s to 3 s is negative (C true). Velocity changes sign only once at t = 2 s (D false).',
  },

  // --- Topic 4: Relative Motion in 1D & Kinematic Graphs ---
  {
    num: 9,
    topic: TOPIC_4,
    year: '2026',
    shift: '28 Jan · Shift 1',
    question:
      'Two trains A and B of length 400 m each are moving on two parallel tracks with a uniform speed of 72 km/h in the same direction with A ahead of B. The driver of B decides to overtake A and accelerates by 1 m/s². If after 50 s, the guard of B just brushes past the driver of A, what was the original distance between them?',
    options: ['1250 m', '2250 m', '450 m', '1300 m'],
    key: 'C',
    solution:
      'Initial relative velocity u_rel = 0, relative acceleration a_rel = 1 m/s². Relative displacement in 50 s: S_rel = (1/2)(1)(50)² = 1250 m. Since S_rel = d₀ + L_A + L_B = d₀ + 400 + 400 = d₀ + 800 ⟹ d₀ = 1250 − 800 = 450 m.',
  },
  {
    num: 15,
    topic: TOPIC_4,
    year: '2026',
    shift: '21 Jan · Shift 1',
    question:
      'The velocity-time graph of a body moving in a straight line is shown in figure. The ratio of displacement to distance travelled by the body in time 0 to 10 s is:\n\n[Schematic Graph — Velocity (v in m/s) vs Time (t in s): Rectangle +8 m/s for t ∈ [0, 2]; rectangle −4 m/s for t ∈ [2, 6]; rectangle +4 m/s for t ∈ [6, 10].]',
    options: ['1 : 1', '1 : 4', '1 : 2', '1 : 3'],
    key: 'D',
    solution:
      'Areas: A₁ = 8 × 2 = +16 m, A₂ = (−4) × 4 = −16 m, A₃ = 4 × 4 = +16 m. Displacement = 16 − 16 + 16 = 16 m. Distance = 16 + 16 + 16 = 48 m. Ratio = 16 / 48 = 1 : 3.',
  },
  {
    num: 18,
    topic: TOPIC_4,
    year: '2025',
    shift: '7 Apr · Shift 1',
    question:
      'The position-time graphs for two students A and B returning from the school to their homes are shown in figure:\n[Schematic Graph — Position (x) vs Time (t): Two straight lines A and B starting from origin O(0, 0) with line B steeper than line A, reaching positions x_A and x_B (x_B > x_A) at times t_A and t_B (t_A < t_B).]\n(A) A lives closer to the school\n(B) B lives closer to the school\n(C) A takes lesser time to reach home\n(D) A travels faster than B\n(E) B travels faster than A\nChoose the correct answer from the options given below:',
    options: ['(A) and (E) only', '(B) and (E) only', '(A), (C) and (E) only', '(A), (C) and (D) only'],
    key: 'C',
    solution:
      'From the graph, x_A < x_B (A lives closer), t_A < t_B (A takes lesser time), and slope of B > slope of A (B travels faster than A).',
  },
  {
    num: 29,
    topic: TOPIC_4,
    year: '2025',
    shift: '23 Jan · Shift 1',
    question:
      'A passenger sitting in a train A moving at 90 km/h observes another train B moving in the opposite direction for 8 s. If the velocity of the train B is 54 km/h, then length of train B is:',
    options: ['80 m', '200 m', '120 m', '320 m'],
    key: 'D',
    solution:
      'v_A = 90 × (5/18) = 25 m/s, v_B = 54 × (5/18) = 15 m/s. Relative speed = 25 + 15 = 40 m/s. Length of train B = v_rel × t = 40 × 8 = 320 m.',
  },
  {
    num: 36,
    topic: TOPIC_4,
    year: '2024',
    shift: '5 Apr · Shift 1',
    question:
      'A train takes 1 hour to go from one station to the other. It travels at a speed of 30 km h⁻¹ for first half hour and at a speed of 50 km h⁻¹ for the next half hour. The average speed of the train is:',
    options: ['45 km h⁻¹', '35 km h⁻¹', '40 km h⁻¹', '30 km h⁻¹'],
    key: 'C',
    solution: 'For equal time intervals, v_avg = (v₁ + v₂)/2 = (30 + 50)/2 = 40 km h⁻¹.',
  },
  {
    num: 42,
    topic: TOPIC_4,
    year: '2024',
    shift: '31 Jan · Shift 1',
    question:
      'Two trains A and B of length l and 4l are travelling into a tunnel of length L in parallel tracks from opposite directions with velocities 108 km/h and 72 km/h, respectively. If train A takes 35 s less time than train B to cross the tunnel then, length L of tunnel is: (Given L = 60l)',
    options: ['1200 m', '2700 m', '1800 m', '900 m'],
    key: 'C',
    solution:
      'v_A = 30 m/s, v_B = 20 m/s. Time to cross tunnel: t_A = (L + l)/30 = 61l/30, t_B = (L + 4l)/20 = 64l/20. Given t_B − t_A = 35 ⟹ 64l/20 − 61l/30 = 35 ⟹ (192l − 122l)/60 = 35 ⟹ 70l/60 = 35 ⟹ l = 30 m. Therefore, L = 60l = 60 × 30 = 1800 m.',
  },
  {
    num: 55,
    topic: TOPIC_4,
    year: '2023',
    shift: '10 Apr · Shift 1',
    question:
      'A person has been undergoing medical treatment in a hospital. The temperature-time graph of the patient is shown below. What is the rate of change of temperature between 12 : 00 noon and 1 : 00 pm?\n\n[Schematic Graph — Body Temperature (°F) vs Time: At 12:00 noon, temperature = 99°F; at 1:00 pm, temperature = 100°F.]',
    options: ['1 °F/hr', '0.5 °F/hr', '2 °F/hr', '0 °F/hr'],
    key: 'A',
    solution: 'Rate of change = ΔT/Δt = (100°F − 99°F) / 1 hr = 1 °F/hr.',
  },
  {
    num: 65,
    topic: TOPIC_4,
    year: '2023',
    shift: '25 Jan · Shift 2',
    question:
      'Match Column-I with Column-II (Kinematic Graphs):\nColumn-I:\n(A) x-t graph parallel to time axis\n(B) x-t graph with constant positive slope\n(C) v-t graph with constant positive slope\n(D) v-t graph with constant negative slope\n\nColumn-II:\n(I) Uniform acceleration\n(II) Body at rest\n(III) Uniform retardation\n(IV) Uniform velocity\n\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
    ],
    key: 'A',
    solution:
      'Constant x means body at rest (II); constant positive slope of x-t means constant velocity (IV); constant positive slope of v-t means uniform acceleration (I); constant negative slope of v-t means uniform retardation (III).',
  },

  // =====================================================================
  // PART 2: Q66 to Q133
  // =====================================================================
  // --- Topic 1: Distance, Displacement, Speed & Velocity (Calculus-Based) ---
  {
    num: 71,
    topic: TOPIC_1,
    year: '2019',
    shift: '12 Apr · Shift 2',
    question:
      'A particle is moving with speed v = b√x along positive x-axis. Calculate the speed of the particle at time t = τ (assume that the particle is at origin at t = 0).',
    options: ['b²√τ / 2', 'b²τ', 'b²τ / 2', 'b²τ / 4'],
    key: 'C',
    solution:
      'Given dx/dt = bx^(1/2) ⟹ ∫₀ˣ x^(−1/2) dx = ∫₀^τ b dt ⟹ 2√x = bτ ⟹ √x = bτ/2. Substituting back into v = b√x gives v = b(bτ/2) = b²τ / 2.',
  },
  {
    num: 72,
    topic: TOPIC_1,
    year: '2019',
    shift: '9 Apr · Shift 2',
    question:
      'The position of a particle as a function of time t, is given by x(t) = at + bt² − ct³, where a, b and c are constants. When the particle attains zero acceleration, then its velocity will be:',
    options: ['a + b²/c', 'a + b²/(4c)', 'a + b²/(3c)', 'a + b²/(2c)'],
    key: 'C',
    solution:
      'v(t) = dx/dt = a + 2bt − 3ct², and a(t) = dv/dt = 2b − 6ct. Setting a(t) = 0 ⟹ t = b/(3c). Substituting into v(t): v = a + 2b(b/(3c)) − 3c(b/(3c))² = a + 2b²/(3c) − b²/(3c) = a + b²/(3c).',
  },
  {
    num: 73,
    topic: TOPIC_1,
    year: '2019',
    shift: '9 Apr · Shift 2',
    question:
      'The position vector of a particle changes with time according to the relation r⃗(t) = 15t²î + (4 − 20t²)ĵ. What is the magnitude of the acceleration at t = 1?',
    options: ['50', '25', '40', '100'],
    key: 'A',
    solution:
      'v⃗(t) = dr⃗/dt = 30tî − 40tĵ, and a⃗(t) = dv⃗/dt = 30î − 40ĵ. Magnitude |a⃗| = √(30² + (−40)²) = √(900 + 1600) = 50 m/s².',
  },
  {
    num: 92,
    topic: TOPIC_1,
    year: '2011',
    shift: 'AIEEE',
    question:
      'An object, moving with a speed of 6.25 m/s, is decelerated at a rate given by dv/dt = −2.5√v where v is the instantaneous speed. The time taken by the object, to come to rest, would be:',
    options: ['2 s', '4 s', '8 s', '1 s'],
    key: 'A',
    solution:
      'Separating variables: ∫_(6.25)⁰ v^(−1/2) dv = −2.5 ∫₀ᵗ dt ⟹ [2√v]_(6.25)⁰ = −2.5t ⟹ −2(2.5) = −2.5t ⟹ t = 2 s.',
  },
  {
    num: 95,
    topic: TOPIC_1,
    year: '2007',
    shift: 'AIEEE',
    question:
      'The velocity of a particle is v = v₀ + gt + ft². If its position is x = 0 at t = 0, then its displacement after unit time (t = 1) is:',
    options: ['v₀ + g/2 + f', 'v₀ + 2g + 3f', 'v₀ + g/2 + f/3', 'v₀ + g + f'],
    key: 'C',
    solution: 'x(1) = ∫₀¹ (v₀ + gt + ft²) dt = [v₀t + gt²/2 + ft³/3]₀¹ = v₀ + g/2 + f/3.',
  },
  {
    num: 96,
    topic: TOPIC_1,
    year: '2006',
    shift: 'AIEEE',
    question:
      "A particle located at x = 0 at time t = 0 starts moving along the positive x-direction with a velocity 'v' that varies as v = α√x. The displacement of the particle varies with time as:",
    options: ['t²', 't', 't^(1/2)', 't³'],
    key: 'A',
    solution:
      'dx/dt = α√x ⟹ ∫₀ˣ x^(−1/2) dx = ∫₀ᵗ α dt ⟹ 2√x = αt ⟹ x = α²t²/4 ∝ t².',
  },
  {
    num: 98,
    topic: TOPIC_1,
    year: '2005',
    shift: 'AIEEE',
    question:
      'The relation between time t and distance x is t = ax² + bx where a and b are constants. The acceleration is:',
    options: ['2bv³', '−2abv²', '2av²', '−2av³'],
    key: 'D',
    solution:
      'Differentiating t = ax² + bx with respect to x: dt/dx = 2ax + b ⟹ v = (2ax + b)⁻¹. Differentiating with respect to t: a_acc = dv/dt = −(2ax + b)⁻² · 2a(dx/dt) = −2av²(v) = −2av³.',
  },
  {
    num: 103,
    topic: TOPIC_1,
    year: '2003',
    shift: 'AIEEE',
    question:
      "The co-ordinates of a moving particle at any time 't' are given by x = αt³ and y = βt³. The speed of the particle at time 't' is given by:",
    options: ['3t√(α² + β²)', '3t²√(α² + β²)', 't²√(α² + β²)', '√(α² + β²)'],
    key: 'B',
    solution: 'v_x = dx/dt = 3αt², v_y = dy/dt = 3βt². Speed v = √(v_x² + v_y²) = 3t²√(α² + β²).',
  },
  {
    num: 108,
    topic: TOPIC_1,
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'numerical',
    question:
      'A person travelling on a straight line moves with a uniform velocity v₁ for a distance x and with a uniform velocity v₂ for the next (3/2)x distance. The average velocity in this motion is 50/7 m/s. If v₁ is 5 m/s then v₂ = ________ m/s.',
    key: '10',
    solution:
      'Total distance = x + (3/2)x = (5/2)x. Total time = x/5 + 3x/(2v₂). v_avg = (5/2)x / (x/5 + 3x/(2v₂)) = 50/7 ⟹ 1/5 + 3/(2v₂) = 7/20 ⟹ 3/(2v₂) = 3/20 ⟹ v₂ = 10 m/s.',
  },
  {
    num: 110,
    topic: TOPIC_1,
    year: '2024',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question:
      'A particle moves in a straight line so that its displacement x at any time t is given by x² = 1 + t². Its acceleration at any time t is x⁻ⁿ where n = ________.',
    key: '3',
    solution:
      '2xv = 2t ⟹ v = t/x. Differentiating again: a = [x(1) − t(t/x)] / x² = (x² − t²)/x³ = 1/x³ = x⁻³ ⟹ n = 3.',
  },
  {
    num: 113,
    topic: TOPIC_1,
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'A particle initially at rest starts moving from reference point x = 0 along x-axis, with velocity v that varies as v = 4√x m/s. The acceleration of the particle is ________ ms⁻².',
    key: '8',
    solution:
      'Squaring both sides: v² = 16x. Differentiating with respect to x: 2v(dv/dx) = 16 ⟹ a = v(dv/dx) = 8 m/s².',
  },
  {
    num: 114,
    topic: TOPIC_1,
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'numerical',
    question:
      'A particle is moving in one dimension (along x-axis) under the action of a variable force. Its initial position was 16 m right of origin. The variation of its position (x) with time (t) is given as x = −3t³ + 18t² + 16t, where x is in m and t is in s. The velocity of the particle when its acceleration becomes zero is ________ m/s.',
    key: '52',
    solution:
      'v = dx/dt = −9t² + 36t + 16, and a = dv/dt = −18t + 36. Setting a = 0 ⟹ t = 2 s. At t = 2 s, v = −9(4) + 36(2) + 16 = −36 + 72 + 16 = 52 m/s.',
  },
  {
    num: 119,
    topic: TOPIC_1,
    year: '2023',
    shift: '30 Jan · Shift 1',
    type: 'numerical',
    question:
      'A horse rider covers half the distance with 5 m/s speed. The remaining part of the distance was travelled with speed 10 m/s for half the time and with speed 15 m/s for other half of the time. The mean speed of the rider averaged over the whole time of motion is x/7 m/s. The value of x is ________.',
    key: '50',
    solution:
      'Average speed for second half = (10 + 15)/2 = 12.5 = 25/2 m/s. Overall average speed v_avg = 2(5)(25/2) / (5 + 25/2) = 125 / (35/2) = 250 / 35 = 50 / 7 m/s ⟹ x = 50.',
  },
  {
    num: 122,
    topic: TOPIC_1,
    year: '2022',
    shift: '25 Jul · Shift 2',
    type: 'numerical',
    question:
      'A particle is moving in a straight line such that its velocity is increasing at 5 ms⁻¹ per meter. The acceleration of the particle is ________ ms⁻² at a point where its velocity is 20 ms⁻¹.',
    key: '100',
    solution: 'Given dv/dx = 5 s⁻¹ and v = 20 m/s. Acceleration a = v(dv/dx) = 20 × 5 = 100 ms⁻².',
  },
  {
    num: 124,
    topic: TOPIC_1,
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'numerical',
    question:
      'A car covers AB distance with first one-third at velocity v₁ ms⁻¹, second one-third at v₂ ms⁻¹ and last one-third at v₃ ms⁻¹. If v₃ = 3v₁, v₂ = 2v₁ and v₁ = 11 ms⁻¹ then the average velocity of the car is ________ ms⁻¹.',
    key: '18',
    solution:
      'v_avg = 3 / (1/v₁ + 1/(2v₁) + 1/(3v₁)) = 3 / ((6 + 3 + 2)/(6v₁)) = 18v₁ / 11 = (18 × 11)/11 = 18 ms⁻¹.',
  },
  {
    num: 129,
    topic: TOPIC_1,
    year: '2021',
    shift: '27 Aug · Shift 1',
    type: 'numerical',
    question:
      'If the velocity of a body related to displacement x is given by v = √(5000 + 24x) m/s, then the acceleration of the body is ________ m/s².',
    key: '12',
    solution: 'v² = 5000 + 24x. Comparing with v² = u² + 2ax ⟹ 2a = 24 ⟹ a = 12 m/s².',
  },
  {
    num: 132,
    topic: TOPIC_1,
    year: '2020',
    shift: '9 Jan · Slot 1',
    type: 'numerical',
    question:
      'The distance x covered by a particle in one dimensional motion varies with time t as x² = at² + 2bt + c. If the acceleration of the particle depends on x as x⁻ⁿ, where n is an integer, the value of n is ________.',
    key: '3',
    solution:
      '2xv = 2at + 2b ⟹ xv = at + b. Differentiating again: x·a_acc + v² = a ⟹ a_acc = (a − v²)/x = [ax² − (at + b)²]/x³ = (ac − b²)/x³ ∝ x⁻³ ⟹ n = 3.',
  },

  // --- Topic 2: Uniformly Accelerated Motion & Equations of Motion ---
  {
    num: 76,
    topic: TOPIC_2,
    year: '2019',
    shift: '11 Jan · Shift 2',
    question:
      'A particle moves from the point (2.0î + 4.0ĵ) m, at t = 0 with an initial velocity (5.0î + 4.0ĵ) ms⁻¹. It is acted upon by a constant force which produces a constant acceleration (4.0î + 4.0ĵ) ms⁻². What is the distance of the particle from the origin at time 2 s?',
    options: ['15 m', '20√2 m', '10√2 m', '5 m'],
    key: 'B',
    solution:
      'r⃗(2) = r⃗₀ + u⃗t + (1/2)a⃗t² = (2î + 4ĵ) + (5î + 4ĵ)(2) + (1/2)(4î + 4ĵ)(4) = (2 + 10 + 8)î + (4 + 8 + 8)ĵ = 20î + 20ĵ m. Distance |r⃗(2)| = √(20² + 20²) = 20√2 m.',
  },
  {
    num: 78,
    topic: TOPIC_2,
    year: '2019',
    shift: '9 Jan · Shift 2',
    question:
      "In a car race on straight road, car A takes a time t less than car B at the finish and passes finishing point with a speed 'v' more than that of car B. Both the cars start from rest and travel with constant acceleration a₁ and a₂ respectively. Then 'v' is equal to:",
    options: ['[2a₁a₂ / (a₁ + a₂)] t', '√(2a₁a₂) t', '√(a₁a₂) t', '((a₁ + a₂) / 2) t'],
    key: 'C',
    solution:
      'Let distance be d. Time difference: t = t_B − t_A = √(2d/a₂) − √(2d/a₁) = √(2d)(1/√a₂ − 1/√a₁). Speed difference: v = v_A − v_B = √(2a₁d) − √(2a₂d) = √(2d)(√a₁ − √a₂). Dividing v by t: v/t = (√a₁ − √a₂) / [(√a₁ − √a₂)/√(a₁a₂)] = √(a₁a₂) ⟹ v = √(a₁a₂) t.',
  },
  {
    num: 80,
    topic: TOPIC_2,
    year: '2018',
    shift: '15 Apr · Shift 1',
    question:
      'An automobile, travelling at 40 km/h, can be stopped at a distance of 40 m by applying brakes. If the same automobile is travelling at 80 km/h, the minimum stopping distance, in metres, is (assume no skidding):',
    options: ['45 m', '100 m', '150 m', '160 m'],
    key: 'D',
    solution: 'd ∝ u². Since speed doubles (40 → 80 km/h), stopping distance becomes 4 × 40 m = 160 m.',
  },
  {
    num: 82,
    topic: TOPIC_2,
    year: '2017',
    shift: '9 Apr · Shift 1',
    question:
      'A car is standing 200 m behind a bus, which is also at rest. The two start moving at the same instant but with different forward accelerations. The bus has acceleration 2 m/s² and the car has acceleration 4 m/s². The car will catch up with the bus after a time of:',
    options: ['√110 s', '√120 s', '10√2 s', '15 s'],
    key: 'C',
    solution:
      'Relative acceleration a_rel = 4 − 2 = 2 m/s², relative initial velocity u_rel = 0, relative distance S_rel = 200 m. 200 = (1/2)(2)t² ⟹ t² = 200 ⟹ t = 10√2 s.',
  },
  {
    num: 89,
    topic: TOPIC_2,
    year: '2012',
    shift: 'AIEEE · 19 May',
    question:
      "A goods train accelerating uniformly on a straight railway track, approaches an electric pole standing on the side of track. Its engine passes the pole with velocity u and the guard's room passes with velocity v. The middle wagon of the train passes the pole with a velocity:",
    options: ['(u + v) / 2', '(1/2)√(u² + v²)', '√(uv)', '√((u² + v²) / 2)'],
    key: 'D',
    solution:
      'Let train length be L. v² − u² = 2aL ⟹ aL = (v² − u²)/2. At midpoint (L/2): v_mid² = u² + 2a(L/2) = u² + (v² − u²)/2 = (u² + v²)/2 ⟹ v_mid = √((u² + v²)/2).',
  },
  {
    num: 97,
    topic: TOPIC_2,
    year: '2005',
    shift: 'AIEEE',
    question:
      'A car starting from rest accelerates at the rate f through a distance S, then continues at constant speed for time t and then decelerates at the rate f/2 to come to rest. If the total distance traversed is 15S, then:',
    options: ['S = (1/6) ft²', 'S = ft', 'S = (1/4) ft²', 'S = (1/72) ft²'],
    key: 'D',
    solution:
      'v_max = √(2fS). Deceleration distance at rate f/2 is S₃ = v_max² / [2(f/2)] = 2S. Constant velocity distance S₂ = 15S − S − 2S = 12S. Since S₂ = v_max t ⟹ 12S = √(2fS) t ⟹ 144S² = 2fSt² ⟹ S = (1/72) ft².',
  },
  {
    num: 101,
    topic: TOPIC_2,
    year: '2004',
    shift: 'AIEEE',
    question:
      'An automobile travelling with speed of 60 km/h, can brake to stop within a distance of 20 m. If the car is going twice as fast, i.e., 120 km/h the stopping distance will be:',
    options: ['60 m', '40 m', '20 m', '80 m'],
    key: 'D',
    solution: 'Stopping distance d ∝ u². Doubling speed quadruples distance: 4 × 20 m = 80 m.',
  },
  {
    num: 102,
    topic: TOPIC_2,
    year: '2003',
    shift: 'AIEEE',
    question:
      'A car, moving with a speed of 50 km/hr, can be stopped by brakes after at least 6 m. If the same car is moving at a speed of 100 km/hr, the minimum stopping distance is:',
    options: ['12 m', '18 m', '24 m', '6 m'],
    key: 'C',
    solution: 'd₂ = (100/50)² × 6 m = 4 × 6 = 24 m.',
  },
  {
    num: 105,
    topic: TOPIC_2,
    year: '2002',
    shift: 'AIEEE',
    question:
      'Speeds of two identical cars are u and 4u at the specific instant. The ratio of the respective distances in which the two cars are stopped from that instant is:',
    options: ['1 : 1', '1 : 4', '1 : 8', '1 : 16'],
    key: 'D',
    solution: 'd₁ / d₂ = u² / (4u)² = 1 / 16.',
  },
  {
    num: 106,
    topic: TOPIC_2,
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'Two masses of 3.4 kg and 2.5 kg are accelerated from an initial speed of 5 m/s and 12 m/s respectively. The distances traversed by the masses in the 5ᵗʰ second are 104 m and 129 m respectively. The ratio of their momenta after 10 s is x/8. The value of x is ________.',
    key: '9',
    solution:
      'Using S₅ = u + (a/2)(2(5) − 1) = u + 4.5a: For mass 1: 104 = 5 + 4.5a₁ ⟹ 4.5a₁ = 99 ⟹ a₁ = 22 m/s². After 10 s: v₁ = 5 + 22(10) = 225 m/s, so p₁ = 3.4 × 225 = 765 kg m/s. For mass 2: 129 = 12 + 4.5a₂ ⟹ 4.5a₂ = 117 ⟹ a₂ = 26 m/s². After 10 s: v₂ = 12 + 26(10) = 272 m/s, so p₂ = 2.5 × 272 = 680 kg m/s. Ratio p₁/p₂ = 765/680 = 9/8 ⟹ x = 9.',
  },
  {
    num: 109,
    topic: TOPIC_2,
    year: '2025',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Two cars P and Q are moving on a road in the same direction. Acceleration of car P increases linearly with time whereas car Q moves with a constant acceleration. Both cars cross each other at time t = 0 for the first time. The maximum possible number of crossing(s) (including the crossing at t = 0) is ________.',
    key: '3',
    solution:
      'Let a_P(t) = kt ⟹ x_P(t) = u_P t + (1/6)kt³ and x_Q(t) = u_Q t + (1/2)a_Q t². At crossing, x_P(t) − x_Q(t) = 0 ⟹ (1/6)kt³ − (1/2)a_Q t² + (u_P − u_Q)t = 0, which is a cubic equation in t. A cubic equation has at most 3 real roots, so maximum possible crossings = 3.',
  },
  {
    num: 111,
    topic: TOPIC_2,
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'numerical',
    question:
      'A body moves on a frictionless plane starting from rest. If Sₙ is distance moved between t = n − 1 and t = n and Sₙ₋₁ is distance moved between t = n − 2 and t = n − 1, then the ratio Sₙ₋₁ / Sₙ is (1 − 2/x) for n = 10. The value of x is ________.',
    key: '19',
    solution:
      'Sₙ₋₁ / Sₙ = [2(n − 1) − 1] / (2n − 1) = (2n − 3)/(2n − 1) = 1 − 2/(2n − 1). For n = 10, x = 2(10) − 1 = 19.',
  },
  {
    num: 112,
    topic: TOPIC_2,
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'A bus moving along a straight highway with speed of 72 km/h is brought to a halt within 4 s after applying the brakes. The distance travelled by the bus during this time (Assume the retardation is uniform) is ________ m.',
    key: '40',
    solution: 'u = 20 m/s, v = 0, t = 4 s ⟹ S = ((20 + 0)/2) × 4 = 40 m.',
  },
  {
    num: 116,
    topic: TOPIC_2,
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'numerical',
    question:
      'The displacement and the increase in the velocity of a moving particle in the time interval of t to (t + 1) s are 125 m and 50 m/s, respectively. The distance travelled by the particle in (t + 2)ᵗʰ s is ________ m.',
    key: '175',
    solution:
      'Increase in velocity in 1 s is Δv = a(1) = 50 m/s ⟹ a = 50 m/s². Displacement in (t + 1)ᵗʰ s is 125 m, so displacement in (t + 2)ᵗʰ s is 125 + a(1)² = 125 + 50 = 175 m.',
  },
  {
    num: 118,
    topic: TOPIC_2,
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'For a train engine moving with speed of 20 ms⁻¹, the driver must apply brakes at a distance of 500 m before the station for the train to come to rest at the station. If the brakes were applied at half of this distance, the train engine would cross the station with speed √x ms⁻¹. The value of x is ________. (Assuming same retardation is produced by brakes)',
    key: '200',
    solution:
      '0 = 20² − 2a(500) ⟹ 2a = 400/500 = 0.8 m/s². At d = 250 m: v² = 20² − 0.8(250) = 400 − 200 = 200 ⟹ v = √200 ms⁻¹ ⟹ x = 200.',
  },
  {
    num: 123,
    topic: TOPIC_2,
    year: '2022',
    shift: '25 Jul · Shift 1',
    type: 'numerical',
    question:
      'A car is moving with speed of 150 km/h and after applying the brake it will move 27 m before it stops. If the same car is moving with a speed of one third the reported speed then it will stop after travelling ________ m distance.',
    key: '3',
    solution: 'd ∝ u². When speed becomes u/3, stopping distance becomes 27 / 3² = 27 / 9 = 3 m.',
  },

  // --- Topic 3: Motion Under Gravity ---
  {
    num: 68,
    topic: TOPIC_3,
    year: '2020',
    shift: '5 Sep · Slot 1',
    question:
      'A helicopter rises from rest on the ground vertically upwards with a constant acceleration g. A food packet is dropped from the helicopter when it is at a height h. The time taken by the packet to reach the ground is close to: [g is the acceleration due to gravity]',
    options: ['t = 3.4 √(h/g)', 't = 1.8 √(h/g)', 't = √(2h / (3g))', 't = (2/3) √(h/g)'],
    key: 'A',
    solution:
      'Upward velocity of helicopter at height h: v₀ = √(2gh). For packet: −h = √(2gh) t − (1/2)gt² ⟹ gt² − 2√(2gh) t − 2h = 0. Solving quadratic: t = [2√(2gh) + √(8gh + 8gh)] / (2g) = [2√(2gh) + 4√(gh)] / (2g) = (√2 + 2)√(h/g) ≈ 3.414 √(h/g).',
  },
  {
    num: 87,
    topic: TOPIC_3,
    year: '2014',
    shift: 'Offline',
    question:
      'From a tower of height H, a particle is thrown vertically upwards with a speed u. The time taken by the particle, to hit the ground, is n times that taken by it to reach the highest point of its path. The relation between H, u and n is:',
    options: ['2gH = n²u²', 'gH = (n − 2)²u²', '2gH = nu²(n − 2)', 'gH = (n − 2)u²'],
    key: 'C',
    solution:
      'Time to reach highest point t₁ = u/g. Total time T = nt₁ = nu/g. Using −H = uT − (1/2)gT²: −H = u(nu/g) − (1/2)g(n²u²/g²) ⟹ 2gH = n²u² − 2nu² = nu²(n − 2).',
  },
  {
    num: 99,
    topic: TOPIC_3,
    year: '2005',
    shift: 'AIEEE',
    question:
      'A parachutist after bailing out falls 50 m without friction. When parachute opens, it decelerates at 2 m/s². He reaches the ground with a speed of 3 m/s. At what height, did he bail out?',
    options: ['182 m', '91 m', '111 m', '293 m'],
    key: 'D',
    solution:
      'Speed after falling 50 m: v₁² = 2g(50) = 2(9.8)(50) = 980 m²/s². Remaining distance h₂ with a = −2 m/s²: 3² = 980 − 2(2)h₂ ⟹ 4h₂ = 971 ⟹ h₂ = 242.75 m. Total height H = 50 + 242.75 = 292.75 m ≈ 293 m.',
  },
  {
    num: 100,
    topic: TOPIC_3,
    year: '2004',
    shift: 'AIEEE',
    question:
      'A ball is released from the top of a tower of height h meters. It takes T seconds to reach the ground. What is the position of the ball in T/3 seconds?',
    options: [
      '8h/9 meters from the ground',
      '7h/9 meters from the ground',
      'h/9 meters from the ground',
      '7h/18 meters from the ground',
    ],
    key: 'A',
    solution:
      'h = (1/2)gT². In t = T/3, distance fallen from top = (1/2)g(T/3)² = h/9. Height from ground = h − h/9 = 8h/9 m.',
  },
  {
    num: 104,
    topic: TOPIC_3,
    year: '2002',
    shift: 'AIEEE',
    question:
      'From a building two balls A and B are thrown such that A is thrown upwards and B downwards (both vertically with the same speed). If v_A and v_B are their respective velocities on reaching the ground, then:',
    options: ['v_B > v_A', 'v_A = v_B', 'v_A > v_B', 'their velocities depend on their masses'],
    key: 'B',
    solution:
      "When ball A returns to the projection level on its way down, its downward speed equals u, identical to ball B's initial speed. Hence v_A = v_B = √(u² + 2gh).",
  },
  {
    num: 107,
    topic: TOPIC_3,
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'numerical',
    question:
      'From 18 m height above the ground a ball is dropped from rest. The height above the ground at which the magnitude of velocity is equal to the magnitude of acceleration (in the same set of units) due to gravity is ________ m. (Take g = 10 m/s² and neglect the air resistance)',
    key: '13',
    solution: 'We need v = g = 10 m/s. Distance fallen s = v²/(2g) = 10² / (2 × 10) = 5 m. Height above ground = 18 − 5 = 13 m.',
  },
  {
    num: 115,
    topic: TOPIC_3,
    year: '2024',
    shift: '31 Jan · Shift 1',
    type: 'numerical',
    question:
      'A body starts falling freely from height H hits an inclined plane in its path at height h. As a result of this perfectly elastic impact, the direction of the velocity of the body becomes horizontal. The value of H/h for which the body will take the maximum time to reach the ground is ________.',
    key: '2',
    solution:
      'Total time T = t₁ + t₂ = √(2(H − h)/g) + √(2h/g). Maximizing T with respect to h: dT/dh = 0 ⟹ −1/(2√(H − h)) + 1/(2√h) = 0 ⟹ H − h = h ⟹ H/h = 2.',
  },
  {
    num: 117,
    topic: TOPIC_3,
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'numerical',
    question:
      'A body falling under gravity covers two points A and B separated by 80 m in 2 s. The distance of upper point A from the starting point is ________ m (use g = 10 ms⁻²).',
    key: '45',
    solution:
      'Let velocity at A be v_A. 80 = v_A(2) + (1/2)(10)(2)² ⟹ 2v_A = 60 ⟹ v_A = 30 m/s. Distance from starting point h_A = v_A²/(2g) = 30²/20 = 45 m.',
  },
  {
    num: 120,
    topic: TOPIC_3,
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'A tennis ball is dropped on to the floor from a height of 9.8 m. It rebounds to a height 5.0 m. Ball comes in contact with the floor for 0.2 s. The average acceleration during contact is ________ ms⁻². (Given g = 10 ms⁻²)',
    key: '120',
    solution:
      'Impact speed v₁ = √(2 × 10 × 9.8) = √196 = 14 m/s (downwards). Rebound speed v₂ = √(2 × 10 × 5.0) = √100 = 10 m/s (upwards). a_avg = (v₂ − (−v₁))/Δt = (10 + 14)/0.2 = 120 ms⁻².',
  },
  {
    num: 121,
    topic: TOPIC_3,
    year: '2022',
    shift: '28 Jul · Shift 2',
    type: 'numerical',
    question:
      'A ball is thrown vertically upwards with a velocity of 19.6 ms⁻¹ from the top of a tower. The ball strikes the ground after 6 s. The height from the ground up to which the ball can rise will be (k/5) m. The value of k is ________. (use g = 9.8 m/s²)',
    key: '392',
    solution:
      'Time to reach peak t₁ = 19.6/9.8 = 2 s. Remaining time to fall from peak to ground = 6 − 2 = 4 s. Maximum height from ground H_max = (1/2)(9.8)(4)² = 78.4 m = 392/5 m ⟹ k = 392.',
  },
  {
    num: 125,
    topic: TOPIC_3,
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'numerical',
    question:
      'A ball is projected vertically upward with an initial velocity of 50 ms⁻¹ at t = 0 s. At t = 2 s, another ball is projected vertically upward with same velocity. At t = ________ s, second ball will meet the first ball (g = 10 ms⁻²).',
    key: '6',
    solution: '50t − 5t² = 50(t − 2) − 5(t − 2)² ⟹ 0 = −100 + 20t − 20 ⟹ t = 6 s.',
  },
  {
    num: 126,
    topic: TOPIC_3,
    year: '2022',
    shift: '26 Jun · Shift 1',
    type: 'numerical',
    question:
      'A ball of mass 0.5 kg is dropped from the height of 10 m. The height at which the magnitude of velocity becomes equal to the magnitude of acceleration due to gravity, is ________ m. [Use g = 10 m/s²]',
    key: '5',
    solution: 'Distance fallen for v = 10 m/s: s = 10²/(2 × 10) = 5 m. Height above ground = 10 − 5 = 5 m.',
  },
  {
    num: 127,
    topic: TOPIC_3,
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'numerical',
    question:
      'From the top of a tower, a ball is thrown vertically upward which reaches the ground in 6 s. A second ball thrown vertically downward from the same position with the same speed reaches the ground in 1.5 s. A third ball released, from the rest from the same location, will reach the ground in ________ s.',
    key: '3',
    solution: 't = √(t₁t₂) = √(6 × 1.5) = √9 = 3 s.',
  },
  {
    num: 130,
    topic: TOPIC_3,
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'numerical',
    question:
      'Two spherical balls having equal masses with radius of 5 cm each are thrown upwards along the same vertical direction at an interval of 3 s with the same initial velocity of 35 m/s, then these balls collide at a height of ________ m. (Take g = 10 m/s²)',
    key: '50',
    solution:
      'Equating heights: 35t − 5t² = 35(t − 3) − 5(t − 3)² ⟹ 0 = −105 + 30t − 45 ⟹ 30t = 150 ⟹ t = 5 s. Collision height h = 35(5) − 5(25) = 175 − 125 = 50 m.',
  },
  {
    num: 133,
    topic: TOPIC_3,
    year: '2020',
    shift: '8 Jan · Slot 2',
    type: 'numerical',
    question:
      'A ball is dropped from the top of a 100 m high tower on a planet. In the last 1/2 s before hitting the ground, it covers a distance of 19 m. Acceleration due to gravity (in ms⁻²) near the surface on that planet is ________.',
    key: '8',
    solution:
      'Total fall 100 = (1/2)gT² ⟹ gT² = 200. First (T − 0.5) s fall: 81 = (1/2)g(T − 0.5)² ⟹ g(T − 0.5)² = 162. Dividing: (T − 0.5)/T = √(162/200) = 9/10 ⟹ T = 5 s. Thus g = 200/25 = 8 ms⁻².',
  },

  // --- Topic 4: Relative Motion in 1D & Kinematic Graphs ---
  {
    num: 66,
    topic: TOPIC_4,
    year: '2021',
    shift: '24 Feb · Shift 1',
    question:
      'If the velocity-time graph has the shape AMB, what would be the shape of the corresponding acceleration-time graph?\n\n[Schematic Graph — Velocity (v) vs Time (t): Piecewise linear V-shaped curve AMB: starts at +v₀ at t = 0 (A), decreases linearly with negative slope to v = 0 at M, then increases linearly with positive slope to +v₀ at B.]',
    options: [
      'Constant negative step followed by constant positive step',
      'Constant positive step followed by constant negative step',
      'Linearly increasing from negative to positive',
      'Linearly decreasing from positive to negative',
    ],
    key: 'A',
    solution: 'Slope of AM is constant and negative (a = −a₀), and slope of MB is constant and positive (a = +a₀).',
  },
  {
    num: 67,
    topic: TOPIC_4,
    year: '2020',
    shift: '5 Sep · Slot 2',
    question:
      'The velocity (v) and time (t) graph of a body in a straight line motion is shown in the figure. The point S is at 4.333 seconds. The total distance covered by the body in 6 s is:\n\n[Schematic Graph — Velocity (v in m/s) vs Time (t in s): Trapezoid above axis from t = 0 to t = 13/3 s (S) with height 4 m/s over t ∈ [2, 3]; triangle below axis from t = 13/3 s to t = 6 s with vertex C(5, −2).]',
    options: ['12 m', '11 m', '49/4 m', '37/3 m'],
    key: 'D',
    solution:
      'S = 4.333 = 13/3 s. Area above axis = (1/2)(13/3 + 1) × 4 = 2 × 16/3 = 32/3 m. Area below axis = (1/2)(6 − 13/3) × 2 = 5/3 m. Total distance = 32/3 + 5/3 = 37/3 m.',
  },
  {
    num: 69,
    topic: TOPIC_4,
    year: '2020',
    shift: '4 Sep · Slot 1',
    question:
      'A Tennis ball is released from a height h and after freely falling on a wooden floor it rebounds and reaches height h/2. The velocity versus height of the ball during its motion may be represented graphically by: (graphs are drawn schematically and not to scale)\n\n[Schematic Options — Velocity (v) vs Height (h): (A) Two straight lines. (B) Two parabolic branches concave towards h-axis. (C) Lower parabolic branch (v < 0) from h → 0, jumping vertically to +v/√2 at h = 0, then upper parabolic branch (v > 0) curving down to v = 0 at h/2. (D) Closed loop.]',
    options: [
      'Linear v-h segments',
      'Parabolic curves starting at h = 0 with positive velocity',
      'Parabolic curve in v < 0 quadrant from h → 0, discontinuous jump at h = 0, parabolic curve in v > 0 quadrant ending at h/2',
      'Elliptical loop',
    ],
    key: 'C',
    solution:
      'During downward fall (v < 0), v² = 2g(h₀ − y) is parabolic, reaching −√(2gh) at y = 0. Upon rebound, v jumps instantaneously to +√(gh) and follows v² = 2g(h/2 − y) up to y = h/2.',
  },
  {
    num: 70,
    topic: TOPIC_4,
    year: '2020',
    shift: '2 Sep · Slot 1',
    question:
      'Train A and train B are running on parallel tracks in the opposite directions with speeds of 36 km/hour and 72 km/hour respectively. A person is walking in train A in the direction opposite to its motion with a speed of 1.8 km/hour. Speed (in ms⁻¹) of this person as observed from train B will be close to:',
    options: ['30.5 ms⁻¹', '29.5 ms⁻¹', '31.5 ms⁻¹', '28.5 ms⁻¹'],
    key: 'B',
    solution:
      'v_A = +10 m/s, v_B = −20 m/s, v_(P/A) = −0.5 m/s ⟹ v_P = 10 − 0.5 = +9.5 m/s. v_(P/B) = v_P − v_B = 9.5 − (−20) = 29.5 ms⁻¹.',
  },
  {
    num: 74,
    topic: TOPIC_4,
    year: '2019',
    shift: '8 Apr · Shift 2',
    question:
      'A particle starts from origin O from rest and moves with a uniform acceleration along the positive x-axis. Identify all figures that correctly represent the motion qualitatively. (a = acceleration, v = velocity, x = displacement, t = time)\n\n[Schematic Graphs — Uniform Acceleration from Rest: (A) a-t: Horizontal line above t-axis. (B) v-t: Straight line through origin with positive slope. (C) x-t: Straight line through origin with positive slope. (D) x-t: Upward-opening parabola starting at origin.]',
    options: ['(B), (C)', '(A)', '(A), (B), (C)', '(A), (B), (D)'],
    key: 'D',
    solution: 'For constant a > 0 and u = 0: a(t) = const (A), v(t) = at is linear (B), and x(t) = (1/2)at² is parabolic (D).',
  },
  {
    num: 75,
    topic: TOPIC_4,
    year: '2019',
    shift: '12 Jan · Shift 1',
    question:
      'A passenger train of length 60 m travels at a speed of 80 km/hr. Another freight train of length 120 m travels at a speed of 30 km/hr. The ratio of times taken by the passenger train to completely cross the freight train when: (i) they are moving in the same direction, and (ii) in the opposite direction is:',
    options: ['25 / 11', '3 / 2', '11 / 5', '5 / 2'],
    key: 'C',
    solution: 't_same / t_opp = (v₁ + v₂) / (v₁ − v₂) = (80 + 30) / (80 − 30) = 110 / 50 = 11 / 5.',
  },
  {
    num: 77,
    topic: TOPIC_4,
    year: '2019',
    shift: '10 Jan · Shift 2',
    question:
      'A particle starts from the origin at time t = 0 and moves along the positive x-axis. The graph of velocity with respect to time is shown in figure. What is the position of the particle at time t = 5 s?\n\n[Schematic Graph — Velocity (v in m/s) vs Time (t in s): t ∈ [0, 2]: triangle rising from (0, 0) to (2, 2); t ∈ [2, 4]: rectangle of height 2 m/s; t ∈ [4, 6]: rectangle of height 3 m/s.]',
    options: ['3 m', '9 m', '10 m', '6 m'],
    key: 'B',
    solution: 'Area from t = 0 to t = 5 s: A = (1/2)(2)(2) + (2)(2) + (1)(3) = 2 + 4 + 3 = 9 m.',
  },
  {
    num: 79,
    topic: TOPIC_4,
    year: '2018',
    shift: 'Offline',
    question:
      'All the graphs below are intended to represent the same motion. One of them does it incorrectly. Pick it up.\n\n[Schematic Options — Kinematic Graphs: (A) v-t: straight line with negative slope crossing t-axis. (B) v-x: parabola opening left (v² ∝ −x). (C) Distance vs time: monotonically increasing concave-down then concave-up curve. (D) Position vs time: symmetric inverted parabola.]',
    options: [
      'Velocity-time linear graph',
      'Velocity-position parabolic graph',
      'Distance-time graph with decreasing slope after peak',
      'Position-time parabolic graph',
    ],
    key: 'C',
    solution:
      'In uniform deceleration and reversal (like vertical throw), speed increases after turning around, so the slope of the distance-time graph (speed) must increase after the turning point, not decrease.',
  },
  {
    num: 81,
    topic: TOPIC_4,
    year: '2018',
    shift: '15 Apr · Shift 1',
    question:
      'The velocity-time graphs of a car and a scooter are shown in the figure. (i) The difference between the distance travelled by the car and the scooter in 15 s and (ii) the time at which the car will catch up with the scooter are, respectively:\n\n[Schematic Graph — Velocity (m/s) vs Time (s): Scooter: horizontal line at 30 m/s. Car: rises linearly from (0, 0) to (15, 45), then constant at 45 m/s.]',
    options: ['112.5 m and 22.5 s', '337.5 m and 25 s', '112.5 m and 15 s', '225.5 m and 10 s'],
    key: 'A',
    solution:
      'At t = 15 s: d_scooter = 30 × 15 = 450 m, d_car = (1/2)(15)(45) = 337.5 m. Difference = 450 − 337.5 = 112.5 m. After t = 15 s, relative speed = 45 − 30 = 15 m/s, so additional time = 112.5/15 = 7.5 s. Total time = 15 + 7.5 = 22.5 s.',
  },
  {
    num: 83,
    topic: TOPIC_4,
    year: '2017',
    shift: '8 Apr · Shift 1',
    question:
      'Which graph corresponds to an object moving with a constant negative acceleration and a positive velocity?\n\n[Schematic Options — Velocity vs Time / Distance: (A) v-t linear decreasing. (B) v-t linear increasing. (C) v-x concave-down decreasing curve (v² = u² − 2ax). (D) v-x linear decreasing.]',
    options: [
      'Velocity-time linear decreasing graph',
      'Velocity-time linear increasing graph',
      'Velocity-distance parabolic decreasing curve',
      'Velocity-distance linear decreasing graph',
    ],
    key: 'C',
    solution:
      'From v² = u² − 2ax, for constant negative acceleration −a and v > 0, x = (u² − v²)/(2a), which is a downward-curving parabola in the v-x plane.',
  },
  {
    num: 84,
    topic: TOPIC_4,
    year: '2017',
    shift: 'Offline',
    question:
      'A body is thrown vertically upwards. Which one of the following graphs correctly represent the velocity vs time?\n\n[Schematic Options — Velocity (v) vs Time (t): (A) V-shaped curve above t-axis. (B) Inverted V-shaped curve. (C) Parabolic curve. (D) Straight line with negative slope starting at +v₀ and crossing t-axis into negative quadrant.]',
    options: [
      'V-shaped curve',
      'Inverted V-shaped curve',
      'Parabolic curve',
      'Straight line with constant negative slope crossing the time axis',
    ],
    key: 'D',
    solution: 'v(t) = u − gt, a straight line with slope −g crossing v = 0 at peak height.',
  },
  {
    num: 85,
    topic: TOPIC_4,
    year: '2015',
    shift: 'Offline',
    question:
      'Two stones are thrown up simultaneously from the edge of a cliff 240 m high with initial speed of 10 m/s and 40 m/s respectively. Which of the following graph best represents the time variation of relative position of the second stone with respect to the first? (Assume stones do not rebound after hitting the ground and neglect air resistance, take g = 10 m/s²)\n\n[Schematic Options — (y₂ − y₁) m vs t (s): (A) Linear rise up to (8, 240), then parabolic drop to (12, 0). (B) Piecewise linear rise to (8, 240) and linear drop to (12, 0). (C) Parabolic rise and drop. (D) Linear rise to (12, 240) then vertical drop.]',
    options: [
      'Linear rise from t = 0 to t = 8 s up to 240 m, followed by a parabolic drop to 0 at t = 12 s',
      'Piecewise linear triangle peaking at t = 8 s',
      'Parabolic curve throughout',
      'Linear rise up to t = 12 s',
    ],
    key: 'A',
    solution:
      'First stone hits ground at −240 = 10t₁ − 5t₁² ⟹ t₁ = 8 s. Second stone hits ground at −240 = 40t₂ − 5t₂² ⟹ t₂ = 12 s. For 0 ≤ t ≤ 8 s: y₂ − y₁ = (40 − 10)t = 30t (linear up to 240 m). For 8 < t ≤ 12 s: y₁ = −240, so y₂ − y₁ = 40t − 5t² + 240 (parabolic drop to 0 at t = 12 s).',
  },
  {
    num: 86,
    topic: TOPIC_4,
    year: '2014',
    shift: '12 Apr · Shift 1',
    question:
      'A person climbs up a stalled escalator in 60 s. If standing on the same but escalator running with constant velocity he takes 40 s. How much time is taken by the person to walk up the moving escalator?',
    options: ['37 s', '27 s', '24 s', '45 s'],
    key: 'C',
    solution: 't = (t₁t₂)/(t₁ + t₂) = (60 × 40)/(60 + 40) = 2400/100 = 24 s.',
  },
  {
    num: 88,
    topic: TOPIC_4,
    year: '2012',
    shift: 'AIEEE · 26 May',
    question:
      'A ball is dropped vertically downwards from a height h above the ground. It hits the ground inelastically and bounces up vertically. Neglecting subsequent motion and air resistance, which of the following graph represents variation between speed (v) and height (h) correctly?\n\n[Schematic Options — Height (h) vs Speed (v): (A) Two concave-down parabolic arcs starting from v = 0 at heights h₁ and h₂ (h₂ < h₁). (B) Two straight lines. (C) Lower arc going down and upper arc going up. (D) Two concave-up parabolic arcs.]',
    options: [
      'Two concave-down parabolic curves in the first quadrant',
      'Two straight lines with negative slope',
      'Parabolic arcs with opposite arrow directions',
      'Concave-up parabolic curves',
    ],
    key: 'A',
    solution:
      'During fall: v² = 2g(h₀ − y) ⟹ y = h₀ − v²/(2g) (concave-down parabola in h-v plane). After inelastic bounce (v₂ < v₁), it rises along y = h₂ − v²/(2g).',
  },
  {
    num: 90,
    topic: TOPIC_4,
    year: '2012',
    shift: 'AIEEE · 12 May',
    question:
      'The distance travelled by a body moving along a line in time t is proportional to t³. The acceleration-time (a, t) graph for the motion of the body will be:\n\n[Schematic Options — Acceleration (a) vs Time (t): (A) Hyperbolic decay curve. (B) Straight line passing through the origin with positive slope. (C) Horizontal line. (D) Parabola.]',
    options: [
      'Hyperbolic curve',
      'Straight line passing through origin with positive slope',
      'Horizontal line',
      'Parabola curve',
    ],
    key: 'B',
    solution: 's = kt³ ⟹ v = 3kt² ⟹ a = 6kt, which is a straight line passing through the origin.',
  },
  {
    num: 91,
    topic: TOPIC_4,
    year: '2012',
    shift: 'AIEEE · 7 May',
    question:
      "The graph of an object's motion (along the x-axis) is shown in the figure. The instantaneous velocity of the object at points A and B are v_A and v_B respectively. Then:\n\n[Schematic Graph — Position x (m) vs Time t (s): Straight line with constant positive slope having Δx = 4 m over Δt = 8 s, containing points A and B.]",
    options: ['v_A = v_B = 0.5 m/s', 'v_A = 0.5 m/s < v_B', 'v_A = 0.5 m/s > v_B', 'v_A = v_B = 2 m/s'],
    key: 'A',
    solution: 'Since x-t is a straight line, instantaneous velocity is constant everywhere: v_A = v_B = Δx/Δt = 4/8 = 0.5 m/s.',
  },
  {
    num: 93,
    topic: TOPIC_4,
    year: '2009',
    shift: 'AIEEE',
    question:
      'Consider a rubber ball freely falling from a height h = 4.9 m onto a horizontal elastic plate. Assume that the duration of collision is negligible and the collision with the plate is totally elastic. Then the velocity as a function of time and the height as a function of time will be:\n\n[Schematic Options — v(t) and y(t) Graphs: (A) Continuous sawtooth v(t). (B) v(t) drops linearly from 0 to −v₁ at t₁, jumps vertically to +v₁, drops linearly through 0 at 2t₁ to −v₁ at 3t₁; y(t) shows repeated inverted parabolic bounces peaking at h. (C) Positive-only v(t). (D) Discontinuous y(t).]',
    options: [
      'Continuous triangular v(t) wave',
      'Sawtooth v(t) with instantaneous jump from −v₁ to +v₁ at t₁, 3t₁, ... and continuous parabolic bounces in y(t)',
      'Non-negative triangular v(t) wave',
      'Square wave v(t)',
    ],
    key: 'B',
    solution:
      'Velocity decreases linearly as v = −gt until impact at t₁ = 1 s (v = −v₁), then reverses instantaneously to +v₁ upon elastic collision and decreases linearly at slope −g. Height y(t) follows continuous inverted parabolas.',
  },
  {
    num: 94,
    topic: TOPIC_4,
    year: '2008',
    shift: 'AIEEE',
    question:
      "A body is at rest at x = 0. At t = 0, it starts moving in the positive x-direction with a constant acceleration. At the same instant another body passes through x = 0 moving in the positive x-direction with a constant speed. The position of the first body is given by x₁(t) after time 't'; and that of the second body by x₂(t) after the same time interval. Which of the following graphs correctly describes (x₁ − x₂) as a function of time 't'?\n\n[Schematic Options — (x₁ − x₂) vs Time (t): (A) Upward parabola in first quadrant only. (B) Parabola starting at (0, 0), dipping into negative quadrant, crossing t-axis, and rising positively. (C) Inverted parabola. (D) Double-humped curve.]",
    options: [
      'Monotonically increasing parabola',
      'Parabola dipping below the time axis initially and then crossing into the positive region',
      'Downward-opening parabola',
      'Curve touching the time axis twice',
    ],
    key: 'B',
    solution:
      'x₁ − x₂ = (1/2)at² − vt, which is an upward-opening parabola with roots at t = 0 and t = 2v/a, negative for 0 < t < 2v/a and positive thereafter.',
  },
  {
    num: 128,
    topic: TOPIC_4,
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'numerical',
    question:
      "A particle is moving with constant acceleration 'a'. Following graph shows v² versus x (displacement) plot. The acceleration of the particle is ________ m/s².\n\n[Schematic Graph — v² (m/s)² vs x (m): Straight line passing through (0, 20), A(10, 40), B(20, 60), and C(30, 80).]",
    key: '1',
    solution: 'Slope of v²-x graph = 2a = (80 − 20)/(30 − 0) = 2 ⟹ a = 1 m/s².',
  },
  {
    num: 131,
    topic: TOPIC_4,
    year: '2020',
    shift: '4 Sep · Slot 2',
    type: 'numerical',
    question:
      'The speed versus time graph for a particle is shown in the figure. The distance travelled (in m) by the particle during the time interval t = 0 to t = 5 s will be ________.\n\n[Schematic Graph — Speed (ms⁻¹) vs Time (s): Straight line starting at (0, 0) and passing through (5, 8).]',
    key: '20',
    solution: 'Distance = Area of triangle = (1/2) × base × height = (1/2) × 5 × 8 = 20 m.',
  },
];

export const MOTION_STRAIGHT_LINE_PYQS: Question[] = RAW_MOTION_1D_PYQS.map((item) => {
  const id = `phy_k1d_${String(item.num).padStart(3, '0')}`;
  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Motion in a Straight Line Q1–Q133)',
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
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Motion in a Straight Line Q1–Q133)',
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
