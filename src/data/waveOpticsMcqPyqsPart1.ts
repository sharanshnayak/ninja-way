import { RawWaveOpticsQuestion, WaveOpticsTopic } from './waveOpticsNumPyqs';

const T_INT: WaveOpticsTopic = 'Huygens’ Principle & Interference (YDSE)';
const T_DP: WaveOpticsTopic = 'Single-Slit Diffraction & Polarisation';
const T_OPT: WaveOpticsTopic = 'Microscopes & Astronomical Telescopes';

export const RAW_WAVE_OPTICS_MCQ_PYQS_PART1: RawWaveOpticsQuestion[] = [
  {
    num: 53,
    topic: T_INT,
    year: '2026',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'In a Young double slit experiment, the wavelength of incident light is 6000 Å, the separation between slits S₁ and S₂ is 5 cm and the distance between slits plane and screen is 50 cm, as shown in the figure below. If the resultant intensity at P is equal to the intensity due to individual slits, the path difference between interfering waves is ____ Å.',
    options: ['4000', '3000', '2000', '1000'],
    key: 'C',
    solution:
      'I = 4I₀ cos²(φ/2) = I₀ ⟹ cos(φ/2) = ±1/2 ⟹ φ = 2π/3. Path difference Δx = (λ/2π)φ = λ/3 = 6000 Å / 3 = 2000 Å.',
  },
  {
    num: 54,
    topic: T_INT,
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'mcq',
    question:
      'In interference experiment the path difference between two interfering waves at a point A on the screen is λ/3, where λ is the wavelength of these waves, and at another point B the path difference is λ/6. The ratio of intensities at points A and B is ____.',
    options: ['3', '4', '1/3', '1/4'],
    key: 'C',
    solution:
      'At A, Δx = λ/3 ⟹ φ_A = 2π/3 ⟹ I_A = I_max cos²(π/3) = I_max/4. At B, Δx = λ/6 ⟹ φ_B = π/3 ⟹ I_B = I_max cos²(π/6) = 3I_max/4. Thus I_A/I_B = 1/3.',
  },
  {
    num: 55,
    topic: T_INT,
    year: '2026',
    shift: '5 Apr · Shift 2',
    type: 'mcq',
    question:
      'The maximum intensity in a Young’s double slit experiment is I₀. Distance between the slits (d) is 5λ, where λ is the wavelength of light used. The intensity of the fringe, exactly opposite to one of the slits on the screen, placed at D = 10d is ____.',
    options: ['I₀ / 4', 'I₀ / 2', 'I₀', '3I₀ / 4'],
    key: 'B',
    solution:
      'Opposite to one slit, y = d/2. Path difference Δx = yd/D = (d²)/(2D) = d²/(20d) = d/20 = 5λ/20 = λ/4. Phase difference φ = 2π(λ/4)/λ = π/2. Therefore I = I₀ cos²(π/4) = I₀/2.',
  },
  {
    num: 56,
    topic: T_INT,
    year: '2026',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'In Young’s double slit experiment, the fringe width of the interference pattern produced on the screen is 2.4 μm. If the experiment is carried out in another medium having refractive index 1.2, the fringe width will be ____ μm.',
    options: ['1.2', '2', '2.4', '2.88'],
    key: 'B',
    solution:
      'In a medium of refractive index μ, wavelength reduces to λ/μ, so fringe width β′ = β/μ = 2.4 / 1.2 = 2 μm.',
  },
  {
    num: 57,
    topic: T_DP,
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'An unpolarized light of certain intensity passes through a combination of two polarizers whose transmission axes are at 30° and 90°, respectively, with respect to the horizontal axis. A third polarizer with its transmission axis at 60° with the horizontal axis is placed between the two existing polarizers. The ratio of the output intensities with and without the third polarizer is ____.',
    options: ['3/4', '4/3', '9/4', '4/9'],
    key: 'C',
    solution:
      'Without 3rd polarizer: angle between P₁ and P₂ is 60°, so I_without = (I₀/2) cos²60° = I₀/8. With 3rd polarizer at 60°: angle(P₁,P₃) = 30° and angle(P₃,P₂) = 30°, so I_with = (I₀/2) cos²30° cos²30° = (I₀/2)(3/4)(3/4) = 9I₀/32. Ratio I_with / I_without = (9/32) / (1/8) = 9/4.',
  },
  {
    num: 58,
    topic: T_DP,
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'A slit of width a is illuminated by light of wavelength λ. The linear separation between 1ˢᵗ and 3ʳᵈ minima in the diffraction pattern produced on a screen placed at a distance D from the slit system is ____.',
    options: ['Dλ / a', '1.5 Dλ / a', '2 Dλ / a', '3 Dλ / a'],
    key: 'C',
    solution:
      'The nᵗʰ minimum is at y_n = nλD/a. Linear separation between 1ˢᵗ and 3ʳᵈ minima on the same side is y₃ − y₁ = (3 − 1)λD/a = 2Dλ/a.',
  },
  {
    num: 59,
    topic: T_DP,
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'An unpolarized light is incident on the plane interface of air-dielectric medium shown in figure. If the incident angle is equal to Brewster angle, identify the expression representing reflected wave.',
    options: [
      '(E_x î + E_y ĵ) sin(kx − kz − ωt)',
      '(E_x î + E_z k̂) sin(kx + ky − ωt)',
      '(E_x ĵ + E_y k̂) sin(ky + kz − ωt)',
      '(E_x î + E_y ĵ + E_z k̂) sin(kx + ky − kz − ωt)',
    ],
    key: 'A',
    solution:
      'In the shown coordinate orientation, the reflected wave propagates in the +x and −z direction with phase (kx − kz − ωt), and at Brewster’s angle the reflected light is linearly polarised perpendicular to the plane of incidence, matching option (A) in the official key.',
  },
  {
    num: 60,
    topic: T_INT,
    year: '2026',
    shift: '28 Jan · Shift 1',
    type: 'mcq',
    question:
      'Given below are two statements :\nStatement I : A plane wave after passing through prism remains as plane wave but passing through small pin hole may become spherical wave.\nStatement II : The curvature of a spherical wave emerging from a slit will increase for increasing slit width.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    key: 'C',
    solution:
      'A prism only tilts a plane wavefront while keeping it planar, whereas a tiny pinhole acts as a point source producing spherical wavefronts (Statement I is true). Increasing slit width makes the emerging wavefront flatter (less curved, approaching a plane wave), so Statement II is false.',
  },
  {
    num: 61,
    topic: T_INT,
    year: '2026',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'In the Young’s double slit experiment the intensity produced by each one of the individual slits is I₀. The distance between two slits is 2 mm. The distance of screen from slits is 10 m. The wavelength of light is 6000 Å. The intensity of light on the screen in front of one of the slits is ____.',
    options: ['I₀ / 2', 'I₀', '2I₀', '4I₀'],
    key: 'B',
    solution:
      'Directly in front of one slit, y = d/2. Path difference Δx = yd/D = d²/(2D) = (2 × 10⁻³)² / (2 × 10) = 2 × 10⁻⁷ m = 2000 Å = λ/3. Phase difference φ = 2π/3, so I = 4I₀ cos²(π/3) = I₀.',
  },
  {
    num: 62,
    topic: T_DP,
    year: '2026',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'An unpolarised light is incident at an interface of two dielectric media having refractive indices of 2 (incident medium) and 2√3 (medium) respectively. To satisfy the condition that reflected and refracted rays are perpendicular to each other, the angle of incidence is ____.',
    options: ['45°', '60°', '10°', '30°'],
    key: 'B',
    solution:
      'By Brewster’s law, tan i_B = n₂/n₁ = (2√3)/2 = √3 ⟹ i_B = 60°.',
  },
  {
    num: 63,
    topic: T_DP,
    year: '2026',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'When an unpolarized light falls at a particular angle on a glass plate (placed in air), it is observed that the reflected beam is linearly polarized. The angle of refracted beam with respect to the normal is ____. (tan⁻¹(1.52) = 57.7°, refractive indices of air and glass are 1.00 and 1.52, respectively.)',
    options: ['36.3°', '39.6°', '42.6°', '32.3°'],
    key: 'D',
    solution:
      'Brewster angle i_B = tan⁻¹(1.52) = 57.7°. Since reflected and refracted rays are perpendicular at i_B, angle of refraction r = 90° − 57.7° = 32.3°.',
  },
  {
    num: 64,
    topic: T_INT,
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'The wavelength of light, while it is passing through water is 540 nm. The refractive index of water is 4/3. The wavelength of the same light when it is passing through a transparent medium having refractive index of 3/2 is ____ nm.',
    options: ['540', '840', '480', '380'],
    key: 'C',
    solution:
      'μ₁λ₁ = μ₂λ₂ = λ_air ⟹ (4/3) × 540 = (3/2) × λ₂ ⟹ λ₂ = (4 × 180 × 2) / 3 = 480 nm.',
  },
  {
    num: 65,
    topic: T_DP,
    year: '2026',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Which of the following are true for a single slit diffraction?\nA. Width of central maxima increases with increase in wavelength keeping slit width constant.\nB. Width of central maxima increases with decrease in wavelength keeping slit width constant.\nC. Width of central maxima increases with decrease in slit width at constant wavelength.\nD. Width of central maxima increases with increase in slit width at constant wavelength.\nE. Brightness of central maxima increases for decrease in wavelength at constant slit width.',
    options: ['B, D only', 'A, D only', 'A, C, E only', 'B, C only'],
    key: 'C',
    solution:
      'Central maximum width W = 2λD/a increases with λ (A true) and increases when slit width a decreases (C true). Moreover, smaller λ reduces angular spread so light concentrates more into the central peak, increasing its brightness (E true).',
  },
  {
    num: 66,
    topic: T_INT,
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'mcq',
    question:
      'Given below are two statements :\nStatement I : In a Young’s double slit experiment, the angular separation of fringes will increase as the screen is moved away from the plane of the slits\nStatement II : In a Young’s double slit experiment, the angular separation of fringes will increase when monochromatic source is replaced by another monochromatic source of higher wavelength\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
    ],
    key: 'C',
    solution:
      'Angular fringe width θ = λ/d is independent of screen distance D (Statement I is false) and directly proportional to λ (Statement II is true).',
  },
  {
    num: 67,
    topic: T_INT,
    year: '2026',
    shift: '21 Jan · Shift 1',
    type: 'mcq',
    question:
      'In a double slit experiment the distance between the slits is 0.1 cm and the screen is placed at 50 cm from the slits plane. When one slit is covered with a transparent sheet having thickness t and refractive index n (= 1.5), the central fringe shifts by 0.2 cm. The value of t is ____ cm.',
    options: ['6.0 × 10⁻³', '8 × 10⁻⁴', '5.0 × 10⁻³', '5.6 × 10⁻⁴'],
    key: 'B',
    solution:
      'Fringe shift Δy = (n − 1)tD/d ⟹ t = (Δy · d) / ((n − 1)D) = (0.2 × 0.1) / (0.5 × 50) = 0.02 / 25 = 8 × 10⁻⁴ cm.',
  },
  {
    num: 68,
    topic: T_INT,
    year: '2025',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the source is white light. One of the slits is covered by red filter and another by a green filter. In this case:',
    options: [
      'there shall be alternate interference fringes of red and green.',
      'there shall be an interference pattern for red distinct from that for green.',
      'there shall be an interference pattern, where each fringe’s pattern center is green and outer edges is red.',
      'there shall be no interference fringes.',
    ],
    key: 'D',
    solution:
      'Light emerging from the two slits has different frequencies/wavelengths (red and green), so the two waves are incoherent and cannot produce a sustained interference pattern.',
  },
  {
    num: 69,
    topic: T_INT,
    year: '2025',
    shift: '7 Apr · Shift 1',
    type: 'mcq',
    question:
      'Two plane polarized light waves combine at a certain point whose electric field components are\nE₁ = E₀ sin ωt\nE₂ = E₀ sin(ωt + π/3)\nFind the amplitude of the resultant wave.',
    options: ['1.7 E₀', 'E₀', '0.9 E₀', '3.4 E₀'],
    key: 'A',
    solution:
      'E_net = √(E₀² + E₀² + 2E₀² cos(π/3)) = √(3) E₀ ≈ 1.732 E₀ ≈ 1.7 E₀.',
  },
  {
    num: 70,
    topic: T_DP,
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'Two polarisers P₁ and P₂ are placed in such a way that the intensity of the transmitted light will be zero. A third polariser P₃ is inserted in between P₁ and P₂, at particular angle between P₂ and P₃. The transmitted intensity of the light passing through all three polarisers is maximum. The angle between the polarisers P₂ and P₃ is :',
    options: ['π/6', 'π/3', 'π/4', 'π/8'],
    key: 'C',
    solution:
      'P₁ and P₂ are crossed (90° apart). If P₃ is at θ to P₂ (and 90° − θ to P₁), transmitted intensity is (I₀/2) sin²θ cos²θ = (I₀/8) sin²(2θ), which is maximum when 2θ = π/2 ⟹ θ = π/4.',
  },
  {
    num: 71,
    topic: T_INT,
    year: '2025',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the slits are separated by 0.2 mm. If the slits separation is increased to 0.4 mm, the percentage change of the fringe width is :',
    options: ['25%', '50%', '0%', '100%'],
    key: 'B',
    solution:
      'Since β ∝ 1/d, doubling d halves β (from β to β/2), which is a 50% decrease in fringe width.',
  },
  {
    num: 72,
    topic: T_INT,
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'Two monochromatic light beams have intensities in the ratio 1 : 9. An interference pattern is obtained by these beams. The ratio of the intensities of maximum to minimum is',
    options: ['8 : 1', '4 : 1', '3 : 1', '9 : 1'],
    key: 'B',
    solution:
      'Amplitude ratio a₁/a₂ = √(1/9) = 1/3. Therefore I_max / I_min = (3 + 1)² / (3 − 1)² = 16 / 4 = 4 : 1.',
  },
  {
    num: 73,
    topic: T_INT,
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'Width of one of the two slits in a Young’s double slit interference experiment is half of the other slit. The ratio of the maximum to the minimum intensity in the interference pattern is :',
    options: ['3 : 1', '(2√2 + 1) : (2√2 − 1)', '9 : 1', '(3 + 2√2) : (3 − 2√2)'],
    key: 'D',
    solution:
      'Intensity I ∝ slit width ⟹ I₁/I₂ = 1/2 ⟹ a₁/a₂ = 1/√2. Thus I_max/I_min = (√2 + 1)² / (√2 − 1)² = (3 + 2√2) : (3 − 2√2).',
  },
  {
    num: 74,
    topic: T_INT,
    year: '2025',
    shift: '3 Apr · Shift 2',
    type: 'mcq',
    question:
      'A monochromatic light of frequency 5 × 10¹⁴ Hz travelling through air, is incident on a medium of refractive index ‘2’. Wavelength of the refracted light will be :',
    options: ['400 nm', '300 nm', '600 nm', '500 nm'],
    key: 'B',
    solution:
      'In air, λ_air = c/ν = (3 × 10⁸) / (5 × 10¹⁴) = 600 nm. In medium of refractive index 2, λ = λ_air / μ = 600 / 2 = 300 nm.',
  },
  {
    num: 75,
    topic: T_INT,
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'mcq',
    question:
      'A light wave is propagating with plane wave fronts of the type x + y + z = constant. The angle made by the direction of wave propagation with the x-axis is :',
    options: ['cos⁻¹(2/3)', 'cos⁻¹(1/√3)', 'cos⁻¹(1/3)', 'cos⁻¹(√(2/3))'],
    key: 'B',
    solution:
      'Direction of propagation is normal to the wavefront x + y + z = constant, along n⃗ = î + ĵ + k̂. Thus cos θ = 1 / √(1² + 1² + 1²) = 1/√3 ⟹ θ = cos⁻¹(1/√3).',
  },
  {
    num: 76,
    topic: T_DP,
    year: '2025',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, three polarizers are kept as shown in the figure. The transmission axes of P₁ and P₂ are orthogonal to each other. The polarizer P₃ covers both the slits with its transmission axis at 45° to those of P₁ and P₂. An unpolarized light of wavelength λ and intensity I₀ is incident on P₁ and P₂. The intensity at a point after P₃ where the path difference between the light waves from s₁ and s₂ is λ/3, is',
    options: ['I₀', 'I₀ / 3', 'I₀ / 4', 'I₀ / 2'],
    key: 'C',
    solution:
      'After P₁ and P₂, each beam has intensity I₀/2 (with orthogonal polarisations). Passing through P₃ at 45°, each becomes (I₀/2) cos²45° = I₀/4 with identical polarisation, so they interfere! Wait: note carefully—amplitude from each slit before superposition is I′ = I₀/4, and at Δx = λ/3 (φ = 2π/3), resultant intensity I = 4I′ cos²(φ/2) = 4(I₀/4) cos²(π/3) = I₀/4.',
  },
  {
    num: 77,
    topic: T_INT,
    year: '2025',
    shift: '24 Jan · Shift 2',
    type: 'mcq',
    question:
      'Young’s double slit interference apparatus is immersed in a liquid of refractive index 1.44. It has slit separation of 1.5 mm. The slits are illuminated by a parallel beam of light whose wavelength in air is 690 nm. The fringe-width on a screen placed behind the plane of slits at a distance of 0.72 m, will be:',
    options: ['0.63 mm', '0.33 mm', '0.46 mm', '0.23 mm'],
    key: 'D',
    solution:
      'β = λD / (μd) = (690 × 10⁻⁹ × 0.72) / (1.44 × 1.5 × 10⁻³) = 230 × 10⁻⁶ m = 0.23 mm.',
  },
  {
    num: 78,
    topic: T_INT,
    year: '2025',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'The Young’s double slit interference experiment is performed using light consisting of 480 nm and 600 nm wavelengths to form interference patterns. The least number of the bright fringes of 480 nm light that are required for the first coincidence with the bright fringes formed by 600 nm light is',
    options: ['8', '4', '5', '6'],
    key: 'C',
    solution:
      'n₁ × 480 = n₂ × 600 ⟹ n₁/n₂ = 600/480 = 5/4. Minimum order for 480 nm is n₁ = 5.',
  },
  {
    num: 79,
    topic: T_INT,
    year: '2025',
    shift: '23 Jan · Shift 2',
    type: 'mcq',
    question:
      'The width of one of the two slits in Young’s double slit experiment is d while that of the other slit is xd. If the ratio of the maximum to the minimum intensity in the interference pattern on the screen is 9 : 4 then what is the value of x? (Assume that the field strength varies according to the slit width.)',
    options: ['2', '3', '4', '5'],
    key: 'D',
    solution:
      'Since amplitude A ∝ slit width, A₂/A₁ = x. Thus I_max / I_min = (x + 1)² / (x − 1)² = 9/4 ⟹ (x + 1)/(x − 1) = 3/2 ⟹ 2x + 2 = 3x − 3 ⟹ x = 5.',
  },
  {
    num: 80,
    topic: T_INT,
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'A transparent film of refractive index, 2.0 is coated on a glass slab of refractive index, 1.45. What is the minimum thickness of transparent film to be coated for the maximum transmission of Green light of wavelength 550 nm. [Assume that the light is incident nearly perpendicular to the glass surface.]',
    options: ['68.7 nm', '137.5 nm', '94.8 nm', '275 nm'],
    key: 'B',
    solution:
      'For reflection at air-film interface (1 → 2.0), phase shift is π; at film-glass interface (2.0 → 1.45), phase shift is 0. Thus destructive interference in reflection (maximum transmission) requires 2μt = λ (or mλ, minimum non-zero t for m = 1? Wait: optical path difference + π gives net phase 2πμt/λ + π; for destructive reflection we need 2μt = mλ or (2m+1)λ/2? Wait: reflection gives 0 net phase reversal difference? Phase shift at first surface = π, at second = 0, so Δφ = 4πμt/λ − π. Destructive reflection means Δφ = π, 3π, ... i.e. 2μt = mλ!Wait: minimum t = λ / (2μ) = 550 / (2 × 2.0) = 137.5 nm!).',
  },
  {
    num: 81,
    topic: T_INT,
    year: '2025',
    shift: '22 Jan · Shift 2',
    type: 'mcq',
    question:
      'Given below are two statements. One is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : In Young’s double slit experiment, the fringes produced by red light are closer as compared to those produced by blue light.\nReason (R) : The fringe width is directly proportional to the wavelength of light.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      '(A) is true but (R) is false',
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      '(A) is false but (R) is true',
      'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
    ],
    key: 'C',
    solution:
      'Fringe width β = λD/d is directly proportional to λ (R is true). Since λ_red > λ_blue, red fringes are wider/farther apart, not closer (A is false).',
  },
  {
    num: 82,
    topic: T_INT,
    year: '2025',
    shift: '22 Jan · Shift 1',
    type: 'mcq',
    question:
      'Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion-(A) : If Young’s double slit experiment is performed in an optically denser medium than air, then the consecutive fringes come closer.\nReason-(R) : The speed of light reduces in an optically denser medium than air while its frequency does not change.\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      '(A) is false but (R) is true',
      'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      '(A) is true but (R) is false',
    ],
    key: 'C',
    solution:
      'In a denser medium, v = c/μ decreases while frequency ν remains unchanged, so wavelength λ′ = v/ν = λ/μ decreases. Consequently β′ = λ′D/d decreases and consecutive fringes come closer. Thus both (A) and (R) are true and (R) correctly explains (A).',
  },
  {
    num: 83,
    topic: T_INT,
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'mcq',
    question:
      'Light emerges out of a convex lens when a source of light is kept at its focus. The shape of wavefront of the light is :',
    options: ['cylindrical', 'spherical', 'plane', 'both spherical and cylindrical'],
    key: 'C',
    solution:
      'Rays from a point source at the focus become a parallel beam after passing through a convex lens, corresponding to a plane wavefront.',
  },
  {
    num: 84,
    topic: T_INT,
    year: '2024',
    shift: '4 Apr · Shift 2',
    type: 'mcq',
    question:
      'The width of one of the two slits in a Young’s double slit experiment is 4 times that of the other slit. The ratio of the maximum to the minimum intensity in the interference pattern is:',
    options: ['1 : 1', '4 : 1', '16 : 1', '9 : 1'],
    key: 'D',
    solution:
      'I₁/I₂ = w₁/w₂ = 4/1 ⟹ a₁/a₂ = 2/1. Therefore I_max / I_min = (2 + 1)² / (2 − 1)² = 9 : 1.',
  },
  {
    num: 85,
    topic: T_DP,
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'mcq',
    question:
      'A microwave of wavelength 2.0 cm falls normally on a slit of width 4.0 cm. The angular spread of the central maxima of the diffraction pattern obtained on a screen 1.5 m away from the slit, will be :',
    options: ['60°', '45°', '15°', '30°'],
    key: 'A',
    solution:
      'First minimum satisfies a sin θ = λ ⟹ sin θ = 2.0 / 4.0 = 0.5 ⟹ θ = 30°. Total angular spread of central maximum = 2θ = 60°.',
  },
  {
    num: 86,
    topic: T_DP,
    year: '2024',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      'A monochromatic light of wavelength 6000 Å is incident on the single slit of width 0.01 mm. If the diffraction pattern is formed at the focus of the convex lens of focal length 20 cm, the linear width of the central maximum is :',
    options: ['12 mm', '24 mm', '60 mm', '120 mm'],
    key: 'B',
    solution:
      'Linear width of central maximum = 2λf/a = (2 × 6000 × 10⁻¹⁰ × 0.2) / (0.01 × 10⁻³) = 24 × 10⁻³ m = 24 mm.',
  },
  {
    num: 87,
    topic: T_DP,
    year: '2024',
    shift: '31 Jan · Shift 2',
    type: 'mcq',
    question:
      'When unpolarized light is incident at an angle of 60° on a transparent medium from air, the reflected ray is completely polarized. The angle of refraction in the medium is:',
    options: ['60°', '90°', '30°', '45°'],
    key: 'C',
    solution:
      'At Brewster’s angle, reflected and refracted rays are perpendicular: i_B + r = 90° ⟹ r = 90° − 60° = 30°.',
  },
  {
    num: 88,
    topic: T_DP,
    year: '2024',
    shift: '30 Jan · Shift 2',
    type: 'mcq',
    question:
      'A beam of unpolarised light of intensity I₀ is passed through a polaroid A and then through another polaroid B which is oriented so that its principal plane makes an angle of 45° relative to that of A. The intensity of emergent light is:',
    options: ['I₀ / 2', 'I₀ / 8', 'I₀ / 4', 'I₀'],
    key: 'C',
    solution:
      'After polaroid A, intensity is I₀/2. After polaroid B at 45°, I = (I₀/2) cos²45° = (I₀/2)(1/2) = I₀/4.',
  },
  {
    num: 89,
    topic: T_DP,
    year: '2024',
    shift: '30 Jan · Shift 1',
    type: 'mcq',
    question:
      'The diffraction pattern of a light of wavelength 400 nm diffracting from a slit of width 0.2 mm is focused on the focal plane of a convex lens of focal length 100 cm. The width of the 1ˢᵗ secondary maxima will be :',
    options: ['2 mm', '0.2 mm', '0.02 mm', '2 cm'],
    key: 'A',
    solution:
      'Width of 1ˢᵗ secondary maximum = λf/a = (400 × 10⁻⁹ × 1) / (0.2 × 10⁻³) = 2 × 10⁻³ m = 2 mm.',
  },
  {
    num: 90,
    topic: T_INT,
    year: '2024',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'In Young’s double slit experiment, light from two identical sources are superimposing on a screen. The path difference between the two lights reaching at a point on the screen is 7λ/4. The ratio of intensity of fringe at this point with respect to the maximum intensity of the fringe is :',
    options: ['1/2', '3/4', '1/3', '1/4'],
    key: 'A',
    solution:
      'Phase difference φ = (2π/λ)(7λ/4) = 7π/2. Thus I/I_max = cos²(7π/4) = (1/√2)² = 1/2.',
  },
  {
    num: 91,
    topic: T_DP,
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'mcq',
    question:
      'When a polaroid sheet is rotated between two crossed polaroids then the transmitted light intensity will be maximum for a rotation of :',
    options: ['90°', '30°', '45°', '60°'],
    key: 'C',
    solution:
      'Transmitted intensity through crossed polaroids with a middle sheet at angle θ is (I₀/2) sin²θ cos²θ = (I₀/8) sin²(2θ), maximum at 2θ = 90° ⟹ θ = 45°.',
  },
  {
    num: 92,
    topic: T_DP,
    year: '2023',
    shift: '15 Apr · Shift 1',
    type: 'mcq',
    question:
      'A single slit of width a is illuminated by a monochromatic light of wavelength 600 nm. The value of ‘a’ for which first minimum appears at θ = 30° on the screen will be :',
    options: ['3 μm', '0.6 μm', '1.8 μm', '1.2 μm'],
    key: 'D',
    solution:
      'For first minimum, a sin θ = λ ⟹ a = λ / sin 30° = 600 nm / 0.5 = 1200 nm = 1.2 μm.',
  },
  {
    num: 93,
    topic: T_INT,
    year: '2023',
    shift: '13 Apr · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slits experiment, the ratio of amplitude of light coming from slits is 2 : 1. The ratio of the maximum to minimum intensity in the interference pattern is:',
    options: ['25 : 9', '9 : 1', '9 : 4', '2 : 1'],
    key: 'B',
    solution:
      'I_max / I_min = (a₁ + a₂)² / (a₁ − a₂)² = (2 + 1)² / (2 − 1)² = 9 : 1.',
  },
  {
    num: 94,
    topic: T_INT,
    year: '2023',
    shift: '10 Apr · Shift 2',
    type: 'mcq',
    question:
      'The ratio of intensities at two points P and Q on the screen in a Young’s double slit experiment where phase difference between two waves of same amplitude are π/3 and π/2, respectively are',
    options: ['2 : 3', '1 : 3', '3 : 1', '3 : 2'],
    key: 'D',
    solution:
      'I_P / I_Q = cos²(π/6) / cos²(π/4) = (3/4) / (1/2) = 3 : 2.',
  },
  {
    num: 95,
    topic: T_INT,
    year: '2023',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'The width of fringe is 2 mm on the screen in a double slits experiment for the light of wavelength of 400 nm. The width of the fringe for the light of wavelength 600 nm will be:',
    options: ['4 mm', '1.33 mm', '2 mm', '3 mm'],
    key: 'D',
    solution:
      'β₂ = β₁ (λ₂/λ₁) = 2 mm × (600/400) = 3 mm.',
  },
  {
    num: 96,
    topic: T_INT,
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'mcq',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A: The phase difference of two light waves changes if they travel through different media having same thickness, but different indices of refraction.\nReason R: The wavelengths of waves are different in different media.\nIn the light of the above statements, choose the most appropriate answer from the options given below',
    options: [
      'Both A and R are correct but R is NOT the correct explanation of A',
      'A is correct but R is not correct',
      'A is not correct but R is correct',
      'Both A and R are correct and R is the correct explanation of A',
    ],
    key: 'D',
    solution:
      'Because wavelength λ_m = λ/μ differs in different media, over an equal geometric thickness t the number of wavelengths t/λ_m differs, introducing a phase difference Δφ = (2π/λ)(μ₁ − μ₂)t. Both A and R are true and R explains A.',
  },
  {
    num: 97,
    topic: T_DP,
    year: '2023',
    shift: '1 Feb · Shift 1',
    type: 'mcq',
    question:
      '‘n’ polarizing sheets are arranged such that each makes an angle 45° with the preceding sheet. An unpolarized light of intensity I is incident into this arrangement. The output intensity is found to be I/64. The value of n will be:',
    options: ['4', '5', '3', '6'],
    key: 'D',
    solution:
      'After the 1ˢᵗ sheet, intensity is I/2. Through the remaining (n − 1) sheets each at 45°, I_out = (I/2)(cos²45°)^(n − 1) = I / 2^n = I / 64 = I / 2⁶ ⟹ n = 6.',
  },
  {
    num: 98,
    topic: T_DP,
    year: '2023',
    shift: '31 Jan · Shift 1',
    type: 'mcq',
    question:
      'Two polaroids A and B are placed in such a way that the pass-axis of polaroids are perpendicular to each other. Now, another polaroid C is placed between A and B bisecting angle between them. If intensity of unpolarized light is I₀ then intensity of transmitted light after passing through polaroid B will be:',
    options: ['I₀ / 4', 'I₀ / 8', 'Zero', 'I₀ / 2'],
    key: 'B',
    solution:
      'After A: I₀/2. After C (at 45° to A): (I₀/2) cos²45° = I₀/4. After B (at 45° to C): (I₀/4) cos²45° = I₀/8.',
  },
  {
    num: 99,
    topic: T_OPT,
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'mcq',
    question:
      'A scientist is observing a bacteria through a compound microscope. For better analysis and to improve its resolving power he should. (Select the best option)',
    options: [
      'Decrease the focal length of the eye piece.',
      'Increase the wavelength of the light',
      'Increase the refractive index of the medium between the object and objective lens',
      'Decrease the diameter of the objective lens',
    ],
    key: 'C',
    solution:
      'Resolving power of a microscope is RP = 2μ sin θ / (1.22 λ). Increasing the refractive index μ (e.g., oil immersion) between object and objective increases resolving power.',
  },
  {
    num: 100,
    topic: T_INT,
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, two slits are illuminated with a light of wavelength 800 nm. The line joining A₁P is perpendicular to A₁A₂ as shown in the figure. If the first minimum is detected at P, the value of slits separation ‘a’ will be:\nThe distance of screen from slits D = 5 cm',
    options: ['0.2 mm', '0.5 mm', '0.4 mm', '0.1 mm'],
    key: 'A',
    solution:
      'Path difference at P is Δx = √(D² + a²) − D ≈ a²/(2D). For first minimum, a²/(2D) = λ/2 ⟹ a = √(λD) = √(800 × 10⁻⁹ × 5 × 10⁻²) = √(4 × 10⁻⁸) = 2 × 10⁻⁴ m = 0.2 mm.',
  },
  {
    num: 101,
    topic: T_INT,
    year: '2023',
    shift: '25 Jan · Shift 1',
    type: 'mcq',
    question:
      'In Young’s double slits experiment, the position of 5ᵗʰ bright fringe from the central maximum is 5 cm. The distance between slits and screen is 1 m and wavelength of used monochromatic light is 600 nm. The separation between the slits is :',
    options: ['60 μm', '48 μm', '36 μm', '12 μm'],
    key: 'A',
    solution:
      'y₅ = 5λD/d ⟹ d = 5λD/y₅ = (5 × 600 × 10⁻⁹ × 1) / (5 × 10⁻²) = 6 × 10⁻⁵ m = 60 μm.',
  },
  {
    num: 102,
    topic: T_DP,
    year: '2023',
    shift: '24 Jan · Shift 1',
    type: 'mcq',
    question:
      'Given below are two statements :\nStatement I : If the Brewster’s angle for the light propagating from air to glass is θ_B, then the Brewster’s angle for the light propagating from glass to air is π/2 − θ_B\nStatement II : The Brewster’s angle for the light propagating from glass to air is tan⁻¹(μ_g) where μ_g is the refractive index of glass.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are false',
      'Both Statement I and Statement II are true',
      'Statement I is false but Statement II is true',
      'Statement I is true but Statement II is false',
    ],
    key: 'D',
    solution:
      'Air to glass: tan θ_B = μ_g. Glass to air: tan θ_B′ = 1/μ_g = cot θ_B = tan(π/2 − θ_B) ⟹ θ_B′ = π/2 − θ_B (Statement I is true, Statement II is false).',
  },
  {
    num: 103,
    topic: T_DP,
    year: '2022',
    shift: '30 Jul · Shift 2',
    type: 'mcq',
    question:
      'Two polaroids P₁ and P₂ are placed parallel to each other with common axis. The light of intensity I₀ passes through a polaroid sheet P₁ and then passes through polaroid P₂. If P₂ is now rotated by 60°, then the intensity of the output light from P₂ will be:',
    options: ['I₀ / 2', 'I₀ / 4', 'Zero', 'I₀ / 8'],
    key: 'D',
    solution:
      'Wait: incident unpolarized light of intensity I₀ passes through P₁ giving I₀/2. Rotating P₂ by 60° gives I_out = (I₀/2) cos²60° = (I₀/2)(1/4) = I₀/8.',
  },
  {
    num: 104,
    topic: T_DP,
    year: '2022',
    shift: '29 Jul · Shift 2',
    type: 'mcq',
    question:
      'An unpolarised light beam of intensity 2I₀ is passed through a polaroid P and then through another polaroid Q which is oriented in such a way that its passing axis makes an angle of 30° relative to that of P. The intensity of the emergent light is',
    options: ['I₀ / 4', 'I₀ / 2', '3I₀ / 4', '3I₀ / 2'],
    key: 'C',
    solution:
      'After polaroid P, intensity is (2I₀)/2 = I₀. After polaroid Q at 30°, I_out = I₀ cos²30° = 3I₀/4.',
  },
  {
    num: 105,
    topic: T_INT,
    year: '2022',
    shift: '27 Jul · Shift 2',
    type: 'mcq',
    question:
      'Two coherent sources of light interfere. The intensity ratio of two sources is 1 : 4. For this interference pattern if the value of (I_max + I_min) / (I_max − I_min) is equal to (2α + 1) / (β + 3), then α/β will be :',
    options: ['1.5', '2', '0.5', '1'],
    key: 'B',
    solution:
      'I₁/I₂ = 1/4 ⟹ a₁/a₂ = 1/2 ⟹ I_max = 9I, I_min = I. Then (I_max + I_min)/(I_max − I_min) = 10/8 = 5/4. Comparing with (2α + 1)/(β + 3): 2α + 1 = 5 ⟹ α = 2 and β + 3 = 4 ⟹ β = 1. Thus α/β = 2.',
  },
  {
    num: 106,
    topic: T_INT,
    year: '2022',
    shift: '26 Jul · Shift 1',
    type: 'mcq',
    question:
      'In Young’s double slit experiment, the fringe width is 12 mm. If the entire arrangement is placed in water of refractive index 4/3, then the fringe width becomes (in mm):',
    options: ['16', '9', '48', '12'],
    key: 'B',
    solution:
      'β_water = β_air / μ = 12 / (4/3) = 9 mm.',
  },
  {
    num: 107,
    topic: T_INT,
    year: '2022',
    shift: '30 Jun · Shift 1',
    type: 'mcq',
    question:
      'Find the ratio of maximum intensity to the minimum intensity in the interference pattern if the widths of the two slits in Young’s experiment are in the ratio of 9 : 16. (Assuming intensity of light is directly proportional to the width of slits)',
    options: ['3 : 4', '4 : 3', '7 : 1', '49 : 1'],
    key: 'D',
    solution:
      'I₁/I₂ = 9/16 ⟹ a₁/a₂ = 3/4. Hence I_max / I_min = (4 + 3)² / (4 − 3)² = 49 : 1.',
  },
  {
    num: 108,
    topic: T_INT,
    year: '2022',
    shift: '29 Jun · Shift 1',
    type: 'mcq',
    question:
      'Using Young’s double slit experiment, a monochromatic light of wavelength 5000 Å produces fringes of fringe width 0.5 mm. If another monochromatic light of wavelength 6000 Å is used and the separation between the slits is doubled, then the new fringe width will be :',
    options: ['0.5 mm', '1.0 mm', '0.6 mm', '0.3 mm'],
    key: 'D',
    solution:
      'β′ = β (λ′/λ)(d/d′) = 0.5 × (6000/5000) × (1/2) = 0.3 mm.',
  },
  {
    num: 109,
    topic: T_INT,
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'mcq',
    question:
      'In Young’s double slit experiment performed using a monochromatic light of wavelength λ, when a glass plate (μ = 1.5) of thickness xλ is introduced in the path of the one of the interfering beams, the intensity at the position where the central maximum occurred previously remains unchanged. The value of x will be :',
    options: ['3', '2', '1.5', '0.5'],
    key: 'B',
    solution:
      'Intensity remains equal to maximum when optical path difference (μ − 1)t = mλ ⟹ (1.5 − 1) xλ = mλ ⟹ 0.5x = m ⟹ x = 2m. Minimum non-zero integer value is x = 2.',
  },
  {
    num: 110,
    topic: T_OPT,
    year: '2022',
    shift: '28 Jun · Shift 1',
    type: 'mcq',
    question:
      'The aperture of the objective is 24.4 cm. The resolving power of this telescope, if a light of wavelength 2440 Å is used to see the object will be :',
    options: ['8.1 × 10⁶', '10.0 × 10⁷', '8.2 × 10⁵', '1.0 × 10⁻⁸'],
    key: 'C',
    solution:
      'Resolving power of telescope = D / (1.22 λ) = 0.244 / (1.22 × 2440 × 10⁻¹⁰) = 1 / (1.22 × 10⁻⁶) ≈ 8.2 × 10⁵.',
  },
  {
    num: 111,
    topic: T_INT,
    year: '2022',
    shift: '26 Jun · Shift 2',
    type: 'mcq',
    question:
      'For a specific wavelength 670 nm of light coming from a galaxy moving with velocity v, the observed wavelength is 670.7 nm. The value of v is :',
    options: ['3 × 10⁸ m s⁻¹', '3 × 10¹⁰ m s⁻¹', '3.13 × 10⁵ m s⁻¹', '4.48 × 10⁵ m s⁻¹'],
    key: 'C',
    solution:
      'v = c (Δλ/λ) = (3 × 10⁸ × 0.7) / 670 = 3.134 × 10⁵ m s⁻¹.',
  },
  {
    num: 112,
    topic: T_INT,
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'The interference pattern is obtained with two coherent light sources of intensity ratio 4 : 1. And the ratio (I_max + I_min) / (I_max − I_min) is 5/x. Then, the value of x will be equal to :',
    options: ['3', '4', '2', '1'],
    key: 'B',
    solution:
      'I₁/I₂ = 4/1 ⟹ a₁/a₂ = 2/1 ⟹ I_max = 9I, I_min = I. Thus (I_max + I_min)/(I_max − I_min) = 10/8 = 5/4 ⟹ x = 4.',
  },
  {
    num: 113,
    topic: T_DP,
    year: '2022',
    shift: '25 Jun · Shift 2',
    type: 'mcq',
    question:
      'A light whose electric field vectors are completely removed by using a good polaroid, allowed to incident on the surface of the prism at Brewster’s angle. Choose the most suitable option for the phenomenon related to the prism.',
    options: [
      'Reflected and refracted rays will be perpendicular to each other.',
      'Wave will propagate along the surface of prism.',
      'No refraction, and there will be total reflection of light.',
      'No reflection, and there will be total transmission of light.',
    ],
    key: 'D',
    solution:
      'Light polarised in the plane of incidence (component perpendicular to plane of incidence removed) incident at Brewster’s angle suffers zero reflection and undergoes complete transmission.',
  },
  {
    num: 114,
    topic: T_INT,
    year: '2022',
    shift: '25 Jun · Shift 1',
    type: 'mcq',
    question:
      'The two light beams having intensities I and 9I interfere to produce a fringe pattern on a screen. The phase difference between the beams is π/2 at point P and π at point Q. Then the difference between the resultant intensities at P and Q will be :',
    options: ['2 I', '6 I', '5 I', '7 I'],
    key: 'B',
    solution:
      'I_P = I + 9I + 2√(9I²) cos(π/2) = 10I. I_Q = I + 9I + 2√(9I²) cos(π) = 10I − 6I = 4I. Difference I_P − I_Q = 6I.',
  },
  {
    num: 115,
    topic: T_INT,
    year: '2022',
    shift: '24 Jun · Shift 2',
    type: 'mcq',
    question:
      'Two light beams of intensities in the ratio of 9 : 4 are allowed to interfere. The ratio of the intensity of maxima and minima will be :',
    options: ['2 : 3', '16 : 81', '25 : 169', '25 : 1'],
    key: 'D',
    solution:
      'a₁/a₂ = √(9/4) = 3/2 ⟹ I_max / I_min = (3 + 2)² / (3 − 2)² = 25 : 1.',
  },
  {
    num: 116,
    topic: T_INT,
    year: '2021',
    shift: '27 Aug · Shift 2',
    type: 'mcq',
    question:
      'The light waves from two coherent sources have same intensity I₁ = I₂ = I₀. In interference pattern the intensity of light at minima is zero. What will be the intensity of light at maxima?',
    options: ['I₀', '2 I₀', '5 I₀', '4 I₀'],
    key: 'D',
    solution:
      'I_max = (√I₀ + √I₀)² = 4I₀.',
  },
  {
    num: 117,
    topic: T_INT,
    year: '2021',
    shift: '27 Jul · Shift 1',
    type: 'mcq',
    question:
      'In Young’s double slit experiment, if the source of light changes from orange to blue then :',
    options: [
      'the central bright fringe will become a dark fringe.',
      'the distance between consecutive fringes will decrease.',
      'the distance between consecutive fringes will increases.',
      'the intensity of the minima will increase.',
    ],
    key: 'B',
    solution:
      'Since λ_blue < λ_orange and fringe width β = λD/d, the distance between consecutive fringes decreases.',
  },
  {
    num: 118,
    topic: T_INT,
    year: '2021',
    shift: '25 Jul · Shift 1',
    type: 'mcq',
    question:
      'In the Young’s double slit experiment, the distance between the slits varies in time as d(t) = d₀ + a₀ sin ωt; where d₀, ω and a₀ are constants. The difference between the largest fringe width and the smallest fringe width obtained over time is given as :',
    options: [
      '2λD(d₀) / (d₀² − a₀²)',
      '2λDa₀ / (d₀² − a₀²)',
      '(λD / d₀²) a₀',
      'λD / (d₀ + a₀)',
    ],
    key: 'B',
    solution:
      'β_max = λD / (d₀ − a₀) and β_min = λD / (d₀ + a₀). Difference β_max − β_min = λD [1/(d₀ − a₀) − 1/(d₀ + a₀)] = 2λDa₀ / (d₀² − a₀²).',
  },
  {
    num: 119,
    topic: T_INT,
    year: '2021',
    shift: '20 Jul · Shift 2',
    type: 'mcq',
    question:
      'With what speed should a galaxy move outward with respect to earth so that the sodium-D line at wavelength 5890 Å is observed at 5896 Å?',
    options: ['306 km/sec', '322 km/sec', '296 km/sec', '336 km/sec'],
    key: 'A',
    solution:
      'v = c(Δλ/λ) = 3 × 10⁸ × (6 / 5890) ≈ 3.056 × 10⁵ m/s ≈ 306 km/s.',
  },
  {
    num: 120,
    topic: T_INT,
    year: '2021',
    shift: '18 Mar · Shift 1',
    type: 'mcq',
    question:
      'In Young’s double slit arrangement, slits are separated by a gap of 0.5 mm, and the screen is placed at a distance of 0.5 m from them. The distance between the first and the third bright fringe formed when the slits are illuminated by a monochromatic light of 5890 Å is :-',
    options: ['1178 × 10⁻⁹ m', '1178 × 10⁻⁶ m', '1178 × 10⁻¹² m', '5890 × 10⁻⁷ m'],
    key: 'B',
    solution:
      'Separation y₃ − y₁ = 2β = 2λD/d = 2 × 5890 × 10⁻¹⁰ × 0.5 / (0.5 × 10⁻³) = 1178 × 10⁻⁶ m.',
  },
  {
    num: 121,
    topic: T_INT,
    year: '2021',
    shift: '26 Feb · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment two slits are separated by 2 mm and the screen is placed one meter away. When a light of wavelength 500 nm is used, the fringe separation will be :',
    options: ['0.50 mm', '0.25 mm', '1 mm', '0.75 mm'],
    key: 'B',
    solution:
      'β = λD/d = (500 × 10⁻⁹ × 1) / (2 × 10⁻³) = 0.25 × 10⁻³ m = 0.25 mm.',
  },
  {
    num: 122,
    topic: T_DP,
    year: '2021',
    shift: '25 Feb · Shift 2',
    type: 'mcq',
    question:
      'Consider the diffraction pattern obtained from the sunlight incident on a pinhole of diameter 0.1 μm. If the diameter of the pinhole is slightly increased, it will affect the diffraction pattern such that:',
    options: [
      'its size increases, but intensity decreases',
      'its size increases, and intensity increases',
      'its size decreases, but intensity increases',
      'its sizes decreases, and intensity decreases',
    ],
    key: 'C',
    solution:
      'Angular spread of the diffraction spot θ = 1.22λ/D decreases as pinhole diameter D increases, so the spot size decreases; meanwhile more light passes through the larger aperture, increasing intensity.',
  },
  {
    num: 123,
    topic: T_INT,
    year: '2021',
    shift: '25 Feb · Shift 1',
    type: 'mcq',
    question:
      'Two coherent light sources having intensity in the ratio 2x produce an interference pattern. The ratio (I_max − I_min) / (I_max + I_min) will be :',
    options: ['2√(2x) / (2x + 1)', '2√(2x) / (x + 1)', '√(2x) / (x + 1)', '√(2x) / (2x + 1)'],
    key: 'A',
    solution:
      'Let I₁ = 2x I₀, I₂ = I₀. Then (I_max − I_min)/(I_max + I_min) = 4√(I₁I₂) / [2(I₁ + I₂)] = 2√(2x) / (2x + 1).',
  },
  {
    num: 124,
    topic: T_INT,
    year: '2021',
    shift: '24 Feb · Shift 2',
    type: 'mcq',
    question:
      'If the source of light used in a Young’s double slit experiment is changed from red to violet :',
    options: [
      'the fringes will become brighter.',
      'the intensity of minima will increase.',
      'consecutive fringe lines will come closer.',
      'the central bright fringe will become a dark fringe.',
    ],
    key: 'C',
    solution:
      'Since λ_violet < λ_red, fringe width β = λD/d decreases and consecutive fringe lines come closer.',
  },
  {
    num: 125,
    topic: T_INT,
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the width of the one of the slit is three times the other slit. The amplitude of the light coming from a slit is proportional to the slit-width. Find the ratio of the maximum to the minimum intensity in the interference pattern.',
    options: ['4 : 1', '2 : 1', '1 : 4', '3 : 1'],
    key: 'A',
    solution:
      'Amplitude ratio A₁/A₂ = 3/1. Therefore I_max / I_min = (3 + 1)² / (3 − 1)² = 16/4 = 4 : 1.',
  },
  {
    num: 126,
    topic: T_INT,
    year: '2020',
    shift: '6 Sep · Shift 1',
    type: 'mcq',
    question:
      'In the figure below, P and Q are two equally intense coherent sources emitting radiation of wavelength 20 m. The separation between P and Q is 5 m and the phase of P is ahead of that of Q by 90°. A, B and C are three distinct points of observation, each equidistant from the midpoint of PQ. The intensities of radiation at A, B, C will be in the ratio :',
    options: ['4 : 1 : 0', '2 : 1 : 0', '0 : 1 : 2', '0 : 1 : 4'],
    key: 'B',
    solution:
      'Path difference at A: wave from P travels 5 m extra (Δφ_path = −2π(5)/20 = −π/2), plus P is ahead by +π/2 ⟹ net Δφ_A = 0 ⟹ I_A = 4I₀. At B: equidistant, so Δφ_B = π/2 ⟹ I_B = 2I₀. At C: wave from Q travels 5 m extra (so P leads by π/2 + π/2 = π) ⟹ I_C = 0. Ratio I_A : I_B : I_C = 4 : 2 : 0 = 2 : 1 : 0.',
  },
  {
    num: 127,
    topic: T_DP,
    year: '2020',
    shift: '4 Sep · Shift 1',
    type: 'mcq',
    question:
      'A beam of plane polarised light of large cross-sectional area and uniform intensity of 3.3 W m⁻² falls normally on a polariser (cross sectional area 3 × 10⁻⁴ m²) which rotates about its axis with an angular speed of 31.4 rad/s. The energy of light passing through the polariser per revolution, is close to :',
    options: ['1.0 × 10⁻⁵ J', '1.0 × 10⁻⁴ J', '1.5 × 10⁻⁴ J', '5.0 × 10⁻⁴ J'],
    key: 'B',
    solution:
      'Average transmitted intensity over one revolution is I_avg = I₀ ⟨cos²θ⟩ = I₀/2. Time period T = 2π/ω = 2(3.14)/31.4 = 0.2 s. Energy per revolution E = I_avg · A · T = (3.3/2) × 3 × 10⁻⁴ × 0.2 = 0.99 × 10⁻⁴ J ≈ 1.0 × 10⁻⁴ J.',
  },
];
