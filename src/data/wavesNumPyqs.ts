export type WavesAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type WavesTopic =
  | 'Travelling Waves & Superposition'
  | 'Standing Waves (Strings & Pipes) & Beats';

export interface RawWavesQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: WavesTopic;
  year: number;
  shift: string;
  question: string;
  options?: [string, string, string, string];
  key: string;
  solution: string;
  isUngraded?: boolean;
  isMultiCorrectNote?: string;
  isOutOfSyllabus?: boolean;
}

export const RAW_WAVES_NUM_PYQS: RawWavesQuestion[] = [
  {
    num: 1,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Morning Shift',
    question:
      'A transverse wave on a string is described by y = 3 sin(36t + 0.018x + π/4), where x, y are in cm and t in seconds. The least distance between the two successive crests in the wave is ____ cm. (Nearest integer)\n(π = 3.14)',
    key: '349',
    solution:
      'The least distance between two successive crests equals wavelength λ = 2π / k. With k = 0.018 cm⁻¹ and π = 3.14, λ = 6.28 / 0.018 ≈ 348.89 cm ≈ 349 cm.',
  },
  {
    num: 2,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 28th January Evening Shift',
    question:
      'Two tuning forks A and B are sounded together giving rise to 8 beats in 2 s. When fork A is loaded with wax, the beat frequency is reduced to 4 beats in 2 s. If the original frequency of tuning fork B is 380 Hz then original frequency of tuning fork A is _________ Hz.',
    key: '384',
    solution:
      'Initial beat frequency is 8/2 = 4 Hz, so f_A = 380 ± 4 Hz (384 Hz or 376 Hz). Loading A with wax lowers f_A, and the beat frequency decreases to 4/2 = 2 Hz. This happens only if f_A > f_B initially, so f_A = 380 + 4 = 384 Hz.',
  },
  {
    num: 3,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Evening Shift',
    question:
      'The velocity of sound in air is doubled when the temperature is raised from 0°C to α°C. The value of α is ____.',
    key: '819',
    solution:
      'Speed of sound v ∝ √T (with T in kelvin). For v₂ = 2v₁, T₂ = 4T₁ = 4 × 273 K = 1092 K. Converting to Celsius: α = 1092 − 273 = 819°C.',
  },
  {
    num: 4,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Morning Shift',
    question:
      'Two loudspeakers (L₁ and L₂) are placed with a separation of 10 m, as shown in figure. Both speakers are fed with an audio input signal of same frequency with constant volume. A voice recorder, initially at point A, at equidistant to both loudspeakers, is moved by 25 m along the line AB while monitoring the audio signal. The measured signal was found to undergo 10 cycles of minima and maxima during the movement. The frequency of the input signal is ____ Hz (Speed of sound in air is 324 m/s and √5 = 2.23)',
    key: '600',
    solution:
      'At A, path difference Δx = 0 (central maximum). At B (25 m above A), L₁B = √(40² + 20²) = 20√5 = 44.6 m and L₂B = √(40² + 30²) = 50 m, so Δx = 50 − 44.6 = 5.4 m. Going through 10 cycles of maxima/minima corresponds to Δx = 10λ ⇒ λ = 0.54 m. Frequency f = v/λ = 324 / 0.54 = 600 Hz.',
  },
  {
    num: 5,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Morning Shift',
    question:
      'A closed and an open organ pipe have same lengths. If the ratio of frequencies of their seventh overtones is (a − 1)/a then the value of a is _________.',
    key: '16',
    solution:
      'For closed pipe, 7th overtone is (2×7 + 1)th harmonic = 15v / (4L). For open pipe, 7th overtone is (7 + 1)th = 8th harmonic = 8v / (2L) = 16v / (4L). Ratio = 15/16 = (a − 1)/a ⇒ a = 16.',
  },
  {
    num: 6,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    question:
      'Two open organ pipes of lengths 60 cm and 90 cm resonate at 6th and 5th harmonics respectively. The difference of frequencies for the given modes is _________ Hz. (Velocity of sound in air = 333 m/s)',
    key: '740',
    solution:
      'f₁ = 6v / (2L₁) = 6 × 333 / (2 × 0.60) = 1665 Hz. f₂ = 5v / (2L₂) = 5 × 333 / (2 × 0.90) = 925 Hz. Difference Δf = 1665 − 925 = 740 Hz.',
  },
  {
    num: 7,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    question:
      'A sonometer wire of resonating length 90 cm has a fundamental frequency of 400 Hz when kept under some tension. The resonating length of the wire with fundamental frequency of 600 Hz under same tension _______ cm.',
    key: '60',
    solution:
      'At constant tension and linear density, fundamental frequency f ∝ 1/L ⇒ f₁ L₁ = f₂ L₂ ⇒ 400 × 90 = 600 × L₂ ⇒ L₂ = 60 cm.',
  },
  {
    num: 8,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    question:
      'A tuning fork resonates with a sonometer wire of length 1 m stretched with a tension of 6 N. When the tension in the wire is changed to 54 N, the same tuning fork produces 12 beats per second with it. The frequency of the tuning fork is ________________ Hz.',
    key: '6',
    solution:
      'Frequency of wire f ∝ √T. Since T increases by a factor of 54/6 = 9, new wire frequency f₂ = 3f₁. Because f₁ matches the tuning fork frequency f and f₂ produces 12 beats/s with f: 3f − f = 12 ⇒ 2f = 12 ⇒ f = 6 Hz.',
  },
  {
    num: 9,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Evening Shift',
    question:
      'A point source is emitting sound waves of intensity 16 × 10⁻⁸ Wm⁻² at the origin. The difference in intensity (magnitude only) at two points located at distances of 2 m and 4 m from the origin respectively will be _________ × 10⁻⁸ Wm⁻².',
    key: '3',
    solution:
      'Wait: 16 × 10⁻⁸ W/m² is given as intensity at r = 1 m (since I ∝ 1/r²): at r = 2 m, I₁ = 16×10⁻⁸ / 2² = 4×10⁻⁸ W/m²; at r = 4 m, I₂ = 16×10⁻⁸ / 4² = 1×10⁻⁸ W/m². Difference ΔI = (4 − 1) × 10⁻⁸ = 3 × 10⁻⁸ W m⁻², so answer is 3.',
  },
  {
    num: 10,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    question:
      'In a closed organ pipe, the frequency of fundamental note is 30 Hz. A certain amount of water is now poured in the organ pipe so that the fundamental frequency is increased to 110 Hz. If the organ pipe has a cross-sectional area of 2 cm², the amount of water poured in the organ tube is __________ g. (Take speed of sound in air is 330 m/s)',
    key: '400',
    solution:
      'Initial air column length L₁ = v/(4f₁) = 330/(4×30) = 2.75 m. Final air column length L₂ = v/(4f₂) = 330/(4×110) = 0.75 m. Height of water column = L₁ − L₂ = 2.00 m = 200 cm. Volume of water = A·h = 2 cm² × 200 cm = 400 cm³ ⇒ mass = 400 g.',
  },
  {
    num: 11,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    question:
      'A closed organ pipe 150 cm long gives 7 beats per second with an open organ pipe of length 350 cm, both vibrating in fundamental mode. The velocity of sound is __________ m/s.',
    key: '294',
    solution:
      'f_closed = v / (4 × 1.5) = v/6; f_open = v / (2 × 3.5) = v/7. Beat frequency: v/6 − v/7 = 7 ⇒ v/42 = 7 ⇒ v = 294 m/s.',
  },
  {
    num: 12,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    question:
      'The fundamental frequency of vibration of a string stretched between two rigid supports is 50 Hz. The mass of the string is 18 g and its linear mass density is 20 g/m. The speed of the transverse waves so produced in the string is ___________ ms⁻¹',
    key: '90',
    solution:
      'Length of string L = mass / μ = 18 g / (20 g/m) = 0.90 m. Wave speed v = 2Lf = 2 × 0.90 × 50 = 90 m s⁻¹.',
  },
  {
    num: 13,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Evening Shift',
    question:
      'In an experiment with sonometer when a mass of 180 g is attached to the string, it vibrates with fundamental frequency of 30 Hz. When a mass m is attached, the string vibrates with fundamental frequency of 50 Hz. The value of m is ___________ g.',
    key: '500',
    solution:
      'Tension T = mg, so fundamental frequency f ∝ √T ∝ √m. Thus f₂/f₁ = √(m/m₁) ⇒ 50/30 = √(m/180) ⇒ m = 180 × (25/9) = 500 g.',
  },
  {
    num: 14,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 12th April Morning Shift',
    question:
      'For a certain organ pipe, the first three resonance frequencies are in the ratio of 1 : 3 : 5 respectively. If the frequency of fifth harmonic is 405 Hz and the speed of sound in air is 324 ms⁻¹ the length of the organ pipe is _________ m.',
    key: '1',
    solution:
      'Odd harmonics (1 : 3 : 5) indicate a closed organ pipe. Its fifth harmonic frequency is f₅ = 5v/(4L) = 405 Hz. Thus L = (5 × 324)/(4 × 405) = 1620/1620 = 1 m.',
  },
  {
    num: 15,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'A wire of density 8 × 10³ kg/m³ is stretched between two clamps 0.5 m apart. The extension developed in the wire is 3.2 × 10⁻⁴ m. If Y = 8 × 10¹⁰ N/m², the fundamental frequency of vibration in the wire will be ___________ Hz.',
    key: '80',
    solution:
      'Stress T/A = Y(ΔL/L), so wave speed v = √(T/(ρA)) = √(Y ΔL / (ρL)) = √(8×10¹⁰ × 3.2×10⁻⁴ / (8×10³ × 0.5)) = √(6400) = 80 m/s. Fundamental frequency f = v/(2L) = 80/(2 × 0.5) = 80 Hz.',
  },
  {
    num: 16,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Morning Shift',
    question:
      'The equation of wave is given by\nY = 10⁻² sin 2π(160t − 0.5x + π/4)\nwhere x and Y are in m and t in s. The speed of the wave is ________ km h⁻¹.',
    key: '1152',
    solution:
      'Wave speed v = ω/k = 160 / 0.5 = 320 m/s. In km/h: 320 × (18/5) = 1152 km/h.',
  },
  {
    num: 17,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Morning Shift',
    question:
      'A transverse harmonic wave on a string is given by\ny(x, t) = 5 sin(6t + 0.003x)\nwhere x and y are in cm and t in sec. The wave velocity is _______________ ms⁻¹.',
    key: '20',
    solution:
      'Wave speed |v| = ω/k = 6 / 0.003 = 2000 cm/s = 20 m s⁻¹.',
  },
  {
    num: 18,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Evening Shift',
    question:
      'A guitar string of length 90 cm vibrates with a fundamental frequency of 120 Hz. The length of the string producing a fundamental frequency of 180 Hz will be _________ cm.',
    key: '60',
    solution:
      'At fixed tension and linear density, f ∝ 1/L ⇒ L₂ = 90 × (120/180) = 60 cm.',
  },
  {
    num: 19,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Morning Shift',
    question:
      'An organ pipe 40 cm long is open at both ends. The speed of sound in air is 360 ms⁻¹. The frequency of the second harmonic is ___________ Hz.',
    key: '900',
    solution:
      'For an open pipe, second harmonic frequency f₂ = 2v/(2L) = v/L = 360 / 0.40 = 900 Hz.',
  },
  {
    num: 20,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      'The displacement equations of two interfering waves are given by\ny₁ = 10 sin(ωt + π/3) cm, y₂ = 5[sin ωt + √3 cos ωt] cm respectively.\nThe amplitude of the resultant wave is _______ cm.',
    key: '20',
    solution:
      'Rewrite y₂ = 10[(1/2)sin ωt + (√3/2)cos ωt] = 10 sin(ωt + π/3) cm. Both waves have amplitude 10 cm and identical phase (phase difference 0), so resultant amplitude A = 10 + 10 = 20 cm.',
  },
  {
    num: 21,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    question:
      'Two simple harmonic waves having equal amplitudes of 8 cm and equal frequency of 10 Hz are moving along the same direction. The resultant amplitude is also 8 cm. The phase difference between the individual waves is _________ degree.',
    key: '120',
    solution:
      'Resultant amplitude A_res = 2A cos(φ/2). Setting 8 = 2(8) cos(φ/2) gives cos(φ/2) = 1/2 ⇒ φ/2 = 60° ⇒ φ = 120°.',
  },
  {
    num: 22,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Morning Shift',
    question:
      'The distance between two consecutive points with phase difference of 60° in a wave of frequency 500 Hz is 6.0 m. The velocity with which wave is travelling is __________ km/s',
    key: '18',
    solution:
      'Phase difference Δφ = (2π/λ) Δx ⇒ π/3 = (2π/λ) × 6.0 ⇒ λ = 36 m. Wave velocity v = fλ = 500 × 36 = 18000 m/s = 18 km/s.',
  },
  {
    num: 23,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    question:
      "A wire of length 30 cm, stretched between rigid supports, has its n-th and (n + 1)-th harmonics at 400 Hz and 450 Hz, respectively. If tension in the string is 2700 N, its linear mass density is ____________ kg/m.",
    key: '3',
    solution:
      'Fundamental frequency f₁ = f_{n+1} − f_n = 450 − 400 = 50 Hz. Since f₁ = (1/(2L)) √(T/μ) ⇒ 50 = (1/(2×0.3)) √(2700/μ) ⇒ √(2700/μ) = 30 ⇒ 2700/μ = 900 ⇒ μ = 3 kg/m.',
  },
  {
    num: 24,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th June Evening Shift',
    question:
      'In an experiment to determine the velocity of sound in air at room temperature using a resonance tube, the first resonance is observed when the air column has a length of 20.0 cm for a tuning fork of frequency 400 Hz is used. The velocity of the sound at room temperature is 336 ms⁻¹. The third resonance is observed when the air column has a length of _____________ cm.',
    key: '104',
    solution:
      'Wavelength λ = v/f = 336 / 400 = 0.84 m = 84 cm. Successive resonance lengths differ by λ/2 = 42 cm. Thus third resonance length l₃ = l₁ + 2(λ/2) = 20.0 + 84 = 104 cm.',
  },
  {
    num: 25,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Evening Shift',
    question:
      'A tuning fork of frequency 340 Hz resonates in the fundamental mode with an air column of length 125 cm in a cylindrical tube closed at one end. When water is slowly poured in it, the minimum height of water required for observing resonance once again is ___________ cm.\n(Velocity of sound in air is 340 ms⁻¹)',
    key: '50',
    solution:
      'Wait: λ = v/f = 340/340 = 1 m = 100 cm. Resonant air column lengths are λ/4 = 25 cm, 3λ/4 = 75 cm, 5λ/4 = 125 cm. Currently air column length is 125 cm. Pouring water decreases air length; the next resonant air length below 125 cm is 75 cm. Minimum height of water poured = 125 − 75 = 50 cm.',
  },
  {
    num: 26,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Evening Shift',
    question:
      'A set of 20 tuning forks is arranged in a series of increasing frequencies. If each fork gives 4 beats with respect to the preceding fork and the frequency of the last fork is twice the frequency of the first, then the frequency of last fork is _________ Hz.',
    key: '152',
    solution:
      'Frequency of 20th fork f₂₀ = f₁ + 19 × 4 = f₁ + 76. Given f₂₀ = 2f₁, we get f₁ = 76 Hz, so last fork frequency f₂₀ = 2 × 76 = 152 Hz.',
  },
  {
    num: 27,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    question:
      'The first overtone frequency of an open organ pipe is equal to the fundamental frequency of a closed organ pipe. If the length of the closed organ pipe is 20 cm, the length of the open organ pipe is _____________ cm.',
    key: '80',
    solution:
      'First overtone of open pipe = 2v / (2L_o) = v / L_o. Fundamental of closed pipe = v / (4L_c). Equating: L_o = 4L_c = 4 × 20 = 80 cm.',
  },
  {
    num: 28,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Evening Shift',
    question:
      'Two travelling waves of equal amplitudes and equal frequencies move in opposite directions along a string. They interfere to produce a stationary wave whose equation is given by\ny = (10 cos πx sin (2πt/T)) cm\nThe amplitude of the particle at x = 4/3 cm will be ___________ cm.',
    key: '5',
    solution:
      'Amplitude at position x is |10 cos(πx)| = 10 |cos(4π/3)| = 10 × (1/2) = 5 cm.',
  },
  {
    num: 29,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    question:
      'A wire having a linear mass density 9.0 × 10⁻⁴ kg/m is stretched between two rigid supports with a tension of 900 N. The wire resonates at a frequency of 500 Hz. The next higher frequency at which the same wire resonates is 550 Hz. The length of the wire is ____________ m.',
    key: '10',
    solution:
      'Wave speed v = √(T/μ) = √(900 / (9×10⁻⁴)) = 1000 m/s. Difference between consecutive resonant frequencies equals fundamental frequency f₁ = 550 − 500 = 50 Hz. Since f₁ = v/(2L), L = v/(2f₁) = 1000 / 100 = 10 m.',
  },
  {
    num: 30,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Evening Shift',
    question:
      'A tuning fork is vibrating at 250 Hz. The length of the shortest closed organ pipe that will resonate with the tuning fork will be __________ cm. (Take speed of sound in air as 340 ms⁻¹)',
    key: '34',
    solution:
      'Shortest resonating closed organ pipe length L = v / (4f) = 340 / (4 × 250) = 0.34 m = 34 cm.',
  },
  {
    num: 31,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    question:
      'Two waves are simultaneously passing through a string and their equations are :\ny₁ = A₁ sin k(x − vt), y₂ = A₂ sin k(x − vt + x₀). Given amplitudes A₁ = 12 mm and A₂ = 5 mm, x₀ = 3.5 cm and wave number k = 6.28 cm⁻¹. The amplitude of resulting wave will be ................ mm.',
    key: '7',
    solution:
      'Phase difference Δφ = k x₀ = 6.28 × 3.5 ≈ 2π × 3.5 = 7π rad (destructive interference!). Resultant amplitude = |A₁ − A₂| = |12 − 5| = 7 mm.',
  },
  {
    num: 32,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    question:
      'Two travelling waves produce a standing wave represented by equation,\ny = 1.0 mm cos(1.57 cm⁻¹) x sin(78.5 s⁻¹)t.\nThe node closest to the origin in the region x > 0 will be at x = .............. cm.',
    key: '1',
    solution:
      'Nodes occur where cos(1.57 x) = 0. The smallest positive solution is 1.57 x = π/2 ≈ 1.57 ⇒ x = 1 cm.',
  },
  {
    num: 33,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    question:
      'The amplitude of wave disturbance propagating in the positive x-direction is given by y = 1/(1 + x²) at time t = 0 and y = 1/(1 + (x − 2)²) at t = 1 s, where x and y are in metres. The shape of wave disturbance does not change during the propagation. The velocity of the wave will be ___________ m/s.',
    key: '2',
    solution:
      'Comparing f(x − vt) = 1/(1 + (x − vt)²) at t = 1 s with 1/(1 + (x − 2)²) gives v(1) = 2 ⇒ v = 2 m/s.',
  },
  {
    num: 34,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Evening Shift',
    question:
      'A closed organ pipe of length L and an open organ pipe contain gases of densities ρ₁ and ρ₂ respectively. The compressibility of gases are equal in both the pipes. Both the pipes are vibrating in their first overtone with same frequency. The length of the open pipe is (x/3) L √(ρ₁/ρ₂) where x is ___________. (Round off to the Nearest Integer)',
    key: '4',
    solution:
      'Equal compressibility means equal bulk modulus B, so v ∝ 1/√ρ. First overtone of closed pipe: f_c = 3v₁ / (4L). First overtone of open pipe: f_o = v₂ / L_o. Equating frequencies: L_o = (4L/3)(v₂/v₁) = (4/3) L √(ρ₁/ρ₂), so x = 4.',
  },
  {
    num: 35,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    question:
      'The mass per unit length of a uniform wire is 0.135 g/cm. A transverse wave of the form y = −0.21 sin(x + 30t) is produced in it, where x is in meter and t is in second. Then, the expected value of tension in the wire is x × 10⁻² N. Value of x is _________. (Round off to the nearest integer)',
    key: '1215',
    solution:
      'Linear density μ = 0.135 g/cm = 0.0135 kg/m. Wave speed v = ω/k = 30/1 = 30 m/s. Tension T = μ v² = 0.0135 × 30² = 0.0135 × 900 = 12.15 N = 1215 × 10⁻² N, giving x = 1215.',
  },
  {
    num: 36,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th February Evening Shift',
    question:
      'The percentage increase in the speed of transverse waves produced in a stretched string if the tension is increased by 4%, will be __________%.',
    key: '2',
    solution:
      'Since v ∝ √T, for small percentage changes Δv/v = (1/2)(ΔT/T) = (1/2)(4%) = 2%.',
  },
  {
    num: 37,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Evening Slot',
    question:
      "A wire of density 9 × 10⁻³ kg cm⁻³ is stretched between two clamps 1 m apart. The resulting strain in the wire is 4.9 × 10⁻⁴. The lowest frequency of the transverse vibrations in the wire is : (Young's modulus of wire Y = 9 × 10¹⁰ Nm⁻²), (to the nearest integer), _________",
    key: '35',
    solution:
      'Density ρ = 9 × 10⁻³ kg/cm³ = 9000 kg/m³. Wave speed v = √(Y · strain / ρ) = √(9 × 10¹⁰ × 4.9 × 10⁻⁴ / 9000) = √(4900) = 70 m/s. Fundamental frequency f = v/(2L) = 70/(2 × 1) = 35 Hz.',
  },
  {
    num: 38,
    type: 'numerical',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 8th January Morning Slot',
    question:
      'A one metre long (both ends open) organ pipe is kept in a gas that has double the density of air at STP. Assuming the speed of sound in air at STP is 300 m/s, the frequency difference between the fundamental and second harmonic of this pipe is ________ Hz.',
    key: '105.75 to 106.07',
    solution:
      'For the gas with ρ_gas = 2 ρ_air at the same pressure, v_gas = v_air / √2 = 300 / √2 ≈ 212.13 m/s. In an open pipe, f₁ = v_gas / (2L) and f₂ = 2f₁, so f₂ − f₁ = f₁ = 212.13 / 2 ≈ 106.07 Hz.',
  },
  {
    num: 138,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    question:
      "A person driving car at a constant speed of 15 m/s is approaching a vertical wall. The person notices a change of 40 Hz in the frequency of his car's horn upon reflection from the wall. The frequency of horn is _______________ Hz.\n(Given: Speed of sound : 330 m/s)",
    key: '420',
    isOutOfSyllabus: true,
    solution:
      'Reflected frequency heard by the approaching driver is f′ = f [(v + v_c)/(v − v_c)] = f (345/315) = (23/21)f. Change f′ − f = (2/21)f = 40 ⇒ f = 420 Hz.',
  },
  {
    num: 139,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Evening Shift',
    question:
      'A train blowing a whistle of frequency 320 Hz approaches an observer standing on the platform at a speed of 66 m/s. The frequency observed by the observer will be (given speed of sound = 330 ms⁻¹) __________ Hz.',
    key: '400',
    isOutOfSyllabus: true,
    solution:
      'Apparent frequency f′ = f [v / (v − v_s)] = 320 × [330 / (330 − 66)] = 320 × (330 / 264) = 400 Hz.',
  },
  {
    num: 140,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Morning Shift',
    question:
      'The frequency of echo will be __________ Hz if the train blowing a whistle of frequency 320 Hz is moving with a velocity of 36 km/h towards a hill from which an echo is heard by the train driver. Velocity of sound in air is 330 m/s.',
    key: '340',
    isOutOfSyllabus: true,
    solution:
      'Train speed v_t = 36 km/h = 10 m/s. Echo frequency heard by driver: f′ = f [(v + v_t)/(v − v_t)] = 320 × (340/320) = 340 Hz.',
  },
  {
    num: 141,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Morning Shift',
    question:
      'When a car is approaching the observer, the frequency of horn is 100 Hz. After passing the observer, it is 50 Hz. If the observer moves with the car, the frequency will be (x/3) Hz where x = ________________.',
    key: '200',
    isOutOfSyllabus: true,
    solution:
      'Approaching: f₁ = f₀ v/(v − v_c) = 100; receding: f₂ = f₀ v/(v + v_c) = 50. Dividing gives (v + v_c)/(v − v_c) = 2 ⇒ v_c = v/3. Hence f₀ = 100 × (1 − 1/3) = 200/3 Hz ⇒ x = 200.',
  },
  {
    num: 142,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Evening Shift',
    question:
      'Two waves executing simple harmonic motions travelling in the same direction with same amplitude and frequency are superimposed. The resultant amplitude is equal to the √3 times of amplitude of individual motions. The phase difference between the two motions is ___________ (degree).',
    key: '60',
    isOutOfSyllabus: true,
    solution:
      'Resultant amplitude A_res = 2A cos(φ/2) = √3 A ⇒ cos(φ/2) = √3/2 ⇒ φ/2 = 30° ⇒ φ = 60°.',
  },
  {
    num: 143,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Morning Shift',
    question:
      'An observer is riding on a bicycle and moving towards a hill at 18 kmh⁻¹. He hears a sound from a source at some distance behind him directly as well as after its reflection from the hill. If the original frequency of the sound as emitted by source is 640 Hz and velocity of the sound in air is 320 m/s, the beat frequency between the two sounds heard by observer will be _____________ Hz.',
    key: '20',
    isOutOfSyllabus: true,
    solution:
      'Observer speed v_o = 18 km/h = 5 m/s. Direct frequency (moving away from source behind him): f₁ = f(v − v_o)/v. Reflected from stationary hill (moving towards hill): f₂ = f(v + v_o)/v. Beat frequency = f₂ − f₁ = 2 f v_o / v = 2 × 640 × 5 / 320 = 20 Hz.',
  },
  {
    num: 144,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th June Morning Shift',
    question:
      'An employee of a factory moving away from his workplace by a car listens to the siren of the factory. He drives the car at the speed of 72 kmh⁻¹ in the direction of wind which is blowing at 72 kmh⁻¹ speed. Frequency of siren is 720 Hz. The employee hears an apparent frequency of ____________ Hz.\n(Assume speed of sound to be 340 ms⁻¹)',
    key: '680',
    isOutOfSyllabus: true,
    solution:
      'Car speed v_o = 72 km/h = 20 m/s and wind speed v_w = 20 m/s in the same direction (from source to observer). Effective speed of sound in that direction is v_eff = v + v_w = 340 + 20 = 360 m/s. Apparent frequency f′ = f [(v_eff − v_o)/v_eff] = 720 × [(360 − 20)/360] = 720 × (340/360) = 680 Hz.',
  },
  {
    num: 145,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Morning Shift',
    question:
      'Two cars X and Y are approaching each other with velocities 36 km/h and 72 km/h respectively. The frequency of a whistle sound as emitted by a passenger in car X, heard by the passenger in car Y is 1320 Hz. If the velocity of sound in air is 340 m/s, the actual frequency of the whistle sound produced is .................. Hz.',
    key: '1210',
    isOutOfSyllabus: true,
    solution:
      'v_X = 36 km/h = 10 m/s (source), v_Y = 72 km/h = 20 m/s (observer). Approaching each other: f′ = f [(v + v_Y)/(v − v_X)] ⇒ 1320 = f × (360/330) = (12/11)f ⇒ f = 1210 Hz.',
  },
  {
    num: 146,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    question:
      'A source and a detector move away from each other in absence of wind with a speed of 20 m/s with respect to the ground. If the detector detects a frequency of 1800 Hz of the sound coming from the source, then the original frequency of source considering speed of sound in air 340 m/s will be ............... Hz.',
    key: '2025',
    isOutOfSyllabus: true,
    solution:
      'Moving away from each other: f′ = f [(v − v_d)/(v + v_s)] ⇒ 1800 = f × (320 / 360) = (8/9)f ⇒ f = 1800 × 9 / 8 = 2025 Hz.',
  },
  {
    num: 147,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    question:
      'The frequency of a car horn encountered a change from 400 Hz to 500 Hz, when the car approaches a vertical wall. If the speed of sound is 330 m/s. Then the speed of car is ___________ km/h.',
    key: '132',
    isOutOfSyllabus: true,
    solution:
      'Reflected frequency heard by driver: f′ = f [(v + v_c)/(v − v_c)] ⇒ 500/400 = (330 + v_c)/(330 − v_c) ⇒ 5/4 = (330 + v_c)/(330 − v_c) ⇒ 9 v_c = 330 ⇒ v_c = 110/3 m/s = (110/3) × (18/5) = 132 km/h.',
  },
  {
    num: 148,
    type: 'numerical',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Evening Shift',
    question:
      'Two cars are approaching each other at an equal speed of 7.2 km/hr. When they see each other, both blow horns having frequency of 676 Hz. The beat frequency heard by each driver will be ___________ Hz. [Velocity of sound in air is 340 m/s.]',
    key: '8',
    isOutOfSyllabus: true,
    solution:
      'Car speed u = 7.2 km/h = 2 m/s. Direct horn from own car = 676 Hz. Incoming horn from approaching car: f′ = 676 × [(340 + 2)/(340 − 2)] = 676 × (342 / 338) = 2 × 342 = 684 Hz. Beat frequency = 684 − 676 = 8 Hz.',
  },
];
