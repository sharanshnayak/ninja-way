import { RawWavesQuestion } from './wavesNumPyqs';

export const RAW_WAVES_MCQ_PYQS_PART1: RawWavesQuestion[] = [
  {
    num: 39,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 2nd April Morning Shift',
    question:
      'The equation of a plane progressive wave is given by y = 5 cos π(200t − x/150) where x and y are in cm and t is in second. The velocity of the wave is ________ m/s.',
    options: ['120', '150', '200', '300'],
    key: 'D',
    solution:
      'Comparing with y = A cos(ωt − kx), ω = 200π rad/s and k = π/150 cm⁻¹. Wave velocity v = ω/k = 200π / (π/150) = 30000 cm/s = 300 m/s.',
  },
  {
    num: 40,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 24th January Evening Shift',
    question:
      'The fifth harmonic of a closed organ pipe is found to be in unison with the first harmonic of an open pipe. The ratio of lengths of closed pipe to that of the open pipe is 5/x. The value of x is ____',
    options: ['3', '2', '4', '1'],
    key: 'B',
    solution:
      '5th harmonic of closed pipe: 5v/(4L_c); 1st harmonic of open pipe: v/(2L_o). Equating gives L_c / L_o = 5 / 2 ⇒ x = 2.',
  },
  {
    num: 41,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 24th January Evening Shift',
    question:
      'A point source is kept at the center of a spherically enclosed detector. If the volume of the detector increased by 8 times, the intensity will',
    options: [
      'increase by 64 times',
      'decrease by 4 times',
      'decrease by 8 times',
      'increase by 8 times',
    ],
    key: 'B',
    solution:
      'Volume V ∝ R³, so increasing volume 8 times increases radius R by 8^(1/3) = 2 times. Intensity I ∝ 1/R², so intensity decreases by 2² = 4 times.',
  },
  {
    num: 42,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Evening Shift',
    question:
      'In an open organ pipe ν₃ and ν₆ are 3rd and 6th harmonic frequencies, respectively. If ν₆ − ν₃ = 2200 Hz then length of the pipe is ____ mm.\n(Take velocity of sound in air is 330 m/s.)',
    options: ['200', '225', '275', '250'],
    key: 'B',
    solution:
      'For an open pipe, ν_n = n v / (2L), so ν₆ − ν₃ = 3v / (2L) = 2200 Hz. Thus L = (3 × 330) / (2 × 2200) = 990 / 4400 = 0.225 m = 225 mm.',
  },
  {
    num: 43,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 21st January Morning Shift',
    question:
      'Two strings (A, B) having linear densities μ_A = 2 × 10⁻⁴ kg/m and μ_B = 4 × 10⁻⁴ kg/m and lengths L_A = 2.5 m and L_B = 1.5 m respectively are joined. Free ends of A and B are tied to two rigid supports C and D, respectively creating a tension of 500 N in the wire. Two identical pulses, sent from C and D ends, take time t₁ and t₂, respectively, to reach the joint. The ratio t₁/t₂ is:',
    options: ['1.90', '1.18', '1.08', '1.67'],
    key: 'B',
    solution:
      'Wave speed v = √(T/μ) ⇒ t = L / v = L √(μ/T). Ratio t₁/t₂ = (L_A/L_B) √(μ_A/μ_B) = (2.5/1.5) √(2/4) = (5/3)/√2 ≈ 1.667 / 1.414 ≈ 1.18.',
  },
  {
    num: 44,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 8th April Evening Shift',
    question:
      'The amplitude and phase of a wave that is formed by the superposition of two harmonic travelling waves, y₁(x, t) = 4 sin(kx − ωt) and y₂(x, t) = 2 sin(kx − ωt + 2π/3), are:\n(Take the angular frequency of initial waves same as ω)',
    options: ['[√3, π/6]', '[2√3, π/6]', '[6, 2π/3]', '[6, π/3]'],
    key: 'B',
    solution:
      'Resultant amplitude A_R = √(4² + 2² + 2×4×2 cos(2π/3)) = √(16 + 4 − 8) = √12 = 2√3. Phase tan φ = (2 sin 120°) / (4 + 2 cos 120°) = √3 / 3 = 1/√3 ⇒ φ = π/6.',
  },
  {
    num: 45,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 8th April Evening Shift',
    question:
      'Two strings with circular cross section and made of same material, are stretched to have same amount of tension. A transverse wave is then made to pass through both the strings. The velocity of the wave in the first string having the radius of cross section R is v₁, and that in the other string having radius of cross section R/2 is v₂. Then v₂/v₁ =',
    options: ['8', '4', '2', '√2'],
    key: 'C',
    solution:
      'Linear mass density μ = ρ π r², and wave velocity v = √(T/μ) ∝ 1/r for same tension T and density ρ. Therefore v₂/v₁ = r₁/r₂ = R / (R/2) = 2.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Evening Shift',
    question:
      'The equation of a wave travelling on a string is y = sin[20πx + 10πt], where x and t are distance and time in SI units. The minimum distance between two points having the same oscillating speed is :',
    options: ['10 cm', '2.5 cm', '20 cm', '5.0 cm'],
    key: 'D',
    solution:
      'Wavenumber k = 20π m⁻¹ ⇒ λ = 2π/k = 0.10 m = 10 cm. Particle velocity v_p = ∂y/∂t = 10π cos(20πx + 10πt); points half a wavelength apart have equal and opposite velocities, hence the same speed |v_p|. Minimum distance = λ/2 = 5.0 cm.',
  },
  {
    num: 47,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Morning Shift',
    question:
      'Two harmonic waves moving in the same direction superimpose to form a wave\nx = a cos(1.5t) cos(50.5t) where t is in seconds. Find the period with which they beat. (close to nearest integer)',
    options: ['1 s', '4 s', '2 s', '6 s'],
    key: 'C',
    solution:
      'From 2 cos((ω₁ − ω₂)t/2) cos((ω₁ + ω₂)t/2), (ω₁ − ω₂)/2 = 1.5 rad/s ⇒ Δω = 3 rad/s. Beat frequency f_beat = Δω/(2π) = 3/(2π) Hz, so beat period T_beat = 2π/3 ≈ 2.09 s ≈ 2 s.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Evening Shift',
    question:
      'Displacement of a wave is expressed as x(t) = 5 cos(628t + π/2) m. The wavelength of the wave when its velocity is 300 m/s is :\n(π = 3.14)',
    options: ['0.33 m', '0.5 m', '3 m', '5 m'],
    key: 'C',
    solution:
      'Angular frequency ω = 628 rad/s = 200π rad/s ⇒ frequency f = ω/(2π) = 100 Hz. Wavelength λ = v/f = 300 / 100 = 3 m.',
  },
  {
    num: 49,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Morning Shift',
    question:
      'Consider the sound wave travelling in ideal gases of He, CH₄, and CO₂. All the gases have the same ratio P/ρ, where P is the pressure and ρ is the density. The ratio of the speed of sound through the gases V_He : V_CH₄ : V_CO₂ is given by',
    options: [
      '√(7/5) : √(5/3) : √(4/3)',
      '√(5/3) : √(4/3) : √(4/3)',
      '√(5/3) : √(4/3) : √(7/5)',
      '√(4/3) : √(5/3) : √(7/5)',
    ],
    key: 'C',
    solution:
      'Speed of sound v = √(γ P / ρ). For same P/ρ, v ∝ √γ. Adiabatic index γ is 5/3 for monoatomic He, 4/3 for non-linear polyatomic CH₄, and 7/5 for linear CO₂ (at room temp). Hence the ratio is √(5/3) : √(4/3) : √(7/5).',
  },
  {
    num: 50,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Morning Shift',
    question:
      'In an experiment with a closed organ pipe, it is filled with water by (1/5)th of its volume. The frequency of the fundamental note will change by',
    options: ['20%', '25%', '−20%', '−25%'],
    key: 'B',
    solution:
      'Filling 1/5 of its volume reduces air column length to L′ = (4/5)L. Since fundamental frequency f ∝ 1/L, f′ = (5/4)f = 1.25f, which is a +25% increase.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 3rd April Evening Shift',
    question:
      'In the resonance experiment, two air columns (closed at one end) of 100 cm and 120 cm long, give 15 beats per second when each one is sounding in the respective fundamental modes. The velocity of sound in the air column is:',
    options: ['370 m/s', '340 m/s', '335 m/s', '360 m/s'],
    key: 'D',
    solution:
      'Beat frequency = v/(4L₁) − v/(4L₂) = (v/4)(1/1.00 − 1/1.20) = 15 ⇒ (v/4)(1/6) = 15 ⇒ v = 360 m/s.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 2nd April Evening Shift',
    question:
      'A sinusoidal wave of wavelength 7.5 cm travels a distance of 1.2 cm along the x-direction in 0.3 sec. The crest P is at x = 0 at t = 0 sec and maximum displacement of the wave is 2 cm. Which equation correctly represents this wave?',
    options: [
      'y = 2 cos(0.83x − 3.35t) cm',
      'y = 2 sin(0.83x − 3.5t) cm',
      'y = 2 cos(0.13x − 0.5t) cm',
      'y = 2 cos(3.35x − 0.83t) cm',
    ],
    key: 'A',
    solution:
      'k = 2π/λ = 2π/7.5 ≈ 0.838 ≈ 0.83 cm⁻¹. Wave speed v = 1.2/0.3 = 4.0 cm/s, so ω = kv = 0.838 × 4 ≈ 3.35 rad/s. Since crest (y = +2 cm) is at x = 0, t = 0, we use cosine: y = 2 cos(0.83x − 3.35t) cm.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 28th January Morning Shift',
    question:
      'Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R\n\nAssertion A: A sound wave has higher speed in solids than gases.\n\nReason R: Gases have higher value of Bulk modulus than solids.\n\nIn the light of the above statements, choose the correct answer from the options given below',
    options: [
      'Both A and R are true and R is the correct explanation of A',
      'A is false but R is true',
      'A is true but R is false',
      'Both A and R are true but R is NOT the correct explanation of A',
    ],
    key: 'C',
    solution:
      'Sound travels much faster in solids than in gases because solids have vastly higher elastic moduli (Young’s/Bulk modulus), so A is true and R is false.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Evening Shift',
    question:
      'The equation of a transverse wave travelling along a string is\ny(x, t) = 4.0 sin[20 × 10⁻³ x + 600t] mm, where x is in mm and t is in second. The velocity of the wave is :',
    options: ['−60 m/s', '+60 m/s', '+30 m/s', '−30 m/s'],
    key: 'D',
    solution:
      'Because the phase is kx + ωt, the wave travels along −x. Speed |v| = ω/k = 600 / (20 × 10⁻³) = 30000 mm/s = 30 m/s, so velocity is −30 m/s.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 22nd January Morning Shift',
    question:
      'A closed organ and an open organ tube are filled by two different gases having same bulk modulus but different densities ρ₁ and ρ₂, respectively. The frequency of 9th harmonic of closed tube is identical with 4th harmonic of open tube. If the length of the closed tube is 10 cm and the density ratio of the gases is ρ₁ : ρ₂ = 1 : 16, then the length of the open tube is :',
    options: ['15/7 cm', '20/9 cm', '20/7 cm', '15/9 cm'],
    key: 'B',
    solution:
      'v = √(B/ρ) ⇒ v₂/v₁ = √(ρ₁/ρ₂) = 1/4. 9th harmonic of closed tube: 9v₁/(4L_c); 4th harmonic of open tube: 4v₂/(2L_o) = 2v₂/L_o. Equating: 9v₁/(4 × 10) = 2(v₁/4)/L_o ⇒ 9/40 = 1/(2L_o) ⇒ L_o = 20/9 cm.',
  },
  {
    num: 56,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Evening Shift',
    question:
      'A plane progressive wave is given by y = 2 cos 2π(330t − x) m. The frequency of the wave is :',
    options: ['660 Hz', '340 Hz', '330 Hz', '165 Hz'],
    key: 'C',
    solution:
      'Comparing with y = A cos 2π(ft − x/λ), the frequency is f = 330 Hz.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Evening Shift',
    question:
      'The speed of sound in oxygen at S.T.P. will be approximately: (given, R = 8.3 JK⁻¹, γ = 1.4)',
    options: ['341 m/s', '333 m/s', '325 m/s', '315 m/s'],
    key: 'D',
    solution:
      'v = √(γRT / M) = √(1.4 × 8.3 × 273 / (32 × 10⁻³)) = √(99126) ≈ 314.8 m/s ≈ 315 m/s.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    question:
      'The fundamental frequency of a closed organ pipe is equal to the first overtone frequency of an open organ pipe. If length of the open pipe is 60 cm, the length of the closed pipe will be:',
    options: ['15 cm', '60 cm', '45 cm', '30 cm'],
    key: 'A',
    solution:
      'v / (4 L_c) = v / L_o ⇒ L_c = L_o / 4 = 60 / 4 = 15 cm.',
  },
  {
    num: 59,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    question:
      'The ratio of speed of sound in hydrogen gas to the speed of sound in oxygen gas at the same temperature is:',
    options: ['1 : 1', '1 : 2', '1 : 4', '4 : 1'],
    key: 'D',
    solution:
      'Both H₂ and O₂ are diatomic (same γ = 7/5). At the same temperature, v ∝ 1/√M, so v_H₂ / v_O₂ = √(M_O₂ / M_H₂) = √(32/2) = 4 : 1.',
  },
  {
    num: 60,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Morning Shift',
    question:
      'A steel wire with mass per unit length 7.0 × 10⁻³ kg m⁻¹ is under tension of 70 N. The speed of transverse waves in the wire will be:',
    options: ['10 m/s', '50 m/s', '100 m/s', '200π m/s'],
    key: 'C',
    solution:
      'v = √(T/μ) = √(70 / (7.0 × 10⁻³)) = √10000 = 100 m/s.',
  },
  {
    num: 61,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      "For a solid rod, the Young's modulus of elasticity is 3.2 × 10¹¹ Nm⁻² and density is 8 × 10³ kg m⁻³. The velocity of longitudinal wave in the rod will be.",
    options: [
      '3.65 × 10³ ms⁻¹',
      '6.32 × 10³ ms⁻¹',
      '18.96 × 10³ ms⁻¹',
      '145.75 × 10³ ms⁻¹',
    ],
    key: 'B',
    solution:
      'v = √(Y/ρ) = √(3.2 × 10¹¹ / (8 × 10³)) = √(4 × 10⁷) = 2√10 × 10³ ≈ 6.32 × 10³ m s⁻¹.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Morning Shift',
    question:
      'A travelling wave is described by the equation\ny(x, t) = [0.05 sin(8x − 4t)] m\nThe velocity of the wave is : [all the quantities are in SI unit]',
    options: ['4 ms⁻¹', '2 ms⁻¹', '8 ms⁻¹', '0.5 ms⁻¹'],
    key: 'D',
    solution:
      'Wave velocity v = ω/k = 4 / 8 = 0.5 m s⁻¹.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Morning Shift',
    question:
      'In the wave equation\ny = 0.5 sin (2π/λ)(400t − x) m\nthe velocity of the wave will be:',
    options: ['200 m/s', '200√2 m/s', '400 m/s', '400√2 m/s'],
    key: 'C',
    solution:
      'Writing phase as (2π/λ)(vt − x), comparison gives wave speed v = 400 m/s.',
  },
  {
    num: 64,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Evening Shift',
    question:
      'A transverse wave is represented by y = 2 sin(ωt − kx) cm. The value of wavelength (in cm) for which the wave velocity becomes equal to the maximum particle velocity, will be :',
    options: ['4π', '2π', 'π', '2'],
    key: 'A',
    solution:
      'Wave velocity v = ω/k and maximum particle velocity v_p,max = Aω. Equating v = v_p,max gives 1/k = A ⇒ λ/(2π) = 2 cm ⇒ λ = 4π cm.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th June Morning Shift',
    question:
      'Which of the following equations correctly represents a travelling wave having wavelength λ = 4.0 cm, frequency ν = 100 Hz and travelling in positive x-axis direction?',
    options: [
      'y = A sin[(0.50 π cm⁻¹)x − (100 π s⁻¹)t]',
      'y = A sin 2π[(0.25 cm⁻¹)x − (50 s⁻¹)t]',
      'y = A sin[(2π/4 cm⁻¹)x − (2π/100 s⁻¹)t]',
      'y = A sin π[(0.5 cm⁻¹)x − (200 s⁻¹)t]',
    ],
    key: 'D',
    solution:
      'k = 2π/λ = 2π/4.0 = 0.5π cm⁻¹, and ω = 2πν = 200π s⁻¹. Factoring out π gives y = A sin π[(0.5 cm⁻¹)x − (200 s⁻¹)t], matching (D).',
  },
  {
    num: 66,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th June Morning Shift',
    question:
      'A longitudinal wave is represented by x = 10 sin 2π(nt − x/λ) cm. The maximum particle velocity will be four times the wave velocity if the determined value of wavelength is equal to :',
    options: ['2π', '5π', 'π', '5π/2'],
    key: 'B',
    solution:
      'Maximum particle velocity v_p,max = 2πn A and wave velocity v = nλ. Setting 2πn(10) = 4(nλ) gives λ = 20π/4 = 5π cm.',
  },
  {
    num: 67,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Morning Shift',
    question:
      'The velocity of sound in a gas, in which two wavelengths 4.08 m and 4.16 m produce 40 beats in 12 s, will be :',
    options: ['282.8 ms⁻¹', '175.5 ms⁻¹', '353.6 ms⁻¹', '707.2 ms⁻¹'],
    key: 'D',
    solution:
      'Beat frequency = v/λ₁ − v/λ₂ = 40/12 = 10/3 Hz. Thus v(1/4.08 − 1/4.16) = 10/3 ⇒ v(0.08 / (4.08 × 4.16)) = 10/3 ⇒ v = (10 × 4.08 × 4.16)/(3 × 0.08) = 707.2 m s⁻¹.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    question: 'If a wave gets refracted into a denser medium, then which of the following is true?',
    options: [
      'wavelength, speed and frequency decreases.',
      'wavelength increases, speed decreases and frequency remains constant.',
      'wavelength and speed decreases but frequency remains constant.',
      'wavelength, speed and frequency increases.',
    ],
    key: 'C',
    solution:
      'Upon refraction, frequency remains unchanged (determined by source), whereas both speed and wavelength decrease in an optically denser medium.',
  },
  {
    num: 69,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Morning Shift',
    question:
      'The equations of two waves are given by :\ny₁ = 5 sin 2π(x − vt) cm\ny₂ = 3 sin 2π(x − vt + 1.5) cm\nThese waves are simultaneously passing through a string. The amplitude of the resulting wave is :',
    options: ['2 cm', '4 cm', '5.8 cm', '8 cm'],
    key: 'A',
    solution:
      'Phase difference Δφ = 2π × 1.5 = 3π rad (odd multiple of π ⇒ destructive interference). Resultant amplitude = |5 − 3| = 2 cm.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    question:
      'A sound wave of frequency 245 Hz travels with the speed of 300 ms⁻¹ along the positive x-axis. Each point of the wave moves to and fro through a total distance of 6 cm. What will be the mathematical expression of this travelling wave?',
    options: [
      'Y(x, t) = 0.03[sin 5.1x − (0.2 × 10³)t]',
      'Y(x, t) = 0.03[sin 5.1x − (1.5 × 10³)t]',
      'Y(x, t) = 0.06[sin 5.1x − (1.5 × 10³)t]',
      'Y(x, t) = 0.06[sin 0.8x − (0.5 × 10³)t]',
    ],
    key: 'B',
    solution:
      'Total path length 2A = 6 cm ⇒ amplitude A = 3 cm = 0.03 m. ω = 2π(245) ≈ 1539 ≈ 1.5 × 10³ rad/s; k = ω/v ≈ 1539/300 ≈ 5.1 m⁻¹. Matches option (B).',
  },
  {
    num: 71,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th February Evening Shift',
    question:
      'A tuning fork A of unknown frequency produces 5 beats/s with a fork of known frequency 340 Hz. When fork A is filed, the beat frequency decreases to 2 beats/s. What is the frequency of fork A?',
    options: ['335 Hz', '345 Hz', '338 Hz', '342 Hz'],
    key: 'A',
    solution:
      'Initially f_A = 340 ± 5 (335 or 345 Hz). Filing increases f_A; since beat frequency decreases from 5 to 2 Hz, f_A must have been less than 340 Hz, so f_A = 335 Hz.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th February Morning Shift',
    question:
      'A student is performing the experiment of resonance column. The diameter of the column tube is 6 cm. The frequency of the tuning fork is 504 Hz. Speed of the sound at the given temperature is 336 m/s. The zero of the metre scale coincides with the top end of the resonance column tube. The reading of the water level in the column when the first resonance occurs is :',
    options: ['13 cm', '18.4 cm', '16.6 cm', '14.8 cm'],
    key: 'D',
    solution:
      'Wavelength λ = v/f = 336/504 = 2/3 m = 66.67 cm ⇒ λ/4 = 16.67 cm. End correction e = 0.3 d = 0.3 × 6 = 1.8 cm. First resonance air column reading l₁ = λ/4 − e = 16.67 − 1.8 ≈ 14.87 cm ≈ 14.8 cm.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Evening Shift',
    question: 'Which of the following equations represents a travelling wave?',
    options: [
      'y = Ae^x cos(ωt − θ)',
      'y = Ae^(−x²)(vt + θ)',
      'y = A sin(15x − 2t)',
      'y = A sin x cos ωt',
    ],
    key: 'C',
    solution:
      'A travelling wave must be a bounded function of (kx ± ωt). Only y = A sin(15x − 2t) has this form (option D is a standing wave).',
  },
  {
    num: 74,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Evening Slot',
    question:
      'Two coherent sources of sound, S₁ and S₂, produce sound waves of the same wavelength, λ = 1 m, in phase. S₁ and S₂ are placed 1.5 m apart (see fig). A listener, located at L, directly in front of S₂ finds that the intensity is at a minimum when he is 2 m away from S₂. The listener moves away from S₁, keeping his distance from S₂ fixed. The adjacent maximum of intensity is observed when the listener is at a distance d from S₁. Then, d is :',
    options: ['12 m', '2 m', '3 m', '5 m'],
    key: 'C',
    solution:
      'At L, S₂L = 2 m and S₁L = √(1.5² + 2²) = 2.5 m, so path difference Δx = 2.5 − 2 = 0.5 m = λ/2 (destructive). As the listener moves away from S₁ while staying at 2 m from S₂, d increases toward the next maximum where Δx = d − 2 = λ = 1 m ⇒ d = 3 m.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Morning Slot',
    question:
      'Assume that the displacement(s) of air is proportional to the pressure difference (Δp) created by a sound wave. Displacement (s) further depends on the speed of sound (v), density of air (ρ) and the frequency (f). If Δp ~ 10 Pa, v ~ 300 m/s, ρ ~ 1 kg/m³ and f ~ 1000 Hz, then s will be of the order of (take the multiplicative constant to be 1) :',
    options: ['1 mm', '3/100 mm', '10 mm', '1/10 mm'],
    key: 'B',
    solution:
      'Dimensional analysis or acoustic pressure relation Δp₀ = B k s₀ = ρ v² (2πf / v) s₀ ~ ρ v f s₀ ⇒ s ~ Δp / (ρ v f) = 10 / (1 × 300 × 1000) = 1/30000 m = 1/30 mm ≈ 3/100 mm.',
  },
  {
    num: 76,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Morning Slot',
    question:
      'In a resonance tube experiment when the tube is filled with water up to a height of 17.0 cm from bottom, it resonates with a given tuning fork. When the water level is raised the next resonance with the same tuning fork occurs at a height of 24.5 cm. If the velocity of sound in air is 330 m/s, the tuning fork frequency is :',
    options: ['2200 Hz', '3300 Hz', '1100 Hz', '550 Hz'],
    key: 'A',
    solution:
      'Change in water height equals change in air column length: Δl = λ/2 = 24.5 − 17.0 = 7.5 cm ⇒ λ = 15 cm = 0.15 m. Frequency f = v/λ = 330 / 0.15 = 2200 Hz.',
  },
  {
    num: 77,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 4th September Morning Slot',
    question:
      'For a transverse wave travelling along a straight line, the distance between two peaks (crests) is 5 m, while the distance between one crest and one trough is 1.5 m. The possible wavelengths (in m) of the wave are :',
    options: ['1, 3, 5, .....', '1/1, 1/3, 1/5, .....', '1, 2, 3, .....', '1/2, 1/4, 1/6, .....'],
    key: 'B',
    solution:
      'Two crests are separated by n₁λ = 5 m and a crest–trough distance is (n₂ + 1/2)λ = 1.5 m = 3/2 m ⇒ (2n₂ + 1)λ = 3 m. Ratio 5/3 = n₁ / (2n₂ + 1) is satisfied for n₁ = 5k, (2n₂ + 1) = 3k where k must be an odd positive integer (k = 1, 3, 5, ...), yielding λ = 1/k = 1, 1/3, 1/5, ... m.',
  },
  {
    num: 78,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 3rd September Morning Slot',
    question:
      'A uniform thin rope of length 12 m and mass 6 kg hangs vertically from a rigid support and a block of mass 2 kg is attached to its free end. A transverse short wavetrain of wavelength 6 cm is produced at the lower end of the rope. What is the wavelength of the wavetrain (in cm) when it reaches the top of the rope ?',
    options: ['12', '3', '9', '6'],
    key: 'A',
    solution:
      'Frequency f stays constant, so λ ∝ v ∝ √T. At bottom, T₁ = 2g; at top, T₂ = (2 + 6)g = 8g. Therefore λ₂ = λ₁ √(T₂/T₁) = 6 √(8/2) = 12 cm.',
  },
  {
    num: 79,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Morning Slot',
    question:
      'Two identical strings X and Z made of same material have tension T_X and T_Z in them. If their fundamental frequencies are 450 Hz and 300 Hz, respectively, then the ratio T_X/T_Z is',
    options: ['2.25', '0.44', '1.25', '1.5'],
    key: 'A',
    solution:
      'Since f ∝ √T for identical strings, T_X / T_Z = (f_X / f_Z)² = (450 / 300)² = (3/2)² = 2.25.',
  },
  {
    num: 80,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 9th January Evening Slot',
    question:
      'A wire of length L and mass per unit length 6.0 × 10⁻³ kgm⁻¹ is put under tension of 540 N. Two consecutive frequencies that it resonates at are : 420 Hz and 490 Hz. Then L in meters is :',
    options: ['5.1 m', '2.1 m', '1.1 m', '8.1 m'],
    key: 'B',
    solution:
      'Fundamental frequency f₁ = 490 − 420 = 70 Hz. Wave speed v = √(T/μ) = √(540 / (6.0 × 10⁻³)) = 300 m/s. Thus L = v / (2f₁) = 300 / (2 × 70) = 15/7 ≈ 2.14 m ≈ 2.1 m.',
  },
  {
    num: 81,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 9th January Morning Slot',
    question:
      'Three harmonic waves having equal frequency ν and same intensity I₀, have phase angles 0, π/4 and −π/4 respectively. When they are superimposed the intensity of the resultant wave is close to :',
    options: ['5.8 I₀', '3 I₀', '0.2 I₀', 'I₀'],
    key: 'A',
    solution:
      'Resultant amplitude A_R = A(1 + cos(π/4) + cos(−π/4)) = A(1 + √2) ≈ 2.414 A. Resultant intensity I_R = (1 + √2)² I₀ = (3 + 2√2) I₀ ≈ 5.83 I₀ ≈ 5.8 I₀.',
  },
  {
    num: 82,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 8th January Evening Slot',
    question:
      'A transverse wave travels on a taut steel wire with a velocity of v when tension in it is 2.06 × 10⁴ N. When the tension is changed to T, the velocity changed to v/2. The value of T is close to :',
    options: ['30.5 × 10⁴ N', '2.50 × 10⁴ N', '10.2 × 10² N', '5.15 × 10³ N'],
    key: 'D',
    solution:
      'v ∝ √T ⇒ T ∝ v². Halving v reduces T by a factor of 4: T = (2.06 × 10⁴) / 4 = 5.15 × 10³ N.',
  },
  {
    num: 83,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Morning Slot',
    question:
      "Speed of a transverse wave on a straight wire (mass 6.0 g, length 60 cm and area of cross-section 1.0 mm²) is 90 ms⁻¹. If the Young's modulus of wire is 16 × 10¹¹ Nm⁻², the extension of wire over its natural length is :",
    options: ['0.03 mm', '0.04 mm', '0.02 mm', '0.01 mm'],
    key: 'A',
    solution:
      'Linear density μ = 6.0 × 10⁻³ kg / 0.60 m = 10⁻² kg/m. Tension T = μ v² = 10⁻² × 90² = 81 N. Extension ΔL = T L / (Y A) = (81 × 0.60) / (16 × 10¹¹ × 10⁻⁶) = 3.0375 × 10⁻⁵ m ≈ 0.03 mm.',
  },
  {
    num: 84,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Evening Slot',
    question:
      'A tuning fork of frequency 480 Hz is used in an experiment for measuring speed of sound (v) in air by resonance tube method. Resonance is observed to occur at two successive lengths of the air column, l₁ = 30 cm and l₂ = 70 cm. Then, v is equal to -',
    options: ['338 ms⁻¹', '384 ms⁻¹', '379 ms⁻¹', '332 ms⁻¹'],
    key: 'B',
    solution:
      'v = 2 f (l₂ − l₁) = 2 × 480 × (0.70 − 0.30) = 960 × 0.40 = 384 m s⁻¹.',
  },
  {
    num: 85,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Evening Slot',
    question:
      'A small speaker delivers 2 W of audio output. At what distance from the speaker will one detect 120 dB intensity sound ? [Given reference intensity of sound as 10⁻¹² W/m²]',
    options: ['20 cm', '10 cm', '40 cm', '30 cm'],
    key: 'C',
    solution:
      'Sound level 120 dB = 10 log₁₀(I / 10⁻¹²) ⇒ I = 1 W/m². Since I = P / (4πr²), r = √(2 / (4π × 1)) = 1/√(2π) ≈ 0.399 m ≈ 40 cm.',
  },
  {
    num: 86,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    question:
      'A progressive wave travelling along the positive x-direction is represented by y(x, t) = A sin(kx − ωt + φ). Its snapshot at t = 0 is given in the figure.\nFor this wave, the phase φ is :',
    options: ['π/2', 'π', '0', '−π/2'],
    key: 'B',
    solution:
      'At t = 0, y(x, 0) = A sin(kx + φ). From the graph, y(0, 0) = 0 and dy/dx < 0 at x = 0 (curve goes into negative y for small positive x). Since cos φ = −1, we get φ = π.',
  },
  {
    num: 87,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th April Evening Slot',
    question:
      'The correct figure that shows, schematically, the wave pattern produced by superposition of two waves of frequencies 9 Hz and 11 Hz, is :',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'C',
    solution:
      'Beat frequency f_beat = |f₁ − f₂| = 11 − 9 = 2 Hz, so the beat period is 1/2 = 0.5 s. Therefore, in 2 seconds there are 4 complete beat envelopes (nodes at t = 0, 0.5, 1.0, 1.5, 2.0 s), matching graph (C).',
  },
  {
    num: 88,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    question:
      'A string 2.0 m long and fixed at its ends is driven by a 240 Hz vibrator. The string vibrates in its third harmonic mode. The speed of the wave and its fundamental frequency is :-',
    options: [
      '180 m/s, 80 Hz',
      '180 m/s, 120 Hz',
      '320 m/s, 120 Hz',
      '320 m/s, 80 Hz',
    ],
    key: 'D',
    solution:
      'Third harmonic f₃ = 3f₁ = 240 Hz ⇒ fundamental frequency f₁ = 80 Hz. Speed v = 2 L f₁ = 2 × 2.0 × 80 = 320 m/s.',
  },
  {
    num: 89,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Morning Slot',
    question:
      'The pressure wave, P = 0.01 sin[1000t − 3x] Nm⁻², corresponds to the sound produced by a vibrating blade on a day when atmospheric temperature is 0°C. On some other day, when temperature is T, the speed of sound produced by the same blade and at the same frequency is found to be 336 ms⁻¹. Approximate value of T is',
    options: ['12°C', '15°C', '4°C', '11°C'],
    key: 'C',
    solution:
      'At 0°C (273 K), speed v₀ = ω/k = 1000/3 = 333.33 m/s. Since v ∝ √T, T_K = 273 × (336 / 333.33)² ≈ 277.4 K ⇒ T ≈ 4.4°C ≈ 4°C.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Morning Slot',
    question:
      'A string is clamped at both the ends and it is vibrating in its 4th harmonic. The equation of the stationary wave is Y = 0.3 sin(0.157x) cos(200πt). The length of the string is : (All quantities are in SI units.)',
    options: ['60 m', '20 m', '80 m', '40 m'],
    key: 'C',
    solution:
      'k = 2π/λ = 0.157 = π/20 m⁻¹ ⇒ λ = 40 m. In the 4th harmonic, 4 loops fit in L: L = 4(λ/2) = 2λ = 80 m.',
  },
  {
    num: 91,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 8th April Morning Slot',
    question:
      'A wire of length 2L, is made by joining two wires A and B of same length but different radii r and 2r and made of the same material. It is vibrating at a frequency such that the joint of the two wires forms a node. If the number of antinodes in wire A is p and that in B is q then the ratio p : q is :',
    options: ['3 : 5', '4 : 9', '1 : 2', '1 : 4'],
    key: 'C',
    solution:
      'Same material and tension ⇒ speed v ∝ 1/r, so v_A = 2v_B. Both segments have equal length L and oscillate at the same frequency: f = p v_A/(2L) = q v_B/(2L) ⇒ p/q = v_B/v_A = 1/2.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th January Evening Slot',
    question:
      'A resonance tube is old and has jagged end. It is still used in the laboratory to determine velocity of sound in air. A tuning fork of frequency 512 Hz produces first resonance when the tube is filled with water to a mark 11 cm below a reference mark, near the open end of the tube. The experiment is repeated with another fork of frequency 256 Hz which produces first resonance when water reaches a mark 27 cm below the reference mark. The velocity of sound in air, obtained in the experiment, is close to :',
    options: ['335 ms⁻¹', '328 ms⁻¹', '341 ms⁻¹', '322 ms⁻¹'],
    key: 'B',
    solution:
      'Let effective distance above reference mark be x: then l₁ + x = λ₁/4 = v/(4×512) and l₂ + x = λ₂/4 = v/(4×256). Subtracting eliminates unknown end-shift x: l₂ − l₁ = v/2048 ⇒ 0.27 − 0.11 = 0.16 = v/2048 ⇒ v = 327.68 m/s ≈ 328 m s⁻¹.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th January Morning Slot',
    question:
      'A travelling harmonic wave is represented by the equation y(x, t) = 10⁻³ sin(50t + 2x), where, x and y are in metre and t is in seconds. Which of the following is a correct statement about the wave ?',
    options: [
      'The wave is propagating along the positive x-axis with speed 100 ms⁻¹',
      'The wave is propagating along the positive x-axis with speed 25 ms⁻¹',
      'The wave is propagating along the negative x-axis with speed 25 ms⁻¹',
      'The wave is propagating along the negative x-axis with speed 100 ms⁻¹',
    ],
    key: 'C',
    solution:
      'Phase (50t + 2x) corresponds to propagation along the negative x-axis with speed v = ω/k = 50/2 = 25 m s⁻¹.',
  },
  {
    num: 94,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    question:
      'Equation of travelling wave on a stretched string of linear density 5 g/m is y = 0.03 sin(450 t − 9x) where distance and time are measured in SI units. The tension in the string is :',
    options: ['10 N', '7.5 N', '5 N', '12.5 N'],
    key: 'D',
    solution:
      'v = ω/k = 450/9 = 50 m/s, and μ = 5 × 10⁻³ kg/m. Tension T = μ v² = 5 × 10⁻³ × 2500 = 12.5 N.',
  },
  {
    num: 95,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Morning Slot',
    question:
      'A string of length 1 m and mass 5 g is fixed at both ends. The tension in the string is 8.0 N. The string is set into vibration using an external vibrator of frequency 100 Hz. The separation between successive nodes on the string is close to -',
    options: ['16.6 cm', '10.0 cm', '20.0 cm', '33.3 cm'],
    key: 'C',
    solution:
      'Linear density μ = 5×10⁻³ kg / 1 m = 5×10⁻³ kg/m. Wave speed v = √(T/μ) = √(8.0 / (5×10⁻³)) = √1600 = 40 m/s. Wavelength λ = v/f = 40/100 = 0.40 m = 40 cm. Separation between successive nodes = λ/2 = 20.0 cm.',
  },
  {
    num: 96,
    type: 'mcq',
    topic: 'Travelling Waves & Superposition',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th January Morning Slot',
    question:
      'A heavy ball of mass M is suspended from the ceiling of a car by a light string of mass m (m << M). When the car is at rest, the speed of transverse waves in the string is 60 ms⁻¹. When the car has acceleration a, the wave-speed increases to 60.5 ms⁻¹. The value of a, in terms of gravitational acceleration g, is closest to :',
    options: ['g/30', 'g/5', 'g/10', 'g/20'],
    key: 'B',
    solution:
      'Tension at rest T₁ = Mg; when accelerating horizontally, T₂ = M√(g² + a²). Using v ∝ √T: (g² + a²)/g² = (v₂/v₁)⁴ = (60.5/60)⁴ ≈ (1 + 1/120)⁴ ≈ 1 + 4/120 = 1 + 1/30 ⇒ a²/g² ≈ 1/30 ⇒ a/g ≈ 1/√30 ≈ 1/5.48 ≈ 1/5.',
  },
  {
    num: 97,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    question:
      'The end correction of a resonance column is 1 cm. If the shortest length resonating with the tuning fork is 10 cm, the next resonating length should be :',
    options: ['28 cm', '32 cm', '36 cm', '40 cm'],
    key: 'B',
    solution:
      'With end correction e = 1 cm, l₁ + e = λ/4 ⇒ 10 + 1 = 11 cm. Second resonance occurs at l₂ + e = 3(λ/4) = 33 cm ⇒ l₂ = 33 − 1 = 32 cm.',
  },
  {
    num: 98,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2018,
    shift: 'JEE Main 2018 (Offline)',
    question:
      "A granite rod of 60 cm length is clamped at its middle point and is set into longitudinal vibrations. The density of granite is 2.7 × 10³ kg/m³ and its Young's modulus is 9.27 × 10¹⁰ Pa. What will be the fundamental frequency of the longitudinal vibrations ?",
    options: ['7.5 kHz', '5 kHz', '2.5 kHz', '10 kHz'],
    key: 'B',
    solution:
      'Speed of longitudinal wave v = √(Y/ρ) = √(9.27 × 10¹⁰ / (2.7 × 10³)) = √(34.33 × 10⁶) ≈ 5859 m/s. Clamped at midpoint with free ends ⇒ fundamental wavelength λ = 2L = 1.2 m. Frequency f = v/λ = 5859 / 1.2 ≈ 4883 Hz ≈ 5 kHz.',
  },
  {
    num: 99,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    question:
      '5 beats / second are heard when a tuning fork is sounded with a sonometer wire under tension, when the length of the sonometer wire is either 0.95 m or 1 m. The frequency of the fork will be :',
    options: ['195 Hz', '150 Hz', '300 Hz', '251 Hz'],
    key: 'A',
    solution:
      'Shorter wire has higher frequency, so f₁ = f + 5 (at L₁ = 0.95 m) and f₂ = f − 5 (at L₂ = 1 m). Since fL = const: (f + 5)(0.95) = (f − 5)(1) ⇒ 0.95f + 4.75 = f − 5 ⇒ 0.05f = 9.75 ⇒ f = 195 Hz.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: 'Standing Waves (Strings & Pipes) & Beats',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 15th April Morning Slot',
    question:
      'A tuning fork vibrates with frequency 256 Hz and gives one beat per second with the third normal mode of vibration of an open pipe. What is the length of the pipe ? (Speed of sound in air is 340 ms⁻¹)',
    options: ['220 cm', '190 cm', '180 cm', '200 cm'],
    key: 'D',
    solution:
      '3rd normal mode frequency of open pipe is f₃ = 3v / (2L) = 256 ± 1 Hz (255 or 257 Hz). Taking 255 Hz: L = (3 × 340) / (2 × 255) = 1020 / 510 = 2.0 m = 200 cm.',
  },
];
