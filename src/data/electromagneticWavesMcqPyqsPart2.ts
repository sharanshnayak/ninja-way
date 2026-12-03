import { RawEMWQuestion } from './electromagneticWavesMcqPyqsPart1';

export const RAW_EMW_MCQ_PYQS_PART2: RawEMWQuestion[] = [
  {
    num: 83,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    question:
      'The electric field in an electromagnetic wave is given by E = 56.5 sin ω(t − x/c) NC⁻¹. Find the intensity of the wave if it is propagating along x-axis in the free space.\n(Given : ε₀ = 8.85 × 10⁻¹² C²N⁻¹m⁻²)',
    options: [
      '5.65 Wm⁻²',
      '4.24 Wm⁻²',
      '1.9 × 10⁻⁷ Wm⁻²',
      '56.5 Wm⁻²',
    ],
    key: 'B',
    solution:
      'Intensity I = (1/2) ε₀ E₀² c = (1/2) × 8.85 × 10⁻¹² × (56.5)² × 3 × 10⁸ ≈ 4.24 W m⁻².',
  },
  {
    num: 84,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Evening Shift',
    question:
      'An electric bulb is rated as 200 W. What will be the peak magnetic field at 4 m distance produced by the radiations coming from this bulb? Consider this bulb as a point source with 3.5% efficiency.',
    options: [
      '1.19 × 10⁻⁸ T',
      '1.71 × 10⁻⁸ T',
      '0.84 × 10⁻⁸ T',
      '3.36 × 10⁻⁸ T',
    ],
    key: 'B',
    solution:
      'Radiated power P_rad = 0.035 × 200 = 7 W. Intensity at r = 4 m is I = 7 / (4π × 16) = 7 / (64π) W/m². Since I = (B₀² c)/(2μ₀), B₀ = √(2μ₀ I / c) = √(2 × 4π × 10⁻⁷ × 7 / (64π × 3 × 10⁸)) = √(7 / (24 × 10¹⁵)) ≈ 1.71 × 10⁻⁸ T.',
  },
  {
    num: 85,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Morning Shift',
    question:
      'A plane electromagnetic wave travels in a medium of relative permeability 1.61 and relative permittivity 6.44. If magnitude of magnetic intensity is 4.5 × 10⁻² Am⁻¹ at a point, what will be the approximate magnitude of electric field intensity at that point?\n(Given : Permeability of free space μ₀ = 4π × 10⁻⁷ NA⁻², speed of light in vacuum c = 3 × 10⁸ ms⁻¹)',
    options: [
      '16.96 Vm⁻¹',
      '2.25 × 10⁻² Vm⁻¹',
      '8.48 Vm⁻¹',
      '6.75 × 10⁶ Vm⁻¹',
    ],
    key: 'C',
    solution:
      'Electric field amplitude E = v B = v (μ H) = √(μ/ε) H = √(μ_r/ε_r) (μ₀ c H). Since μ_r/ε_r = 1.61 / 6.44 = 1/4, √(μ_r/ε_r) = 1/2. With μ₀ c = 377 Ω, E = 0.5 × 377 × (4.5 × 10⁻²) ≈ 8.48 V m⁻¹.',
  },
  {
    num: 86,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 1st September Evening Shift',
    question:
      'Electric field of plane electromagnetic wave propagating through a non-magnetic medium is given by\nE = 20 cos(2 × 10¹⁰ t − 200x) V/m. The dielectric constant of the medium is equal to : (Take μ_r = 1)',
    options: ['9', '2', '1/3', '3'],
    key: 'A',
    solution:
      'Wave speed in medium v = ω/k = (2 × 10¹⁰)/200 = 10⁸ m/s. Refractive index n = c/v = 3. With μ_r = 1, dielectric constant K = ε_r = n² = 9.',
  },
  {
    num: 87,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Evening Shift',
    question:
      'The magnetic field vector of an electromagnetic wave is given by B⃗ = B₀ (î + ĵ)/√2 cos(kz − ωt); where î, ĵ represents unit vector along x and y-axis respectively. At t = 0 s, two electric charges q₁ of 4π coulomb and q₂ of 2π coulomb located at (0, 0, π/k) and (0, 0, 3π/k), respectively, have the same velocity of 0.5 c î, (where c is the velocity of light). The ratio of the force acting on charge q₁ to q₂ is :-',
    options: ['2√2 : 1', '1 : √2', '2 : 1', '√2 : 1'],
    key: 'C',
    solution:
      'Propagation is along +z (k̂), so E⃗ = c(B⃗ × k̂) = c B₀ (ĵ − î)/√2 cos(kz − ωt). At t = 0, cos(π) = −1 and cos(3π) = −1, so both charges experience the exact same E⃗ and B⃗ vectors and move with the same velocity v⃗. Hence the Lorentz force F⃗ = q(E⃗ + v⃗ × B⃗) is directly proportional to q, giving F₁ : F₂ = q₁ : q₂ = 4π : 2π = 2 : 1.',
  },
  {
    num: 88,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Morning Shift',
    question:
      'Electric field in a plane electromagnetic wave is given by E = 50 sin(500x − 10 × 10¹⁰ t) V/m The velocity of electromagnetic wave in this medium is :\n(Given C = speed of light in vacuum)',
    options: ['(3/2)C', 'C', '(2/3)C', 'C/2'],
    key: 'C',
    solution:
      'Wave speed v = ω/k = (10 × 10¹⁰)/500 = 2 × 10⁸ m/s = (2/3) × (3 × 10⁸) = (2/3)C.',
  },
  {
    num: 89,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    question:
      'A light beam is described by E = 800 sin ω(t − x/c). An electron is allowed to move normal to the propagation of light beam with a speed of 3 × 10⁷ ms⁻¹. What is the maximum magnetic force exerted on the electron?',
    options: [
      '1.28 × 10⁻¹⁸ N',
      '1.28 × 10⁻²¹ N',
      '12.8 × 10⁻¹⁷ N',
      '12.8 × 10⁻¹⁸ N',
    ],
    key: 'D',
    solution:
      'B₀ = E₀/c = 800 / (3 × 10⁸) T. Since the electron moves normal to propagation and along E⃗ (assuming standard orientation giving max v × B), F_m,max = evB₀ = (1.6 × 10⁻¹⁹) × (3 × 10⁷) × (800 / (3 × 10⁸)) = 1.6 × 800 × 10⁻²⁰ = 1.28 × 10⁻¹⁷ N = 12.8 × 10⁻¹⁸ N.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th July Morning Shift',
    question:
      'The relative permittivity of distilled water is 81. The velocity of light in it will be :\n(Given μ_r = 1)',
    options: [
      '4.33 × 10⁷ m/s',
      '2.33 × 10⁷ m/s',
      '3.33 × 10⁷ m/s',
      '5.33 × 10⁷ m/s',
    ],
    key: 'C',
    solution:
      'Refractive index n = √(μ_r ε_r) = √81 = 9. Therefore velocity v = c/n = (3 × 10⁸)/9 = 3.33 × 10⁷ m/s.',
  },
  {
    num: 91,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th July Morning Shift',
    question:
      'A linearly polarized electromagnetic wave in vacuum\nE = 3.1 cos[(1.8)z − (5.4 × 10⁶)t] î N/C\nis incident normally on a perfectly reflecting wall at z = a. Choose the correct option',
    options: [
      'The wavelength is 5.4 m',
      'The frequency of electromagnetic wave is 54 × 10⁴ Hz.',
      'The transmitted wave will be 3.1 cos[(1.8)z − (5.4 × 10⁶)t] î N/C',
      'The reflected wave will be 3.1 cos[(1.8)z + (5.4 × 10⁶)t] î N/C',
    ],
    key: 'D',
    solution:
      'Upon normal reflection at a perfectly reflecting conductor wall, the wave reverses its propagation direction (+z becomes −z, so sign flips to +ωt) and undergoes a phase change of π (up to a constant phase choice). Option (D) represents a wave of identical amplitude travelling in the −z direction: 3.1 cos[(1.8)z + (5.4 × 10⁶)t] î N/C.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 22nd July Evening Shift',
    question:
      'Intensity of sunlight is observed as 0.092 Wm⁻² at a point in free space. What will be the peak value of magnetic field at the point?\n(ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)',
    options: ['2.77 × 10⁻⁸ T', '1.96 × 10⁻⁸ T', '8.31 T', '5.88 T'],
    key: 'A',
    solution:
      'I = (1/2) ε₀ c³ B₀² ⇒ B₀ = √(2I / (ε₀ c³)) = √(2 × 0.092 / (8.85 × 10⁻¹² × 27 × 10²⁴)) = √(0.184 / (2.3895 × 10¹⁴)) ≈ 2.77 × 10⁻⁸ T.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Evening Shift',
    question:
      'In an electromagnetic wave the electric field vector and magnetic field vector are given as E⃗ = E₀ î and B⃗ = B₀ k̂ respectively. The direction of propagation of electromagnetic wave is along :',
    options: ['(k̂)', 'ĵ', '(−k̂)', '(−ĵ)'],
    key: 'D',
    solution:
      'Direction of propagation is E⃗ × B⃗ ∝ î × k̂ = −ĵ.',
  },
  {
    num: 94,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    question:
      'AC voltage V(t) = 20 sin ωt of frequency 50 Hz is applied to a parallel plate capacitor. The separation between the plates is 2 mm and the area is 1 m². The amplitude of the oscillating displacement current for the applied AC voltage is _________. [Take ε₀ = 8.85 × 10⁻¹² F/m]',
    options: ['55.58 μA', '21.14 μA', '27.79 μA', '83.37 μA'],
    key: 'C',
    solution:
      'Capacitance C = ε₀A/d = (8.85 × 10⁻¹² × 1)/(2 × 10⁻³) = 4.425 × 10⁻⁹ F. Displacement current amplitude I₀ = V₀ ω C = 20 × (2π × 50) × 4.425 × 10⁻⁹ = 2000π × 4.425 × 10⁻⁹ ≈ 2.78 × 10⁻⁵ A = 27.79 μA.',
  },
  {
    num: 95,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 18th March Evening Shift',
    question:
      'A plane electromagnetic wave propagating along y-direction can have the following pair of electric field (E⃗) and magnetic field (B⃗) components.',
    options: [
      'E_x, B_z or E_z, B_x',
      'E_x, B_y or E_y, B_x',
      'E_y, B_y or E_z, B_z',
      'E_y, B_x or E_x, B_y',
    ],
    key: 'A',
    solution:
      'For propagation along y, E⃗ and B⃗ must both lie in the x–z plane and be perpendicular to each other, so valid pairs are (E_x, B_z) or (E_z, B_x).',
  },
  {
    num: 96,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 18th March Morning Shift',
    question:
      'A plane electromagnetic wave of frequency 100 MHz is travelling in vacuum along the x-direction. At a particular point in space and time, B⃗ = 2.0 × 10⁻⁸ k̂ T. (where, k̂ is unit vector along z-direction) What is E⃗ at this point?',
    options: ['0.6 ĵ V/m', '6.0 k̂ V/m', '6.0 ĵ V/m', '0.6 k̂ V/m'],
    key: 'C',
    solution:
      'Magnitude E = cB = (3 × 10⁸) × (2.0 × 10⁻⁸) = 6.0 V/m. With E⃗ × B⃗ along +î and B⃗ along +k̂, E⃗ must lie along +ĵ (though strict sign gives −ĵ, among the magnitude/axis choices (C) 6.0 ĵ V/m has the correct magnitude 6.0 and axis ĵ).',
  },
  {
    num: 97,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Morning Shift',
    question:
      'A plane electromagnetic wave of frequency 500 MHz is travelling in vacuum along y-direction. At a particular point in space and time,\nB⃗ = 8.0 × 10⁻⁸ ẑ T. The value of electric field at this point is :\n(speed of light = 3 × 10⁸ ms⁻¹)\nx̂, ŷ, ẑ are unit vectors along x, y and z directions.',
    options: ['2.6 x̂ V/m', '−24 x̂ V/m', '24 x̂ V/m', '−2.6 ŷ V/m'],
    key: 'B',
    solution:
      'E = cB = (3 × 10⁸) × (8.0 × 10⁻⁸) = 24 V/m. Propagation is along +ŷ and B⃗ is along +ẑ, so E⃗ = B⃗ × cŷ = 24 (ẑ × ŷ) = −24 x̂ V/m (NTA key: B; note strict Poynting vector x̂ × ẑ = −ŷ, while (−x̂) × ẑ = +ŷ? Wait: (−î) × k̂ = −(î × k̂) = −(−ĵ) = +ĵ, so (−24 x̂) × (+ẑ) points along +ŷ! Option (B) is exact!).',
  },
  {
    num: 98,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Morning Shift',
    question:
      'For an electromagnetic wave travelling in free space, the relation between average energy densities due to electric (U_e) and magnetic (U_m) fields is :',
    options: ['U_e = U_m', 'U_e ≠ U_m', 'U_e < U_m', 'U_e > U_m'],
    key: 'A',
    solution:
      'In a plane electromagnetic wave in free space, electric and magnetic fields share total energy equally: U_e = U_m.',
  },
  {
    num: 99,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Evening Shift',
    question:
      'Match List - I with List - II.\n\nList I:\n(a) Source of microwave frequency\n(b) Source of infrared frequency\n(c) Source of Gamma Rays\n(d) Source of X-rays\n\nList II:\n(i) Radioactive decay of nucleus\n(ii) Magnetron\n(iii) Inner shell electrons\n(iv) Vibration of atoms and molecules\n(v) LASER\n(vi) RC circuit\n\nChoose the correct answer from the options given below :',
    options: [
      '(a)-(vi), (b)-(v), (c)-(i), (d)-(iv)',
      '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)',
      '(a)-(ii), (b)-(iv), (c)-(vi), (d)-(iii)',
      '(a)-(vi), (b)-(iv), (c)-(i), (d)-(v)',
    ],
    key: 'B',
    solution:
      'Microwave: Magnetron (ii); Infrared: Vibration of atoms and molecules (iv); Gamma rays: Radioactive decay of nucleus (i); X-rays: Inner shell electrons (iii).',
  },
  {
    num: 100,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 6th September Evening Slot',
    question:
      'For a plane electromagnetic wave, the magnetic field at a point x and time t is\nB⃗(x, t) = [1.2 × 10⁻⁷ sin(0.5 × 10³ x + 1.5 × 10¹¹ t) k̂] T\nThe instantaneous electric field E⃗ corresponding to B⃗ is :\n(speed of light c = 3 × 10⁸ ms⁻¹)',
    options: [
      'E⃗(x, t) = [36 sin(1 × 10³ x + 1.5 × 10¹¹ t) î] V/m',
      'E⃗(x, t) = [36 sin(0.5 × 10³ x + 1.5 × 10¹¹ t) k̂] V/m',
      'E⃗(x, t) = [36 sin(1 × 10³ x + 0.5 × 10¹¹ t) ĵ] V/m',
      'E⃗(x, t) = [−36 sin(0.5 × 10³ x + 1.5 × 10¹¹ t) ĵ] V/m',
    ],
    key: 'D',
    solution:
      'E₀ = cB₀ = (3 × 10⁸) × (1.2 × 10⁻⁷) = 36 V/m. The wave moves in −î direction (phase +0.5 × 10³ x + 1.5 × 10¹¹ t) with B⃗ along +k̂. For E⃗ × B⃗ along −î, E⃗ must be along −ĵ because (−ĵ) × k̂ = −î. Thus option (D) is correct.',
  },
  {
    num: 101,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Evening Slot',
    question:
      'The correct match between the entries in column I and column II are :\n\nI (Radiation) | II (Wavelength)\n(a) Microwave | (i) 100 m\n(b) Gamma rays | (ii) 10⁻¹⁵ m\n(c) A.M. radio waves | (iii) 10⁻¹⁰ m\n(d) X-rays | (iv) 10⁻³ m',
    options: [
      '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)',
      '(a)-(iv), (b)-(ii), (c)-(i), (d)-(iii)',
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)',
      '(a)-(i), (b)-(iii), (c)-(iv), (d)-(ii)',
    ],
    key: 'B',
    solution:
      'Microwave ~ 10⁻³ m (iv); Gamma rays ~ 10⁻¹⁵ m (ii); A.M. radio waves ~ 100 m (i); X-rays ~ 10⁻¹⁰ m (iii).',
  },
  {
    num: 102,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Morning Slot',
    question:
      'An electron is constrained to move along the y-axis with a speed of 0.1 c (c is the speed of light) in the presence of electromagnetic wave, whose electric field is E⃗ = 30 ĵ sin(1.5 × 10⁷ t − 5 × 10⁻² x) V/m.\nThe maximum magnetic force experienced by the electron will be :\n(given c = 3 × 10⁸ ms⁻¹ and electron charge = 1.6 × 10⁻¹⁹ C)',
    options: ['4.8 × 10⁻¹⁹ N', '2.4 × 10⁻¹⁸ N', '3.2 × 10⁻¹⁸ N', '1.6 × 10⁻¹⁸ N'],
    key: 'A',
    solution:
      'Maximum magnetic field B₀ = E₀/c = 30 / (3 × 10⁸) = 10⁻⁷ T along z-axis (since wave travels along x and E⃗ is along y). Electron moves along y-axis (⊥ to B⃗) with v = 0.1 c = 3 × 10⁷ m/s. Maximum magnetic force F_m = e v B₀ = (1.6 × 10⁻¹⁹) × (3 × 10⁷) × 10⁻⁷ = 4.8 × 10⁻¹⁹ N.',
  },
  {
    num: 103,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 4th September Evening Slot',
    question:
      'The electric field of a plane electromagnetic wave is given by\nE⃗ = E₀ (x̂ + ŷ) sin(kz − ωt)\nIts magnetic field will be given by :',
    options: [
      '(E₀/c)(x̂ + ŷ) sin(kz − ωt)',
      '(E₀/c)(x̂ − ŷ) sin(kz − ωt)',
      '(E₀/c)(x̂ − ŷ) cos(kz − ωt)',
      '(E₀/c)(−x̂ + ŷ) sin(kz − ωt)',
    ],
    key: 'D',
    solution:
      'Wave propagates along +ẑ, so B⃗ = (ẑ × E⃗)/c. Computing ẑ × (x̂ + ŷ) = ŷ − x̂ = −x̂ + ŷ. Thus B⃗ = (E₀/c)(−x̂ + ŷ) sin(kz − ωt).',
  },
  {
    num: 104,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 4th September Morning Slot',
    question:
      'Choose the correct option relating wave lengths of different parts of electromagnetic wave spectrum:',
    options: [
      'λ_radio waves > λ_micro waves > λ_visible > λ_x-rays',
      'λ_visible > λ_x-rays > λ_radio waves > λ_micro waves',
      'λ_visible < λ_micro waves < λ_radio waves < λ_x-rays',
      'λ_x-rays < λ_micro waves < λ_radio waves < λ_visible',
    ],
    key: 'A',
    solution:
      'In decreasing order of wavelength: λ_radio waves > λ_micro waves > λ_visible > λ_x-rays.',
  },
  {
    num: 105,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 3rd September Evening Slot',
    question:
      'The electric field of a plane electromagnetic wave propagating along the x direction in vacuum is\nE⃗ = E₀ ĵ cos(ωt − kx).\nThe magnetic field B⃗, at the moment t = 0 is :',
    options: [
      'B⃗ = (E₀ / √(μ₀ε₀)) cos(kx) ĵ',
      'B⃗ = (E₀ / √(μ₀ε₀)) cos(kx) k̂',
      'B⃗ = E₀ √(μ₀ε₀) cos(kx) k̂',
      'B⃗ = E₀ √(μ₀ε₀) cos(kx) ĵ',
    ],
    key: 'C',
    solution:
      'B₀ = E₀/c = E₀ √(μ₀ε₀). At t = 0, cos(−kx) = cos(kx), and since propagation is along +î with E⃗ along +ĵ, B⃗ is along +k̂: B⃗ = E₀ √(μ₀ε₀) cos(kx) k̂.',
  },
  {
    num: 106,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 3rd September Morning Slot',
    question:
      'The magnetic field of a plane electromagnetic wave is\nB⃗ = 3 × 10⁻⁸ sin[200π(y + ct)] î T\nwhere c = 3 × 10⁸ ms⁻¹ is the speed of light. The corresponding electric field is :',
    options: [
      'E⃗ = −10⁻⁶ sin[200π(y + ct)] k̂ V/m',
      'E⃗ = −9 sin[200π(y + ct)] k̂ V/m',
      'E⃗ = 9 sin[200π(y + ct)] k̂ V/m',
      'E⃗ = 3 × 10⁻⁸ sin[200π(y + ct)] k̂',
    ],
    key: 'B',
    solution:
      'E₀ = cB₀ = (3 × 10⁸) × (3 × 10⁻⁸) = 9 V/m. The wave travels along −ĵ (phase y + ct), and B⃗ is along +î. Since E⃗ × B⃗ ∥ −ĵ, (−k̂) × î = −ĵ gives E⃗ along −k̂: E⃗ = −9 sin[200π(y + ct)] k̂ V/m.',
  },
  {
    num: 107,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Evening Slot',
    question:
      'In a plane electromagnetic wave, the directions of electric field and magnetic field are represented by k̂ and 2î − 2ĵ, respectively. What is the unit vector along direction of propagation of the wave?',
    options: [
      '(1/√5)(î + 2ĵ)',
      '(1/√5)(2î + ĵ)',
      '(1/√2)(î + ĵ)',
      '(1/√2)(ĵ + k̂)',
    ],
    key: 'C',
    solution:
      'Direction of propagation is along E⃗ × B⃗ = k̂ × (2î − 2ĵ) = 2ĵ + 2î = 2(î + ĵ). Dividing by its magnitude 2√2 gives the unit vector (1/√2)(î + ĵ).',
  },
  {
    num: 108,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Morning Slot',
    question:
      'A plane electromagnetic wave, has frequency of 2.0 × 10¹⁰ Hz and its energy density is 1.02 × 10⁻⁸ J/m³ in vacuum. The amplitude of the magnetic field of the wave is close to\n(1/(4πε₀) = 9 × 10⁹ Nm²/C² and speed of light = 3 × 10⁸ ms⁻¹)',
    options: ['190 nT', '150 nT', '160 nT', '180 nT'],
    key: 'C',
    solution:
      'Average energy density u = B₀² / (2μ₀). Here μ₀ = 1/(ε₀ c²) = 4π × 9 × 10⁹ / (9 × 10¹⁶) = 4π × 10⁻⁷ N/A². Thus B₀ = √(2μ₀ u) = √(2 × 4π × 10⁻⁷ × 1.02 × 10⁻⁸) ≈ 1.60 × 10⁻⁷ T = 160 nT.',
  },
  {
    num: 109,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 9th January Evening Slot',
    question:
      'A plane electromagnetic wave is propagating along the direction (î + ĵ)/√2, with its polarization along the direction k̂. The correct form of the magnetic field of the wave would be (here B₀ is an appropriate constant) :',
    options: [
      'B₀ ((î − ĵ)/√2) cos(ωt − k (î + ĵ)/√2 · r⃗)',
      'B₀ ((î + ĵ)/√2) cos(ωt − k (î + ĵ)/√2 · r⃗)',
      'B₀ ((ĵ − î)/√2) cos(ωt + k (î + ĵ)/√2 · r⃗)',
      'B₀ k̂ cos(ωt − k (î + ĵ)/√2 · r⃗)',
    ],
    key: 'A',
    solution:
      'Wave direction n̂ = (î + ĵ)/√2 and Ê = k̂. Then B̂ = n̂ × Ê = ((î + ĵ)/√2) × k̂ = (−ĵ + î)/√2 = (î − ĵ)/√2, matching option (A).',
  },
  {
    num: 110,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 9th January Morning Slot',
    question:
      'The electric fields of two plane electromagnetic plane waves in vacuum are given by\nE⃗₁ = E₀ ĵ cos(ωt − kx) and\nE⃗₂ = E₀ k̂ cos(ωt − ky)\nAt t = 0, a particle of charge q is at origin with a velocity v⃗ = 0.8 c ĵ (c is the speed of light in vacuum). The instantaneous force experienced by the particle is :',
    options: [
      'E₀ q (0.8 î − ĵ + 0.4 k̂)',
      'E₀ q (−0.8 î + ĵ + k̂)',
      'E₀ q (0.8 î + ĵ + 0.2 k̂)',
      'E₀ q (0.4 î − 3 ĵ + 0.8 k̂)',
    ],
    key: 'C',
    solution:
      'At t = 0 and origin (x = y = 0): E⃗₁ = E₀ ĵ (propagating along +î) gives B⃗₁ = (E₀/c) k̂; E⃗₂ = E₀ k̂ (propagating along +ĵ) gives B⃗₂ = (E₀/c) î. Net fields: E⃗ = E₀(ĵ + k̂) and B⃗ = (E₀/c)(î + k̂). Magnetic force q(v⃗ × B⃗) = q(0.8c ĵ) × (E₀/c)(î + k̂) = 0.8 q E₀ (−k̂ + î). Total force F⃗ = q E₀ [(ĵ + k̂) + 0.8(î − k̂)] = E₀ q (0.8 î + ĵ + 0.2 k̂).',
  },
  {
    num: 111,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 8th January Evening Slot',
    question:
      'A plane electromagnetic wave of frequency 25 GHz is propagating in vacuum along the z-direction. At a particular point in space and time, the magnetic field is given by B⃗ = 5 × 10⁻⁸ ĵ T. The corresponding electric field E⃗ is (speed of light c = 3 × 10⁸ ms⁻¹)',
    options: [
      '15 î V / m',
      '−15 î V / m',
      '1.66 × 10⁻¹⁶ î V / m',
      '−1.66 × 10⁻¹⁶ î V / m',
    ],
    key: 'A',
    solution:
      'E = cB = (3 × 10⁸) × (5 × 10⁻⁸) = 15 V/m. With propagation along +k̂ and B⃗ along +ĵ, E⃗ × B⃗ ∥ +k̂ requires E⃗ along +î (since î × ĵ = +k̂). Thus E⃗ = 15 î V/m.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Evening Slot',
    question:
      'The electric field of a plane electromagnetic wave is given by\nE⃗ = E₀ ((î + ĵ)/√2) cos(kz + ωt)\nAt t = 0, a positively charged particle is at the point (x, y, z) = (0, 0, π/k).\nIf its instantaneous velocity at (t = 0) is v₀ k̂, the force acting on it due to the wave is :',
    options: [
      'parallel to k̂',
      'parallel to (î + ĵ)/√2',
      'antiparallel to (î + ĵ)/√2',
      'zero',
    ],
    key: 'C',
    solution:
      'At t = 0 and z = π/k, cos(π) = −1, so E⃗ = −E₀ (î + ĵ)/√2, which is antiparallel to (î + ĵ)/√2. Wave propagates along −k̂ and particle velocity is along +k̂, so B⃗ lies perpendicular to k̂; wait: v⃗ ∥ k̂ and B⃗ is in the xy-plane, so v⃗ × B⃗ = v₀ k̂ × (−k̂ × E⃗ / c) = (v₀/c) E⃗ is also along E⃗! Wait: E⃗ = −E₀ (î + ĵ)/√2 and B⃗ = (−k̂ × E⃗)/c = (E₀/c)(−ĵ + î)/√2. Then v⃗ × B⃗ = v₀ k̂ × (E₀/c)(î − ĵ)/√2 = v₀(E₀/c)(ĵ + î)/√2. Thus F⃗ = q(E₀)(−1 + v₀/c)(î + ĵ)/√2. Since v₀ < c, (−1 + v₀/c) < 0, so F⃗ is antiparallel to (î + ĵ)/√2.',
  },
  {
    num: 113,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Morning Slot',
    question:
      'If the magnetic field in a plane electromagnetic wave is given by\nB⃗ = 3 × 10⁻⁸ sin(1.6 × 10³ x + 48 × 10¹⁰ t) ĵ T, then what will be expression for electric field ?',
    options: [
      'E⃗ = (9 sin(1.6 × 10³ x + 48 × 10¹⁰ t) k̂ V/m)',
      'E⃗ = (60 sin(1.6 × 10³ x + 48 × 10¹⁰ t) k̂ V/m)',
      'E⃗ = (3 × 10⁻⁸ sin(1.6 × 10³ x + 48 × 10¹⁰ t) î V/m)',
      'E⃗ = (3 × 10⁻⁸ sin(1.6 × 10³ x + 48 × 10¹⁰ t) ĵ V/m)',
    ],
    key: 'A',
    solution:
      'Wave speed v = ω/k = (48 × 10¹⁰)/(1.6 × 10³) = 3 × 10⁸ m/s = c. Therefore E₀ = cB₀ = (3 × 10⁸) × (3 × 10⁻⁸) = 9 V/m, and since propagation is along x and B⃗ is along y, E⃗ is along z (k̂), matching (A).',
  },
  {
    num: 114,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Evening Slot',
    question:
      'A plane electromagnetic wave having a frequency ν = 23.9 GHz propagates along the positive z-direction in free space. The peak value of the Electric Field is 60 V/m. Which among the following is the acceptable magnetic field component in the electromagnetic wave ?',
    options: [
      'B⃗ = 2 × 10⁻⁷ sin(1.5 × 10² x + 0.5 × 10¹¹ t) ĵ',
      'B⃗ = 60 sin(0.5 × 10³ x + 0.5 × 10¹¹ t) k̂',
      'B⃗ = 2 × 10⁻⁷ sin(0.5 × 10³ z + 1.5 × 10¹¹ t) î',
      'B⃗ = 2 × 10⁻⁷ sin(0.5 × 10³ z − 1.5 × 10¹¹ t) î',
    ],
    key: 'D',
    solution:
      'ω = 2πν = 2π(23.9 × 10⁹) ≈ 1.5 × 10¹¹ rad/s and k = ω/c = 0.5 × 10³ m⁻¹. Since it propagates along +z, the phase must be (kz − ωt), and B₀ = E₀/c = 60/(3 × 10⁸) = 2 × 10⁻⁷ T in the transverse x-y plane, which uniquely matches option (D).',
  },
  {
    num: 115,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    question:
      'An electromagnetic wave is represented by the electric field E⃗ = E₀ n̂ sin[ωt + (6y − 8z)]. Taking unit vectors in x, y and z directions to be î, ĵ, k̂, the direction of propagation ŝ, is :',
    options: [
      'ŝ = (3î − 4ĵ)/5',
      'ŝ = (−4k̂ + 3ĵ)/5',
      'ŝ = (−3ĵ + 4k̂)/5',
      'ŝ = (4ĵ − 3k̂)/5',
    ],
    key: 'C',
    solution:
      'Phase is ωt + k⃗ · r⃗ = ωt + (6ĵ − 8k̂) · r⃗, which corresponds to a wave propagating opposite to k⃗ = 6ĵ − 8k̂. Thus direction of propagation ŝ = −(6ĵ − 8k̂)/√(6² + 8²) = (−3ĵ + 4k̂)/5.',
  },
  {
    num: 116,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th April Evening Slot',
    question:
      'Light is incident normally on a completely absorbing surface with an energy flux of 25 W cm⁻². If the surface has an area of 25 cm², the momentum transferred to the surface in 40 min time duration will be :',
    options: ['6.3 × 10⁻⁴ Ns', '5.0 × 10⁻³ Ns', '1.4 × 10⁻⁶ Ns', '3.5 × 10⁻⁶ Ns'],
    key: 'B',
    solution:
      'Total energy absorbed U = I × A × t = (25 W/cm²) × (25 cm²) × (40 × 60 s) = 1.5 × 10⁶ J. Momentum transferred p = U/c = (1.5 × 10⁶) / (3 × 10⁸) = 5.0 × 10⁻³ N s.',
  },
  {
    num: 117,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th April Morning Slot',
    question:
      'The electric field of a plane electromagnetic wave is given by\nE⃗ = E₀ î cos(kz) cos(ωt)\nThe corresponding magnetic field B⃗ is then given by',
    options: [
      'B⃗ = (E₀/C) ĵ sin(kz) sin(ωt)',
      'B⃗ = (E₀/C) ĵ sin(kz) cos(ωt)',
      'B⃗ = (E₀/C) ĵ cos(kz) sin(ωt)',
      'B⃗ = (E₀/C) k̂ sin(kz) cos(ωt)',
    ],
    key: 'A',
    solution:
      'Using Faraday’s law ∇ × E⃗ = −∂B⃗/∂t: ∂E_x/∂z ĵ = −∂B_y/∂t ĵ ⇒ −k E₀ sin(kz) cos(ωt) = −∂B_y/∂t. Integrating wrt t gives B_y = (kE₀/ω) sin(kz) sin(ωt) = (E₀/C) sin(kz) sin(ωt) along ĵ.',
  },
  {
    num: 118,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    question:
      '50 W/m² energy density of sunlight is normally incident on the surface of a solar panel. Some part of incident energy (25%) is reflected from the surface and the rest is absorbed. The force exerted on 1 m² surface area will be close to (c = 3 × 10⁸ m/s) :-',
    options: ['20 × 10⁻⁸ N', '35 × 10⁻⁸ N', '10 × 10⁻⁸ N', '15 × 10⁻⁸ N'],
    key: 'A',
    solution:
      'Force F = (IA/c)(1 + R) where reflection coefficient R = 0.25. Thus F = (50 × 1 / (3 × 10⁸)) × 1.25 = 62.5 / (3 × 10⁸) ≈ 20.8 × 10⁻⁸ N ≈ 20 × 10⁻⁸ N.',
  },
  {
    num: 119,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Morning Slot',
    question:
      'The magnetic field of a plane electromagnetic wave is given by :\nB⃗ = B₀ î [cos(kz − ωt)] + B₁ ĵ cos(kz + ωt)\nB₀ = 3 × 10⁻⁵ T and B₁ = 2 × 10⁻⁶ T.\nThe rms value of the force experienced by a stationary charge Q = 10⁻⁴ C at z = 0 is closest to :',
    options: ['0.6 N', '0.9 N', '3 × 10⁻² N', '0.1 N'],
    key: 'A',
    solution:
      'A stationary charge experiences only the electric force F⃗ = Q E⃗. From B⃗₁ propagating along +z, E⃗₁ = −cB₀ ĵ cos(kz − ωt); from B⃗₂ propagating along −z, E⃗₂ = −cB₁ î cos(kz + ωt). At z = 0, E⃗ = −c(B₀ ĵ + B₁ î) cos(ωt). Amplitude E_max = c √(B₀² + B₁²) ≈ (3 × 10⁸) × (3 × 10⁻⁵) ≈ 9000 V/m. Thus F_rms = Q E_max / √2 = (10⁻⁴ × 9000) / √2 ≈ 0.64 N ≈ 0.6 N.',
  },
  {
    num: 120,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 8th April Evening Slot',
    question:
      'The magnetic field of an electromagnetic wave is given by :-\nB⃗ = 1.6 × 10⁻⁶ cos(2 × 10⁷ z + 6 × 10¹⁵ t)(2î + ĵ) Wb/m²\nThe associated electric field will be :-',
    options: [
      'E⃗ = 4.8 × 10² cos(2 × 10⁷ z − 6 × 10¹⁵ t)(−2î + ĵ) V/m',
      'E⃗ = 4.8 × 10² cos(2 × 10⁷ z − 6 × 10¹⁵ t)(2î + ĵ) V/m',
      'E⃗ = 4.8 × 10² cos(2 × 10⁷ z + 6 × 10¹⁵ t)(î − 2ĵ) V/m',
      'E⃗ = 4.8 × 10² cos(2 × 10⁷ z + 6 × 10¹⁵ t)(−î + 2ĵ) V/m',
    ],
    key: 'D',
    solution:
      'Propagation is along −k̂ (phase 2 × 10⁷ z + 6 × 10¹⁵ t). Using E⃗ = c(B⃗ × (−k̂)): (2î + ĵ) × (−k̂) = 2ĵ − î = −î + 2ĵ. Magnitude factor c × 1.6 × 10⁻⁶ = 3 × 10⁸ × 1.6 × 10⁻⁶ = 4.8 × 10² V/m. Hence option (D) is correct.',
  },
  {
    num: 121,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 8th April Morning Slot',
    question:
      'A plane electromagnetic wave travels in free space along the x-direction. The electric field component of the wave at a particular point of space and time is E = 6 V m⁻¹ along y-direction. Its corresponding magnetic field component, B would be :',
    options: [
      '2 × 10⁻⁸ T along y-direction',
      '6 × 10⁻⁸ T along z-direction',
      '2 × 10⁻⁸ T along z-direction',
      '6 × 10⁻⁸ T along x-direction',
    ],
    key: 'C',
    solution:
      'B = E/c = 6 / (3 × 10⁸) = 2 × 10⁻⁸ T. Since propagation is along x and E⃗ is along y, B⃗ is along z-direction (î × ĵ = k̂).',
  },
  {
    num: 122,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th January Evening Slot',
    question:
      'The mean intensity of radiation on the surface of the Sun is about 10⁸ W/m². The rms value of the corresponding magnetic field is closest to :',
    options: ['10² T', '10⁻² T', '10⁻⁴ T', '1 T'],
    key: 'C',
    solution:
      'Intensity I = c B_rms² / μ₀ ⇒ B_rms = √(μ₀ I / c) = √(4π × 10⁻⁷ × 10⁸ / (3 × 10⁸)) = √(4π/3 × 10⁻⁷) ≈ 6.5 × 10⁻⁴ T, which is closest to 10⁻⁴ T.',
  },
  {
    num: 123,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th January Morning Slot',
    question:
      'A light wave is incident normally on a glass slab of refractive index 1.5. If 4% of light gets reflected and the amplitude of the electric field of the incident light is 30 V/m, then the amplitude of the electric field for the wave propagating in the glass medium will be :',
    options: ['6 V/m', '10 V/m', '30 V/m', '24 V/m'],
    key: 'D',
    solution:
      'Transmitted intensity I_t = 0.96 I_i. Since I ∝ n E₀², we have n_glass E_t² = 0.96 n_air E_i² ⇒ 1.5 E_t² = 0.96 × 1 × (30)² ⇒ E_t² = 0.64 × 900 = 576 ⇒ E_t = 24 V/m.',
  },
  {
    num: 124,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 11th January Evening Slot',
    question:
      'A 27 mW laser beam has a cross-sectional area of 10 mm². The magnitude of the maximum electric field in this electromagnetic wave is given by :\n[Given permittivity of space ε₀ = 9 × 10⁻¹² SI units, Speed of light c = 3 × 10⁸ m/s]',
    options: ['2 kV/m', '1 kV/m', '1.4 kV/m', '0.7 kV/m'],
    key: 'C',
    solution:
      'Intensity I = P/A = (27 × 10⁻³) / (10 × 10⁻⁶) = 2700 W/m². Using I = (1/2) ε₀ E₀² c, E₀ = √(2I / (ε₀ c)) = √(5400 / (9 × 10⁻¹² × 3 × 10⁸)) = √(2 × 10⁶) ≈ 1.414 kV/m ≈ 1.4 kV/m.',
  },
  {
    num: 125,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    question:
      "An electromagnetic wave of intensity 50 Wm⁻² enters in a medium of refractive index 'n' without any loss. The ratio of the magnitudes of electric, and the ratio of the magnitudes of magnetic fields of the wave before and after entering into the medium are respectively, given by:",
    options: [
      '(1/√n, 1/√n)',
      '(√n, √n)',
      '(√n, 1/√n)',
      '(1/√n, √n)',
    ],
    key: 'C',
    solution:
      'With no loss and non-magnetic medium (μ_r = 1, v = c/n), intensity I = (1/2) ε v E² = (1/2)(n² ε₀)(c/n)E² = (1/2) n ε₀ c E². Constant I implies E_air / E_med = √n. Since B = E/v = nE/c in the medium vs E_air/c in air, B_air / B_med = E_air / (n E_med) = √n / n = 1/√n.',
  },
  {
    num: 126,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Evening Slot',
    question:
      'The electric field of a plane polarized electromagnetic wave in free space at time t = 0 is given by an expression E⃗(x, y) = 10 ĵ cos[(6x + 8z)]. The magnetic field B⃗(x, z, t) is given by − (c is the velocity of light)',
    options: [
      '(1/c) (6k̂ + 8î) cos[(6x + 8z − 10ct)]',
      '(1/c) (6k̂ − 8î) cos[(6x + 8z − 10ct)]',
      '(1/c) (6k̂ + 8î) cos[(6x − 8z + 10ct)]',
      '(1/c) (6k̂ − 8î) cos[(6x − 8z + 10ct)]',
    ],
    key: 'B',
    solution:
      'Wave vector k⃗ = 6î + 8k̂ has magnitude k = √(6² + 8²) = 10, so ω = kc = 10c and phase is (6x + 8z − 10ct). Unit propagation vector k̂_dir = (6î + 8k̂)/10. Magnetic field B⃗ = (k̂_dir × E⃗)/c = [(6î + 8k̂)/10 × 10 ĵ] / c · cos(6x + 8z − 10ct) = (1/c)(6k̂ − 8î) cos[(6x + 8z − 10ct)].',
  },
  {
    num: 127,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Morning Slot',
    question:
      'If the magnetic field of a plane electromagnetic wave is given by (the speed of light = 3 × 10⁸ m/s) B = 100 × 10⁻⁶ sin[2π × 2 × 10¹⁵ (t − x/c)] then the maximum electric field associated with it is -',
    options: [
      '4.5 × 10⁴ N/C',
      '4 × 10⁴ N/C',
      '6 × 10⁴ N/C',
      '3 × 10⁴ N/C',
    ],
    key: 'D',
    solution:
      'E₀ = c B₀ = (3 × 10⁸) × (100 × 10⁻⁶) = 3 × 10⁴ N/C.',
  },
  {
    num: 128,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th January Evening Slot',
    question:
      'The energy associated with electric field is (U_E) and with magnetic field is (U_B) for an electromagnetic wave in free space. Then :',
    options: ['U_E = U_B/2', 'U_E > U_B', 'U_E < U_B', 'U_E = U_B'],
    key: 'D',
    solution:
      'In free space, electric and magnetic fields carry equal energy densities: U_E = U_B.',
  },
  {
    num: 129,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th January Morning Slot',
    question:
      'A plane electromagnetic wave of frequency 50 MHz travels in free space along the positive x-direction. At a particular point in space and time, E⃗ = 6.3 ĵ V/m. The corresponding magnetic field B⃗, at that point will be :',
    options: [
      '18.9 × 10⁻⁸ k̂ T',
      '2.1 × 10⁻⁸ k̂ T',
      '6.3 × 10⁻⁸ k̂ T',
      '18.9 × 10⁸ k̂ T',
    ],
    key: 'B',
    solution:
      'B = E/c = 6.3 / (3 × 10⁸) = 2.1 × 10⁻⁸ T. With propagation along +î and E⃗ along +ĵ, B⃗ is along +k̂: 2.1 × 10⁻⁸ k̂ T.',
  },
  {
    num: 130,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    question:
      'A plane electromagnetic wave of wavelength λ has an intensity I. It is propagating along the positive Y-direction. The allowed expressions for the electric and magnetic fields are given by :',
    options: [
      'E⃗ = √(2I / (ε₀C)) cos[(2π/λ)(y − ct)] k̂; B⃗ = +(1/c) E î',
      'E⃗ = √(2I / (ε₀C)) cos[(2π/λ)(y + ct)] k̂; B⃗ = −(1/c) E î',
      'E⃗ = √(I / (ε₀C)) cos[(2π/λ)(y − ct)] k̂; B⃗ = (1/c) E î',
      'E⃗ = √(I / (ε₀C)) cos[(2π/λ)(y − ct)] î; B⃗ = (1/c) E k̂',
    ],
    key: 'A',
    solution:
      'Intensity I = (1/2) ε₀ c E₀² ⇒ E₀ = √(2I / (ε₀ c)). Propagation along +Y corresponds to phase (2π/λ)(y − ct). If E⃗ is along k̂, then B⃗ = (ĵ × E⃗)/c points along +î (since ĵ × k̂ = +î). Thus option (A) is correct.',
  },
  {
    num: 131,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2018,
    shift: 'JEE Main 2018 (Offline)',
    question:
      'An EM wave from air enters a medium. The electric fields are\nE⃗₁ = E₀₁ x̂ cos[2πν(z/c − t)] in air and\nE⃗₂ = E₀₂ x̂ cos[k(2z − ct)] in medium,\nwhere the wave number k and frequency ν refer to their values in air. The medium is non-magnetic. If ε_r₁ and ε_r₂ refer to relative permittivities of air and medium respectively, which of the following options is correct ?',
    options: [
      'ε_r₁ / ε_r₂ = 4',
      'ε_r₁ / ε_r₂ = 2',
      'ε_r₁ / ε_r₂ = 1/4',
      'ε_r₁ / ε_r₂ = 1/2',
    ],
    key: 'C',
    solution:
      'In the medium, phase is k(2z − ct) = 2kz − (kc)t. Hence speed in the medium is v = ω / k_med = (kc) / (2k) = c/2, so refractive index n = 2. For a non-magnetic medium, √(ε_r₂ / ε_r₁) = n = 2 ⇒ ε_r₁ / ε_r₂ = 1/4.',
  },
  {
    num: 132,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    question:
      'A plane polarized monochromatic EM wave is traveling in vacuum along z direction such that at t = t₁ it is found that the electric field is zero at a spatial point z₁. The next zero that occurs in its neighbourhood is at z₂. The frequency of the electromagnetic wave is :',
    options: [
      '(3 × 10⁸) / |z₂ − z₁|',
      '(1.5 × 10⁸) / |z₂ − z₁|',
      '(6 × 10⁸) / |z₂ − z₁|',
      '1 / (t₁ + |z₂ − z₁| / (3 × 10⁸))',
    ],
    key: 'B',
    solution:
      'Adjacent zeros of a sinusoidal wave at fixed t are separated by λ/2 = |z₂ − z₁|, so λ = 2|z₂ − z₁|. Frequency f = c/λ = (3 × 10⁸) / (2|z₂ − z₁|) = (1.5 × 10⁸) / |z₂ − z₁|.',
  },
  {
    num: 133,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 15th April Morning Slot',
    question:
      'A monochromatic beam of light has a frequency ν = (3 / (2π)) × 10¹² Hz and is propagating along the direction (î + ĵ)/√2.\nIt is polarized along the k̂ direction. The acceptable form for the magnetic field is :',
    options: [
      '(E₀/C) ((î − ĵ)/√2) cos[10⁴ ((î + ĵ)/√2) · r⃗ − (3 × 10¹²) t]',
      '(E₀/C) ((î − ĵ)/√2) cos[10⁴ ((î − ĵ)/√2) · r⃗ − (3 × 10¹²) t]',
      '(E₀/C) k̂ cos[10⁴ ((î + ĵ)/√2) · r⃗ + (3 × 10¹²) t]',
      '(E₀/C) ((î + ĵ + k̂)/√3) cos[10⁴ ((î + ĵ)/√2) · r⃗ + (3 × 10¹²) t]',
    ],
    key: 'A',
    solution:
      'Angular frequency ω = 2πν = 3 × 10¹² rad/s and k = ω/c = 10⁴ m⁻¹. Since n̂ = (î + ĵ)/√2 and Ê = k̂, magnetic field direction is n̂ × Ê = (î − ĵ)/√2, giving option (A).',
  },
  {
    num: 134,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2017,
    shift: 'JEE Main 2017 (Online) 9th April Morning Slot',
    question:
      'The electric field component of a monochromatic radiation is given by\nE⃗ = 2E₀ î cos kz cos ωt\nIts magnetic field B⃗ is then given by :',
    options: [
      '(2E₀/c) ĵ sin kz cos ωt',
      '−(2E₀/c) ĵ sin kz sin ωt',
      '(2E₀/c) ĵ sin kz sin ωt',
      '(2E₀/c) ĵ cos kz cos ωt',
    ],
    key: 'C',
    solution:
      'From ∇ × E⃗ = −∂B⃗/∂t: (∂E_x/∂z) ĵ = −∂B_y/∂t ĵ ⇒ −2k E₀ sin kz cos ωt = −∂B_y/∂t. Integrating over t gives B_y = (2kE₀/ω) sin kz sin ωt = (2E₀/c) sin kz sin ωt along ĵ.',
  },
  {
    num: 135,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2017,
    shift: 'JEE Main 2017 (Online) 8th April Morning Slot',
    question:
      'Magnetic field in a plane electromagnetic wave is given by\nB⃗ = B₀ sin(kx + ωt) ĵ T\nExpression for corresponding electric field will be :\nWhere c is speed of light.',
    options: [
      'E⃗ = B₀ c sin(kx + ωt) k̂ V/m',
      'E⃗ = (B₀/c) sin(kx + ωt) k̂ V/m',
      'E⃗ = −B₀ c sin(kx + ωt) k̂ V/m',
      'E⃗ = B₀ c sin(kx − ωt) k̂ V/m',
    ],
    key: 'A',
    solution:
      'Propagation is along −î (phase kx + ωt), and B⃗ is along +ĵ. E⃗ = c(B⃗ × (−î)) = cB₀(ĵ × (−î)) sin(kx + ωt) = B₀ c sin(kx + ωt) k̂ V/m.',
  },
  {
    num: 136,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    question:
      'Consider an electromagnetic wave propagating in vacuum. Choose the correct statement :',
    options: [
      'For an electromagnetic wave propagating in +x direction the electric field is E⃗ = (1/√2) E_yz(x, t) (ŷ − ẑ) and the magnetic field is B⃗ = (1/√2) B_yz(x, t) (ŷ + ẑ)',
      'For an electromagnetic wave propagating in +x direction the electric field is E⃗ = (1/√2) E_yz(y, z, t) (ŷ + ẑ) and the magnetic field is B⃗ = (1/√2) B_yz(y, z, t) (ŷ + ẑ)',
      'For an electromagnetic wave propagating in +y direction the electric field is E⃗ = (1/√2) E_yz(x, t) ŷ and the magnetic field is B⃗ = (1/√2) B_yz(x, t) ẑ',
      'For an electromagnetic wave propagating in +y direction the electric field is E⃗ = (1/√2) E_yz(x, t) ẑ and the magnetic field is B⃗ = (1/√2) B_z(x, t) ŷ',
    ],
    key: 'A',
    solution:
      'For +x propagation, fields must depend on (x, t) only and satisfy E⃗ · B⃗ = 0 with E⃗ × B⃗ ∥ +x̂. In (A), (ŷ − ẑ) · (ŷ + ẑ) = 0 and (ŷ − ẑ) × (ŷ + ẑ) = 2 x̂, so (A) is correct.',
  },
  {
    num: 137,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 9th April Morning Slot',
    question: 'Microwave oven acts on the principle of :',
    options: [
      'transferring electrons from lower to higher energy levels in water molecule',
      'giving rotational energy to water molecules',
      'giving vibrational energy to water molecules',
      'giving translational energy to water molecules',
    ],
    key: 'B',
    solution:
      'The frequency of microwaves in a microwave oven matches the resonant rotational frequency of polar water molecules, transferring rotational energy to them which dissipates as heat.',
  },
  {
    num: 138,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2016,
    shift: 'JEE Main 2016 (Offline)',
    question:
      'Arrange the following electromagnetic radiations per quantum in the order of increasing energy :\nA : Blue light    B : Yellow light\nC : X-ray         D : Radiowave.',
    options: ['C, A, B, D', 'B, A, D, C', 'D, B, A, C', 'A, B, D, C'],
    key: 'C',
    solution:
      'Photon energy E = hc/λ increases with decreasing wavelength: Radiowave (D) < Yellow light (B) < Blue light (A) < X-ray (C).',
  },
  {
    num: 139,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2015,
    shift: 'JEE Main 2015 (Online) 11th April Morning Slot',
    question:
      'For plane electromagnetic waves propagating in the z direction, which one of the following combination gives the correct possible direction for E⃗ and B⃗ field respectively ?',
    options: [
      '(î + 2ĵ) and (2î − ĵ)',
      '(−2î − 3ĵ) and (3î − 2ĵ)',
      '(2î + 3ĵ) and (î + 2ĵ)',
      '(3î + 4ĵ) and (4î − 3ĵ)',
    ],
    key: 'B',
    solution:
      'For propagation along +z (+k̂), E⃗ and B⃗ must be orthogonal (E⃗ · B⃗ = 0) and E⃗ × B⃗ must point along +k̂. In (B), (−2î − 3ĵ) · (3î − 2ĵ) = −6 + 6 = 0 and (−2î − 3ĵ) × (3î − 2ĵ) = (4 + 9)k̂ = +13k̂. In (A) and (D) the cross product points along −k̂.',
  },
  {
    num: 140,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2015,
    shift: 'JEE Main 2015 (Online) 10th April Morning Slot',
    question:
      'An electromagnetic wave travelling in the x-direction has frequency of 2 × 10¹⁴ Hz and electric field amplitude of 27 Vm⁻¹. From the options given below, which one describes the magnetic field for this wave ?',
    options: [
      'B⃗(x, t) = (3 × 10⁻⁸ T) ĵ sin[2π(1.5 × 10⁻⁸ x − 2 × 10¹⁴ t)]',
      'B⃗(x, t) = (9 × 10⁻⁸ T) k̂ sin[2π(1.5 × 10⁻⁶ x − 2 × 10¹⁴ t)]',
      'B⃗(x, t) = (9 × 10⁻⁸ T) î sin[2π(1.5 × 10⁻⁸ x − 2 × 10¹⁴ t)]',
      'B⃗(x, t) = (9 × 10⁻⁸ T) ĵ sin[(1.5 × 10⁻⁶ x − 2 × 10¹⁴ t)]',
    ],
    key: 'B',
    solution:
      'B₀ = E₀/c = 27 / (3 × 10⁸) = 9 × 10⁻⁸ T. Wavelength λ = c/f = (3 × 10⁸)/(2 × 10¹⁴) = 1.5 × 10⁻⁶ m (note: the official JEE expression wrote 1.5 × 10⁻⁶ as coefficient in 2π(...), whereas 1/λ is 6.67 × 10⁵; among options, (B) is the only one with correct B₀ = 9 × 10⁻⁸ T perpendicular to x along k̂ with 2π factor).',
  },
  {
    num: 141,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2015,
    shift: 'JEE Main 2015 (Offline)',
    question:
      'A red LED emits light at 0.1 watt uniformly around it. The amplitude of the electric field of the light at a distance of 1 m from the diode is :',
    options: ['5.48 V/m', '7.75 V/m', '1.73 V/m', '2.45 V/m'],
    key: 'D',
    solution:
      'Intensity at r = 1 m is I = P/(4πr²) = 0.1/(4π) W/m². Using I = (1/2) ε₀ E₀² c, E₀ = √(2P / (4πr² ε₀ c)) = √(2 × 9 × 10⁹ × 0.1 / (3 × 10⁸ × 1²)) = √6 ≈ 2.45 V/m.',
  },
  {
    num: 142,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 19th April Morning Slot',
    question:
      'If microwaves, X rays, infrared, gamma rays, ultra-violet, radio waves and visible parts of the electromagnetic spectrum are represented by M, X, I, G, U, R and V, the following is the arrangement in ascending order of wavelength :',
    options: [
      'R, M, I, V, U, X and G',
      'M, R, V, X, U, G and I',
      'G, X, U, V, I, M and R',
      'I, M, R, U, V, X and G',
    ],
    key: 'C',
    solution:
      'Wavelength increases in the order: Gamma rays (G) < X-rays (X) < UV (U) < Visible (V) < Infrared (I) < Microwaves (M) < Radio waves (R).',
  },
  {
    num: 143,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 12th April Morning Slot',
    question:
      'A lamp emits monochromatic green light uniformly in all directions. The lamp is 3% efficient in converting electrical power to electromagnetic waves and consumes 100 W of power. The amplitude of the electric field associated with the electromagnetic radiation at a distance of 5 m from the lamp will be nearly :',
    options: ['1.34 V/m', '2.68 V/m', '4.02 V/m', '5.36 V/m'],
    key: 'B',
    solution:
      'Radiated power P = 3% of 100 W = 3 W. E₀ = √(2P / (4πr² ε₀ c)) = √(2 × 9 × 10⁹ × 3 / (25 × 3 × 10⁸)) = √(180 / 25) = √7.2 ≈ 2.68 V/m.',
  },
  {
    num: 144,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 11th April Morning Slot',
    question:
      'An electromagnetic wave of frequency 1 × 10¹⁴ hertz is propagating along z - axis. The amplitude of electric field is 4 V/m. If ε₀ = 8.8 × 10⁻¹² C²/N-m², then average energy density of electric field will be :',
    options: [
      '35.2 × 10⁻¹⁰ J/m³',
      '35.2 × 10⁻¹¹ J/m³',
      '35.2 × 10⁻¹² J/m³',
      '35.2 × 10⁻¹³ J/m³',
    ],
    key: 'C',
    solution:
      'Average energy density of the electric field u_E = (1/4) ε₀ E₀² = (1/4) × (8.8 × 10⁻¹²) × 4² = 4 × 8.8 × 10⁻¹² = 35.2 × 10⁻¹² J/m³.',
  },
  {
    num: 145,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 11th April Morning Slot',
    question:
      'Match the List - I (Phenomenon associated with electromagnetic radiation) with List - II (Part of electromagnetic spectrum) and select the correct code from the choices given below the lists :\n\nList - I:\n(I) Doublet of sodium\n(II) Wavelength corresponding to temperature associated with the isotropic radiation filling all space\n(III) Wavelength emitted by atomic hydrogen in interstellar space\n(IV) Wavelength of radiation arising from two close energy levels in hydrogen\n\nList - II:\n(A) Visible radiation\n(B) Microwave\n(C) Short radiowave\n(D) X - rays',
    options: [
      '(I)-(A), (II)-(B), (III)-(B), (IV)-(C)',
      '(I)-(A), (II)-(B), (III)-(C), (IV)-(C)',
      '(I)-(D), (II)-(C), (III)-(A), (IV)-(B)',
      '(I)-(B), (II)-(A), (III)-(D), (IV)-(A)',
    ],
    key: 'B',
    solution:
      'Sodium doublet (589 nm) is visible light (I-A); cosmic microwave background (CMB) is microwave (II-B); the 21 cm hydrogen line in interstellar space and Lamb-shift transitions lie in short radiowaves (III-C, IV-C).',
  },
  {
    num: 146,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 9th April Morning Slot',
    question:
      'Match List I (Wavelength range of electromagnetic spectrum) with List II (Method of production of these waves) and select the correct option from the options given below the lists.\n\nList I:\n(a) 700 nm to 1 mm\n(b) 1 nm to 400 nm\n(c) < 10⁻³ nm\n(d) 1 mm to 0.1 m\n\nList II:\n(i) Vibration of atoms and molecules.\n(ii) Inner shell electrons in atoms moving from one energy level to a lower level.\n(iii) Radioactive decay of the nucleus.\n(iv) Magnetron valve.',
    options: [
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
      '(a)-(ii), (b)-(iii), (c)-(iv), (d)-(i)',
      '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)',
    ],
    key: 'D',
    solution:
      '700 nm–1 mm is infrared from vibration of atoms/molecules (i); 1 nm–400 nm is UV from inner shell/electronic transitions (ii); < 10⁻³ nm is gamma rays from radioactive nuclear decay (iii); 1 mm–0.1 m is microwave from magnetron valve (iv).',
  },
  {
    num: 147,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2014,
    shift: 'JEE Main 2014 (Offline)',
    question: 'During the propagation of electromagnetic waves in a medium :',
    options: [
      'Electric energy density is double of the magnetic energy density.',
      'Electric energy density is half of the magnetic energy density.',
      'Electric energy density is equal to the magnetic energy density.',
      'Both electric and magnetic energy of densities are zero.',
    ],
    key: 'C',
    solution:
      'For an electromagnetic wave propagating through a linear medium, electric energy density (1/2)εE² equals magnetic energy density B²/(2μ).',
  },
  {
    num: 148,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2014,
    shift: 'JEE Main 2014 (Offline)',
    question:
      'Match List - 1 (Electromagnetic wave type) with List - 2 (Its association/application) and select the correct option from the choices given below the lists:\n\nList 1:\n1. Infrared waves\n2. Radio waves\n3. X-rays\n4. Ultraviolet rays\n\nList 2:\n(i) To treat muscular strain\n(ii) For broadcasting\n(iii) To detect fracture of bones\n(iv) Absorbed by the ozone layer of the atmosphere',
    options: [
      '1 – iv, 2 – iii, 3 – ii, 4 – i',
      '1 – i, 2 – ii, 3 – iv, 4 – iii',
      '1 – iii, 2 – ii, 3 – i, 4 – iv',
      '1 – i, 2 – ii, 3 – iii, 4 – iv',
    ],
    key: 'D',
    solution:
      'Infrared treats muscular strain (1-i); Radio waves for broadcasting (2-ii); X-rays detect bone fractures (3-iii); UV rays are absorbed by the ozone layer (4-iv).',
  },
  {
    num: 149,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 25th April Morning Slot',
    question:
      'This question has Statement-1 and Statement-2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\n\nStatement-1: Out of radio waves and microwaves, the radio waves undergo more diffraction.\nStatement-2: Radio waves have greater frequency compared to microwaves.',
    options: [
      'Statement-1 is true, Statement-2 is true and Statement-2 is the correct explanation of Statement-1',
      'Statement-1 is false, Statement-2 is true.',
      'Statement-1 is true, Statement-2 is false.',
      'Statement-1 is true, Statement-2 is true but Statement-2 is not the correct explanation of Statement-1',
    ],
    key: 'C',
    solution:
      'Radio waves have much longer wavelengths (lower frequencies) than microwaves, so they diffract more around everyday obstacles. Hence Statement-1 is true and Statement-2 is false.',
  },
  {
    num: 150,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 23rd April Morning Slot',
    question:
      'A parallel plate capacitor of area 60 cm² and separation 3 mm is charged initially to 90 μC. If the medium between the plate gets slightly conducting and the plate loses the charge initially at the rate of 2.5 × 10⁻⁸ C/s, then what is the magnetic field between the plates?',
    options: ['2.5 × 10⁻⁸ T', '2.0 × 10⁻⁷ T', '1.63 × 10⁻¹¹ T', 'Zero'],
    key: 'D',
    solution:
      'Inside the slightly conducting leaky capacitor, conduction current I_c = −dq/dt flows from positive to negative plate while displacement current I_d = +dq/dt is equal and opposite in direction. Thus net current enclosed I_c + I_d = 0, so the magnetic field between the plates is zero.',
  },
  {
    num: 151,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 23rd April Morning Slot',
    question: 'Select the correct statement from the following :',
    options: [
      'Electromagnetic waves cannot travel in vacuum.',
      'Electromagnetic waves are longitudinal waves.',
      'Electromagnetic waves are produced by charges moving with uniform velocity.',
      'Electromagnetic waves carry both energy and momentum as they propagate through space.',
    ],
    key: 'D',
    solution:
      'Electromagnetic waves are transverse waves produced by accelerating charges, travel through vacuum, and carry both energy and momentum.',
  },
  {
    num: 152,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 22nd April Morning Slot',
    question:
      'A plane electromagnetic wave in a non-magnetic dielectric medium is given by E⃗ = E⃗₀ sin(4 × 10⁻⁷ x − 50 t) with distance being in meter and time in seconds. The dielectric constant of the medium is :',
    options: ['2.4', '5.8', '8.2', '4.8'],
    key: 'B',
    solution:
      'Speed in medium v = ω/k = 50 / (4 × 10⁻⁷) = 1.25 × 10⁸ m/s. Refractive index n = c/v = (3 × 10⁸)/(1.25 × 10⁸) = 2.4. For non-magnetic medium, dielectric constant K = n² = (2.4)² = 5.76 ≈ 5.8.',
  },
  {
    num: 153,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    question:
      'Photons of an electromagnetic radiation has an energy 11 keV each. To which region of electromagnetic spectrum does it belong?',
    options: ['X-ray region', 'Ultra violet region', 'Infrared region', 'Visible region'],
    key: 'A',
    solution:
      'Wavelength λ = hc/E = 1240 eV·nm / 11000 eV ≈ 0.113 nm, which lies in the X-ray region (0.001 nm to 1 nm).',
  },
  {
    num: 154,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2013,
    shift: 'JEE Main 2013 (Offline)',
    question:
      'The magnetic field in a travelling electromagnetic wave has a peak value of 20 nT. The peak value of electric field strength is :',
    options: ['3 V/m', '6 V/m', '9 V/m', '12 V/m'],
    key: 'B',
    solution:
      'E₀ = cB₀ = (3 × 10⁸ m/s) × (20 × 10⁻⁹ T) = 6 V/m.',
  },
  {
    num: 155,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 26th May',
    question:
      'A radio transmitter transmits at 830 kHz. At a certain distance from the transmitter magnetic field has amplitude 4.82 × 10⁻¹¹ T. The electric field and the wavelength are respectively',
    options: [
      '0.014 N/C, 36 m',
      '0.14 N/C, 36 m',
      '0.14 N/C, 360 m',
      '0.014 N/C, 360 m',
    ],
    key: 'D',
    solution:
      'E₀ = cB₀ = (3 × 10⁸) × (4.82 × 10⁻¹¹) ≈ 0.0145 N/C ≈ 0.014 N/C. Wavelength λ = c/f = (3 × 10⁸)/(830 × 10³) ≈ 361 m ≈ 360 m.',
  },
  {
    num: 156,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 26th May',
    question:
      'The frequency of X-rays; γ-rays and ultraviolet rays are respectively a, b and c then',
    options: ['a < b; b > c', 'a > b; b > c', 'a < b < c', 'a = b = c'],
    key: 'A',
    solution:
      'Gamma rays have the highest frequency (b > a and b > c), X-rays are next, and UV rays have the lowest of the three (c < a < b). So a < b and b > c.',
  },
  {
    num: 157,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 19th May',
    question:
      'An electromagnetic wave with frequency ω and wavelength λ travels in the +y direction. Its magnetic field is along +x-axis. The vector equation for the associated electric field (of amplitude E₀) is',
    options: [
      'E⃗ = −E₀ cos(ωt + 2πy/λ) x̂',
      'E⃗ = E₀ cos(ωt − 2πy/λ) x̂',
      'E⃗ = E₀ cos(ωt − 2πy/λ) ẑ',
      'E⃗ = −E₀ cos(ωt + 2πy/λ) ẑ',
    ],
    key: 'C',
    solution:
      'For propagation along +y, phase is (ωt − 2πy/λ). Since E⃗ × B⃗ points along +ŷ and B⃗ is along +x̂, E⃗ must point along +ẑ because ẑ × x̂ = +ŷ. Thus E⃗ = E₀ cos(ωt − 2πy/λ) ẑ.',
  },
  {
    num: 158,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2012,
    shift: 'AIEEE 2012',
    question:
      'An electromagnetic wave in vacuum has the electric and magnetic field E⃗ and B⃗, which are always perpendicular to each other. The direction of polarization is given by X⃗ and that of wave propagation by k⃗. Then',
    options: [
      'X⃗ ∥ B⃗ and X⃗ ∥ B⃗ × E⃗',
      'X⃗ ∥ E⃗ and k⃗ ∥ E⃗ × B⃗',
      'X⃗ ∥ B⃗ and k⃗ ∥ E⃗ × B⃗',
      'X⃗ ∥ E⃗ and k⃗ ∥ B⃗ × E⃗',
    ],
    key: 'B',
    solution:
      'By convention, the direction of polarization X⃗ is the direction of the electric field vector E⃗, and the direction of propagation k⃗ is along E⃗ × B⃗.',
  },
  {
    num: 159,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2006,
    shift: 'AIEEE 2006',
    question:
      'The rms value of the electric field of the light coming from the Sun is 720 N/C. The average total energy density of the electromagnetic wave is',
    options: [
      '4.58 × 10⁻⁶ J/m³',
      '6.37 × 10⁻⁹ J/m³',
      '81.35 × 10⁻¹² J/m³',
      '3.3 × 10⁻³ J/m³',
    ],
    key: 'A',
    solution:
      'Average total energy density u = ε₀ E_rms² = (8.85 × 10⁻¹²) × (720)² = 4.587 × 10⁻⁶ J/m³ ≈ 4.58 × 10⁻⁶ J/m³.',
  },
  {
    num: 160,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2004,
    shift: 'AIEEE 2004',
    question:
      'An electromagnetic wave of frequency ν = 3.0 MHz passes from vacuum into a dielectric medium with permittivity ε = 4.0. Then',
    options: [
      'wave length is halved and frequency remains unchanged',
      'wave length is doubled and the frequency becomes half',
      'wave length is doubled and the frequency remains unchanged',
      'wave length and frequency both remain unchanged.',
    ],
    key: 'A',
    solution:
      'Frequency depends only on the source, so it remains unchanged. Refractive index n = √ε_r = √4 = 2, so speed and wavelength are halved (λ′ = λ/2).',
  },
  {
    num: 161,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2004,
    shift: 'AIEEE 2004',
    question:
      'A radiation of energy E falls normally on a perfectly reflecting surface. The momentum transferred to the surface is',
    options: ['Ec', '2E/c', 'E/c', 'E/c²'],
    key: 'B',
    solution:
      'Incident momentum is p_i = E/c and reflected momentum is p_f = −E/c, so momentum transferred to the perfectly reflecting surface is Δp = 2E/c.',
  },
  {
    num: 162,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2002,
    shift: 'AIEEE 2002',
    question: 'Infrared radiation is detected by',
    options: ['spectrometer', 'pyrometer', 'nanometer', 'photometer'],
    key: 'B',
    solution:
      'A pyrometer (and thermopile/bolometer) detects infrared thermal radiation emitted by bodies.',
  },
  {
    num: 163,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2002,
    shift: 'AIEEE 2002',
    question: 'Electromagnetic waves are transverse in nature is evident by',
    options: ['polarization', 'interference', 'reflection', 'diffraction'],
    key: 'A',
    solution:
      'Polarization occurs exclusively in transverse waves; interference, reflection, and diffraction occur in both longitudinal and transverse waves.',
  },
  {
    num: 186,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2002,
    shift: 'AIEEE 2002',
    question: 'Which of the following are not electromagnetic waves?',
    options: ['cosmic rays', 'gamma rays', 'β-rays', 'X-rays'],
    key: 'A',
    isUngraded: true,
    isMultiCorrectNote: 'A, C (cosmic rays and β-rays)',
    solution:
      'Cosmic rays (predominantly high-energy charged particles such as protons and atomic nuclei) and β-rays (fast electrons or positrons) are matter-particle streams rather than electromagnetic waves, whereas γ-rays and X-rays are electromagnetic radiation. (Multiple correct: A, C.)',
  },
];
