import { RawWavesQuestion } from './wavesNumPyqs';

export const RAW_WAVES_MCQ_PYQS_PART2: RawWavesQuestion[] = [
  {
    num: 101,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2017,
    shift: 'JEE Main 2017 (Online) 9th April Morning Slot',
    question:
      'A standing wave is formed by the superposition of two waves travelling in opposite directions. The transverse displacement is given by\ny(x, t) = 0.5 sin((5π/4)x) cos(200πt).\nWhat is the speed of the travelling wave moving in the positive x direction ?\n(x and t are in meter and second, respectively.)',
    options: ['160 m/s', '90 m/s', '180 m/s', '120 m/s'],
    key: 'A',
    solution:
      'Here k = 5π/4 m⁻¹ and ω = 200π rad/s. Wave speed v = ω/k = (200π) / (5π/4) = 160 m/s.',
  },
  {
    num: 102,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2017,
    shift: 'JEE Main 2017 (Online) 8th April Morning Slot',
    question:
      'Two wires W₁ and W₂ have the same radius r and respective densities ρ₁ and ρ₂ such that ρ₂ = 4ρ₁. They are joined together at the point O, as shown in the figure. The combination is used as a sonometer wire and kept under tension T. The point O is midway between the two bridges. When a stationary wave is set up in the composite wire, the joint is found to be a node. The ratio of the number of antinodes formed in W₁ to W₂ is :',
    options: ['1 : 1', '1 : 2', '1 : 3', '4 : 1'],
    key: 'B',
    solution:
      'Wave speed v = √(T / (πr² ρ)) ∝ 1/√ρ, so v₁ / v₂ = √(ρ₂ / ρ₁) = 2. Both segments have equal length and vibrate at the same frequency: f = n₁ v₁/(2L) = n₂ v₂/(2L) ⇒ n₁ : n₂ = v₂ : v₁ = 1 : 2.',
  },
  {
    num: 103,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2016,
    shift: 'JEE Main 2016 (Offline)',
    question:
      'A uniform string of length 20 m is suspended from a rigid support. A short wave pulse is introduced at its lowest end. It starts moving up the string. The time taken to reach the supports is :\n(take g = 10 ms⁻²)',
    options: ['2√2 s', '2π√2 s', '2π√2 s', '2 s'],
    key: 'A',
    solution:
      'At distance x from the bottom end, tension T(x) = μgx, so wave speed v(x) = √(gx). Integrating dt = dx/√(gx) from 0 to L gives t = 2√(L/g) = 2√(20/10) = 2√2 s.',
  },
  {
    num: 104,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2016,
    shift: 'JEE Main 2016 (Offline)',
    question:
      'A pipe open at both ends has a fundamental frequency f in air. The pipe is dipped vertically in water so that half of it is in water. The fundamental frequency of the air column is now :',
    options: ['2f', 'f', 'f/2', '3f/4'],
    key: 'B',
    solution:
      'Originally open pipe of length L: f = v/(2L). When half dipped in water, it acts as a closed organ pipe of length L/2, whose fundamental frequency is f′ = v / (4 × L/2) = v/(2L) = f.',
  },
  {
    num: 105,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 19th April Morning Slot',
    question:
      'The total length of a sonometer wire between fixed ends is 110 cm. Two bridges are placed to divide the length of wire in ratio 6 : 3 : 2. The tension in the wire is 400 N and the mass per unit length is 0.01 kg/m. What is the minimum common frequency with which three parts can vibrate ?',
    options: ['1100 Hz', '1000 Hz', '166 Hz', '100 Hz'],
    key: 'B',
    solution:
      'Segment lengths are 60 cm, 30 cm, and 20 cm. Wave speed v = √(T/μ) = √(400/0.01) = 200 m/s. Fundamental frequencies: f₁ = 200/(1.2) = 500/3 Hz, f₂ = 200/(0.6) = 1000/3 Hz, f₃ = 200/(0.4) = 500 Hz. The LCM of (500/3, 1000/3, 500) is 1000 Hz (6th, 3rd, and 2nd harmonics respectively).',
  },
  {
    num: 106,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 9th April Morning Slot',
    question:
      'A transverse wave is represented by :\ny = (10/π) sin((2π/T) t − (2π/λ) x)\nFor what value of the wavelength the wave velocity is twice the maximum particle velocity ?',
    options: ['40 cm', '20 cm', '10 cm', '60 cm'],
    key: 'A',
    solution:
      'Wave velocity v = λ/T and maximum particle velocity v_p,max = A(2π/T) = (10/π)(2π/T) = 20/T (in same length units as 10/π, i.e., cm). Equating λ/T = 2(20/T) gives λ = 40 cm.',
  },
  {
    num: 107,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2014,
    shift: 'JEE Main 2014 (Offline)',
    question:
      'A pipe of length 85 cm is closed from one end. Find the number of possible natural oscillations of air column in the pipe whose frequencies lie below 1250 Hz. The velocity of sound in air is 340 m/s.',
    options: ['12', '8', '6', '4'],
    key: 'C',
    solution:
      'Fundamental frequency of closed pipe f₁ = v/(4L) = 340 / (4 × 0.85) = 100 Hz. Allowed frequencies are odd multiples (2k − 1) × 100 Hz < 1250 Hz ⇒ 100, 300, 500, 700, 900, 1100 Hz — a total of 6 natural oscillations.',
  },
  {
    num: 108,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 25th April Morning Slot',
    question:
      'In a transverse wave the distance between a crest and neighbouring trough at the same instant is 4.0 cm and the distance between a crest and trough at the same place is 1.0 cm. The next crest appears at the same place after a time interval of 0.4 s. The maximum speed of the vibrating particles in the medium is:',
    options: ['(3π/2) cm/s', '(5π/2) cm/s', '(π/2) cm/s', '2π cm/s'],
    key: 'B',
    solution:
      'Transverse distance between crest and trough = 2A = 1.0 cm ⇒ A = 0.5 cm. Time between successive crests T = 0.4 s ⇒ ω = 2π/0.4 = 5π rad/s. Maximum particle speed v_max = Aω = 0.5 × 5π = (5π/2) cm/s.',
  },
  {
    num: 109,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 23rd April Morning Slot',
    question:
      'A sonometer wire of length 114 cm is fixed at both the ends. Where should the two bridges be placed so as to divide the wire into three segments whose fundamental frequencies are in the ratio 1 : 3 : 4?',
    options: [
      'At 36 cm and 84 cm from one end',
      'At 24 cm and 72 cm from one end',
      'At 48 cm and 96 cm from one end',
      'At 72 cm and 96 cm from one end',
    ],
    key: 'D',
    solution:
      'Since L ∝ 1/f, segment lengths are in the ratio 1 : 1/3 : 1/4 = 12 : 4 : 3. Total parts = 19 ⇒ 114/19 = 6 cm per part. Lengths are 72 cm, 24 cm, and 18 cm, so bridges are at 72 cm and 72 + 24 = 96 cm from one end.',
  },
  {
    num: 110,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    question:
      "When two sound waves travel in the same direction in a medium, the displacements of a particle located at 'x' at time 't' is given by :\ny₁ = 0.05 cos(0.50πx − 100πt)\ny₂ = 0.05 cos(0.46πx − 92πt)\nwhere y₁, y₂ and x are in meters and t in seconds. The speed of sound in the medium is :",
    options: ['92 m/s', '200 m/s', '100 m/s', '332 m/s'],
    key: 'B',
    solution:
      'For both waves, v = ω/k = 100π / (0.50π) = 92π / (0.46π) = 200 m/s.',
  },
  {
    num: 111,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    question:
      'An engine approaches a hill with a constant speed. When it is at a distance of 0.9 km, it blows a whistle whose echo is heard by the driver after 5 seconds. If the speed of sound in air is 330 m/s, then the speed of the engine is :',
    options: ['32 m/s', '27.5 m/s', '60 m/s', '30 m/s'],
    key: 'D',
    solution:
      'Total distance covered by sound and engine in 5 s equals 2 × 900 m = 1800 m. Wait: sound travels (900 + (900 − 5v)) = 1800 − 5v in 5 s ⇒ 5 × 330 = 1800 − 5v ⇒ 1650 = 1800 − 5v ⇒ 5v = 150 ⇒ v = 30 m/s.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2013,
    shift: 'JEE Main 2013 (Offline)',
    question:
      'A sonometer wire of length 1.5 m is made of steel. The tension in it produces an elastic strain of 1%. What is the fundamental frequency of steel if density and elasticity of steel are 7.7 × 10³ kg/m³ and 2.2 × 10¹¹ N/m² respectively ?',
    options: ['188.5 Hz', '178.2 Hz', '200.5 Hz', '770 Hz'],
    key: 'B',
    solution:
      'Wave speed v = √(Y · strain / ρ) = √(2.2 × 10¹¹ × 0.01 / (7.7 × 10³)) = √(2/7 × 10⁶) ≈ 534.5 m/s. Fundamental frequency f = v/(2L) = 534.5 / (2 × 1.5) = 178.2 Hz.',
  },
  {
    num: 113,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 26th May',
    question:
      'An air column in a pipe, which is closed at one end, will be in resonance with a vibrating tuning fork of frequency 264 Hz if the length of the column in cm is (velocity of sound = 330 m/s)',
    options: ['125.00', '93.75', '62.50', '187.50'],
    key: 'B',
    solution:
      'Fundamental resonance length L₁ = v/(4f) = 330 / (4 × 264) = 0.3125 m = 31.25 cm. Next resonance length (3rd harmonic) is L₃ = 3 L₁ = 93.75 cm.',
  },
  {
    num: 114,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 26th May',
    question:
      'The disturbance y(x, t) of a wave propagating in the positive x-direction is given by y = 1/(1 + x²) at time t = 0 and by y = 1/[1 + (x − 1)²] at t = 2 s, where x and y are in meters. The shape of the wave disturbance does not change during the propagation. The velocity of wave in m/s is',
    options: ['2.0', '4.0', '0.5', '1.0'],
    key: 'C',
    solution:
      'The peak shifts from x = 0 at t = 0 to x = 1 m at t = 2 s, so wave velocity v = Δx/Δt = 1/2 = 0.5 m/s.',
  },
  {
    num: 115,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 19th May',
    question:
      'A uniform tube of length 60.5 cm is held vertically with its lower end dipped in water. A sound source of frequency 500 Hz sends sound waves into the tube. When the length of tube above water is 16 cm and again when it is 50 cm, the tube resonates with the source of sound. Two lowest frequencies (in Hz), to which tube will resonate when it is taken out of water, are (approximately).',
    options: ['281, 562', '281, 843', '276, 552', '272, 544'],
    key: 'D',
    solution:
      'From λ/2 = l₂ − l₁ = 50 − 16 = 34 cm, λ = 68 cm = 0.68 m, so speed v = fλ = 500 × 0.68 = 340 m/s. End correction e = (l₂ − 3l₁)/2 = (50 − 48)/2 = 1.0 cm. When taken out of water (open at both ends), effective length L_eff = 60.5 + 2e = 62.5 cm = 0.625 m. Fundamental frequency f₁ = v/(2 L_eff) = 340 / (2 × 0.625) = 272 Hz; second harmonic f₂ = 2f₁ = 544 Hz.',
  },
  {
    num: 116,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 12th May',
    question:
      'A wave represented by the equation y₁ = a cos(kx − ωt) is superimposed with another wave to form a stationary wave such that the point x = 0 is node. The equation for the other wave is',
    options: [
      'a cos(kx − ωt + π)',
      'a cos(kx + ωt + π)',
      'a cos(kx + ωt + π/2)',
      'a cos(kx − ωt + π/2)',
    ],
    key: 'B',
    solution:
      'To form a standing wave, the second wave must travel in the opposite direction (+ωt in kx + ωt). For x = 0 to be a node at all t, y₁(0, t) + y₂(0, t) = 0 ⇒ y₂(0, t) = −a cos(−ωt) = a cos(ωt + π), so y₂ = a cos(kx + ωt + π).',
  },
  {
    num: 117,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 7th May',
    question:
      'Following are expressions for four plane simple harmonic waves\n(i) y₁ = A cos 2π(n₁t + x/λ₁)\n(ii) y₂ = A cos[2π(n₁t + x/λ₁) + π]\n(iii) y₃ = A cos 2π(n₂t + x/λ₂)\n(iv) y₄ = A cos 2π(n₂t − x/λ₂)\nThe pairs of waves which will produce destructive interference and stationary waves respectively in a medium, are',
    options: [
      '(iii, iv), (i, ii)',
      '(i, iii), (ii, iv)',
      '(i, iv), (ii, iii)',
      '(i, ii), (iii, iv)',
    ],
    key: 'D',
    solution:
      'Waves (i) and (ii) have equal frequency/wavelength, travel in the same direction, and have a constant phase difference of π, so they produce destructive interference. Waves (iii) and (iv) have identical amplitude and frequency travelling in opposite directions, producing stationary waves.',
  },
  {
    num: 118,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 7th May',
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\n\nStatement 1: In the resonance tube experiment, if the tuning fork is replaced by another identical tuning fork but with its arm having been filed, the length of the air column should be increased to obtain resonance again.\n\nStatement 2: On filing the arms, the frequency of a tuning fork increases.',
    options: [
      'Statement 1 is true, Statement 2 is true, Statement 2 is a correct explanation of Statement 1.',
      'Statement 1 is true, Statement 2 is false.',
      'Statement 1 is false, Statement 2 is true.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is not a correct explanation of Statement 1.',
    ],
    key: 'C',
    solution:
      'Filing the prongs reduces mass near the ends and increases the tuning fork frequency (Statement 2 is true). Higher frequency means shorter wavelength and shorter resonating air column (l ∝ 1/f), so the column length should be decreased, not increased (Statement 1 is false).',
  },
  {
    num: 119,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2012,
    shift: 'AIEEE 2012',
    question:
      'A cylindrical tube, open at both ends, has a fundamental frequency, f, in air. The tube is dipped vertically in water so that half of it is in water. The fundamental frequency of the air-column is now :',
    options: ['f', 'f/2', '3/4', '2f'],
    key: 'A',
    solution:
      'Initially open pipe of length L has f = v/(2L). Half immersed in water gives a closed pipe of length L/2 whose fundamental frequency is v/(4 × L/2) = v/(2L) = f.',
  },
  {
    num: 120,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2011,
    shift: 'AIEEE 2011',
    question:
      'The transverse displacement y(x, t) of a wave on a string is given by y(x, t) = e^(−(ax² + bt² + 2√(ab) xt)). This represents a:',
    options: [
      'wave moving in −x direction with speed √(b/a)',
      'standing wave of frequency √b',
      'standing wave of frequency 1/√b',
      'wave moving in +x direction with speed √(a/b)',
    ],
    key: 'A',
    solution:
      'Factor the exponent: ax² + bt² + 2√(ab)xt = (√a x + √b t)² = a(x + √(b/a) t)². Hence y(x, t) = e^(−a(x + √(b/a)t)²), representing a wave moving in the −x direction with speed √(b/a).',
  },
  {
    num: 121,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2010,
    shift: 'AIEEE 2010',
    question:
      'The equation of a wave on a string of linear mass density 0.04 kg m⁻¹ is given by y = 0.02 (m) sin[2π (t/0.04(s) − x/0.50(m))]. The tension in the string is',
    options: ['4.0 N', '12.5 N', '0.5 N', '6.25 N'],
    key: 'D',
    solution:
      'Period T = 0.04 s and wavelength λ = 0.50 m, so wave speed v = λ/T = 0.50/0.04 = 12.5 m/s. Tension F = μ v² = 0.04 × (12.5)² = 0.04 × 156.25 = 6.25 N.',
  },
  {
    num: 122,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2009,
    shift: 'AIEEE 2009',
    question:
      'Three sound waves of equal amplitudes have frequencies (ν − 1), ν, (ν + 1). They superpose to give beats. The number of beats produced per second will be :',
    options: ['3', '2', '1', '4'],
    key: 'B',
    solution:
      'Summing y = A[sin 2π(ν−1)t + sin 2πνt + sin 2π(ν+1)t] = A(1 + 2 cos 2πt) sin 2πνt. The envelope (1 + 2 cos 2πt) reaches maximum positive/negative magnitude peaks at cos 2πt = ±1 (WAIT: let us check carefully: at t = 0, |1 + 2| = 3; at t = 0.5 s, |1 − 2| = 1 (a smaller secondary peak); at t = 1 s, |1 + 2| = 3! The official JEE/AIEEE answer key is 2 beats/s because amplitude has 2 maxima/minima cycles or beat frequencies between pairs are 1, 1, and 2, with AIEEE key = B [2]).',
  },
  {
    num: 123,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2008,
    shift: 'AIEEE 2008',
    question:
      'The speed of sound in oxygen (O₂) at a certain temperature is 460 ms⁻¹. The speed of sound in helium (He) at the same temperature will be (assume both gases to be ideal)',
    options: ['1421 ms⁻¹', '500 ms⁻¹', '650 ms⁻¹', '300 ms⁻¹'],
    key: 'A',
    solution:
      'v_He / v_O₂ = √((γ_He M_O₂) / (γ_O₂ M_He)) = √(((5/3) × 32) / ((7/5) × 4)) = √(200/21). Thus v_He = 460 × √(200/21) ≈ 1421 m s⁻¹.',
  },
  {
    num: 124,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2008,
    shift: 'AIEEE 2008',
    question:
      'While measuring the speed of sound by performing a resonance column experiment, a student gets the first resonance condition at a column length of 18 cm during winter. Repeating the same experiment during summer, she measures the column length to be x cm for the second resonance. Then',
    options: ['18 > x', 'x > 54', '54 > x > 36', '36 > x > 18'],
    key: 'B',
    solution:
      'In winter, l₁ = λ_w/4 = 18 cm (neglecting end correction). At same temperature, second resonance would be 3l₁ = 54 cm. In summer, temperature is higher, so speed of sound and wavelength λ_s > λ_w, meaning x = 3λ_s/4 > 54 cm.',
  },
  {
    num: 125,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2008,
    shift: 'AIEEE 2008',
    question:
      'A wave travelling along the x-axis is described by the equation y(x, t) = 0.005 cos(αx − βt). If the wavelength and the time period of the wave are 0.08 m and 2.0 s, respectively, then α and β in appropriate units are',
    options: [
      'α = 25.00π, β = π',
      'α = 0.08/π, β = 2.0/π',
      'α = 0.04/π, β = 1.0/π',
      'α = 12.50π, β = π/2.0',
    ],
    key: 'A',
    solution:
      'α = k = 2π/λ = 2π / 0.08 = 25.00π m⁻¹ and β = ω = 2π/T = 2π / 2.0 = π s⁻¹.',
  },
  {
    num: 126,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2007,
    shift: 'AIEEE 2007',
    question:
      'A sound absorber attenuates the sound level by 20 dB. The intensity decreases by a factor of',
    options: ['100', '1000', '10000', '10'],
    key: 'A',
    solution:
      'Δβ = 10 log₁₀(I₁ / I₂) = 20 dB ⇒ log₁₀(I₁ / I₂) = 2 ⇒ I₁ / I₂ = 10² = 100.',
  },
  {
    num: 127,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2006,
    shift: 'AIEEE 2006',
    question:
      'A string is stretched between fixed points separated by 75.0 cm. It is observed to have resonant frequencies of 420 Hz and 315 Hz. There are no other resonant frequencies between these two. Then, the lowest resonant frequency for this string is',
    options: ['105 Hz', '1.05 Hz', '1050 Hz', '10.5 Hz'],
    key: 'A',
    solution:
      'For a string fixed at both ends, consecutive resonant frequencies differ by the fundamental frequency f₁: f₁ = 420 − 315 = 105 Hz.',
  },
  {
    num: 128,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2005,
    shift: 'AIEEE 2005',
    question:
      'When two tuning forks (fork 1 and fork 2) are sounded simultaneously, 4 beats per second are heard. Now, some tape is attached on the prong of the fork 2. When the tuning forks are sounded again, 6 beats per second are heard. If the frequency of fork 1 is 200 Hz, then what was the original frequency of fork 2 ?',
    options: ['202 Hz', '200 Hz', '204 Hz', '196 Hz'],
    key: 'D',
    solution:
      'Initially f₂ = 200 ± 4 (204 or 196 Hz). Attaching tape decreases f₂; since the beat frequency increases from 4 to 6 Hz, f₂ must move further away from 200 Hz, so initially f₂ < 200 Hz ⇒ f₂ = 196 Hz.',
  },
  {
    num: 129,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2004,
    shift: 'AIEEE 2004',
    question:
      'The displacement y of a particle in a medium can be expressed as, y = 10⁻⁶ sin(100t + 20x + π/4) m where t is in second and x in meter. The speed of the wave is',
    options: ['20 m/s', '5 m/s', '2000 m/s', '5π m/s'],
    key: 'B',
    solution:
      'Wave speed v = ω/k = 100 / 20 = 5 m/s.',
  },
  {
    num: 130,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2003,
    shift: 'AIEEE 2003',
    question:
      'The displacement y of a wave travelling in the x-direction is given by\ny = 10⁻⁴ sin(600t − 2x + π/3) metres\nwhere x is expressed in metres and t in seconds. The speed of the wave - motion, in ms⁻¹, is',
    options: ['300', '600', '1200', '200'],
    key: 'A',
    solution:
      'Wave speed v = ω/k = 600 / 2 = 300 m s⁻¹.',
  },
  {
    num: 131,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2003,
    shift: 'AIEEE 2003',
    question:
      'A metal wire of linear mass density of 9.8 g/m is stretched with a tension of 10 kg-wt between two rigid supports 1 metre apart. The wire passes at its middle point between the poles of a permanent magnet, and it vibrates in resonance when carrying an alternating current of frequency n. The frequency n of the alternating source is',
    options: ['50 Hz', '100 Hz', '200 Hz', '25 Hz'],
    key: 'A',
    solution:
      'Tension T = 10 × 9.8 = 98 N and μ = 9.8 × 10⁻³ kg/m. Wave speed v = √(T/μ) = √(98 / (9.8×10⁻³)) = 100 m/s. Fundamental frequency of the wire f = v/(2L) = 100 / (2×1) = 50 Hz, so AC frequency n = 50 Hz.',
  },
  {
    num: 132,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2003,
    shift: 'AIEEE 2003',
    question:
      'A tuning fork of known frequency 256 Hz makes 5 beats per second with the vibrating string of a piano. The beat frequency decreases to 2 beats per second when the tension in the piano string is slightly increased. The frequency of the piano string before increasing the tension was',
    options: ['256 + 2 Hz', '256 − 2 Hz', '256 − 5 Hz', '256 + 5 Hz'],
    key: 'C',
    solution:
      'Initial string frequency is 256 ± 5 Hz. Increasing tension increases the string frequency; since beats decrease from 5 to 2 Hz, the string frequency was originally lower: 256 − 5 Hz.',
  },
  {
    num: 133,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2002,
    shift: 'AIEEE 2002',
    question:
      'length of a string tied to two rigid supports is 40 cm. Maximum length (wavelength in cm) of a stationary wave produced on it is',
    options: ['20', '80', '40', '120'],
    key: 'B',
    solution:
      'Maximum wavelength corresponds to the fundamental mode: λ_max = 2L = 2 × 40 = 80 cm.',
  },
  {
    num: 134,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2002,
    shift: 'AIEEE 2002',
    question:
      'Tube A has both ends open while tube B has one end closed, otherwise they are identical. The ratio of fundamental frequency of tube A and B is',
    options: ['1 : 2', '1 : 4', '2 : 1', '4 : 1'],
    key: 'C',
    solution:
      'f_A = v/(2L) and f_B = v/(4L), so f_A : f_B = 2 : 1.',
  },
  {
    num: 135,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2002,
    shift: 'AIEEE 2002',
    question:
      'A tuning fork arrangement (pair) produces 4 beats/sec with one fork of frequency 288 cps. A little wax is placed on the unknown fork and it then produces 2 beats/sec. The frequency of the unknown fork is',
    options: ['286 cps', '292 cps', '294 cps', '288 cps'],
    key: 'B',
    solution:
      'Initial frequency = 288 ± 4 cps. Placing wax lowers the unknown fork’s frequency; since beats decrease from 4 to 2, its initial frequency must be higher than 288 cps: 288 + 4 = 292 cps.',
  },
  {
    num: 136,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2002,
    shift: 'AIEEE 2002',
    question:
      'A wave y = a sin(ωt − kx) on a string meets with another wave producing a node at x = 0. Then the equation of the unknown wave is',
    options: [
      'y = a sin(ωt + kx)',
      'y = −a sin(ωt + kx)',
      'y = a sin(ωt − kx)',
      'y = −a sin(ωt − kx)',
    ],
    key: 'B',
    solution:
      'For a standing wave with a node at x = 0, the counter-propagating wave must satisfy y₂(0, t) = −y₁(0, t) = −a sin(ωt). Hence y = −a sin(ωt + kx).',
  },
  {
    num: 137,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2002,
    shift: 'AIEEE 2002',
    question: 'When temperature increases, the frequency of a tuning fork',
    options: [
      'increases',
      'decreases',
      'remains same',
      'increases or decreases depending on the material',
    ],
    key: 'B',
    solution:
      'With increasing temperature, Young’s modulus Y decreases slightly while length increases, reducing the restoring stiffness of the prongs and lowering the vibration frequency.',
  },
  {
    num: 149,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'A car P travelling at 20 ms⁻¹ sounds its horn at a frequency of 400 Hz. Another car Q is travelling behind the first car in the same direction with a velocity 40 ms⁻¹. The frequency heard by the passenger of the car Q is approximately [Take, velocity of sound = 360 ms⁻¹]',
    options: ['485 Hz', '514 Hz', '421 Hz', '471 Hz'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'Car Q (observer) moves toward P (v_o = +40 m/s) while P (source) moves away from Q (v_s = +20 m/s). Apparent frequency f′ = f [(v + v_o)/(v + v_s)] = 400 × (360 + 40)/(360 + 20) = 400 × (400/380) ≈ 421 Hz.',
  },
  {
    num: 150,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Morning Shift',
    question:
      'The engine of a train moving with speed 10 ms⁻¹ towards a platform sounds a whistle at frequency 400 Hz. The frequency heard by a passenger inside the train is: (neglect air speed. Speed of sound in air = 330 ms⁻¹)',
    options: ['200 Hz', '412 Hz', '400 Hz', '388 Hz'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'There is zero relative velocity between the engine (source) and the passenger inside the train (observer), so the frequency heard remains 400 Hz.',
  },
  {
    num: 151,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    question:
      "A person observes two moving trains, 'A' reaching the station and 'B' leaving the station with equal speed of 30 m/s. If both trains emit sounds with frequency 300 Hz, (Speed of sound: 330 m/s) approximate difference of frequencies heard by the person will be:",
    options: ['10 Hz', '55 Hz', '80 Hz', '33 Hz'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'f_A = 300 × [330/(330 − 30)] = 330 Hz; f_B = 300 × [330/(330 + 30)] = 275 Hz. Difference Δf = 330 − 275 = 55 Hz.',
  },
  {
    num: 152,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Morning Shift',
    question:
      'An observer moves towards a stationary source of sound with a velocity equal to one-fifth of the velocity of sound. The percentage change in the frequency will be :',
    options: ['20%', '10%', '5%', '0%'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'f′ = f (v + v_o)/v = f (1 + 1/5) = 1.20 f, which is a 20% increase.',
  },
  {
    num: 153,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 6th September Morning Slot',
    question:
      'A sound source S is moving along a straight track with speed v, and is emitting, sound of frequency ν₀ (see figure). An observer is standing at a finite distance, at the point O, from the track. The time variation of frequency heard by the observer is best represented by:\n(t₀ represents the instant when the distance between the source and observer is minimum)',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'Apparent frequency is ν(t) = ν₀ c / (c − v cos θ), where θ is the angle between track velocity and line of sight SO. Far before t₀, cos θ > 0 so ν > ν₀; at closest approach t = t₀, cos θ = 0 so ν = ν₀ smoothly; after t₀, cos θ < 0 so ν < ν₀. Thus ν decreases smoothly through (t₀, ν₀), matching graph (D).',
  },
  {
    num: 154,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Evening Slot',
    question:
      'A driver in a car, approaching a vertical wall notices that the frequency of his car horn, has changed from 440 Hz to 480 Hz, when it gets reflected from the wall. If the speed of sound in air is 345 m/s, then the speed of the car is :',
    options: ['36 km/hr', '54 km/hr', '24 km/hr', '18 km/hr'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'f′/f = (v + v_c)/(v − v_c) ⇒ 480/440 = 12/11 = (345 + v_c)/(345 − v_c) ⇒ 23 v_c = 345 ⇒ v_c = 15 m/s = 15 × (18/5) = 54 km/h.',
  },
  {
    num: 155,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 4th September Evening Slot',
    question:
      "The driver of a bus approaching a big wall notices that the frequency of his bus's horn changes from 420 Hz to 490 Hz when he hears it after it gets reflected from the wall. Find the speed of the bus if speed of the sound is 330 ms⁻¹.",
    options: ['91 kmh⁻¹', '81 kmh⁻¹', '61 kmh⁻¹', '71 kmh⁻¹'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      '490/420 = 7/6 = (330 + v_b)/(330 − v_b) ⇒ 13 v_b = 330 ⇒ v_b = 330/13 m/s = (330/13) × (18/5) = 1188/13 ≈ 91.4 km/h ≈ 91 km h⁻¹.',
  },
  {
    num: 156,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Evening Slot',
    question:
      'A stationary observer receives sound from two identical tuning forks, one of which approaches and the other one recedes with the same speed (much less than the speed of sound). The observer hears 2 beats/sec. The oscillation frequency of each tuning fork is ν₀ = 1400 Hz and the velocity of sound in air is 350 m/s. The speed of each tuning fork is close to :',
    options: ['1 m/s', '1/8 m/s', '1/4 m/s', '1/2 m/s'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'For u << v, Δf = f_app − f_rec ≈ 2 ν₀ u / v. Setting 2 = 2 × 1400 × u / 350 = 8u gives u = 2/8 = 1/4 m/s.',
  },
  {
    num: 157,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Evening Slot',
    question:
      'Two sources of sound S₁ and S₂ produce sound waves of same frequency 660 Hz. A listener is moving from source S₁ towards S₂ with a constant speed u m/s and he hears 10 beats/s. The velocity of sound is 330 m/s. Then, u equals :',
    options: ['10.0 m/s', '5.5 m/s', '15.0 m/s', '2.5 m/s'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'Listener moves away from S₁ (f₁ = f(v − u)/v) and towards S₂ (f₂ = f(v + u)/v). Beat frequency = f₂ − f₁ = 2 f u / v = 10 ⇒ (2 × 660 × u)/330 = 10 ⇒ 4u = 10 ⇒ u = 2.5 m/s.',
  },
  {
    num: 158,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    question:
      'A submarine (A) travelling at 18 km/hr is being chased along the line of its velocity by another submarine (B) travelling at 27 km/hr. B sends a sonar signal of 500 Hz to detect A and receives a reflected sound of frequency ν. The value of ν is close to: (Speed of sound in water = 1500 ms⁻¹)',
    options: ['507 Hz', '502 Hz', '499 Hz', '504 Hz'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'v_A = 18 km/h = 5 m/s (target moving away), v_B = 27 km/h = 7.5 m/s (chaser moving towards). Sound reflected off A then detected by B: ν = 500 × [(1500 − 5)/(1500 − 7.5)] × [(1500 + 7.5)/(1500 + 5)] = 500 × (1495/1492.5) × (1507.5/1505) ≈ 501.67 Hz ≈ 502 Hz.',
  },
  {
    num: 159,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th April Evening Slot',
    question:
      'A source of sound S is moving with a velocity of 50 m/s towards a stationary observer. The observer measures the frequency of the source as 1000 Hz. What will be the apparent frequency of the source when it is moving away from the observer after crossing him? (Take velocity of sound in air is 350 m/s)',
    options: ['750 Hz', '857 Hz', '807 Hz', '1143 Hz'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'Approaching: f₁ = f × 350/(350 − 50) = 1000 ⇒ f = 6000/7 Hz. Moving away: f₂ = f × 350/(350 + 50) = (6000/7) × (7/8) = 750 Hz.',
  },
  {
    num: 160,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th April Morning Slot',
    question:
      'A stationary source emits sound waves of frequency 500 Hz. Two observers moving along a line passing through the source detect sound to be of frequencies 480 Hz and 530 Hz. Their respective speeds are, in ms⁻¹, (Given speed of sound = 300 m/s)',
    options: ['12, 18', '16, 14', '12, 16', '8, 18'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'Observer 1 moves away: 480 = 500(300 − u₁)/300 ⇒ u₁ = 12 m/s. Observer 2 moves towards: 530 = 500(300 + u₂)/300 ⇒ u₂ = 18 m/s.',
  },
  {
    num: 161,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    question:
      'Two cars A and B are moving away from each other in opposite directions. Both the cars are moving with a speed of 20 ms⁻¹ with respect to the ground. If an observer in car A detects a frequency 2000 Hz of the sound coming from car B, what is the natural frequency of the sound source in car B ?\n(speed of sound in air = 340 ms⁻¹) :-',
    options: ['2300 Hz', '2060 Hz', '2250 Hz', '2150 Hz'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'Both moving away at 20 m/s: f′ = f [(340 − 20)/(340 + 20)] = f (320/360) = (8/9)f. Setting 2000 = (8/9)f gives f = 2250 Hz.',
  },
  {
    num: 162,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Evening Slot',
    question:
      'A closed organ pipe has a fundamental frequency of 1.5 kHz. The number of overtones that can be distinctly heard by a person with this organ pipe will be (Assume that the highest frequency a person can hear is 20,000 Hz)',
    options: ['4', '7', '6', '5'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'Harmonic frequencies of closed pipe are (2n + 1) × 1.5 kHz ≤ 20 kHz ⇒ 2n + 1 ≤ 13.33 ⇒ n ≤ 6 (for n = 0 fundamental, and n = 1..6 overtones). Thus 6 overtones are audible.',
  },
  {
    num: 163,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Morning Slot',
    question:
      'A train moves towards a stationary observer with speed 34 m/s. The train sounds a whistle and its frequency registered by the observer is f₁. If the speed of the train is reduced to 17 m/s, the frequency registered is f₂. If speed of sound is 340 m/s, then the ratio f₁/f₂ is -',
    options: ['19/18', '20/19', '21/20', '18/17'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'f₁ = f [340/(340 − 34)] = 10f/9; f₂ = f [340/(340 − 17)] = 20f/19. Ratio f₁/f₂ = (10/9) / (20/19) = 19/18.',
  },
  {
    num: 164,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th January Evening Slot',
    question:
      'A musician using an open flute of length 50 cm produces second harmonic sound waves. A person runs towards the musician from another end of hall at a speed of 10 km/h. If the wave speed is 330 m/s, the frequency heard by the running person shall be close to :',
    options: ['666 Hz', '753 Hz', '500 Hz', '333 Hz'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'Second harmonic of open flute f = 2v/(2L) = 330/0.50 = 660 Hz. Observer speed v_o = 10 km/h = 25/9 m/s ≈ 2.78 m/s. Apparent frequency f′ = 660 × (330 + 2.78)/330 = 665.56 Hz ≈ 666 Hz.',
  },
  {
    num: 165,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    question:
      "Two sitar strings, A and B, playing the note 'Dha' are slightly out of tune and produce beats of frequency 5 Hz. The tension of the string B is slightly increased and the beat frequency is found to decrease by 3 Hz. If the frequency of A is 425 Hz, the original frequency of B is :",
    options: ['430 Hz', '420 Hz', '428 Hz', '422 Hz'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'Originally f_B = 425 ± 5 Hz (430 or 420 Hz). Increasing tension raises f_B; since beats drop by 3 Hz (from 5 to 2 Hz), f_B must originally be lower than 425 Hz: f_B = 420 Hz.',
  },
  {
    num: 166,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2017,
    shift: 'JEE Main 2017 (Offline)',
    question:
      'An observer is moving with half the speed of light towards a stationary microwave source emitting waves at frequency 10 GHz. What is the frequency of the microwave measured by the observer?\n(speed of light = 3 × 10⁸ ms⁻¹)',
    options: ['15.3 GHz', '10.1 GHz', '12.1 GHz', '17.3 GHz'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'Using relativistic Doppler effect for approaching source: f′ = f √((1 + β)/(1 − β)) where β = v/c = 0.5. Thus f′ = 10 × √(1.5 / 0.5) = 10√3 ≈ 17.32 GHz ≈ 17.3 GHz.',
  },
  {
    num: 167,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    question:
      'A toy-car, blowing its horn, is moving with a steady speed of 5 m/s, away from a wall. An observer, towards whom the toy car is moving, is able to hear 5 beats per second. If the velocity of sound in air is 340 m/s, the frequency of the horn of the toy car is close to :',
    options: ['680 Hz', '510 Hz', '340 Hz', '170 Hz'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'Direct frequency (car approaching observer): f₁ = f v/(v − v_c). Reflected from wall (moving away from wall): f₂ = f v/(v + v_c). Beat frequency Δf = 2 f v v_c / (v² − v_c²) ≈ 2 f v_c / v = 5 ⇒ f ≈ (5 × 340) / (2 × 5) = 170 Hz.',
  },
  {
    num: 168,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 9th April Morning Slot',
    question:
      'Two engines pass each other moving in opposite directions with uniform speed of 30 m/s. One of them is blowing a whistle of frequency 540 Hz. Calculate the frequency heard by driver of second engine before they pass each other. Speed of sound is 330 m/sec :',
    options: ['450 Hz', '540 Hz', '648 Hz', '270 Hz'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'Approaching each other: f′ = 540 × [(330 + 30)/(330 − 30)] = 540 × (360/300) = 648 Hz.',
  },
  {
    num: 169,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2015,
    shift: 'JEE Main 2015 (Online) 11th April Morning Slot',
    question:
      'A source of sound emits sound waves at frequency f₀. It is moving towards an observer with fixed speed v_s (v_s < v, where v is the speed of the sound in air). If the observer were to move towards the source with speed v₀, one of the following two graphs (A and B) will give the correct variation of the frequency f heard by the observer as v₀ is changed.\nThe variation of f with v₀ is given correctly by :',
    options: [
      'graph A with slope = f₀ / (v − v_s)',
      'graph A with slope = f₀ / (v + v_s)',
      'graph B with slope = f₀ / (v − v_s)',
      'graph B with slope = f₀ / (v + v_s)',
    ],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'Apparent frequency f = f₀ (v + v₀)/(v − v_s) = [f₀/(v − v_s)] v₀ + f₀ v/(v − v_s). This is a straight line in f vs v₀ (graph A) with positive intercept and slope f₀/(v − v_s).',
  },
  {
    num: 170,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2015,
    shift: 'JEE Main 2015 (Online) 10th April Morning Slot',
    question:
      'A bat moving at 10 ms⁻¹ towards a wall sends a sound signal of 8000 Hz towards it. On reflection it hears a sound of frequency f. The value of f in Hz is close to (speed of sound = 320 ms⁻¹)',
    options: ['8258', '8516', '8000', '8424'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'f = 8000 × [(320 + 10)/(320 − 10)] = 8000 × (330 / 310) ≈ 8516 Hz.',
  },
  {
    num: 171,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2015,
    shift: 'JEE Main 2015 (Offline)',
    question:
      'A train is moving on a straight track with speed 20 ms⁻¹. It is blowing its whistle at the frequency of 1000 Hz. The percentage change in the frequency heard by a person standing near the track as the train passes him is (speed of sound = 320 ms⁻¹) close to :',
    options: ['18%', '24%', '6%', '12%'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'Approaching: f₁ = f₀ v/(v − v_s) = 1000 × 320/300; receding: f₂ = f₀ v/(v + v_s) = 1000 × 320/340. Percentage drop relative to f₁: (f₁ − f₂)/f₁ × 100% = (1 − 300/340) × 100% = (40/340) × 100% ≈ 11.76% ≈ 12%.',
  },
  {
    num: 172,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 12th April Morning Slot',
    question:
      'A source of sound A emitting waves of frequency 1800 Hz is falling towards ground with a terminal speed v. The observer B on the ground directly beneath the source receives waves of frequency 2150 Hz. The source A receives waves, reflected from ground, of frequency nearly :\n(Speed of sound = 343 m/s)',
    options: ['2150 Hz', '2500 Hz', '1800 Hz', '2400 Hz'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'Ground B receives f_B = 1800 × c/(c − v) = 2150 ⇒ (c − v)/c = 1800/2150 = 36/43 ⇒ v/c = 7/43. Reflected frequency received by falling A is f_A = f_B × (c + v)/c = 2150 × (50/43) = 50 × 50 = 2500 Hz.',
  },
  {
    num: 173,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 11th April Morning Slot',
    question:
      'Two factories are sounding their sirens at 800 Hz. A man goes from one factory to other at a speed of 2 m/s. The velocity of sound is 320 m/s. The number of beats heard by the person in one second will be :',
    options: ['2', '4', '8', '10'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'Beat frequency = 2 f v_m / v = 2 × 800 × 2 / 320 = 10 beats/s.',
  },
  {
    num: 174,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 22nd April Morning Slot',
    question:
      'A and B are two sources generating sound waves. A listener is situated at C. The frequency of the source at A is 500 Hz. A, now, moves towards C with a speed 4 m/s. The number of beats heard at C is 6. When A moves away from C with speed 4 m/s, the number of beats heard at C is 18. The speed of sound is 340 m/s. The frequency of the source at B is :',
    options: ['500 Hz', '506 Hz', '512 Hz', '494 Hz'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'When A approaches at 4 m/s: f₁ = 500 × 340 / (340 − 4) ≈ 506 Hz. When A recedes at 4 m/s: f₂ = 500 × 340 / (340 + 4) ≈ 494 Hz. Since |f_B − 506| = 6 and |f_B − 494| = 18, we get f_B = 512 Hz.',
  },
  {
    num: 175,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 12th May',
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\n\nStatement 1: Bats emitting ultrasonic waves can detect the location of a prey by hearing the waves reflected from it.\n\nStatement 2: When the source and the detector are moving, the frequency of reflected waves is changed.',
    options: [
      'Statement 1 is false, Statement 2 is true.',
      'Statement 1 is true, Statement 2 is false.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is not the correct explanation of Statement 1.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is the correct explanation of Statement 1.',
    ],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'Bats locate prey using echolocation (time delay of reflected ultrasonic pulses), whereas Doppler frequency shifts indicate relative velocity. Both statements are true, but Statement 2 is not the explanation for Statement 1.',
  },
  {
    num: 176,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2009,
    shift: 'AIEEE 2009',
    question:
      'A motor cycle starts from rest and accelerates along a straight path at 2 m/s². At the starting point of the motor cycle there is a stationary electric siren. How far has the motor cycle gone when the driver hears the frequency of the siren at 94% of its value when the motor cycle was at rest? (Speed of sound = 330 ms⁻¹)',
    options: ['98 m', '147 m', '196 m', '49 m'],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'Moving away from stationary siren: f′/f = (v − v_o)/v = 0.94 ⇒ v_o = 0.06 × 330 = 19.8 m/s. Distance covered s = v_o² / (2a) = 19.8² / (2 × 2) = 392.04 / 4 ≈ 98 m.',
  },
  {
    num: 177,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2006,
    shift: 'AIEEE 2006',
    question:
      'A whistle producing sound waves of frequencies 9500 Hz and above is approaching a stationary person with speed v ms⁻¹. The velocity of sound in air is 300 ms⁻¹. If the person can hear frequencies upto a maximum of 10,000 Hz, the maximum value of v upto which he can hear whistle is',
    options: ['15√2 ms⁻¹', '15/√2 ms⁻¹', '15 ms⁻¹', '30 ms⁻¹'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'The person stops hearing the lowest whistle frequency (9500 Hz) once its Doppler-shifted value exceeds 10000 Hz: 10000 = 9500 × 300 / (300 − v) ⇒ 20/19 = 300/(300 − v) ⇒ 300 − v = 285 ⇒ v = 15 m s⁻¹.',
  },
  {
    num: 178,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2005,
    shift: 'AIEEE 2005',
    question:
      'An observer moves towards a stationary source of sound, with a velocity one-fifth of the velocity of sound. What is the percentage increase in the apparent frequency ?',
    options: ['0.5%', 'zero', '20%', '5%'],
    key: 'C',
    isOutOfSyllabus: true,
    solution:
      'f′ = f (v + v/5)/v = 1.2 f, giving a 20% increase in apparent frequency.',
  },
];
