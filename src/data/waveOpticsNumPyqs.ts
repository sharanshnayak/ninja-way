export type WaveOpticsAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type WaveOpticsTopic =
  | 'Huygens’ Principle & Interference (YDSE)'
  | 'Single-Slit Diffraction & Polarisation'
  | 'Microscopes & Astronomical Telescopes';

export interface RawWaveOpticsQuestion {
  num: number;
  topic: WaveOpticsTopic;
  year: string;
  shift: string;
  type: 'mcq' | 'numerical';
  question: string;
  options?: [string, string, string, string];
  key: string;
  solution: string;
  isOutOfSyllabus?: boolean;
}

const T_INT: WaveOpticsTopic = 'Huygens’ Principle & Interference (YDSE)';
const T_DP: WaveOpticsTopic = 'Single-Slit Diffraction & Polarisation';
const T_OPT: WaveOpticsTopic = 'Microscopes & Astronomical Telescopes';

export const RAW_WAVE_OPTICS_NUM_PYQS: RawWaveOpticsQuestion[] = [
  {
    num: 1,
    topic: T_OPT,
    year: '2026',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'Some distant star is to be observed by some telescope of diameter of objective lens a, at an angular resolution of 3.0 × 10⁻⁷ radian. If the wavelength of light from the star reaching the telescope is 500 nm, the minimum diameter of the objective lens of the telescope is ____ cm. (nearest integer)',
    key: '203',
    solution:
      'Angular resolution θ = 1.22 λ / a ⟹ a = 1.22 × (500 × 10⁻⁹) / (3.0 × 10⁻⁷) = 2.033 m = 203.3 cm ≈ 203 cm.',
  },
  {
    num: 2,
    topic: T_DP,
    year: '2026',
    shift: '6 Apr · Shift 1',
    type: 'numerical',
    question:
      'An unpolarized light of intensity I₀ passes through polarizer and then through a certain optically active solution and finally it goes to analyser. If the angle between analyser and polariser is 0° and intensity of light emerged from analyser is (3/8) I₀, the angle of rotation of the light by the solution with respect to analyser is ____ degrees.',
    key: '30',
    solution:
      'After the first polariser, intensity is I₀/2. Let θ be the angle of rotation produced by the solution. By Malus’s law at the analyser: I = (I₀/2) cos²θ = (3/8)I₀ ⟹ cos²θ = 3/4 ⟹ cos θ = √3/2 ⟹ θ = 30°.',
  },
  {
    num: 3,
    topic: T_INT,
    year: '2026',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'In a double slit experiment, when one of the slits is covered by a transparent mica sheet of refractive index 1.56, the central fringe shifts to the position of 7ᵗʰ bright fringe, obtained with both slits uncovered. If the light source wavelength is 450 nm, the thickness of mica sheet is α × 10⁻⁹ m. The value of α is ____.',
    key: '5625',
    solution:
      'Optical path shift (μ − 1)t = 7λ ⟹ t = 7 × 450 nm / (1.56 − 1) = 3150 / 0.56 nm = 5625 nm = 5625 × 10⁻⁹ m. Hence α = 5625.',
  },
  {
    num: 4,
    topic: T_INT,
    year: '2026',
    shift: '2 Apr · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, the intensity at some point on the screen is found to be 3/4 times of the maximum of the interference pattern. The path difference between the interfering waves at this point is λ/x where λ is wavelength of the incident light. The value of x is ____.',
    key: '6',
    solution:
      'I = I_max cos²(φ/2) = (3/4)I_max ⟹ cos(φ/2) = √3/2 ⟹ φ/2 = π/6 ⟹ φ = π/3. Path difference Δx = (λ/2π)φ = λ/6 ⟹ x = 6.',
  },
  {
    num: 5,
    topic: T_DP,
    year: '2026',
    shift: '2 Apr · Shift 1',
    type: 'numerical',
    question:
      'In single slit diffraction pattern, the wavelength of light used is 628 nm and slit width is 0.2 mm, the angular width of central maximum is α × 10⁻² degrees. The value of α is ____.',
    key: '36',
    solution:
      'Angular width of central maximum = 2λ/a = 2 × 628 × 10⁻⁹ / (0.2 × 10⁻³) = 2π × 10⁻³ rad = 2π × 10⁻³ × (180/π)° = 0.36° = 36 × 10⁻² degrees. Thus α = 36.',
  },
  {
    num: 6,
    topic: T_INT,
    year: '2026',
    shift: '28 Jan · Shift 2',
    type: 'numerical',
    question:
      'A beam of light consisting of wavelengths 650 nm and 550 nm illuminates the Young’s double slits with separation of 2 mm such that the interference fringes are formed on a screen, placed at a distance of 1.2 m from the slits. The least distance of a point from the central maximum, where the bright fringes due to both the wavelengths coincide, is ____ × 10⁻⁵ m.',
    key: '429',
    solution:
      'For coincidence, n₁λ₁ = n₂λ₂ ⟹ n₁(650) = n₂(550) ⟹ n₁/n₂ = 11/13. Minimum n₁ = 11. Distance y = n₁λ₁D/d = 11 × 650 × 10⁻⁹ × 1.2 / (2 × 10⁻³) = 4.29 × 10⁻³ m = 429 × 10⁻⁵ m.',
  },
  {
    num: 7,
    topic: T_INT,
    year: '2026',
    shift: '23 Jan · Shift 1',
    type: 'numerical',
    question:
      'In two separate Young’s double-slit experimental set-ups and two monochromatic light sources of different wavelengths are used to get fringes of equal width. The ratios of the slits separations and that of the wavelengths of light used are 2 : 1 and 1 : 2 respectively. The corresponding ratio of the distances between the slits and the respective screens (D₁/D₂) is ____.',
    key: '4',
    solution:
      'Equal fringe width: β₁ = β₂ ⟹ λ₁D₁/d₁ = λ₂D₂/d₂ ⟹ D₁/D₂ = (d₁/d₂)(λ₂/λ₁) = (2/1)(2/1) = 4.',
  },
  {
    num: 8,
    topic: T_INT,
    year: '2026',
    shift: '21 Jan · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment set up, the two slits are kept 0.4 mm apart and screen is placed at 1 m from slits. If a thin transparent sheet of thickness 20 μm is introduced in front of one of the slits then center bright fringe shifts by 20 mm on the screen. The refractive index of transparent sheet is given by α/10, where α is ____.',
    key: '14',
    solution:
      'Fringe shift Δy = (μ − 1)tD/d ⟹ μ − 1 = (Δy·d)/(t·D) = (20 × 10⁻³ × 0.4 × 10⁻³) / (20 × 10⁻⁶ × 1) = 0.4 ⟹ μ = 1.4 = 14/10 ⟹ α = 14.',
  },
  {
    num: 9,
    topic: T_DP,
    year: '2025',
    shift: '4 Apr · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, two slits are located 1.5 mm apart. The distance of screen from slits is 2 m and the wavelength of the source is 400 nm. If the 20 maxima of the double slit pattern are contained within the central maximum of the single slit diffraction pattern, then the width of each slit is x × 10⁻³ cm, where x-value is ____.',
    key: '15',
    solution:
      '20β = 2λD/a ⟹ 20(λD/d) = 2λD/a ⟹ a = d/10 = 1.5 mm / 10 = 0.15 mm = 15 × 10⁻³ cm. Thus x = 15.',
  },
  {
    num: 10,
    topic: T_INT,
    year: '2025',
    shift: '3 Apr · Shift 1',
    type: 'numerical',
    question:
      'Two coherent monochromatic light beams of intensities 4I and 9I are superimposed. The difference between the maximum and minimum intensities in the resulting interference pattern is xI. The value of x is ____.',
    key: '24',
    solution:
      'I_max − I_min = (√I₁ + √I₂)² − (√I₁ − √I₂)² = 4√(I₁I₂) = 4√(4I · 9I) = 24I ⟹ x = 24.',
  },
  {
    num: 11,
    topic: T_DP,
    year: '2025',
    shift: '2 Apr · Shift 1',
    type: 'numerical',
    question:
      'If the measured angular separation between the second minimum to the left of the central maximum and the third minimum to the right of the central maximum is 30° in a single slit diffraction pattern recorded using 628 nm light, then the width of the slit is ____ μm.',
    key: '6',
    solution:
      'Total angular separation (in small-angle approximation) = θ₂ + θ₃ = 2λ/a + 3λ/a = 5λ/a = π/6 rad. Thus a = 30λ/π = 30 × 628 nm / 3.14 = 6000 nm = 6 μm.',
  },
  {
    num: 12,
    topic: T_INT,
    year: '2025',
    shift: '28 Jan · Shift 2',
    type: 'numerical',
    question:
      'A thin transparent film with refractive index 1.4, is held on circular ring of radius 1.8 cm. The fluid in the film evaporates such that transmission through the film at wavelength 560 nm goes to a minimum every 12 seconds. Assuming that the film is flat on its two sides, the rate of evaporation is ____ π × 10⁻¹³ m³/s.',
    key: '54',
    solution:
      'Successive minima in transmission correspond to thickness change Δt such that 2μΔt = λ ⟹ Δt = 560 nm / (2 × 1.4) = 200 nm = 2 × 10⁻⁷ m. Rate of volume evaporation = (πr² Δt) / ΔT = π × (1.8 × 10⁻²)² × 2 × 10⁻⁷ / 12 = 54π × 10⁻¹³ m³/s.',
  },
  {
    num: 13,
    topic: T_INT,
    year: '2025',
    shift: '28 Jan · Shift 1',
    type: 'numerical',
    question:
      'A double slit interference experiment performed with a light of wavelength 600 nm forms an interference fringe pattern on a screen with 10ᵗʰ bright fringe having its centre at a distance of 10 mm from the central maximum. Distance of the centre of the same 10ᵗʰ bright fringe from the central maximum when the source of light is replaced by another source of wavelength 660 nm would be ____ mm.',
    key: '11',
    solution:
      'Position of 10ᵗʰ bright fringe y₁₀ ∝ λ ⟹ y₁₀′ = y₁₀ × (λ₂/λ₁) = 10 mm × (660/600) = 11 mm.',
  },
  {
    num: 14,
    topic: T_INT,
    year: '2024',
    shift: '9 Apr · Shift 2',
    type: 'numerical',
    question:
      'Monochromatic light of wavelength 500 nm is used in Young’s double slit experiment. An interference pattern is obtained on a screen. When one of the slits is covered with a very thin glass plate (refractive index = 1.5), the central maximum is shifted to a position previously occupied by the 4ᵗʰ bright fringe. The thickness of the glass-plate is ____ μm.',
    key: '4',
    solution:
      '(μ − 1)t = 4λ ⟹ t = 4 × 500 nm / (1.5 − 1) = 4000 nm = 4 μm.',
  },
  {
    num: 15,
    topic: T_INT,
    year: '2024',
    shift: '9 Apr · Shift 1',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, the intensity at a point is (1/4)ᵗʰ of the maximum intensity, the minimum distance of the point from the central maximum is ____ μm. (Given : λ = 600 nm, d = 1.0 mm, D = 1.0 m)',
    key: '200',
    solution:
      'I = I_max cos²(φ/2) = I_max/4 ⟹ cos(φ/2) = 1/2 ⟹ φ/2 = π/3 ⟹ φ = 2π/3. Path difference Δx = λ/3 ⟹ y = (Δx)D/d = (600 × 10⁻⁹ × 1) / (3 × 10⁻³) = 200 × 10⁻⁶ m = 200 μm.',
  },
  {
    num: 16,
    topic: T_DP,
    year: '2024',
    shift: '8 Apr · Shift 2',
    type: 'numerical',
    question:
      'Two slits are 1 mm apart and the screen is located 1 m away from the slits. A light of wavelength 500 nm is used. The width of each slit to obtain 10 maxima of the double slit pattern within the central maximum of the single slit pattern is ____ × 10⁻⁴ m.',
    key: '2',
    solution:
      '10(λD/d) = 2λD/a ⟹ a = d/5 = 1 mm / 5 = 0.2 mm = 2 × 10⁻⁴ m.',
  },
  {
    num: 17,
    topic: T_DP,
    year: '2024',
    shift: '8 Apr · Shift 1',
    type: 'numerical',
    question:
      'A parallel beam of monochromatic light of wavelength 600 nm passes through single slit of 0.4 mm width. Angular divergence corresponding to second order minima would be ____ × 10⁻³ rad.',
    key: '6',
    solution:
      'Full angular divergence between second-order minima on both sides is 2θ₂ = 2 × (2λ/a) = 4 × 600 × 10⁻⁹ / (0.4 × 10⁻³) = 6 × 10⁻³ rad.',
  },
  {
    num: 18,
    topic: T_INT,
    year: '2024',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question:
      'Two coherent monochromatic light beams of intensities I and 4I are superimposed. The difference between maximum and minimum possible intensities in the resulting beam is xI. The value of x is ____.',
    key: '8',
    solution:
      'I_max − I_min = 4√(I₁I₂) = 4√(I · 4I) = 8I ⟹ x = 8.',
  },
  {
    num: 19,
    topic: T_DP,
    year: '2024',
    shift: '5 Apr · Shift 2',
    type: 'numerical',
    question:
      'In a single slit experiment, a parallel beam of green light of wavelength 550 nm passes through a slit of width 0.20 mm. The transmitted light is collected on a screen 100 cm away. The distance of first order minima from the central maximum will be x × 10⁻⁵ m. The value of x is :',
    key: '275',
    solution:
      'y₁ = λD/a = (550 × 10⁻⁹ × 1) / (0.20 × 10⁻³) = 2.75 × 10⁻³ m = 275 × 10⁻⁵ m. Hence x = 275.',
  },
  {
    num: 20,
    topic: T_INT,
    year: '2024',
    shift: '5 Apr · Shift 1',
    type: 'numerical',
    question:
      'In Young’s double slit experiment, carried out with light of wavelength 5000 Å, the distance between the slits is 0.3 mm and the screen is at 200 cm from the slits. The central maximum is at x = 0 cm. The value of x for third maxima is ____ mm.',
    key: '10',
    solution:
      'x₃ = 3λD/d = (3 × 5000 × 10⁻¹⁰ × 2) / (0.3 × 10⁻³) = 10 × 10⁻³ m = 10 mm.',
  },
  {
    num: 21,
    topic: T_INT,
    year: '2024',
    shift: '4 Apr · Shift 1',
    type: 'numerical',
    question:
      'Two wavelengths λ₁ and λ₂ are used in Young’s double slit experiment. λ₁ = 450 nm and λ₂ = 650 nm. The minimum order of fringe produced by λ₂ which overlaps with the fringe produced by λ₁ is n. The value of n is ____.',
    key: '9',
    solution:
      'n₁λ₁ = n₂λ₂ ⟹ n₁(450) = n₂(650) ⟹ n₂/n₁ = 9/13. Minimum integral value is n₂ = n = 9.',
  },
  {
    num: 22,
    topic: T_INT,
    year: '2024',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'In Young’s double slit experiment, monochromatic light of wavelength 5000 Å is used. The slits are 1.0 mm apart and screen is placed at 1.0 m away from slits. The distance from the centre of the screen where intensity becomes half of the maximum intensity for the first time is ____ × 10⁻⁶ m.',
    key: '125',
    solution:
      'I = I_max cos²(φ/2) = I_max/2 ⟹ φ = π/2 ⟹ Δx = λ/4. Position y = (λ/4)(D/d) = (5000 × 10⁻¹⁰ × 1) / (4 × 10⁻³) = 125 × 10⁻⁶ m.',
  },
  {
    num: 23,
    topic: T_INT,
    year: '2024',
    shift: '31 Jan · Shift 1',
    type: 'numerical',
    question:
      'Two waves of intensity ratio 1 : 9 cross each other at a point. The resultant intensities at that point, when (a) Waves are incoherent is I₁ (b) Waves are coherent is I₂ and differ in phase by 60°. If I₁/I₂ = 10/x then x = ____.',
    key: '13',
    solution:
      'Let intensities be I₀ and 9I₀. (a) Incoherent: I₁ = I₀ + 9I₀ = 10I₀. (b) Coherent with φ = 60°: I₂ = I₀ + 9I₀ + 2√(9I₀²) cos 60° = 10I₀ + 6I₀(1/2) = 13I₀. Thus I₁/I₂ = 10/13 ⟹ x = 13.',
  },
  {
    num: 24,
    topic: T_DP,
    year: '2024',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'In a single slit diffraction pattern, a light of wavelength 6000 Å is used. The distance between the first and third minima in the diffraction pattern is found to be 3 mm when the screen in placed 50 cm away from slits. The width of the slit is ____ × 10⁻⁴ m.',
    key: '2',
    solution:
      'y₃ − y₁ = (3λD/a) − (λD/a) = 2λD/a = 3 mm ⟹ a = 2 × 6000 × 10⁻¹⁰ × 0.5 / (3 × 10⁻³) = 2 × 10⁻⁴ m.',
  },
  {
    num: 25,
    topic: T_INT,
    year: '2024',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'In a double slit experiment shown in figure, when light of wavelength 400 nm is used, dark fringe is observed at P. If D = 0.2 m, the minimum distance between the slits S₁ and S₂ is ____ mm.',
    key: '0.20',
    solution:
      'From geometry, Source and P lie on the line through S₂ perpendicular to the slits. Path difference Δx = 2[√(D² + d²) − D] ≈ d²/D. For minimum d (first dark fringe), Δx = λ/2 ⟹ d²/D = λ/2 ⟹ d = √(λD/2) = √(400 × 10⁻⁹ × 0.2 / 2) = 2 × 10⁻⁴ m = 0.20 mm.',
  },
  {
    num: 26,
    topic: T_DP,
    year: '2024',
    shift: '27 Jan · Shift 2',
    type: 'numerical',
    question:
      'A parallel beam of monochromatic light of wavelength 5000 Å is incident normally on a single narrow slit of width 0.001 mm. The light is focused by convex lens on screen, placed on its focal plane. The first minima will be formed for the angle of diffraction of ____ (degree).',
    key: '30',
    solution:
      'For first minimum, a sin θ = λ ⟹ sin θ = 5000 × 10⁻¹⁰ / (10⁻⁶) = 0.5 ⟹ θ = 30°.',
  },
  {
    num: 27,
    topic: T_DP,
    year: '2023',
    shift: '10 Apr · Shift 1',
    type: 'numerical',
    question:
      'Unpolarised light of intensity 32 W m⁻² passes through the combination of three polaroids such that the pass axis of the last polaroid is perpendicular to that of the pass axis of first polaroid. If intensity of emerging light is 3 W m⁻², then the angle between pass axis of first two polaroids is ____°.',
    key: '30 or 60',
    solution:
      'I_out = (I₀/2) cos²θ cos²(90° − θ) = 16 cos²θ sin²θ = 4 sin²(2θ) = 3 ⟹ sin(2θ) = √3/2 ⟹ 2θ = 60° or 120° ⟹ θ = 30° or 60°.',
  },
  {
    num: 28,
    topic: T_INT,
    year: '2023',
    shift: '6 Apr · Shift 2',
    type: 'numerical',
    question:
      'A beam of light consisting of two wavelengths 7000 Å and 5500 Å is used to obtain interference pattern in Young’s double slit experiment. The distance between the slits is 2.5 mm and the distance between the plane of slits and the screen is 150 cm. The least distance from the central fringe, where the bright fringes due to both the wavelengths coincide, is n × 10⁻⁵ m. The value of n is ____.',
    key: '462',
    solution:
      'n₁(7000) = n₂(5500) ⟹ n₁/n₂ = 11/14 ⟹ n₁ = 11. Distance y = 11 × 7000 × 10⁻¹⁰ × 1.5 / (2.5 × 10⁻³) = 4.62 × 10⁻³ m = 462 × 10⁻⁵ m ⟹ n = 462.',
  },
  {
    num: 29,
    topic: T_INT,
    year: '2023',
    shift: '1 Feb · Shift 2',
    type: 'numerical',
    question:
      'As shown in the figure, in Young’s double slit experiment, a thin plate of thickness t = 10 μm and refractive index μ = 1.2 is inserted in front of slit S₁. The experiment is conducted in air (μ = 1) and uses a monochromatic light of wavelength λ = 500 nm. Due to the insertion of the plate, central maxima is shifted by a distance of xβ₀. β₀ is the fringe-width before the insertion of the plate. The value of the x is ____.',
    key: '4',
    solution:
      'Number of fringes shifted x = (μ − 1)t / λ = (1.2 − 1) × 10 × 10⁻⁶ / (500 × 10⁻⁹) = 2 × 10⁻⁶ / 5 × 10⁻⁷ = 4.',
  },
  {
    num: 30,
    topic: T_INT,
    year: '2023',
    shift: '31 Jan · Shift 2',
    type: 'numerical',
    question:
      'Two light waves of wavelengths 800 and 600 nm are used in Young’s double slit experiment to obtain interference fringes on a screen placed 7 m away from plane of slits. If the two slits are separated by 0.35 mm, then shortest distance from the central bright maximum to the point where the bright fringes of the two wavelength coincide will be ____ mm.',
    key: '48',
    solution:
      'n₁(800) = n₂(600) ⟹ n₁/n₂ = 3/4 ⟹ n₁ = 3. Distance y = 3 × 800 × 10⁻⁹ × 7 / (0.35 × 10⁻³) = 48 × 10⁻³ m = 48 mm.',
  },
  {
    num: 31,
    topic: T_INT,
    year: '2023',
    shift: '30 Jan · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, the intensities at two points, for the path differences λ/4 and λ/3 (λ being the wavelength of light used) are I₁ and I₂ respectively. If I₀ denotes the intensity produced by each one of the individual slits, then (I₁ + I₂) / I₀ = ____.',
    key: '3',
    solution:
      'I = 4I₀ cos²(φ/2). For Δx = λ/4, φ = π/2 ⟹ I₁ = 4I₀ cos²(π/4) = 2I₀. For Δx = λ/3, φ = 2π/3 ⟹ I₂ = 4I₀ cos²(π/3) = I₀. Thus (I₁ + I₂)/I₀ = 3.',
  },
  {
    num: 32,
    topic: T_INT,
    year: '2023',
    shift: '30 Jan · Shift 1',
    type: 'numerical',
    question:
      'In Young’s double slit experiment, two slits S₁ and S₂ are ‘d’ distance apart and the separation from slits to screen is D (as shown in figure). Now if two transparent slabs of equal thickness 0.1 mm but refractive index 1.51 and 1.55 are introduced in the path of beam (λ = 4000 Å) from S₁ and S₂ respectively. The central bright fringe spot will shift by ____ number of fringes.',
    key: '10',
    solution:
      'Net shift in number of fringes N = (μ₂ − μ₁)t / λ = (1.55 − 1.51) × 0.1 × 10⁻³ / (4000 × 10⁻¹⁰) = 0.04 × 10⁻⁴ / (4 × 10⁻⁷) = 10.',
  },
  {
    num: 33,
    topic: T_DP,
    year: '2023',
    shift: '29 Jan · Shift 2',
    type: 'numerical',
    question:
      'Unpolarised light is incident on the boundary between two dielectric media, whose dielectric constants are 2.8 (medium − 1) and 6.8 (medium − 2), respectively. To satisfy the condition, so that the reflected and refracted rays are perpendicular to each other, the angle of incidence should be tan⁻¹(1 + 10/θ)^(1/2) the value of θ is ____. (Given for dielectric media, μᵣ = 1)',
    key: '7',
    solution:
      'Brewster’s angle gives tan i_B = n₂/n₁ = √(ε₂/ε₁) = √(6.8/2.8) = √(17/7) = √(1 + 10/7). Comparing gives θ = 7.',
  },
  {
    num: 34,
    topic: T_DP,
    year: '2023',
    shift: '29 Jan · Shift 1',
    type: 'numerical',
    question:
      'As shown in the figure, three identical polaroids P₁, P₂ and P₃ are placed one after another. The pass axis of P₂ and P₃ are inclined at angle of 60° and 90° with respect to axis of P₁. The source S has an intensity of 256 W/m². The intensity of light at point O is ____ W/m².',
    key: '24',
    solution:
      'After P₁, I₁ = 256/2 = 128 W/m². After P₂ (angle 60° to P₁), I₂ = 128 cos²60° = 32 W/m². Angle between P₃ and P₂ is 90° − 60° = 30°, so I_O = 32 cos²30° = 32 × (3/4) = 24 W/m².',
  },
  {
    num: 35,
    topic: T_INT,
    year: '2022',
    shift: '29 Jul · Shift 1',
    type: 'numerical',
    question:
      'Two light beams of intensities 4I and 9I interfere on a screen. The phase difference between these beams on the screen at point A is zero and at point B is π. The difference of resultant intensities, at the point A and B, will be ____ I.',
    key: '24',
    solution:
      'At A (φ = 0): I_A = (√4I + √9I)² = 25I. At B (φ = π): I_B = (√9I − √4I)² = I. Difference I_A − I_B = 24I.',
  },
  {
    num: 36,
    topic: T_INT,
    year: '2022',
    shift: '28 Jul · Shift 1',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, a laser light of 560 nm produces an interference pattern with consecutive bright fringes’ separation of 7.2 mm. Now another light is used to produce an interference pattern with consecutive bright fringes’ separation of 8.1 mm. The wavelength of second light is ____ nm.',
    key: '630',
    solution:
      'Since β ∝ λ, λ₂ = λ₁ (β₂/β₁) = 560 × (8.1 / 7.2) = 560 × (9/8) = 630 nm.',
  },
  {
    num: 37,
    topic: T_INT,
    year: '2022',
    shift: '27 Jul · Shift 1',
    type: 'numerical',
    question:
      'Two beams of light having intensities I and 4I interfere to produce a fringe pattern on a screen. The phase difference between the two beams are π/2 and π/3 at points A and B respectively. The difference between the resultant intensities at the two points is xI. The value of x will be ____.',
    key: '2',
    solution:
      'I_A = I + 4I + 2√(4I²) cos(π/2) = 5I. I_B = I + 4I + 2√(4I²) cos(π/3) = 5I + 4I(1/2) = 7I. |I_A − I_B| = 2I ⟹ x = 2.',
  },
  {
    num: 38,
    topic: T_INT,
    year: '2022',
    shift: '29 Jun · Shift 2',
    type: 'numerical',
    question:
      'In a double slit experiment with monochromatic light, fringes are obtained on a screen placed at some distance from the plane of slits. If the screen is moved by 5 × 10⁻² m towards the slits, the change in fringe width is 3 × 10⁻³ cm. If the distance between the slits is 1 mm, then the wavelength of the light will be ____ nm.',
    key: '600',
    solution:
      'Δβ = (λ/d)ΔD ⟹ λ = (Δβ · d) / ΔD = (3 × 10⁻⁵ m × 10⁻³ m) / (5 × 10⁻² m) = 6 × 10⁻⁷ m = 600 nm.',
  },
  {
    num: 39,
    topic: T_INT,
    year: '2022',
    shift: '28 Jun · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, an angular width of the fringe is 0.35° on a screen placed at 2 m away for particular wavelength of 450 nm. The angular width of the fringe, when whole system is immersed in a medium of refractive index 7/5, is 1/α. The value of α is ____.',
    key: '4',
    solution:
      'Angular fringe width θ′ = θ / μ = 0.35° / (7/5) = 0.25° = (1/4)°. Hence α = 4.',
  },
  {
    num: 40,
    topic: T_INT,
    year: '2022',
    shift: '27 Jun · Shift 1',
    type: 'numerical',
    question:
      'In Young’s double slit experiment the two slits are 0.6 mm distance apart. Interference pattern is observed on a screen at a distance 80 cm from the slits. The first dark fringe is observed on the screen directly opposite to one of the slits. The wavelength of light will be ____ nm.',
    key: '450',
    solution:
      'Position of first dark fringe y = d/2 = λD/(2d) ⟹ λ = d²/D = (0.6 × 10⁻³)² / 0.8 = 0.36 × 10⁻⁶ / 0.8 = 4.5 × 10⁻⁷ m = 450 nm.',
  },
  {
    num: 41,
    topic: T_DP,
    year: '2022',
    shift: '24 Jun · Shift 1',
    type: 'numerical',
    question:
      'Sodium light of wavelengths 650 nm and 655 nm is used to study diffraction at a single slit of aperture 0.5 mm. The distance between the slit and the screen is 2.0 m. The separation between the positions of the first maxima of diffraction pattern obtained in the two cases is ____ × 10⁻⁵ m.',
    key: '3',
    solution:
      'Position of first secondary maximum y₁ = 3λD/(2a). Separation Δy = (3D/2a)(λ₂ − λ₁) = 1.5 × (2.0 / 0.5 × 10⁻³) × (5 × 10⁻⁹) = 3 × 10⁻⁵ m.',
  },
  {
    num: 42,
    topic: T_INT,
    year: '2021',
    shift: '1 Sep · Shift 2',
    type: 'numerical',
    question:
      'The width of one of the two slits in a Young’s double slit experiment is three times the other slit. If the amplitude of the light coming from a slit is proportional to the slit-width, the ratio of minimum to maximum intensity in the interference pattern is x : 4 where x is ____.',
    key: '1',
    solution:
      'Amplitude ratio A₁/A₂ = w₁/w₂ = 3/1. I_min / I_max = (A₁ − A₂)² / (A₁ + A₂)² = (3 − 1)² / (3 + 1)² = 4/16 = 1/4 ⟹ x = 1.',
  },
  {
    num: 43,
    topic: T_INT,
    year: '2021',
    shift: '31 Aug · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment, the slits are separated by 0.3 mm and the screen is 1.5 m away from the plane of slits. Distance between fourth bright fringes on both sides of central bright is 2.4 cm. The frequency of light used is ____ × 10¹⁴ Hz.',
    key: '5',
    solution:
      'Distance between 4ᵗʰ bright fringes on either side = 8β = 2.4 cm ⟹ β = 0.3 cm = 3 × 10⁻³ m. λ = βd/D = (3 × 10⁻³ × 0.3 × 10⁻³) / 1.5 = 6 × 10⁻⁷ m. Frequency ν = c/λ = 3 × 10⁸ / (6 × 10⁻⁷) = 5 × 10¹⁴ Hz.',
  },
  {
    num: 44,
    topic: T_DP,
    year: '2021',
    shift: '26 Aug · Shift 2',
    type: 'numerical',
    question:
      'A source of light is placed in front of a screen. Intensity of light on the screen is I. Two Polaroids P₁ and P₂ are so placed in between the source of light and screen that the intensity of light on screen is I/2. P₂ should be rotated by an angle of ____ (degrees) so that the intensity of light on the screen becomes 3I/8.',
    key: '30',
    solution:
      'Initially P₁ and P₂ are parallel giving I/2. Rotating P₂ by θ reduces transmitted intensity to (I/2) cos²θ = 3I/8 ⟹ cos²θ = 3/4 ⟹ θ = 30°.',
  },
  {
    num: 45,
    topic: T_INT,
    year: '2021',
    shift: '26 Aug · Shift 1',
    type: 'numerical',
    question:
      'White light is passed through a double slit and interference is observed on a screen 1.5 m away. The separation between the slits is 0.3 mm. The first violet and red fringes are formed 2.0 mm and 3.5 mm away from the central white fringes. The difference in wavelengths of red and violet light is ____ nm.',
    key: '300',
    solution:
      'y₁ = λD/d ⟹ λ_r − λ_v = (y_r − y_v)(d/D) = (3.5 − 2.0) × 10⁻³ × (0.3 × 10⁻³ / 1.5) = 0.3 × 10⁻⁶ m = 300 nm.',
  },
  {
    num: 46,
    topic: T_INT,
    year: '2021',
    shift: '27 Jul · Shift 2',
    type: 'numerical',
    question:
      'The difference in the number of waves when yellow light propagates through air and vacuum columns of the same thickness is one. The thickness of the air column is ____ mm. [Refractive index of air = 1.0003, wavelength of yellow light in vacuum = 6000 Å]',
    key: '2',
    solution:
      'Difference in number of waves (t / λ_air) − (t / λ) = (μ − 1)t / λ = 1 ⟹ t = λ / (μ − 1) = 6000 × 10⁻¹⁰ / 0.0003 = 2 × 10⁻³ m = 2 mm.',
  },
  {
    num: 47,
    topic: T_INT,
    year: '2021',
    shift: '18 Mar · Shift 2',
    type: 'numerical',
    question:
      'A galaxy is moving away from the earth at a speed of 286 km s⁻¹. The shift in the wavelength of a redline at 630 nm is x × 10⁻¹⁰ m. The value of x, to the nearest integer, is ____. [Take the value of speed of light c, as 3 × 10⁸ m s⁻¹]',
    key: '6',
    solution:
      'Doppler shift Δλ = λ (v/c) = 630 × 10⁻⁹ × (286 × 10³) / (3 × 10⁸) = 6.006 × 10⁻¹⁰ m ⟹ x ≈ 6.',
  },
  {
    num: 48,
    topic: T_INT,
    year: '2021',
    shift: '16 Mar · Shift 1',
    type: 'numerical',
    question:
      'A fringe width of 6 mm was produced for two slits separated by 1 mm apart. The screen is placed 10 m away. The wavelength of light used is ‘x’ nm. The value of ‘x’ to the nearest integer is ____.',
    key: '600',
    solution:
      'λ = βd/D = (6 × 10⁻³ × 1 × 10⁻³) / 10 = 6 × 10⁻⁷ m = 600 nm.',
  },
  {
    num: 49,
    topic: T_DP,
    year: '2021',
    shift: '24 Feb · Shift 1',
    type: 'numerical',
    question:
      'An unpolarised light beam is incident on the polarizer of a polarization experiment and the intensity of light beam emerging from the analyzer is measured as 100 Lumens. Now, if the analyzer is rotated around the horizontal axis (direction of light) by 30° in clockwise direction, the intensity of emerging light will be ____ Lumens.',
    key: '75',
    solution:
      'Initially polarizer and analyzer are parallel (I_initial = 100 Lumens). Rotating analyzer by 30° gives I = 100 cos²30° = 100 × (3/4) = 75 Lumens.',
  },
  {
    num: 50,
    topic: T_INT,
    year: '2020',
    shift: '6 Sep · Shift 2',
    type: 'numerical',
    question:
      'A Young’s double-slit experiment is performed using monochromatic light of wavelength λ. The intensity of light at a point on the screen, where the path difference is λ, is K units. The intensity of light at a point where the path difference is λ/6 is given by nK/12, where n is an integer. The value of n is ____.',
    key: '9',
    solution:
      'At Δx = λ, φ = 2π ⟹ I = I_max = K. At Δx = λ/6, φ = π/3 ⟹ I = K cos²(π/6) = 3K/4 = 9K/12 ⟹ n = 9.',
  },
  {
    num: 51,
    topic: T_DP,
    year: '2020',
    shift: '4 Sep · Shift 2',
    type: 'numerical',
    question:
      'Orange light of wavelength 6000 × 10⁻¹⁰ m illuminates a single slit of width 0.6 × 10⁻⁴ m. The maximum possible number of diffraction minima produced on both sides of the central maximum is ____.',
    key: '200',
    solution:
      'For minima, a sin θ = nλ ⟹ n ≤ a/λ = 0.6 × 10⁻⁴ / (6 × 10⁻⁷) = 100. Since sin θ < 1 (actually n = 100 corresponds to θ = 90°), standard JEE key counts 100 minima on each side, giving 2 × 100 = 200.',
  },
  {
    num: 52,
    topic: T_INT,
    year: '2020',
    shift: '9 Jan · Shift 2',
    type: 'numerical',
    question:
      'In a Young’s double slit experiment 15 fringes are observed on a small portion of the screen when light of wavelength 500 nm is used. Ten fringes are observed on the same section of the screen when another light source of wavelength λ is used. Then the value of λ is (in nm) ____.',
    key: '750',
    solution:
      'Fixed span L = n₁β₁ = n₂β₂ ⟹ n₁λ₁ = n₂λ₂ ⟹ 15 × 500 = 10 × λ ⟹ λ = 750 nm.',
  },
];
