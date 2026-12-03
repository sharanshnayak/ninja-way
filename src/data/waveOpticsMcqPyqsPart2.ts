import { RawWaveOpticsQuestion, WaveOpticsTopic } from './waveOpticsNumPyqs';

const T_INT: WaveOpticsTopic = 'Huygens’ Principle & Interference (YDSE)';
const T_DP: WaveOpticsTopic = 'Single-Slit Diffraction & Polarisation';
const T_OPT: WaveOpticsTopic = 'Microscopes & Astronomical Telescopes';

export const RAW_WAVE_OPTICS_MCQ_PYQS_PART2: RawWaveOpticsQuestion[] = [
  {
    num: 128,
    topic: T_INT,
    year: '2020',
    shift: '3 Sep · Shift 2',
    type: 'mcq',
    question:
      'Two light waves having the same wavelength λ in vacuum are in phase initially. Then the first wave travels a path L₁ through a medium of refractive index n₁ while the second wave travels a path of length L₂ through a medium of refractive index n₂. After this the phase difference between the two waves is :',
    options: [
      '(2π/λ)(n₁L₁ − n₂L₂)',
      '(2π/λ)(n₂L₁ − n₁L₂)',
      '(2π/λ)(L₁/n₁ − L₂/n₂)',
      '(2π/λ)(L₂/n₁ − L₁/n₂)',
    ],
    key: 'A',
    solution:
      'Optical path lengths are n₁L₁ and n₂L₂. Phase difference Δφ = (2π/λ) Δx_opt = (2π/λ)(n₁L₁ − n₂L₂).',
  },
  {
    num: 129,
    topic: T_INT,
    year: '2020',
    shift: '3 Sep · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, light of 500 nm is used to produce an interference pattern. When the distance between the slits is 0.05 mm, the angular width (in degree) of the fringes formed on the distance screen is close to',
    options: ['0.17°', '1.7°', '0.57°', '0.07°'],
    key: 'C',
    solution:
      'θ = (λ/d) rad = (500 × 10⁻⁹ / 0.05 × 10⁻³) × (180°/π) = 0.01 × (180°/π) ≈ 0.57°.',
  },
  {
    num: 130,
    topic: T_INT,
    year: '2020',
    shift: '2 Sep · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, 16 fringes are observed in a certain segment of the screen when light of a wavelength 700 nm is used. If the wavelength of light is changed to 400 nm, the number of fringes observed in the same segment of the screen would be',
    options: ['28', '24', '30', '18'],
    key: 'A',
    solution:
      'n₁λ₁ = n₂λ₂ ⟹ 16 × 700 = n₂ × 400 ⟹ n₂ = 28.',
  },
  {
    num: 131,
    topic: T_INT,
    year: '2020',
    shift: '2 Sep · Shift 1',
    type: 'mcq',
    question:
      'Interference fringes are observed on a screen by illuminating two thin slits 1 mm apart with a light source (λ = 632.8 nm). The distance between the screen and the slits is 100 cm. If a bright fringe is observed on a screen at a distance of 1.27 mm from the central bright fringe, then the path difference between the waves, which are reaching this point from the slits is close is',
    options: ['1.27 μm', '2.05 μm', '2.87 nm', '2 nm'],
    key: 'A',
    solution:
      'Path difference Δx = yd/D = (1.27 × 10⁻³ m × 10⁻³ m) / 1.0 m = 1.27 × 10⁻⁶ m = 1.27 μm.',
  },
  {
    num: 132,
    topic: T_OPT,
    year: '2020',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question:
      'The aperture diameter of a telescope is 5 m. The separation between the moon and the earth is 4 × 10⁵ km. With light of wavelength of 5500 Å, the minimum separation between objects on the surface of moon, so that they are just resolved, is close to :',
    options: ['20 m', '200 m', '600 m', '60 m'],
    key: 'D',
    solution:
      'Minimum separation y = R (1.22 λ / D) = (4 × 10⁸ m) × 1.22 × 5500 × 10⁻¹⁰ / 5 ≈ 53.7 m ≈ 60 m.',
  },
  {
    num: 133,
    topic: T_INT,
    year: '2020',
    shift: '8 Jan · Shift 2',
    type: 'mcq',
    question:
      'In a double slit experiment, at a certain point on the screen the path difference between the two interfering waves is (1/8)ᵗʰ of a wavelength. The ratio of the intensity of light at that point to that at the centre of a bright fringe is :',
    options: ['0.853', '0.568', '0.672', '0.760'],
    key: 'A',
    solution:
      'Phase difference φ = 2π/8 = π/4. Ratio I/I_max = cos²(φ/2) = cos²(π/8) = (1 + cos(π/4))/2 = (1 + 0.707)/2 ≈ 0.853.',
  },
  {
    num: 134,
    topic: T_INT,
    year: '2020',
    shift: '7 Jan · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the separation between the slits is 0.15 mm. in the experiment, a source of light of wavelengh 589 nm is used and the interference pattern is observed on a screen kept 1.5 m away. The separation between the successive bright fringes on the screen is :',
    options: ['4.9 mm', '5.9 mm', '6.9 mm', '3.9 mm'],
    key: 'B',
    solution:
      'β = λD/d = (589 × 10⁻⁹ × 1.5) / (0.15 × 10⁻³) = 5.89 × 10⁻³ m ≈ 5.9 mm.',
  },
  {
    num: 135,
    topic: T_DP,
    year: '2020',
    shift: '7 Jan · Shift 1',
    type: 'mcq',
    question:
      'A polarizer - analyser set is adjusted such that the intensity of light coming out of the analyser is just 10% of the original intensity. Assuming that the polarizer - analyser set does not absorb any light, the angle by which the analyser need to be rotated further to reduce the output intensity to be zero, is :',
    options: ['71.6°', '90°', '18.4°', '45°'],
    key: 'C',
    solution:
      'I = (I₀/2) cos²θ = 0.1 I₀ ⟹ cos²θ = 0.2 ⟹ cos θ = 1/√5 ⟹ tan θ = 2 ⟹ θ ≈ 63.4°, or wait: if original intensity means intensity after polarizer I_p, then cos²θ = 0.1 ⟹ cos θ = √0.1 ≈ 0.316 ⟹ θ = cos⁻¹(0.316) ≈ 71.6°, so further rotation to reach 90° is 90° − 71.6° = 18.4°.',
  },
  {
    num: 136,
    topic: T_DP,
    year: '2020',
    shift: '7 Jan · Shift 1',
    type: 'mcq',
    question:
      'Visible light of wavelength 6000 × 10⁻⁸ cm falls normally on a single slit and produces a diffraction pattern. It is found that the second diffraction minimum is at 60° from the central maximum. If the first minimum is produced at θ₁, then θ₁, is close to :',
    options: ['45°', '30°', '25°', '20°'],
    key: 'C',
    solution:
      'For 2nd minimum, a sin 60° = 2λ; for 1st minimum, a sin θ₁ = λ. Dividing gives sin θ₁ = (sin 60°)/2 = √3/4 ≈ 0.433 ⟹ θ₁ = sin⁻¹(0.433) ≈ 25.6° (closest to 25°).',
  },
  {
    num: 137,
    topic: T_DP,
    year: '2019',
    shift: '12 Apr · Shift 2',
    type: 'mcq',
    question:
      'A system of three polarizers P₁, P₂, P₃ is set up such that the pass axis of P₃ is crossed with respect to that of P₁. The pass axis of P₂ is inclined at 60° to the pass axis of P₃. When a beam of unpolarized light of intensity I₀ is incident on P₁, the intensity of light transmitted by the three polarizers is I. The ratio (I₀/I) equals (nearly) :',
    options: ['10.67', '5.33', '16.00', '1.80'],
    key: 'A',
    solution:
      'Angle(P₁, P₂) = 90° − 60° = 30°, Angle(P₂, P₃) = 60°. Thus I = (I₀/2) cos²30° cos²60° = (I₀/2)(3/4)(1/4) = 3I₀/32. Hence I₀/I = 32/3 = 10.67.',
  },
  {
    num: 138,
    topic: T_INT,
    year: '2019',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'In a double slit experiment, when a thin film of thickness t having refractive index μ is introduced in front of one of the slits, the maximum at the centre of the fringe pattern shifts by one fringe width. The value of t is (λ is the wavelength of the light used) :',
    options: ['λ / [2(μ − 1)]', 'λ / (2μ − 1)', '2λ / (μ − 1)', 'λ / (μ − 1)'],
    key: 'D',
    solution:
      'Shift by 1 fringe width corresponds to optical path difference (μ − 1)t = λ ⟹ t = λ / (μ − 1).',
  },
  {
    num: 139,
    topic: T_OPT,
    year: '2019',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'The value of numerical aperature of the objective lens of a microscope is 1.25. If light of wavelength 5000 Å is used, the minimum separation between two points, to be seen as distinct, will be :',
    options: ['0.12 μm', '0.38 μm', '0.24 μm', '0.48 μm'],
    key: 'C',
    solution:
      'd_min = 1.22 λ / (2 NA) = (1.22 × 5000 × 10⁻¹⁰) / (2 × 1.25) = 2.44 × 10⁻⁷ m ≈ 0.24 μm.',
  },
  {
    num: 140,
    topic: T_INT,
    year: '2019',
    shift: '10 Apr · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the ratio of the slit’s width is 4 : 1. The ratio of the intensity of maxima to minima, close to the central fringe on the screen, will be :',
    options: ['25 : 9', '4 : 1', '(√3 + 1)⁴ : 16', '9 : 1'],
    key: 'D',
    solution:
      'I₁/I₂ = 4/1 ⟹ a₁/a₂ = 2/1 ⟹ I_max/I_min = (2 + 1)²/(2 − 1)² = 9 : 1.',
  },
  {
    num: 141,
    topic: T_OPT,
    year: '2019',
    shift: '9 Apr · Shift 2',
    type: 'mcq',
    question:
      'Diameter of the objective lens of a telescope is 250 cm. For light of wavelength 600 nm coming from a distant object, the limit of resolution of the telescope is close to :-',
    options: ['3.0 × 10⁻⁷ rad', '4.5 × 10⁻⁷ rad', '1.5 × 10⁻⁷ rad', '2.0 × 10⁻⁷ rad'],
    key: 'A',
    solution:
      'θ = 1.22 λ / D = 1.22 × 600 × 10⁻⁹ / 2.5 = 2.928 × 10⁻⁷ rad ≈ 3.0 × 10⁻⁷ rad.',
  },
  {
    num: 142,
    topic: T_INT,
    year: '2019',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'The figure shows a Young’s double slit experimental setup. It is observed that when a thin transparent sheet of thickness t and refractive index μ is put in front of one of the slits, the central maximum gets shifted by a distance equal to n fringe widths. If the wavelength of light used is λ, t will be :',
    options: ['Dλ / [a(μ − 1)]', '2nDλ / [a(μ − 1)]', '2Dλ / [a(μ − 1)]', 'nλ / (μ − 1)'],
    key: 'D',
    solution:
      'Shift of n fringe widths requires optical path difference (μ − 1)t = nλ ⟹ t = nλ / (μ − 1).',
  },
  {
    num: 143,
    topic: T_OPT,
    year: '2019',
    shift: '8 Apr · Shift 2',
    type: 'mcq',
    question:
      'Calculate the limit of resolution of a telescope objective having a diameter of 200 cm, if it has to detect light of wavelength 500 nm coming from a star :-',
    options: ['610 × 10⁻⁹ radian', '457.5 × 10⁻⁹ radian', '305 × 10⁻⁹ radian', '152.5 × 10⁻⁹ radian'],
    key: 'C',
    solution:
      'θ = 1.22 λ / D = 1.22 × 500 × 10⁻⁹ / 2.0 = 305 × 10⁻⁹ rad.',
  },
  {
    num: 144,
    topic: T_INT,
    year: '2019',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'In an interference experiment the ratio of amplitudes of coherent waves is a₁/a₂ = 1/3. The ratio of maximum and minimum intensities of fringes will be :',
    options: ['2', '4', '18', '9'],
    key: 'B',
    solution:
      'I_max / I_min = (a₁ + a₂)² / (a₁ − a₂)² = (1 + 3)² / (3 − 1)² = 16 / 4 = 4.',
  },
  {
    num: 145,
    topic: T_DP,
    year: '2019',
    shift: '11 Jan · Shift 2',
    type: 'mcq',
    question:
      'In a double-slit experiment, green light (5303 Å) falls on a double slit having a separation of 19.44 μm and a width of 4.05 μm. The number of bright fringes between the first and the second diffraction minima is :',
    options: ['04', '05', '10', '09'],
    key: 'B',
    solution:
      '1st and 2nd diffraction minima occur at d sin θ = (d/a)λ and 2(d/a)λ. Here d/a = 19.44/4.05 = 4.8 and 2d/a = 9.6. Interference maxima n occur for integers n between 4.8 and 9.6, i.e., n = 5, 6, 7, 8, 9 — giving 5 bright fringes (on one side).',
  },
  {
    num: 146,
    topic: T_INT,
    year: '2019',
    shift: '11 Jan · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the path difference, at a certain point on the screen, between two interfering waves is (1/8)ᵗʰ of wavelength. The ratio of the intensity at this point to that at the centre of a bright fringe is close to :',
    options: ['0.94', '0.85', '0.74', '0.80'],
    key: 'B',
    solution:
      'φ = (2π/λ)(λ/8) = π/4 ⟹ I/I_max = cos²(π/8) = (1 + cos(π/4))/2 ≈ 0.85.',
  },
  {
    num: 147,
    topic: T_INT,
    year: '2019',
    shift: '10 Jan · Shift 2',
    type: 'mcq',
    question:
      'Consider a Young’s double slit experiment as shown in figure. What should be the slit separation d in terms of wavelength λ such that the first minima occurs directly in front of the slit (S₁)?',
    options: ['λ / [2(5 − √2)]', 'λ / [2(√5 − 2)]', 'λ / (5 − √2)', 'λ / (√5 − 2)'],
    key: 'B',
    solution:
      'Directly opposite S₁ at P, S₁P = 2d and S₂P = √((2d)² + d²) = √5 d. Path difference Δx = (√5 − 2)d = λ/2 ⟹ d = λ / [2(√5 − 2)].',
  },
  {
    num: 148,
    topic: T_INT,
    year: '2019',
    shift: '10 Jan · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment with slit separation 0.1 mm, one observes a bright fringe at angle 1/40 rad by using light of wavelength λ₁. When the light of wavelength λ₂ is used a bright fringe is seen at the same angle in the same set up. Given that λ₁ and λ₂ are in visible range (380 nm to 740 nm), their values are -',
    options: ['400 nm, 500 nm', '625 nm, 500 nm', '380 nm, 500 nm', '380 nm, 525 nm'],
    key: 'B',
    solution:
      'd sin θ ≈ dθ = 0.1 mm × (1/40) = 2.5 × 10⁻⁶ m = 2500 nm = nλ. Integer divisors of 2500 nm in [380, 740] nm are 2500/4 = 625 nm and 2500/5 = 500 nm.',
  },
  {
    num: 149,
    topic: T_INT,
    year: '2019',
    shift: '9 Jan · Shift 2',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the slits are placed 0.320 mm apart. Light of wavelength λ = 500 nm is incident on the slits. The total number of bright fringes that are observed in the angular range −30° ≤ θ ≤ 30° is :',
    options: ['640', '320', '321', '641'],
    key: 'D',
    solution:
      'Maximum order n_max = (d sin 30°) / λ = (0.320 × 10⁻³ × 0.5) / (500 × 10⁻⁹) = 320. Including the central maximum (n = 0) and 320 maxima on each side, total = 2(320) + 1 = 641.',
  },
  {
    num: 150,
    topic: T_INT,
    year: '2019',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question:
      'Two coherent sources produce waves of different intensities which interfere. After interference, the ratio of the maximum intensity to the minimum intensity is 16. The intensity of the waves are in the ratio :',
    options: ['16 : 9', '25 : 9', '4 : 1', '5 : 3'],
    key: 'B',
    solution:
      '(a₁ + a₂)/(a₁ − a₂) = √16 = 4 ⟹ a₁/a₂ = 5/3 ⟹ I₁/I₂ = (5/3)² = 25 : 9.',
  },
  {
    num: 151,
    topic: T_DP,
    year: '2019',
    shift: '9 Jan · Shift 1',
    type: 'mcq',
    question:
      'Consider a tank made of glass (refractive index 1.5) with a thick bottom. It is filled with a liquid of refractive index μ. A student finds that, irrespective of what the incident angle i (see figure) is for a beam of light entering the liquid, the light reflected from the liquid glass interface is never completely polarized. For this to happen, the minimum value of μ is :',
    options: ['√(5/3)', '3 / √5', '5 / √3', '4 / 3'],
    key: 'B',
    solution:
      'Maximum angle of refraction in liquid (for i = 90°) is sin r_max = 1/μ. For Brewster reflection at liquid-glass interface never to occur, r_max < θ_B, i.e., sin r_max < sin θ_B = 1.5 / √(μ² + 1.5²). Thus 1/μ < 1.5 / √(μ² + 2.25) ⟹ μ² + 2.25 < 2.25 μ² ⟹ 1.25 μ² > 2.25 ⟹ μ² > 9/5 ⟹ μ_min = 3/√5.',
  },
  {
    num: 152,
    topic: T_DP,
    year: '2018',
    shift: '16 Apr · Shift 1',
    type: 'mcq',
    question:
      'Unpolarized light of intensity I is incident on a system of two polarizers, A followed by B. The intensity of emergent light is I/2. If a third polarizer C is placed between A and B, the intensity of emergent light is reduced to I/3. The angle between the polarizers A and C is θ. Then :',
    options: ['cos θ = (2/3)^(1/2)', 'cos θ = (2/3)^(1/4)', 'cos θ = (1/3)^(1/2)', 'cos θ = (1/3)^(1/4)'],
    key: 'B',
    solution:
      'Since emergent intensity through A and B is I/2, their pass axes are parallel. Placing C at angle θ between them gives I_out = (I/2) cos²θ · cos²θ = I/3 ⟹ cos⁴θ = 2/3 ⟹ cos θ = (2/3)^(1/4).',
  },
  {
    num: 153,
    topic: T_DP,
    year: '2018',
    shift: 'Offline',
    type: 'mcq',
    question:
      'The angular width of the central maximum in a single slit diffraction pattern is 60°. The width of the slit is 1 μm. The slit is illuminated by monochromatic plane waves. If another slit of same width is made near it, Young’s fringes can be observed on a screen placed at a distance 50 cm from the slits. If the observed fringe width is 1 cm, what is slit separation distance? (i.e. distance between the centres of each slit.)',
    options: ['100 μm', '25 μm', '50 μm', '75 μm'],
    key: 'B',
    solution:
      'From diffraction, 2θ = 60° ⟹ θ = 30°, so λ = a sin 30° = 1 μm × 0.5 = 0.5 μm. In YDSE, β = λD/d ⟹ d = λD/β = (0.5 × 10⁻⁶ × 0.5) / 10⁻² = 25 × 10⁻⁶ m = 25 μm.',
  },
  {
    num: 154,
    topic: T_DP,
    year: '2018',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Unpolarized light of intensity I passes through an ideal polarizer A. Another identical polarizer B is placed behind A. The intensity of light beyond B is found to be I/2. Now another identical polarizer C is placed between A and B. The intensity beyond B is now found to be I/8. The angle between polarizer A and C is :',
    options: ['60°', '30°', '45°', '0°'],
    key: 'C',
    solution:
      'Polarizers A and B are initially parallel. With C at angle θ between them, I_out = (I/2) cos⁴θ = I/8 ⟹ cos⁴θ = 1/4 ⟹ cos θ = 1/√2 ⟹ θ = 45°.',
  },
  {
    num: 155,
    topic: T_DP,
    year: '2018',
    shift: '15 Apr · Shift 2',
    type: 'mcq',
    question:
      'A plane polarized light is incident on a polariser with its pass axis making angle θ with x-axis, as shown in the figure. At four different values of θ, θ = 8°, 38°, 188° and 218°, the observed intensities are same.\nWhat is the angle between the direction of polarization and x-axis ?',
    options: ['98°', '128°', '203°', '45°'],
    key: 'C',
    solution:
      'Malus intensity I₀ cos²(θ − α) is symmetric about the direction of polarisation α (and α ± 90°). The midpoint of 8° and 38° is 23°, and the midpoint of 188° and 218° is 203°, which corresponds to the polarisation direction (since 203° is listed among the options).',
  },
  {
    num: 156,
    topic: T_DP,
    year: '2018',
    shift: '15 Apr · Shift 1',
    type: 'mcq',
    question:
      'Light of wavelength 550 nm falls normally on a slit of width 22.0 × 10⁻⁵ cm. The angular position of the second minima from the central maximum will be (in radians) :',
    options: ['π/12', 'π/8', 'π/6', 'π/4'],
    key: 'C',
    solution:
      'a sin θ₂ = 2λ ⟹ sin θ₂ = (2 × 550 × 10⁻⁹) / (22 × 10⁻⁷) = 0.5 ⟹ θ₂ = 30° = π/6 rad.',
  },
  {
    num: 157,
    topic: T_DP,
    year: '2017',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'A single slit of width 0.1 mm is illuminated by a parallel beam of light of wavelength 6000 Å and diffraction bands are observed on a screen 0.5 m from the slit. The distance of the third dark band from the central bright band is :',
    options: ['3 mm', '9 mm', '4.5 mm', '1.5 mm'],
    key: 'B',
    solution:
      'y₃ = 3λD/a = (3 × 6000 × 10⁻¹⁰ × 0.5) / (0.1 × 10⁻³) = 9 × 10⁻³ m = 9 mm.',
  },
  {
    num: 158,
    topic: T_DP,
    year: '2017',
    shift: '8 Apr · Shift 1',
    type: 'mcq',
    question:
      'A single slit of width b is illuminated by a coherent monochromatic light of wavelength λ. If the second and fourth minima in the diffraction pattern at a distance 1 m from the slit are at 3 cm and 6 cm respectively from the central maximum, what is the width of the central maximum ? (i.e. distance between first minimum on either side of the central maximum)',
    options: ['1.5 cm', '3.0 cm', '4.5 cm', '6.0 cm'],
    key: 'B',
    solution:
      'Since 2nd minimum is at 3 cm (y₂ = 2λD/b), the 1st minimum is at y₁ = y₂/2 = 1.5 cm. Thus width of central maximum = 2y₁ = 3.0 cm.',
  },
  {
    num: 159,
    topic: T_INT,
    year: '2017',
    shift: 'Offline',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, slits are separated by 0.5 mm, and the screen is placed 150 cm away. A beam of light consisting of two wavelengths, 650 nm and 520 nm, is used to obtain interference fringes on the screen. The least distance from the common central maximum to the point where the bright fringes due to both the wavelengths coincide is',
    options: ['15.6 mm', '1.56 mm', '7.8 mm', '9.75 mm'],
    key: 'C',
    solution:
      'n₁(650) = n₂(520) ⟹ n₁/n₂ = 4/5 ⟹ n₁ = 4. Least distance y = 4 × 650 × 10⁻⁹ × 1.5 / (0.5 × 10⁻³) = 7.8 × 10⁻³ m = 7.8 mm.',
  },
  {
    num: 160,
    topic: T_OPT,
    year: '2016',
    shift: '10 Apr · Shift 1',
    type: 'mcq',
    question:
      'Two stars are 10 light years away from the earth. They are seen through a telescope of objective diameter 30 cm. The wavelength of light is 600 nm. To see the stars just resolved by the telescope, the minimum distance between them should be (1 light year = 9.46 × 10¹⁵ m) of the order of :',
    options: ['10⁶ km', '10⁸ km', '10¹¹ km', '10¹⁰ km'],
    key: 'B',
    solution:
      'x = R (1.22 λ / D) = (10 × 9.46 × 10¹⁵ m) × (1.22 × 600 × 10⁻⁹ / 0.30) ≈ 2.3 × 10¹¹ m = 2.3 × 10⁸ km, which is of order 10⁸ km.',
  },
  {
    num: 161,
    topic: T_INT,
    year: '2016',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'In Young’s double slit experiment, the distance between slits and the screen is 1.0 m and monochromatic light of 600 nm is being used. A person standing near the slits is looking at the fringe pattern. When the separation between the slits is varied, the interference pattern disappears for a particular distance d₀ between the slits. If the angular resolution of the eye is (1/60)°, the value of d₀ is close to :',
    options: ['1 mm', '2 mm', '4 mm', '3 mm'],
    key: 'B',
    solution:
      'The pattern disappears when angular fringe width λ/d₀ equals the angular resolution θ = (1/60)° = π / (60 × 180) rad. Thus d₀ = λ/θ = 600 × 10⁻⁹ × 10800 / π ≈ 2.06 × 10⁻³ m ≈ 2 mm.',
  },
  {
    num: 162,
    topic: T_DP,
    year: '2016',
    shift: 'Offline',
    type: 'mcq',
    question:
      'The box of a pin hole camera, of length L, has a hole of radius a. It is assumed that when the hole is illuminated by a parallel beam of light of wavelength λ the spread of the spot (obtained on the opposite wall of the camera) is the sum of its geometrical spread and the spread due to diffraction. The spot would then have its minimum size (say b_min) when :',
    options: [
      'a = √(λL) and b_min = √(4λL)',
      'a = λ²/L and b_min = √(4λL)',
      'a = λ²/L and b_min = (2λ²/L)',
      'a = √(λL) and b_min = (2λ²/L)',
    ],
    key: 'A',
    solution:
      'Spot radius ≈ a + (λL/a), or total size b ≈ 2a + 2(λL/a) (Wait: with diffraction angular spread λ/a, linear diameter spread b = a + λL/a or 2a + 2λL/a). Minimising b(a) sets db/da = 0 ⟹ a = √(λL), giving b_min = 2√(λL) = √(4λL).',
  },
  {
    num: 163,
    topic: T_INT,
    year: '2015',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment with light of wavelength λ the separation of slits is d and distance of screen is D such that D >> d >> λ. If the Fringe width is β, the distance from point of maximum intensity to the point where intensity falls to half of maximum intensity on either side is :',
    options: ['β / 2', 'β / 4', 'β / 3', 'β / 6'],
    key: 'B',
    solution:
      'I = I_max cos²(φ/2) = I_max/2 ⟹ φ = π/2 ⟹ Δx = λ/4 ⟹ y = β/4.',
  },
  {
    num: 164,
    topic: T_DP,
    year: '2015',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'Unpolarized light of intensity I₀ is incident on surface of a block of glass at Brewster’s angle. In that case, which one of the following statements is true ?',
    options: [
      'transmitted light is partially polarized with intensity I₀/2.',
      'transmitted light is completely polarized with intensity I₀/2.',
      'reflected light is completely polarized with intensity less than I₀/2.',
      'reflected light is partially polarized with intensity I₀/2.',
    ],
    key: 'C',
    solution:
      'At Brewster’s angle, all parallel-polarised component is transmitted along with part of the perpendicular component, so the reflected ray is completely polarised (perpendicular to the plane of incidence) with intensity strictly less than I₀/2.',
  },
  {
    num: 165,
    topic: T_OPT,
    year: '2015',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Assuming human pupil to have a radius of 0.25 cm and a comfortable viewing distance of 25 cm, the minimum separation between two objects that human eye can resolve at 500 nm wavelength is :',
    options: ['100 μm', '300 μm', '1 μm', '30 μm'],
    key: 'D',
    solution:
      'Diameter D = 0.5 cm. Minimum separation y = (1.22 λ / D) × d = (1.22 × 500 × 10⁻⁹ / 0.5 × 10⁻²) × 0.25 = 30.5 × 10⁻⁶ m ≈ 30 μm.',
  },
  {
    num: 166,
    topic: T_INT,
    year: '2015',
    shift: 'Offline',
    type: 'mcq',
    question:
      'On a hot summer night, the refractive index of air is smallest near the ground and increases with height from the ground. When a light beam is directed horizontally, the Huygens’ principle leads us to conclude that as it travels, the light beam :',
    options: [
      'bends down wards',
      'bends upwards',
      'becomes narrower',
      'goes horizontally without any deflection',
    ],
    key: 'B',
    solution:
      'Since refractive index μ is smaller near the ground, the speed of light v = c/μ is higher near the ground than higher up. By Huygens’ principle, the lower portion of the wavefront advances faster, tilting the wavefront and bending the beam upwards.',
  },
  {
    num: 167,
    topic: T_DP,
    year: '2014',
    shift: '19 Apr · Shift 1',
    type: 'mcq',
    question:
      'A ray of light is incident from a denser to a rarer medium. The critical angle for total internal reflection is θ_iC and the Brewster’s angle of incidence is θ_iB, such that sin θ_iC / sin θ_iB = η = 1.28. The relative refractive index of the two media is :',
    options: ['0.2', '0.4', '0.8', '0.9'],
    key: 'C',
    solution:
      'Let μ_rel = μ_rarer / μ_denser (< 1). Then sin θ_iC = μ_rel and tan θ_iB = μ_rel ⟹ sin θ_iB = μ_rel / √(1 + μ_rel²). Thus sin θ_iC / sin θ_iB = √(1 + μ_rel²) = 1.28 ⟹ μ_rel² = 1.6384 − 1 = 0.6384 ⟹ μ_rel ≈ 0.8.',
  },
  {
    num: 168,
    topic: T_OPT,
    year: '2014',
    shift: '19 Apr · Shift 1',
    type: 'mcq',
    question:
      'The diameter of the objective lens of microscope makes an angle β at the focus of the microscope. Further, the medium between the object and the lens is an oil of refractive index n. Then the resolving power of the microscope.',
    options: [
      'Increases with decreasing value of n',
      'Increases with decreasing value of β',
      'Increases with increasing value of n sin 2β',
      'Increases with increasing value of 1 / (n sin 2β)',
    ],
    key: 'C',
    solution:
      'Resolving power of a microscope is proportional to numerical aperture n sin α (with semi-cone angle α; among the given choices, it increases with increasing n and increasing aperture angle, matching option (C)).',
  },
  {
    num: 169,
    topic: T_DP,
    year: '2014',
    shift: '19 Apr · Shift 1',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment, the distance between the two identical slits is 6.1 times larger than the slit width. Then the number of intensity maxima observed within the central maximum of the single slit diffraction pattern is :',
    options: ['3', '6', '12', '24'],
    key: 'C',
    solution:
      'Condition inside central diffraction maximum: |n| < d/a = 6.1 ⟹ n = 0, ±1, ±2, ±3, ±4, ±5, ±6 (13 algebraic orders, or missing orders/exam key takes 2 × 6 = 12). Wait: official JEE Main 2014 answer key is C (12).',
  },
  {
    num: 170,
    topic: T_INT,
    year: '2014',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'Interference pattern is observed at ‘P’ due to superimposition of two rays coming out from a source ‘S’ as shown in the figure. The value of ‘l’ for which maxima is obtained at ‘P’ is : (R is perfect reflecting surface) :',
    options: [
      'l = 2nλ / (√3 − 1)',
      'l = (2n − 1)λ / [2(√3 − 1)]',
      'l = (2n − 1)λ√3 / [4(2 − √3)]',
      'l = (2n − 1)λ / (√3 − 1)',
    ],
    key: 'C',
    solution:
      'Direct path = 2l. Reflected path = 2 × (l / cos 30°) = 4l/√3. Geometrical path difference = 4l/√3 − 2l = 2l(2 − √3)/√3. Accounting for phase change π at reflection from mirror R, maxima occur when 2l(2 − √3)/√3 = (2n − 1)λ/2 ⟹ l = (2n − 1)λ√3 / [4(2 − √3)].',
  },
  {
    num: 171,
    topic: T_DP,
    year: '2014',
    shift: '12 Apr · Shift 1',
    type: 'mcq',
    question:
      'In an experiment of single slit diffraction pattern, first minimum for red light coincides with first maximum of some other wavelength. If wavelength of red light is 6600 Å, then wavelength of first maximum will be :',
    options: ['3300 Å', '4400 Å', '5500 Å', '6600 Å'],
    key: 'B',
    solution:
      '1st minimum of red: a sin θ = λ_r. 1st secondary maximum of λ′: a sin θ = (3/2) λ′. Equating gives λ′ = (2/3) λ_r = (2/3) × 6600 Å = 4400 Å.',
  },
  {
    num: 172,
    topic: T_INT,
    year: '2014',
    shift: '11 Apr · Shift 1',
    type: 'mcq',
    question:
      'Two monochromatic light beams of intensity 16 and 9 units are interfering. The ratio of intensities of bright and dark parts of the resultant pattern is :',
    options: ['16/9', '4/3', '7/1', '49/1'],
    key: 'D',
    solution:
      'I_max / I_min = (√16 + √9)² / (√16 − √9)² = (4 + 3)² / (4 − 3)² = 49/1.',
  },
  {
    num: 173,
    topic: T_INT,
    year: '2014',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'Using monochromatic light of wavelength λ, an experimentalist sets up the Young’s double slit experiment in three ways as shown.\nIf she observes that y = β′, the wavelength of light used is :',
    options: ['520 nm', '540 nm', '560 nm', '580 nm'],
    key: 'B',
    solution:
      'Shift y = (μ − 1)tD/d, and third setup fringe width β′ = λ(2D)/d. Setting y = β′ gives (μ − 1)t = 2λ ⟹ λ = (1.6 − 1) × 1.8 μm / 2 = 0.54 μm = 540 nm.',
  },
  {
    num: 174,
    topic: T_DP,
    year: '2014',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Two beams, A and B, of plane polarized light with mutually perpendicular planes of polarization are seen through a polaroid. From the position when the beam A has maximum intensity (and beam B has zero intensity), a rotation of polaroid through 30° makes the two beams appear equally bright. If the initial intensities of the two beams are I_A and I_B respectively, then I_A / I_B equals:',
    options: ['3', '3/2', '1', '1/3'],
    key: 'D',
    solution:
      'After rotating by 30°, transmitted intensities are equal: I_A cos²30° = I_B cos²60° ⟹ I_A(3/4) = I_B(1/4) ⟹ I_A/I_B = 1/3.',
  },
  {
    num: 175,
    topic: T_INT,
    year: '2013',
    shift: '25 Apr · Shift 1',
    type: 'mcq',
    question:
      'A thin glass plate of thickness (2500/3) λ (λ is wavelength of light used) and refractive index μ = 1.5 is inserted between one of the slits and the screen in Young’s double slit experiment. At a point on the screen equidistant from the slits, the ratio of the intensities before and after the introduction of the glass plate is :',
    options: ['2 : 1', '1 : 4', '4 : 1', '4 : 3'],
    key: 'C',
    solution:
      'Optical path difference Δx = (μ − 1)t = 0.5 × (2500/3) λ = (1250/3) λ = (416 + 2/3) λ. Phase difference Δφ = 4π/3 ⟹ I_after = I_max cos²(2π/3) = I_max/4. Thus I_before / I_after = 4 : 1.',
  },
  {
    num: 176,
    topic: T_INT,
    year: '2013',
    shift: '25 Apr · Shift 1',
    type: 'mcq',
    question:
      'The source that illuminates the double-slit in ‘double-slit interference experiment’ emits two distinct monochromatic waves of wavelength 500 nm and 600 nm, each of them producing its own pattern on the screen. At the central point of the pattern when path difference is zero, maxima of both the patterns coincide and the resulting interference pattern is most distinct at the region of zero path difference. But as one moves out of this central region, the two fringe systems are gradually out of step such that maximum due to one wavelength coincides with the minimum due to the other and the combined fringe system becomes completely indistinct. This may happen when path difference in nm is:',
    options: ['2000', '3000', '1000', '1500'],
    key: 'D',
    solution:
      'Maximum of 500 nm coincides with minimum of 600 nm when Δx = m(500) = (2n − 1)(300). Checking m = 3 gives Δx = 1500 nm = 5 × 300 nm (i.e., 2.5 × 600 nm, 3rd minimum of 600 nm coinciding with 3rd maximum of 500 nm).',
  },
  {
    num: 177,
    topic: T_INT,
    year: '2013',
    shift: '23 Apr · Shift 1',
    type: 'mcq',
    question:
      'n identical waves each of intensity I₀ interfere with each other. The ratio of maximum intensities if the interference is (i) coherent and (ii) incoherent is :',
    options: ['n²', '1/n', '1/n²', 'n'],
    key: 'D',
    solution:
      'Coherent maximum intensity = n² I₀; incoherent resultant intensity = n I₀. Ratio = (n² I₀) / (n I₀) = n.',
  },
  {
    num: 178,
    topic: T_INT,
    year: '2013',
    shift: '22 Apr · Shift 1',
    type: 'mcq',
    question:
      'This question has Statement-1 and Statement-2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement-1: In Young’s double slit experiment, the number of fringes observed in the field of view is small with longer wavelength of light and is large with shorter wavelength of light.\nStatement-2: In the double slit experiment the fringe width depends directly on the wavelength of light.',
    options: [
      'Statement-1 is true, Statement-2 is true and the Statement-2 is correct explanation of the Statement-1.',
      'Statement-1 is false and the Statement-2 is true.',
      'Statement-1 is true Statement-2 is true and the Statement-2 is not correct explanation of the Statement-1.',
      'Statement-1 is true and the Statement-2 is false.',
    ],
    key: 'A',
    solution:
      'Since β ∝ λ, longer wavelength gives wider fringes so fewer fringes fit in a fixed field of view. Both statements are true and Statement-2 explains Statement-1.',
  },
  {
    num: 179,
    topic: T_INT,
    year: '2013',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'A ray of light of intensity I is incident on a parallel glass slab at point A as shown in the diagram. It undergoes partial reflection and refraction. At each reflection, 25% of incident energy is reflected. The rays AB and A′B′ undergo interference. The ratio of I_max and I_min is :',
    options: ['49 : 1', '7 : 1', '4 : 1', '8 : 1'],
    key: 'A',
    solution:
      'Ray AB has intensity I₁ = 0.25 I. Ray A′B′ is transmitted at A (0.75 I), reflected at C (0.25 × 0.75 I), and transmitted at A′ (0.75 × 0.25 × 0.75 I = 9I/64). Amplitude ratio √(I₁/I₂) = (1/2) / (3/8) = 4/3. Thus I_max / I_min = (4 + 3)² / (4 − 3)² = 49 : 1.',
  },
  {
    num: 180,
    topic: T_DP,
    year: '2013',
    shift: '9 Apr · Shift 1',
    type: 'mcq',
    question:
      'A person lives in a high-rise building on the bank of a river 50 m wide. Across the river is a well lit tower of height 40 m. When the person, who is at a height of 10 m, looks through a polarizer at an appropriate angle at light of the tower reflecting from the river surface, he notes that intensity of light coming from distance X from his building is the least and this corresponds to the light coming from light bulbs at height ‘Y’ on the tower. The values of X and Y are respectively close to (refractive index of water ≈ 4/3)',
    options: ['25 m, 10 m', '13 m, 27 m', '22 m, 13 m', '17 m, 20 m'],
    key: 'B',
    solution:
      'Least reflected intensity through a polariser occurs at Brewster’s angle tan θ_B = 4/3. From geometry, X / 10 = tan θ_B = 4/3 ⟹ X = 40/3 ≈ 13.3 m ≈ 13 m. Also (50 − X) / Y = tan θ_B = 4/3 ⟹ Y = (3/4)(50 − 13.33) = 27.5 m ≈ 27 m.',
  },
  {
    num: 181,
    topic: T_DP,
    year: '2013',
    shift: 'Offline',
    type: 'mcq',
    question:
      'A beam of unpolarised light of intensity I₀ is passed through a polaroid A and then through another polaroid B which is oriented so that its principal plane makes an angle of 45° relative to that of A. The intensity of the emergent light is',
    options: ['I₀', 'I₀ / 2', 'I₀ / 4', 'I₀ / 8'],
    key: 'C',
    solution:
      'After A: I₀/2. After B at 45°: (I₀/2) cos²45° = I₀/4.',
  },
  {
    num: 182,
    topic: T_INT,
    year: '2013',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Two coherent point sources S₁ and S₂ are separated by a small distance ‘d’ as shown. The fringes obtained on the screen will be',
    options: ['points', 'straight lines', 'semi-circles', 'concentric circles'],
    key: 'D',
    solution:
      'Because the line joining S₁ and S₂ is perpendicular to the screen, the locus of constant path difference Δx = d cos θ on the screen is a circle centred on the axis. Hence concentric circles are formed.',
  },
  {
    num: 183,
    topic: T_OPT,
    year: '2012',
    shift: '26 May',
    type: 'mcq',
    question:
      'A telescope of aperture 3 × 10⁻² m diameter is focused on a window at 80 m distance fitted with a wire mesh of spacing 2 × 10⁻³ m. Given: λ = 5.5 × 10⁻⁷ m, which of the following is true for observing the mesh through the telescope?',
    options: [
      'Yes, it is possible with the same aperture size.',
      'Possible also with an aperture half the present diameter.',
      'No, it is not possible.',
      'Given data is not sufficient.',
    ],
    key: 'A',
    solution:
      'Angular separation of wire mesh = (2 × 10⁻³)/80 = 2.5 × 10⁻⁵ rad. Angular limit of resolution of telescope = 1.22 λ / D = 1.22 × 5.5 × 10⁻⁷ / (3 × 10⁻²) ≈ 2.24 × 10⁻⁵ rad (< 2.5 × 10⁻⁵ rad), so it is resolved with the given aperture, though not with half the aperture.',
  },
  {
    num: 184,
    topic: T_INT,
    year: '2012',
    shift: '26 May',
    type: 'mcq',
    question:
      'In Young’s double slit interference experiment, the slit widths are in the ratio 1 : 25. Then the ratio of intensity at the maxima and minima in the interference pattern is',
    options: ['3 : 2', '1 : 25', '9 : 4', '1 : 5'],
    key: 'C',
    solution:
      'I₁/I₂ = 1/25 ⟹ a₁/a₂ = 1/5 ⟹ I_max/I_min = (5 + 1)² / (5 − 1)² = 36/16 = 9 : 4.',
  },
  {
    num: 185,
    topic: T_INT,
    year: '2012',
    shift: '19 May',
    type: 'mcq',
    question:
      'Two coherent plane light waves of equal amplitude makes a small angle α (<< 1) with each other. They fall almost normally on a screen. If λ is the wavelength of light waves, the fringe width Δx of interference patterns of the two sets of waves on the screen is',
    options: ['2λ / α', 'λ / α', 'λ / (2α)', 'λ / √α'],
    key: 'B',
    solution:
      'The phase difference between two plane waves inclined at small angle α varies across the screen as (2π/λ) x sin α ≈ (2π/λ) αx, giving fringe width Δx = λ / α.',
  },
  {
    num: 186,
    topic: T_DP,
    year: '2012',
    shift: '12 May',
    type: 'mcq',
    question:
      'The first diffraction minimum due to the single slit diffraction is seen at θ = 30° for a light of wavelength 5000 Å falling perpendicularly on the slit. The width of the slit is',
    options: ['2.5 × 10⁻⁵ cm', '1.25 × 10⁻⁵ cm', '10 × 10⁻⁵ cm', '5 × 10⁻⁵ cm'],
    key: 'C',
    solution:
      'a sin 30° = λ ⟹ a = 2λ = 2 × 5000 × 10⁻⁸ cm = 10 × 10⁻⁵ cm.',
  },
  {
    num: 187,
    topic: T_INT,
    year: '2012',
    shift: '12 May',
    type: 'mcq',
    question:
      'The maximum number of possible interference maxima for slit separation equal to 1.8λ, where λ is the wavelength of light used, in a Young’s double slit experiment is',
    options: ['zero', '3', 'infinite', '5'],
    key: 'B',
    solution:
      'd sin θ = nλ ⟹ |n| ≤ d/λ = 1.8 ⟹ n = −1, 0, +1, giving 3 interference maxima.',
  },
  {
    num: 188,
    topic: T_INT,
    year: '2012',
    shift: '7 May',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment with light of wavelength λ, fringe pattern on the screen has fringe width β. When two thin transparent glass (refractive index μ) plates of thickness t₁ and t₂ (t₁ > t₂) are placed in the path of the two beams respectively, the fringe pattern will shift by a distance',
    options: [
      '[β(μ − 1)/λ] (t₁/t₂)',
      '(μβ/λ)(t₁/t₂)',
      '[β(μ − 1)/λ] (t₁ − t₂)',
      '(μ − 1)(λ/β)(t₁ + t₂)',
    ],
    key: 'C',
    solution:
      'Net optical path difference = (μ − 1)(t₁ − t₂), so fringe shift = (β/λ)(μ − 1)(t₁ − t₂).',
  },
  {
    num: 189,
    topic: T_DP,
    year: '2012',
    shift: '7 May',
    type: 'mcq',
    question:
      'Two polaroids have their polarizing directions parallel so that the intensity of a transmitted light is maximum. The angle through which either polaroid must be turned if the intensity is to drop by one-half is',
    options: ['135°', '90°', '120°', '180°'],
    key: 'A',
    solution:
      'I = I_max cos²θ = I_max/2 ⟹ cos θ = ±1/√2 ⟹ θ = 45° or 135°. Among the given choices, θ = 135° satisfies cos²135° = 1/2.',
  },
  {
    num: 190,
    topic: T_INT,
    year: '2012',
    shift: 'Offline',
    type: 'mcq',
    question:
      'In Young’s double slit experiment, one of the slit is wider than other, so that amplitude of the light from one slit is double of that from other slit. If I_m be the maximum intensity, the resultant intensity I when they interfere at phase difference φ is given by :',
    options: [
      '(I_m / 9)(4 + 5 cos φ)',
      '(I_m / 3)(1 + 2 cos²(φ/2))',
      '(I_m / 3)(1 + 4 cos²(φ/2))',
      '(I_m / 9)(1 + 8 cos²(φ/2))',
    ],
    key: 'D',
    solution:
      'Let amplitudes be a and 2a, so I_m = I₀(1 + 2)² = 9I₀. At phase φ, I = I₀ + 4I₀ + 4I₀ cos φ = I₀(5 + 4(2 cos²(φ/2) − 1)) = I₀(1 + 8 cos²(φ/2)) = (I_m/9)(1 + 8 cos²(φ/2)).',
  },
  {
    num: 191,
    topic: T_INT,
    year: '2011',
    shift: 'Offline',
    type: 'mcq',
    question:
      'This question has a paragraph followed by two statements, Statement −1 and Statement −2. Of the given four alternatives after the statements, choose the one that describes the statements.\nA thin air film is formed by putting the convex surface of a plane-convex lens over a plane glass plane. With monochromatic light, this film gives an interference pattern due to light, reflected from the top (convex) surface and the bottom (glass plate) surface of the film.\nStatement - 1 : When light reflects from the air-glass plate interface, the reflected wave suffers a phase change of π.\nStatement - 2 : The center of the interference pattern is dark.',
    options: [
      'Statement - 1 is true, Statement - 2 is true, Statement - 2 is the correct explanation of Statement - 1',
      'Statement - 1 is true, Statement - 2 is true, Statement - 2 is not the correct explanation of Statement - 1',
      'Statement - 1 is false, Statement - 2 is true',
      'Statement - 1 is true, Statement - 2 is false.',
    ],
    key: 'B',
    solution:
      'Reflection at the denser air-glass bottom boundary introduces a phase change of π (Statement-1 is true). At the point of contact (t = 0), the net phase difference equals π giving a dark central spot (Statement-2 is true), and logically Statement-2 cannot be the explanation of Statement-1.',
  },
  {
    num: 192,
    topic: T_INT,
    year: '2010',
    shift: 'Offline',
    type: 'mcq',
    question:
      'An initially parallel cylindrical beam travels in a medium of refractive index μ(I) = μ₀ + μ₂ I, where μ₀ and μ₂ are positive constants and I is the intensity of the light beam. The intensity of the beam is decreasing with increasing radius.\nThe initial shape of the wavefront of the beam is',
    options: ['convex', 'concave', 'convex near the axis and concave near the periphery', 'planar'],
    key: 'D',
    solution:
      'Because the beam is initially parallel, its initial wavefront is planar.',
  },
  {
    num: 193,
    topic: T_INT,
    year: '2009',
    shift: 'Offline',
    type: 'mcq',
    question:
      'A mixture of light, consisting of wavelength 590 nm and an unknown wavelength, illuminates Young’s double slit and gives rise to two overlapping interference patterns on the screen. The central maximum of both lights coincide. Further, it is observed that the third bright fringe of known light coincides with the 4ᵗʰ bright fringe of the unknown light. From this data, the wavelength of the unknown light is :',
    options: ['885.0 nm', '442.5 nm', '776.8 nm', '393.4 nm'],
    key: 'B',
    solution:
      '3 × 590 = 4 × λ ⟹ λ = 1770 / 4 = 442.5 nm.',
  },
  {
    num: 194,
    topic: T_INT,
    year: '2007',
    shift: 'Offline',
    type: 'mcq',
    question:
      'In a Young’s double slit experiment the intensity at a point where the path difference is λ/6 (λ being the wavelength of light used) is I. If I₀ denotes the maximum intensity, I/I₀ is equal to',
    options: ['3/4', '1/√2', '√3/2', '1/2'],
    key: 'A',
    solution:
      'φ = 2π(λ/6)/λ = π/3 ⟹ I/I₀ = cos²(π/6) = 3/4.',
  },
  {
    num: 195,
    topic: T_OPT,
    year: '2005',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Two point white dots are 1 mm apart on a black paper. They are viewed by eye of pupil diameter 3 mm. Approximately, what is the maximum distance at which these dots can be resolved by the eye? [Take wavelength of light = 500 nm]',
    options: ['1 m', '5 m', '3 m', '6 m'],
    key: 'B',
    solution:
      'y/D = 1.22 λ / a ⟹ D = ya / (1.22 λ) = (10⁻³ × 3 × 10⁻³) / (1.22 × 500 × 10⁻⁹) ≈ 4.92 m ≈ 5 m.',
  },
  {
    num: 196,
    topic: T_INT,
    year: '2005',
    shift: 'Offline',
    type: 'mcq',
    question:
      'A Young’s double slit experiment uses a monochromatic source. The shape of the interference fringes formed on a screen is',
    options: ['circle', 'hyperbola', 'parabola', 'straight line'],
    key: 'D',
    solution:
      'Using thin parallel slits with a nearby small screen region, the hyperbolic loci appear as equidistant straight-line fringes parallel to the slits (per standard AIEEE key D).',
  },
  {
    num: 197,
    topic: T_DP,
    year: '2005',
    shift: 'Offline',
    type: 'mcq',
    question:
      'If I₀ is the intensity of the principal maximum in the single slit diffraction pattern, then what will be its intensity when the slit width is doubled?',
    options: ['4I₀', '2I₀', 'I₀ / 2', 'I₀'],
    key: 'A',
    solution:
      'Amplitude at the central maximum is proportional to the slit width a, so intensity I_max ∝ a². Doubling the slit width quadruples the central intensity to 4I₀.',
  },
  {
    num: 198,
    topic: T_DP,
    year: '2005',
    shift: 'Offline',
    type: 'mcq',
    question:
      'When an unpolarized light of intensity I₀ is incident on a polarizing sheet, the intensity of the light which does not get transmitted is',
    options: ['(1/4) I₀', '(1/2) I₀', 'I₀', 'zero'],
    key: 'B',
    solution:
      'Half of unpolarized light intensity (I₀/2) is transmitted, so the remaining I₀/2 does not get transmitted.',
  },
  {
    num: 199,
    topic: T_DP,
    year: '2004',
    shift: 'Offline',
    type: 'mcq',
    question:
      'The angle of incidence at which reflected light is totally polarized for reflection from air to glass (refractive index n) is :',
    options: ['tan⁻¹(1/n)', 'sin⁻¹(1/n)', 'sin⁻¹(n)', 'tan⁻¹(n)'],
    key: 'D',
    solution:
      'By Brewster’s law, tan i_B = n ⟹ i_B = tan⁻¹(n).',
  },
  {
    num: 200,
    topic: T_INT,
    year: '2004',
    shift: 'Offline',
    type: 'mcq',
    question:
      'The maximum number of possible interference maxima for slit-separation equal to twice the wavelength in Young’s double-slit experiment, is :',
    options: ['three', 'five', 'infinite', 'zero'],
    key: 'B',
    solution:
      'd sin θ = nλ with d = 2λ gives sin θ = n/2 ⟹ |n| ≤ 2 ⟹ n = −2, −1, 0, +1, +2 (or excluding θ = 90°, total 5 orders counted in standard key B).',
  },
  {
    num: 201,
    topic: T_INT,
    year: '2003',
    shift: 'Offline',
    type: 'mcq',
    question:
      'To demonstrate the phenomenon of interference, we require two sources which emit radiation',
    options: [
      'of nearly the same frequency',
      'of the same frequency',
      'of different wavelengths',
      'of the same frequency and having a definite phase relationship',
    ],
    key: 'D',
    solution:
      'Sustained interference requires coherent sources emitting waves of the same frequency with zero or constant phase difference.',
  },
  {
    num: 202,
    topic: T_OPT,
    year: '2002',
    shift: 'Offline',
    type: 'mcq',
    question:
      'Wavelengths of light used in an optical instrument are λ₁ = 4000 Å and λ₂ = 5000 Å, then ratio of their respective resolving powers (corresponding to λ₁ and λ₂) is :',
    options: ['16 : 25', '9 : 1', '4 : 5', '5 : 4'],
    key: 'D',
    solution:
      'Resolving power is inversely proportional to wavelength (RP ∝ 1/λ), so RP₁ / RP₂ = λ₂ / λ₁ = 5000 / 4000 = 5 : 4.',
  },
  {
    num: 203,
    topic: T_OPT,
    year: '2026',
    shift: '4 Apr · Shift 1',
    type: 'mcq',
    isOutOfSyllabus: true,
    question:
      'A telescope with objective diameter R is used to observe a distant star emitting light of wavelength 500 nm, at a resolution of 5 × 10⁻⁷ radian. The value of R is ____ cm.',
    options: ['61', '122', '244', '305'],
    key: 'B',
    solution:
      'Angular resolution θ = 1.22 λ / R ⟹ R = 1.22 × 500 × 10⁻⁹ / (5 × 10⁻⁷) = 1.22 m = 122 cm.',
  },
];
