export type EMWAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type EMWTopic =
  | 'Displacement Current'
  | 'EM Wave Characteristics & Transverse Nature'
  | 'Electromagnetic Spectrum & Uses';

export interface RawEMWQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: EMWTopic;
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

export const RAW_EMW_MCQ_PYQS_PART1: RawEMWQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 6th April Evening Shift',
    question:
      'For an electromagnetic wave propagating through vacuum, k⃗, E⃗ and ω represent propagation vector, electric field and angular frequency, respectively. The magnetic field associated with this wave is represented by:',
    options: [
      '(E⃗ × k⃗)/ω',
      '(k⃗ × E⃗)/ω',
      'ω(E⃗ × k⃗)',
      'ω(k⃗ × E⃗)',
    ],
    key: 'B',
    solution:
      'For a plane electromagnetic wave in vacuum, B⃗ = (k̂ × E⃗)/c. Since ω = ck (or k⃗ = (ω/c)k̂), replacing k̂/c by k⃗/ω yields B⃗ = (k⃗ × E⃗)/ω.',
  },
  {
    num: 2,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 6th April Morning Shift',
    question:
      'A point light source emits E.M. waves in free space. A detector, placed at a distance of L m, measures the intensity as I₀. The detector is now shifted to another location on the same spherical surface ensuring the angle between original location and new location as 45°. The measured intensity at new location will be ____.',
    options: ['I₀/4', 'I₀', 'I₀/√2', 'I₀/2'],
    key: 'B',
    solution:
      'A point source radiates isotropically in all directions, so the intensity I = P / (4πr²) depends only on the radial distance r from the source. Since the new location lies on the same spherical surface of radius L, the measured intensity remains I₀.',
  },
  {
    num: 3,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Evening Shift',
    question:
      'Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\n\nAssertion (A) : The electromagnetic wave exerts pressure on the surface on which they are allowed to fall.\n\nReason (R) : There is no mass associated with the electromagnetic waves.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
      '(A) is true but (R) is false',
      '(A) is false but (R) is true',
    ],
    key: 'B',
    solution:
      'Electromagnetic waves carry momentum (p = U/c) and therefore exert radiation pressure on a surface, so Assertion (A) is true. Photons have zero rest mass, so Reason (R) is also true, but zero rest mass is not the explanation for radiation pressure (which arises from momentum transfer).',
  },
  {
    num: 4,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Morning Shift',
    question:
      'A displacement current of 4.0 A can be set up in the space between two parallel plates of 6 μF capacitor. The rate of change of potential difference across the plates of the capacitor is nearly α × 10⁶ V/s. The value of α is ____.',
    options: ['0.58', '0.67', '0.82', '0.75'],
    key: 'B',
    solution:
      'Displacement current I_d = C (dV/dt). Therefore dV/dt = I_d / C = 4.0 / (6 × 10⁻⁶) = (2/3) × 10⁶ ≈ 0.67 × 10⁶ V/s, giving α = 0.67.',
  },
  {
    num: 5,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 4th April Evening Shift',
    question:
      'A magnetic field vector in an electromagnetic wave is represented by B⃗ = B₀ sin(2πvt − 2πx/λ) ĵ. Its associated electric field vector is ____.',
    options: [
      'E⃗ = −vλB₀ sin(2πvt − 2πx/λ) k̂',
      'E⃗ = −vλB₀ sin(2πvt − 2πx/λ) î',
      'E⃗ = vλB₀ sin(2πvt − 2πx/λ) k̂',
      'E⃗ = vλB₀ sin(2πvt − 2πx/λ) î',
    ],
    key: 'A',
    solution:
      'The wave propagates in the +x direction (phase 2πvt − 2πx/λ, where wave speed c = vλ). Because E⃗ × B⃗ points along +î and B⃗ is along +ĵ, E⃗ must point along −k̂ since (−k̂) × ĵ = +î. Its amplitude is E₀ = cB₀ = vλB₀, so E⃗ = −vλB₀ sin(2πvt − 2πx/λ) k̂.',
  },
  {
    num: 6,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 2nd April Evening Shift',
    question:
      'An electromagnetic wave travels in free space along the x-direction. At a particular point in space and time, B⃗ = 2 × 10⁻⁷ ĵ T is associated with this wave. The value of corresponding electric field E⃗ at this point is _______ V/m.',
    options: ['60 k̂', '−60 k̂', '30 k̂', '−600 k̂'],
    key: 'B',
    solution:
      'In free space, |E| = c|B| = (3 × 10⁸) × (2 × 10⁻⁷) = 60 V/m. For propagation along +x (î), E⃗ × B⃗ ∥ î with B⃗ along +ĵ requires E⃗ along −k̂. Thus E⃗ = −60 k̂ V/m.',
  },
  {
    num: 7,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 2nd April Morning Shift',
    question:
      'An electromagnetic wave travelling in x-direction is described by field equation E_y = 300 sin ω(t − x/c). If the electron is restricted to move in y-direction only with speed of 1.5 × 10⁶ m/s then ratio of maximum electric and magnetic forces acting on the electron is ______.',
    options: ['200', '150', '400', '300'],
    key: 'A',
    solution:
      'Since E⃗ is along y and the wave propagates along x, B⃗ is along z with amplitude B₀ = E₀/c. The electron moves along y (perpendicular to B⃗), so maximum electric force F_e = eE₀ and maximum magnetic force F_m = evB₀ = ev(E₀/c). Thus F_e / F_m = c/v = (3 × 10⁸)/(1.5 × 10⁶) = 200.',
  },
  {
    num: 8,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 28th January Evening Shift',
    question:
      'A plane electromagnetic wave is moving in free space with velocity c = 3 × 10⁸ m/s and its electric field is given as E⃗ = 54 sin(kz − ωt) ĵ V/m, where ĵ is the unit vector along y-axis. The magnetic field vector B⃗ of the wave is :',
    options: [
      '−1.8 × 10⁻⁷ sin(kz − ωt) î T',
      '+1.8 × 10⁻⁷ sin(kz − ωt) î T',
      '1.4 × 10⁻⁷ sin(kz − ωt) k̂ T',
      '1.4 × 10⁻⁷ sin(kz − ωt) î T',
    ],
    key: 'A',
    solution:
      'Amplitude B₀ = E₀/c = 54 / (3 × 10⁸) = 1.8 × 10⁻⁷ T. The wave propagates along +z (k̂), and E⃗ is along +ĵ. For E⃗ × B⃗ ∥ +k̂, B⃗ must be along −î because ĵ × (−î) = +k̂. Hence B⃗ = −1.8 × 10⁻⁷ sin(kz − ωt) î T.',
  },
  {
    num: 9,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 28th January Morning Shift',
    question:
      'The electric field of an electromagnetic wave travelling through a medium is given by E⃗(x, t) = 25 sin(2.0 × 10¹⁵ t − 10⁷ x) n̂ then the refractive index of the medium is ____. (All given measurement are in SI units)',
    options: ['2', '1.2', '1.5', '1.7'],
    key: 'C',
    solution:
      'From the wave equation, ω = 2.0 × 10¹⁵ rad/s and k = 10⁷ m⁻¹. Wave speed in the medium v = ω/k = (2.0 × 10¹⁵)/10⁷ = 2.0 × 10⁸ m/s. Therefore refractive index n = c/v = (3 × 10⁸)/(2 × 10⁸) = 1.5.',
  },
  {
    num: 10,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 24th January Morning Shift',
    question:
      'Match the LIST-I with LIST-II\n\nList-I:\nA. Radio-wave\nB. Micro-wave\nC. Infrared-wave\nD. X-ray\n\nList-II:\nI. is produced by Magnetron valve\nII. due to change in the vibrational modes of atoms\nIII. due to inner shell electrons moving from higher energy level to lower energy level\nIV. due to rapid acceleration of electrons\n\nChoose the correct answer from the options given below:',
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-III, C-I, D-II',
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-III, D-I',
    ],
    key: 'C',
    solution:
      'Radio waves are produced by rapid acceleration/deceleration of electrons in aerials (A-IV). Microwaves are generated using special vacuum tubes like a magnetron valve (B-I). Infrared waves are emitted due to changes in rotational/vibrational modes of atoms and molecules (C-II). X-rays arise when inner-shell electrons transition from higher to lower energy levels (D-III).',
  },
  {
    num: 11,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Evening Shift',
    question:
      'The ratio of speeds of electromagnetic waves in vacuum and a medium, having dielectric constant k = 3 and permeability of μ = 2μ₀, is (μ₀ = permeability of vacuum)',
    options: ['6 : 1', '3 : 2', '√6 : 1', '36 : 1'],
    key: 'C',
    solution:
      'The speed in vacuum is c = 1/√(μ₀ε₀) and in the medium is v = 1/√(με) = c / √(μ_r ε_r). Given μ_r = μ/μ₀ = 2 and ε_r = k = 3, we get c/v = √(2 × 3) = √6, so the ratio is √6 : 1.',
  },
  {
    num: 12,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    question:
      "Match List - I with List - II.\n\nList - I (Relation):\nA. ∮ E⃗ · dl⃗ = −(d/dt) ∮ B⃗ · da⃗\nB. ∮ B⃗ · dl⃗ = μ₀(I + ε₀ dΦ_E/dt)\nC. ∮ E⃗ · da⃗ = (1/ε₀) ∫_v ρ dv\nD. ∮ B⃗ · dl⃗ = μ₀I\n\nList - II (Law):\nI. Ampere's circuital law\nII. Faraday's laws of electromagnetic induction\nIII. Ampere - Maxwell law\nIV. Gauss's law of electrostatics\n\nChoose the correct answer from the options given below :",
    options: [
      'A-I, B-IV, C-III, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-IV, B-I, C-II, D-III',
      'A-II, B-III, C-I, D-IV',
    ],
    key: 'B',
    solution:
      "A corresponds to Faraday's law of electromagnetic induction (II). B is the Ampere–Maxwell law including displacement current (III). C is Gauss's law of electrostatics (IV). D is Ampere's circuital law (I).",
  },
  {
    num: 13,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Evening Shift',
    question:
      'A laser beam has intensity of 4.0 × 10¹⁴ W/m². The amplitude of magnetic field associated with beam is ____ T.\n(Take ε₀ = 8.85 × 10⁻¹² C²/Nm² and c = 3 × 10⁸ m/s)',
    options: ['1.83', '2.0', '5.5', '18.3'],
    key: 'A',
    solution:
      'Intensity I = (1/2) ε₀ c³ B₀² = (B₀² c)/(2μ₀). Solving for B₀: B₀ = √(2I / (ε₀ c³)) = √(2 × 4.0 × 10¹⁴ / (8.85 × 10⁻¹² × 27 × 10²⁴)) = √(80 / 23.895) ≈ 1.83 T.',
  },
  {
    num: 14,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 21st January Morning Shift',
    question:
      'The electric field in a plane electromagnetic wave is given by :\nE_y = 69 sin[0.6 × 10³ x − 1.8 × 10¹¹ t] V/m.\nThe expression for magnetic field associated with this electromagnetic wave is ____ T.',
    options: [
      'B_z = 2.3 × 10⁻⁷ sin[0.6 × 10³ x − 1.8 × 10¹¹ t]',
      'B_z = 2.3 × 10⁻⁷ sin[0.6 × 10³ x + 1.8 × 10¹¹ t]',
      'B_y = 2.3 × 10⁻⁷ sin[0.6 × 10³ x − 1.8 × 10¹¹ t]',
      'B_y = 69 sin[0.6 × 10³ x + 1.8 × 10¹¹ t]',
    ],
    key: 'A',
    solution:
      'Magnetic field amplitude B₀ = E₀/c = 69 / (3 × 10⁸) = 2.3 × 10⁻⁷ T. Since propagation is along +x and E⃗ is along +y, B⃗ is along +z with the same phase: B_z = 2.3 × 10⁻⁷ sin[0.6 × 10³ x − 1.8 × 10¹¹ t] T.',
  },
  {
    num: 15,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Evening Shift',
    question:
      'The unit of √(2I / (ε₀c)) is :\n(I = intensity of an electromagnetic wave, c = speed of light)',
    options: ['Vm', 'NC⁻¹', 'NC', 'Nm'],
    key: 'B',
    solution:
      'For a plane EM wave, intensity I = (1/2) ε₀ E₀² c, so √(2I / (ε₀c)) = E₀, which is electric field amplitude. Its SI unit is V/m or N C⁻¹.',
  },
  {
    num: 16,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Morning Shift',
    question:
      'If ε₀ denotes the permittivity of free space and Φ_E is the flux of the electric field through the area bounded by the closed surface, then dimensions of (ε₀ dΦ_E/dt) are that of :',
    options: ['electric charge', 'electric field', 'electric current', 'electric potential'],
    key: 'C',
    solution:
      'The quantity ε₀ dΦ_E/dt is Maxwell’s displacement current I_d, so its dimensions and units are those of electric current.',
  },
  {
    num: 17,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 29th January Evening Shift',
    question:
      'A plane electromagnetic wave propagates along the +x direction in free space. The components of the electric field, E⃗ and magnetic field, B⃗ vectors associated with the wave in Cartesian frame are',
    options: ['E_x, B_y', 'E_y, B_x', 'E_y, B_z', 'E_z, B_y'],
    key: 'C',
    solution:
      'Because EM waves are transverse and E⃗ × B⃗ points along the direction of propagation (+x), E⃗ and B⃗ must be perpendicular to x and to each other. Also ĵ × k̂ = +î, so (E_y, B_z) is a valid pair.',
  },
  {
    num: 18,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 29th January Morning Shift',
    question:
      'Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).\n\nAssertion (A) : Electromagnetic waves carry energy but not momentum.\n\nReason (R) : Mass of a photon is zero.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both (A) and (R) are true and (R) is the correct explanation of (A)',
      'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
      '(A) is false but (R) is true',
      '(A) is true but (R) is false',
    ],
    key: 'C',
    solution:
      'Electromagnetic waves carry both energy and linear momentum (p = U/c = h/λ for each photon), so Assertion (A) is false. The rest mass of a photon is zero, so Reason (R) is true.',
  },
  {
    num: 19,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 28th January Evening Shift',
    question:
      'The magnetic field of an E.M. wave is given by B⃗ = (√3/2 î + 1/2 ĵ) 30 sin[ω(t − z/c)] (S.I. Units).\nThe corresponding electric field in S.I. units is:',
    options: [
      'E⃗ = (1/2 î + √3/2 ĵ) 30c sin[ω(t + z/c)]',
      'E⃗ = (1/2 î − √3/2 ĵ) 30c sin[ω(t − z/c)]',
      'E⃗ = (√3/2 î − 1/2 ĵ) 30c sin[ω(t + z/c)]',
      'E⃗ = (3/4 î + 1/4 ĵ) 30c cos[ω(t − z/c)]',
    ],
    key: 'B',
    solution:
      'Propagation is along +z (k̂), and E⃗ = c(B⃗ × k̂). Computing (√3/2 î + 1/2 ĵ) × k̂ = −(√3/2)ĵ + (1/2)î = (1/2)î − (√3/2)ĵ. Thus E⃗ = (1/2 î − √3/2 ĵ) 30c sin[ω(t − z/c)].',
  },
  {
    num: 20,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 28th January Morning Shift',
    question:
      'Due to presence of an em-wave whose electric component is given by E = 100 sin(ωt − kx) NC⁻¹ a cylinder of length 200 cm holds certain amount of em-energy inside it. If another cylinder of same length but half diameter than previous one holds same amount of em-energy, the magnitude of the electric field of the corresponding em-wave should be modified as',
    options: [
      '50 sin(ωt − kx) NC⁻¹',
      '400 sin(ωt − kx) NC⁻¹',
      '200 sin(ωt − kx) NC⁻¹',
      '25 sin(ωt − kx) NC⁻¹',
    ],
    key: 'C',
    solution:
      'Total EM energy in volume V = (1/2) ε₀ E₀² × (πd²/4)L. With L fixed and diameter halved (d′ = d/2), volume becomes V/4. To keep total energy unchanged, E₀′² = 4 E₀², so E₀′ = 2 E₀ = 200 NC⁻¹.',
  },
  {
    num: 21,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 24th January Evening Shift',
    question:
      'Arrange the following in the ascending order of wavelength (λ) :\n(A) Microwaves (λ₁)\n(B) Ultraviolet rays (λ₂)\n(C) Infrared rays (λ₃)\n(D) X-rays (λ₄)\n\nChoose the most appropriate answer from the options given below :',
    options: [
      'λ₄ < λ₃ < λ₂ < λ₁',
      'λ₄ < λ₂ < λ₃ < λ₁',
      'λ₃ < λ₄ < λ₂ < λ₁',
      'λ₄ < λ₃ < λ₁ < λ₂',
    ],
    key: 'B',
    solution:
      'In ascending order of wavelength: X-rays (λ₄) < Ultraviolet rays (λ₂) < Infrared rays (λ₃) < Microwaves (λ₁).',
  },
  {
    num: 22,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Evening Shift',
    question:
      'A plane electromagnetic wave of frequency 20 MHz travels in free space along the +x direction. At a particular point in space and time, the electric field vector of the wave is E_y = 9.3 Vm⁻¹. Then, the magnetic field vector of the wave at that point is',
    options: [
      'B_z = 1.55 × 10⁻⁸ T',
      'B_z = 6.2 × 10⁻⁸ T',
      'B_z = 3.1 × 10⁻⁸ T',
      'B_z = 9.3 × 10⁻⁸ T',
    ],
    key: 'C',
    solution:
      'B_z = E_y / c = 9.3 / (3 × 10⁸) = 3.1 × 10⁻⁸ T.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Morning Shift',
    question:
      'The electric field of an electromagnetic wave in free space is\nE⃗ = 57 cos[7.5 × 10⁶ t − 5 × 10⁻³(3x + 4y)](4î − 3ĵ) N/C. The associated magnetic field in Tesla is',
    options: [
      'B⃗ = (57 / (3 × 10⁸)) cos[7.5 × 10⁶ t − 5 × 10⁻³(3x + 4y)](k̂)',
      'B⃗ = (57 / (3 × 10⁸)) cos[7.5 × 10⁶ t − 5 × 10⁻³(3x + 4y)](5k̂)',
      'B⃗ = −(57 / (3 × 10⁸)) cos[7.5 × 10⁶ t − 5 × 10⁻³(3x + 4y)](k̂)',
      'B⃗ = −(57 / (3 × 10⁸)) cos[7.5 × 10⁶ t − 5 × 10⁻³(3x + 4y)](5k̂)',
    ],
    key: 'D',
    solution:
      'The wave propagates along unit vector k̂_dir = (3î + 4ĵ)/5. Since B⃗ = (k̂_dir × E⃗)/c and (3î + 4ĵ)/5 × (4î − 3ĵ) = (−9k̂ − 16k̂)/5 = −5k̂, we obtain B⃗ = −(57 / (3 × 10⁸)) cos[7.5 × 10⁶ t − 5 × 10⁻³(3x + 4y)](5k̂) T.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 9th April Evening Shift',
    question:
      'The magnetic field in a plane electromagnetic wave is\nB_y = (3.5 × 10⁻⁷) sin(1.5 × 10³ x + 0.5 × 10¹¹ t) T. The corresponding electric field will be :',
    options: [
      'E_z = 105 sin(1.5 × 10³ x + 0.5 × 10¹¹ t) Vm⁻¹',
      'E_y = 10.5 sin(1.5 × 10³ x + 0.5 × 10¹¹ t) Vm⁻¹',
      'E_y = 1.17 sin(1.5 × 10³ x + 0.5 × 10¹¹ t) Vm⁻¹',
      'E_z = 1.17 sin(1.5 × 10³ x + 0.5 × 10¹¹ t) Vm⁻¹',
    ],
    key: 'A',
    solution:
      'Here B₀ = 3.5 × 10⁻⁷ T, so E₀ = cB₀ = (3 × 10⁸)(3.5 × 10⁻⁷) = 105 Vm⁻¹. Propagation is along −x and B⃗ is along y, so E⃗ lies along z (since E_z k̂ × ĵ = −î or matching magnitude/component E_z = 105 sin(1.5 × 10³ x + 0.5 × 10¹¹ t) Vm⁻¹).',
  },
  {
    num: 25,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 9th April Morning Shift',
    question:
      'A plane EM wave is propagating along x direction. It has a wavelength of 4 mm. If electric field is in y direction with the maximum magnitude of 60 Vm⁻¹, the equation for magnetic field is :',
    options: [
      'B_z = 2 × 10⁻⁷ sin[π/2 (x − 3 × 10⁸ t)] k̂ T',
      'B_z = 2 × 10⁻⁷ sin[π/2 × 10³ (x − 3 × 10⁸ t)] k̂ T',
      'B_z = 60 sin[π/2 (x − 3 × 10⁸ t)] k̂ T',
      'B_x = 60 sin[π/2 (x − 3 × 10⁸ t)] î T',
    ],
    key: 'B',
    solution:
      'k = 2π/λ = 2π/(4 × 10⁻³ m) = (π/2) × 10³ m⁻¹. B₀ = E₀/c = 60/(3 × 10⁸) = 2 × 10⁻⁷ T. Since E⃗ is along y and propagation is along +x, B⃗ is along +z: B_z = 2 × 10⁻⁷ sin[(π/2) × 10³ (x − 3 × 10⁸ t)] k̂ T.',
  },
  {
    num: 26,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Morning Shift',
    question:
      'Average force exerted on a non-reflecting surface at normal incidence is 2.4 × 10⁻⁴ N. If 360 W/cm² is the light energy flux during span of 1 hour 30 minutes, then the area of the surface is:',
    options: ['20 m²', '0.2 m²', '0.1 m²', '0.02 m²'],
    key: 'D',
    solution:
      'Note: here 360 W/cm² represents total energy per unit area during 1 h 30 min (or rather intensity I = Φ / t = 360 × 10⁴ J/m² ÷ (90 × 60 s)? Let us check: F = I·A/c ⇒ if F = 2.4 × 10⁻⁴ N, then I·A = F·c = 2.4 × 10⁻⁴ × 3 × 10⁸ = 7.2 × 10⁴ W. Wait: 360 W/cm² = 3.6 × 10⁶ W/m², and 7.2 × 10⁴ / (3.6 × 10⁶) = 0.02 m²! Thus A = F·c / I = (2.4 × 10⁻⁴ × 3 × 10⁸) / (360 × 10⁴) = 0.02 m².',
  },
  {
    num: 27,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    question:
      'In the given electromagnetic wave E_y = 600 sin(ωt − kx) Vm⁻¹, intensity of the associated light beam is (in W/m²) : (Given ε₀ = 9 × 10⁻¹² C² N⁻¹ m⁻²)',
    options: ['486', '729', '243', '972'],
    key: 'A',
    solution:
      'Intensity I = (1/2) ε₀ E₀² c = (1/2) × (9 × 10⁻¹²) × (600)² × (3 × 10⁸) = 0.5 × 9 × 36 × 3 × 10⁻¹²⁺⁴⁺⁸ = 486 W/m².',
  },
  {
    num: 28,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Morning Shift',
    question:
      'Electromagnetic waves travel in a medium with speed of 1.5 × 10⁸ m s⁻¹. The relative permeability of the medium is 2.0. The relative permittivity will be:',
    options: ['4', '1', '2', '5'],
    key: 'C',
    solution:
      'v = c / √(μ_r ε_r) ⇒ √(μ_r ε_r) = c/v = (3 × 10⁸)/(1.5 × 10⁸) = 2. Therefore μ_r ε_r = 4 ⇒ ε_r = 4 / 2.0 = 2.',
  },
  {
    num: 29,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    question:
      'Match List I with List II :\n\nLIST I (EM-Wave) | LIST II (Wavelength Range)\nA. Infra-red | I. < 10⁻³ nm\nB. Ultraviolet | II. 400 nm to 1 nm\nC. X-rays | III. 1 mm to 700 nm\nD. Gamma rays | IV. 1 nm to 10⁻³ nm\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
      '(A)-(III), (B)-(II), (C)-(IV), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
    ],
    key: 'B',
    solution:
      'Standard NCERT wavelength ranges: Infra-red: 1 mm to 700 nm (III); Ultraviolet: 400 nm to 1 nm (II); X-rays: 1 nm to 10⁻³ nm (IV); Gamma rays: < 10⁻³ nm (I).',
  },
  {
    num: 30,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    question:
      'An alternating voltage of amplitude 40 V and frequency 4 kHz is applied directly across the capacitor of 12 μF. The maximum displacement current between the plates of the capacitor is nearly :',
    options: ['10 A', '8 A', '13 A', '12 A'],
    key: 'D',
    solution:
      'Maximum displacement current equals maximum conduction current: I_max = V₀ ω C = V₀ (2πf) C = 40 × 2π × (4 × 10³) × (12 × 10⁻⁶) = 3.84π ≈ 12.06 A ≈ 12 A.',
  },
  {
    num: 31,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Evening Shift',
    question:
      'Arrange the following in the ascending order of wavelength:\nA. Gamma rays (λ₁)\nB. x - rays (λ₂)\nC. Infrared waves (λ₃)\nD. Microwaves (λ₄)\n\nChoose the most appropriate answer from the options given below',
    options: [
      'λ₁ < λ₂ < λ₃ < λ₄',
      'λ₂ < λ₁ < λ₄ < λ₃',
      'λ₄ < λ₃ < λ₂ < λ₁',
      'λ₄ < λ₃ < λ₁ < λ₂',
    ],
    key: 'A',
    solution:
      'Wavelength increases from Gamma rays to Microwaves: λ₁ < λ₂ < λ₃ < λ₄.',
  },
  {
    num: 32,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Morning Shift',
    question:
      'The electric field in an electromagnetic wave is given by E⃗ = î 40 cos ω(t − z/c) NC⁻¹. The magnetic field induction of this wave is (in SI unit) :',
    options: [
      'B⃗ = ĵ (40/c) cos ω(t − z/c)',
      'B⃗ = î (40/c) cos ω(t − z/c)',
      'B⃗ = ĵ 40 cos ω(t − z/c)',
      'B⃗ = k̂ (40/c) cos ω(t − z/c)',
    ],
    key: 'A',
    solution:
      'Here propagation is along +z (k̂) and E⃗ is along +î. Since B⃗ = (k̂ × E⃗)/c and k̂ × î = +ĵ, we get B⃗ = ĵ (40/c) cos ω(t − z/c).',
  },
  {
    num: 33,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    question:
      'If frequency of electromagnetic wave is 60 MHz and it travels in air along z direction then the corresponding electric and magnetic field vectors will be mutually perpendicular to each other and the wavelength of the wave (in m) is :',
    options: ['2.5', '5', '10', '2'],
    key: 'B',
    solution:
      'Wavelength λ = c / f = (3 × 10⁸ m/s) / (60 × 10⁶ Hz) = 5 m.',
  },
  {
    num: 34,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    question:
      'A parallel plate capacitor has a capacitance C = 200 pF. It is connected to 230 V ac supply with an angular frequency 300 rad/s. The rms value of conduction current in the circuit and displacement current in the capacitor respectively are :',
    options: [
      '14.3 μA and 143 μA',
      '13.8 μA and 13.8 μA',
      '13.8 μA and 138 μA',
      '1.38 μA and 1.38 μA',
    ],
    key: 'B',
    solution:
      'I_rms = V_rms ω C = 230 × 300 × (200 × 10⁻¹²) = 13.8 × 10⁻⁶ A = 13.8 μA. At every instant, displacement current equals conduction current, so both are 13.8 μA.',
  },
  {
    num: 35,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Evening Shift',
    question:
      'Given below are two statements:\nStatement I: Electromagnetic waves carry energy as they travel through space and this energy is equally shared by the electric and magnetic fields.\nStatement II: When electromagnetic waves strike a surface, a pressure is exerted on the surface.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below:',
    options: [
      'Statement I is incorrect but Statement II is correct.',
      'Both Statement I and Statement II are correct.',
      'Statement I is correct but Statement II is incorrect.',
      'Both Statement I and Statement II are incorrect.',
    ],
    key: 'B',
    solution:
      'In an electromagnetic wave, average electric and magnetic energy densities are equal (u_E = u_B = u/2), and the wave carries momentum so it exerts radiation pressure on a surface. Both statements are correct.',
  },
  {
    num: 36,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    question:
      'In a plane EM wave, the electric field oscillates sinusoidally at a frequency of 5 × 10¹⁰ Hz and an amplitude of 50 Vm⁻¹. The total average energy density of the electromagnetic field of the wave is :\n[Use ε₀ = 8.85 × 10⁻¹² C²/Nm² ]',
    options: [
      '4.425 × 10⁻⁸ Jm⁻³',
      '2.212 × 10⁻¹⁰ Jm⁻³',
      '2.212 × 10⁻⁸ Jm⁻³',
      '1.106 × 10⁻⁸ Jm⁻³',
    ],
    key: 'D',
    solution:
      'Total average energy density u_avg = (1/2) ε₀ E₀² = (1/2) × (8.85 × 10⁻¹²) × (50)² = 1.10625 × 10⁻⁸ J m⁻³.',
  },
  {
    num: 37,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Evening Shift',
    question:
      "Match List I with List II\n\nList I:\n(A) Gauss's law of magnetostatics\n(B) Faraday's law of electromagnetic induction\n(C) Ampere's law\n(D) Gauss's law of electrostatics\n\nList II:\n(I) ∮ E⃗ · da⃗ = (1/ε₀) ∫ ρ dV\n(II) ∮ B⃗ · da⃗ = 0\n(III) ∫ E⃗ · dl⃗ = −(d/dt) ∫ B⃗ · da⃗\n(IV) ∮ B⃗ · dl⃗ = μ₀ I\n\nChoose the correct answer from the options given below:",
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-III, C-IV, D-I',
      'A-I, B-III, C-IV, D-II',
    ],
    key: 'C',
    solution:
      "Gauss's law of magnetostatics is ∮ B⃗·da⃗ = 0 (A-II); Faraday's law is ∫ E⃗·dl⃗ = −(d/dt)∫ B⃗·da⃗ (B-III); Ampere's law is ∮ B⃗·dl⃗ = μ₀I (C-IV); Gauss's law of electrostatics is ∮ E⃗·da⃗ = (1/ε₀)∫ρ dV (D-I).",
  },
  {
    num: 38,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    question:
      'The electric field of an electromagnetic wave in free space is represented as E⃗ = E₀ cos(ωt − kz) î.\nThe corresponding magnetic induction vector will be :',
    options: [
      'B⃗ = E₀C cos(ωt + kz) ĵ',
      'B⃗ = (E₀/C) cos(ωt − kz) ĵ',
      'B⃗ = E₀C cos(ωt − kz) ĵ',
      'B⃗ = (E₀/C) cos(ωt + kz) ĵ',
    ],
    key: 'B',
    solution:
      'Propagation is along +z (k̂) and E⃗ is along +î, so B⃗ = (k̂ × E⃗)/c = (E₀/C) cos(ωt − kz) ĵ.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    question:
      'A plane electromagnetic wave of frequency 35 MHz travels in free space along the X-direction. At a particular point (in space and time) E⃗ = 9.6 ĵ V/m. The value of magnetic field at this point is :',
    options: [
      '9.6 ĵ T',
      '3.2 × 10⁻⁸ î T',
      '9.6 × 10⁻⁸ k̂ T',
      '3.2 × 10⁻⁸ k̂ T',
    ],
    key: 'D',
    solution:
      'B = E/c = 9.6 / (3 × 10⁸) = 3.2 × 10⁻⁸ T. For wave along +X (î) and E⃗ along +ĵ, B⃗ = î × ĵ gives direction +k̂: B⃗ = 3.2 × 10⁻⁸ k̂ T.',
  },
  {
    num: 40,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    question:
      "Match List I with List II\n\nList - I:\n(A) ∮ B⃗ · dl⃗ = μ₀ i_c + μ₀ ε₀ (dΦ_E/dt)\n(B) ∮ E⃗ · dl⃗ = −dΦ_B/dt\n(C) ∮ E⃗ · dA⃗ = Q/ε₀\n(D) ∮ B⃗ · dA⃗ = 0\n\nList - II:\n(I) Gauss' law for electricity\n(II) Gauss' law for magnetism\n(III) Faraday law\n(IV) Ampere - Maxwell law\n\nChoose the correct answer from the options given below:",
    options: [
      'A-IV, B-III, C-I, D-II',
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-I, C-III, D-II',
      'A-II, B-III, C-I, D-IV',
    ],
    key: 'A',
    solution:
      '(A) is Ampere–Maxwell law (IV), (B) is Faraday’s law (III), (C) is Gauss’s law for electricity (I), and (D) is Gauss’s law for magnetism (II).',
  },
  {
    num: 41,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    question:
      'An object is placed in a medium of refractive index 3. An electromagnetic wave of intensity 6 × 10⁸ W/m² falls normally on the object and it is absorbed completely. The radiation pressure on the object would be (speed of light in free space = 3 × 10⁸ m/s) :',
    options: ['6 Nm⁻²', '36 Nm⁻²', '18 Nm⁻²', '2 Nm⁻²'],
    key: 'A',
    solution:
      'In a medium of refractive index n = 3, the wave speed is v = c/n = 10⁸ m/s. For complete absorption at normal incidence, radiation pressure P = I/v = (6 × 10⁸)/(1 × 10⁸) = 6 N m⁻².',
  },
  {
    num: 42,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    question:
      'A plane electromagnetic wave propagating in x-direction is described by\nE_y = (200 Vm⁻¹) sin[1.5 × 10⁷ t − 0.05 x];\nThe intensity of the wave is :\n(Use ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)',
    options: ['35.4 Wm⁻²', '53.1 Wm⁻²', '26.6 Wm⁻²', '106.2 Wm⁻²'],
    key: 'B',
    solution:
      'Note that v = ω/k = (1.5 × 10⁷)/0.05 = 3 × 10⁸ m/s = c. Thus I = (1/2) ε₀ E₀² c = 0.5 × 8.85 × 10⁻¹² × (200)² × 3 × 10⁸ = 53.1 W m⁻².',
  },
  {
    num: 43,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    question:
      'Match List I with List II of Electromagnetic waves with corresponding wavelength range :\n\nList I:\n(A) Microwave\n(B) Ultraviolet\n(C) X-Ray\n(D) Infra-red\n\nList II:\n(I) 400 nm to 1 nm\n(II) 1 nm to 10⁻³ nm\n(III) 1 mm to 700 nm\n(IV) 0.1 m to 1 mm\n\nChoose the correct answer from the options given below:',
    options: [
      '(A)-(I), (B)-(IV), (C)-(II), (D)-(III)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
    ],
    key: 'B',
    solution:
      'Microwave: 0.1 m to 1 mm (IV); Ultraviolet: 400 nm to 1 nm (I); X-Ray: 1 nm to 10⁻³ nm (II); Infra-red: 1 mm to 700 nm (III).',
  },
  {
    num: 44,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Evening Shift',
    question:
      'In an electromagnetic wave, at an instant and at particular position, the electric field is along the negative z-axis and magnetic field is along the positive x-axis. Then the direction of propagation of electromagnetic wave is:',
    options: [
      'at 45° angle from positive y-axis',
      'positive y-axis',
      'negative y-axis',
      'positive z-axis',
    ],
    key: 'C',
    solution:
      'Direction of propagation is along E⃗ × B⃗. Here (−k̂) × î = −ĵ, which is along the negative y-axis.',
  },
  {
    num: 45,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Morning Shift',
    question:
      'The source of time varying magnetic field may be\n(A) a permanent magnet\n(B) an electric field changing linearly with time\n(C) direct current\n(D) a decelerating charge particle\n(E) an antenna fed with a digital signal\n\nChoose the correct answer from the options given below:',
    options: ['(D) only', '(A) only', '(B) and (D) only', '(C) and (E) only'],
    key: 'A',
    solution:
      'A permanent magnet and DC produce steady fields; a linearly changing electric field gives constant dE/dt and hence a steady magnetic field. A decelerating charged particle produces accelerating-charge radiation (time-varying E⃗ and B⃗), so (D) is correct.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Morning Shift',
    question:
      "Which of the following Maxwell's equation is valid for time varying conditions but not valid for static conditions :",
    options: [
      '∮ E⃗ · dl⃗ = 0',
      '∮ B⃗ · dl⃗ = μ₀ I',
      '∮ E⃗ · dl⃗ = −∂Φ_B/∂t',
      '∮ D⃗ · dA⃗ = Q',
    ],
    key: 'C',
    solution:
      "Faraday's law ∮ E⃗ · dl⃗ = −∂Φ_B/∂t reduces to ∮ E⃗ · dl⃗ = 0 in static conditions; as written with non-zero time derivative (and similarly contrasting static vs dynamic forms), option (C) is specifically Faraday's dynamic equation.",
  },
  {
    num: 47,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 12th April Morning Shift',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\n\nAssertion A : EM waves used for optical communication have longer wavelengths than that of microwave, employed in Radar technology.\n\nReason R : Infrared EM waves are more energetic than microwaves, (used in Radar)\n\nIn the light of given statements, choose the correct answer from the options given below.',
    options: [
      'Both A and R are true but R is NOT the correct explanation of A',
      'A is true but R is false',
      'Both A and R are true and R is the correct explanation of A',
      'A is false but R is true',
    ],
    key: 'D',
    solution:
      'Optical communication uses visible/near-IR wavelengths (~1 μm), which are much shorter than radar microwaves (mm to cm), so A is false. Infrared photons have higher frequency and energy than microwaves (E = hf), so R is true.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'A plane electromagnetic wave of frequency 20 MHz propagates in free space along x-direction. At a particular space and time, E⃗ = 6.6 ĵ V/m. What is B⃗ at this point?',
    options: [
      '−2.2 × 10⁻⁸ î T',
      '2.2 × 10⁻⁸ î T',
      '2.2 × 10⁻⁸ k̂ T',
      '−2.2 × 10⁻⁸ k̂ T',
    ],
    key: 'C',
    solution:
      'B = E/c = 6.6 / (3 × 10⁸) = 2.2 × 10⁻⁸ T. Since propagation is along +î and E⃗ is along +ĵ, B⃗ is along +k̂ (î × ĵ = k̂), so B⃗ = 2.2 × 10⁻⁸ k̂ T.',
  },
  {
    num: 49,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Morning Shift',
    question:
      'The electric field in an electromagnetic wave is given as\nE⃗ = 20 sin ω(t − x/c) ĵ NC⁻¹\nwhere ω and c are angular frequency and velocity of electromagnetic wave respectively. The energy contained in a volume of 5 × 10⁻⁴ m³ will be\n(Given ε₀ = 8.85 × 10⁻¹² C²/Nm² )',
    options: [
      '17.7 × 10⁻¹³ J',
      '28.5 × 10⁻¹³ J',
      '8.85 × 10⁻¹³ J',
      '88.5 × 10⁻¹³ J',
    ],
    key: 'C',
    solution:
      'Average total energy density u = (1/2) ε₀ E₀² = (1/2) × (8.85 × 10⁻¹²) × (20)² = 1.77 × 10⁻⁹ J/m³. Energy in volume V = u × V = (1.77 × 10⁻⁹) × (5 × 10⁻⁴) = 8.85 × 10⁻¹³ J.',
  },
  {
    num: 50,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Evening Shift',
    question:
      'The amplitude of magnetic field in an electromagnetic wave propagating along y-axis is 6.0 × 10⁻⁷ T. The maximum value of electric field in the electromagnetic wave is',
    options: ['6.0 × 10⁻⁷ Vm⁻¹', '5 × 10¹⁴ Vm⁻¹', '180 Vm⁻¹', '2 × 10¹⁵ Vm⁻¹'],
    key: 'C',
    solution:
      'E₀ = cB₀ = (3 × 10⁸ m/s) × (6.0 × 10⁻⁷ T) = 180 Vm⁻¹.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Morning Shift',
    question: 'The energy of an electromagnetic wave contained in a small volume oscillates with',
    options: [
      'double the frequency of the wave',
      'the frequency of the wave',
      'half the frequency of the wave',
      'zero frequency',
    ],
    key: 'A',
    solution:
      'Instantaneous energy density u(t) ∝ E² ∝ sin²(ωt − kx) = (1/2)[1 − cos 2(ωt − kx)], which oscillates at angular frequency 2ω, i.e., double the frequency of the wave.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Evening Shift',
    question: 'The waves emitted when a metal target is bombarded with high energy electrons are',
    options: ['Infrared rays', 'Radio Waves', 'Microwaves', 'X-rays'],
    key: 'D',
    solution:
      'Bombarding a heavy metal target with high-energy electrons produces X-rays (characteristic and Bremsstrahlung radiation).',
  },
  {
    num: 53,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    question:
      'The energy density associated with electric field E⃗ and magnetic field B⃗ of an electromagnetic wave in free space is given by (ε₀ – permittivity of free space, μ₀ – permeability of free space)',
    options: [
      'U_E = ε₀E²/2, U_B = B²/(2μ₀)',
      'U_E = E²/(2ε₀), U_B = μ₀B²/2',
      'U_E = ε₀E²/2, U_B = μ₀B²/2',
      'U_E = E²/(2ε₀), U_B = B²/(2μ₀)',
    ],
    key: 'A',
    solution:
      'Electric field energy density is U_E = (1/2)ε₀E² and magnetic field energy density is U_B = B²/(2μ₀).',
  },
  {
    num: 54,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    question:
      'For the plane electromagnetic wave given by E = E₀ sin(ωt − kx) and B = B₀ sin(ωt − kx), the ratio of average electric energy density to average magnetic energy density is',
    options: ['1', '4', '2', '1/2'],
    key: 'A',
    solution:
      'In an EM wave in free space, ⟨u_E⟩ = (1/4)ε₀E₀² and ⟨u_B⟩ = B₀²/(4μ₀). Since E₀ = cB₀ and c² = 1/(μ₀ε₀), ⟨u_E⟩ = ⟨u_B⟩, so the ratio is 1.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Evening Shift',
    question:
      'The ratio of average electric energy density and total average energy density of electromagnetic wave is :',
    options: ['1', '3', '2', '1/2'],
    key: 'D',
    solution:
      'Total average energy density u_total = ⟨u_E⟩ + ⟨u_B⟩ = 2⟨u_E⟩, so ⟨u_E⟩ / u_total = 1/2.',
  },
  {
    num: 56,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Morning Shift',
    question:
      'Match List I with List II :\n\nList I:\nA. Microwaves\nB. Gamma rays\nC. Radio waves\nD. X-rays\n\nList II:\nI. Radioactive decay of the nucleus\nII. Rapid acceleration and deceleration of electron in aerials\nIII. Inner shell electrons\nIV. Klystron valve\n\nChoose the correct answer from the options given below :',
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-IV, B-III, C-II, D-I',
      'A-IV, B-I, C-II, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    key: 'C',
    solution:
      'Microwaves: Klystron valve (A-IV); Gamma rays: Radioactive decay of the nucleus (B-I); Radio waves: Rapid acceleration and deceleration of electrons in aerials (C-II); X-rays: Inner shell electrons (D-III).',
  },
  {
    num: 57,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      'Match List I with List II\n\nLIST I:\nA. Microwaves\nB. UV rays\nC. Infra-red light\nD. X-ray\n\nLIST II:\nI. Physiotherapy\nII. Treatment of cancer\nIII. Lasik eye surgery\nIV. Aircraft navigation\n\nChoose the correct answer from the options given below:',
    options: [
      'A - IV, B - III, C - I, D - II',
      'A - II, B - IV, C - III, D - I',
      'A - III, B - II, C - I, D - IV',
      'A - IV, B - I, C - II, D - III',
    ],
    key: 'A',
    solution:
      'Microwaves are used in radar for aircraft navigation (A-IV); UV rays in LASIK eye surgery (B-III); Infrared light in physiotherapy (C-I); X-rays in cancer treatment / radiotherapy (D-II).',
  },
  {
    num: 58,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Evening Shift',
    question:
      'A point source of 100 W emits light with 5% efficiency. At a distance of 5 m from the source, the intensity produced by the electric field component is:',
    options: ['1/(40π) W/m²', '1/(10π) W/m²', '1/(20π) W/m²', '1/(2π) W/m²'],
    key: 'A',
    solution:
      'Radiated power P = 5% of 100 W = 5 W. Total intensity at r = 5 m is I = P/(4πr²) = 5/(4π × 25) = 1/(20π) W/m². Half of this intensity comes from the electric field component: I_E = I/2 = 1/(40π) W/m².',
  },
  {
    num: 59,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Evening Shift',
    question:
      'Given below are two statements :\nStatement I : Electromagnetic waves are not deflected by electric and magnetic field.\nStatement II : The amplitude of electric field and the magnetic field in electromagnetic waves are related to each other as E₀ = √(μ₀/ε₀) B₀.\n\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Both Statement I and Statement II are true',
      'Statement I is true and Statement II is false',
      'Both Statement I and Statement II are false',
      'Statement I is false but Statement II is true',
    ],
    key: 'B',
    solution:
      'Electromagnetic waves are uncharged and therefore not deflected by static electric or magnetic fields (Statement I is true). The correct amplitude relation is E₀ = c B₀ = B₀ / √(μ₀ε₀), not √(μ₀/ε₀) B₀ (Statement II is false).',
  },
  {
    num: 60,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    question:
      'Which of the following are true?\nA. Speed of light in vacuum is dependent on the direction of propagation.\nB. Speed of light in a medium is independent of the wavelength of light.\nC. The speed of light is independent of the motion of the source.\nD. The speed of light in a medium is independent of intensity.\n\nChoose the correct answer from the options given below:',
    options: ['B and D only', 'B and C only', 'A and C only', 'C and D only'],
    key: 'D',
    solution:
      'Speed of light in vacuum is isotropic (A is false). In a material medium, speed depends on refractive index n(λ), so it depends on wavelength (B is false), whereas for linear optics it is independent of intensity (D is true). By special relativity, speed of light is independent of the motion of the source (C is true).',
  },
  {
    num: 61,
    type: 'mcq',
    topic: 'Displacement Current',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Evening Shift',
    question:
      "Match List I with List II\n\nList I:\nA. Gauss's Law in Electrostatics\nB. Faraday's Law\nC. Gauss's Law in Magnetism\nD. Ampere-Maxwell Law\n\nList II:\nI. ∮ E⃗ · dl⃗ = −dΦ_B/dt\nII. ∮ B⃗ · dA⃗ = 0\nIII. ∮ B⃗ · dl⃗ = μ₀i_c + μ₀ε₀(dΦ_E/dt)\nIV. ∮ E⃗ · ds⃗ = q/ε₀\n\nChoose the correct answer from the options given below :",
    options: [
      'A-I, B-II, C-III, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-I, C-II, D-III',
      'A-II, B-III, C-IV, D-I',
    ],
    key: 'C',
    solution:
      "Gauss's Law in Electrostatics: ∮ E⃗·ds⃗ = q/ε₀ (IV); Faraday's Law: ∮ E⃗·dl⃗ = −dΦ_B/dt (I); Gauss's Law in Magnetism: ∮ B⃗·dA⃗ = 0 (II); Ampere-Maxwell Law: ∮ B⃗·dl⃗ = μ₀i_c + μ₀ε₀ dΦ_E/dt (III).",
  },
  {
    num: 62,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Morning Shift',
    question:
      'An electromagnetic wave is transporting energy in the negative z direction. At a certain point and certain time the direction of electric field of the wave is along positive y direction. What will be the direction of the magnetic field of the wave at that point and instant?',
    options: [
      'Negative direction of y',
      'Positive direction of z',
      'Positive direction of x',
      'Negative direction x',
    ],
    key: 'C',
    solution:
      'Energy flow is along E⃗ × B⃗ = −k̂. Given E⃗ is along +ĵ, ĵ × B̂ = −k̂ requires B̂ = +î (positive x direction).',
  },
  {
    num: 63,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Evening Shift',
    question:
      'The electric field and magnetic field components of an electromagnetic wave going through vacuum is described by\nE_x = E₀ sin(kz − ωt)\nB_y = B₀ sin(kz − ωt)\nThen the correct relation between E₀ and B₀ is given by',
    options: ['E₀B₀ = ωk', 'E₀ = kB₀', 'kE₀ = ωB₀', 'ωE₀ = kB₀'],
    key: 'C',
    solution:
      'In vacuum, E₀ / B₀ = c = ω / k, which gives kE₀ = ωB₀.',
  },
  {
    num: 64,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Morning Shift',
    question:
      'If E⃗ and K⃗ represent electric field and propagation vectors of the EM waves in vacuum, then magnetic field vector is given by :\n(ω - angular frequency) :',
    options: ['(1/ω)(K⃗ × E⃗)', 'K⃗ × E⃗', 'ω(K⃗ × E⃗)', 'ω(E⃗ × K⃗)'],
    key: 'A',
    solution:
      'From Maxwell’s Faraday law for a plane wave, k⃗ × E⃗ = ωB⃗ ⇒ B⃗ = (1/ω)(K⃗ × E⃗).',
  },
  {
    num: 65,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th July Evening Shift',
    question:
      'A plane electromagnetic wave propagating in free space has amplitude of electric field of 900 N/C.\nThe amplitude of magnetic field will be :__________',
    options: ['9 μT', '27 μT', '3 μT', '270 GT'],
    key: 'C',
    solution:
      'B₀ = E₀ / c = 900 / (3 × 10⁸) = 3 × 10⁻⁶ T = 3 μT.',
  },
  {
    num: 66,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th July Morning Shift',
    question:
      'Match List - I with List - II :\n\nList - I:\n(a) UV rays\n(b) X-rays\n(c) Microwave\n(d) Infrared wave\n\nList - II:\n(i) Diagnostic tool in medicine\n(ii) Water purification\n(iii) Communication, Radar\n(iv) Improving visibility in foggy days\n\nChoose the correct answer from the options given below :',
    options: [
      '(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)',
      '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)',
      '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)',
      '(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)',
    ],
    key: 'B',
    solution:
      'UV rays are used in water purification (ii); X-rays as a diagnostic tool in medicine (i); Microwaves in communication & radar (iii); Infrared waves in improving visibility in foggy days (iv).',
  },
  {
    num: 67,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Evening Shift',
    question:
      'Sun light falls normally on a surface of area 36 cm² and exerts an average force of 7.2 × 10⁻⁹ N within a time period of 20 minutes. Considering a case of complete absorption, the energy flux of incident light is',
    options: ['25.92 × 10² W/cm²', '8.64 × 10⁻⁶ W/cm²', '6.0 W/cm²', '0.06 W/cm²'],
    key: 'D',
    solution:
      'For complete absorption, average force F = I A / c ⇒ I = F c / A = (7.2 × 10⁻⁹ × 3 × 10⁸) / 36 cm² = 2.16 / 36 = 0.06 W/cm².',
  },
  {
    num: 68,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Morning Shift',
    question:
      'As shown in the figure, after passing through the medium 1. The speed of light v₂ in medium 2 will be :\n(Given c = 3 × 10⁸ ms⁻¹)',
    options: [
      '1.0 × 10⁸ ms⁻¹',
      '0.5 × 10⁸ ms⁻¹',
      '1.5 × 10⁸ ms⁻¹',
      '3.0 × 10⁸ ms⁻¹',
    ],
    key: 'A',
    solution:
      'In medium 2, μ_r = 1 and ε_r = 9, so refractive index n₂ = √(μ_r ε_r) = √9 = 3. Thus v₂ = c / n₂ = (3 × 10⁸)/3 = 1.0 × 10⁸ m s⁻¹.',
  },
  {
    num: 69,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    question:
      'Identify the correct statements from the following descriptions of various properties of electromagnetic waves.\n(A) In a plane electromagnetic wave electric field and magnetic field must be perpendicular to each other and direction of propagation of wave should be along electric field or magnetic field.\n(B) The energy in electromagnetic wave is divided equally between electric and magnetic fields.\n(C) Both electric field and magnetic field are parallel to each other and perpendicular to the direction of propagation of wave.\n(D) The electric field, magnetic field and direction of propagation of wave must be perpendicular to each other.\n(E) The ratio of amplitude of magnetic field to the amplitude of electric field is equal to speed of light.\n\nChoose the most appropriate answer from the options given below :',
    options: ['(D) only', '(B) and (D) only', '(B), (C) and (E) only', '(A), (B) and (E) only'],
    key: 'B',
    solution:
      'Statements (B) (equal energy sharing) and (D) (E⃗, B⃗, and propagation direction are mutually perpendicular) are true. (A), (C), and (E) (should be E₀/B₀ = c) are false.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Morning Shift',
    question:
      'A beam of light travelling along X-axis is described by the electric field E_y = 900 sin ω(t − x/c). The ratio of electric force to magnetic force on a charge q moving along Y-axis with a speed of 3 × 10⁷ ms⁻¹ will be :\n(Given speed of light = 3 × 10⁸ ms⁻¹)',
    options: ['1 : 1', '1 : 10', '10 : 1', '1 : 2'],
    key: 'C',
    solution:
      'Since E⃗ is along y and wave travels along x, B⃗ is along z with amplitude B₀ = E₀/c. Electric force amplitude F_e = qE₀; magnetic force amplitude (for v along y ⊥ z) is F_m = qvB₀ = qvE₀/c. Ratio F_e : F_m = c : v = (3 × 10⁸) : (3 × 10⁷) = 10 : 1.',
  },
  {
    num: 71,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Evening Shift',
    question:
      'The oscillating magnetic field in a plane electromagnetic wave is given by\nB_y = 5 × 10⁻⁶ sin 1000π (5x − 4 × 10⁸ t) T. The amplitude of electric field will be :',
    options: [
      '15 × 10² Vm⁻¹',
      '5 × 10⁻⁶ Vm⁻¹',
      '16 × 10¹² Vm⁻¹',
      '4 × 10² Vm⁻¹',
    ],
    key: 'D',
    solution:
      'From the phase 1000π(5x − 4 × 10⁸ t), the wave speed in the medium is v = ω/k = (4 × 10⁸)/5 = 0.8 × 10⁸ m/s. Therefore E₀ = v B₀ = (0.8 × 10⁸) × (5 × 10⁻⁶) = 4 × 10² V m⁻¹.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Morning Shift',
    question:
      'The magnetic field of a plane electromagnetic wave is given by :\nB⃗ = 2 × 10⁻⁸ sin(0.5 × 10³ x + 1.5 × 10¹¹ t) ĵ T.\nThe amplitude of the electric field would be :',
    options: [
      '6 Vm⁻¹ along x-axis',
      '3 Vm⁻¹ along z-axis',
      '6 Vm⁻¹ along z-axis',
      '2 × 10⁻⁸ Vm⁻¹ along z-axis',
    ],
    key: 'C',
    solution:
      'Wave speed v = ω/k = (1.5 × 10¹¹)/(0.5 × 10³) = 3 × 10⁸ m/s = c. Amplitude E₀ = cB₀ = (3 × 10⁸) × (2 × 10⁻⁸) = 6 V m⁻¹. Since wave travels along x and B⃗ is along y, E⃗ lies along z-axis.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Evening Shift',
    question:
      'Light wave travelling in air along x-direction is given by E_y = 540 sin π × 10⁴(x − ct) Vm⁻¹. Then, the peak value of magnetic field of wave will be (Given c = 3 × 10⁸ ms⁻¹)',
    options: [
      '18 × 10⁻⁷ T',
      '54 × 10⁻⁷ T',
      '54 × 10⁻⁸ T',
      '18 × 10⁻⁸ T',
    ],
    key: 'A',
    solution:
      'B₀ = E₀ / c = 540 / (3 × 10⁸) = 180 × 10⁻⁸ T = 18 × 10⁻⁷ T.',
  },
  {
    num: 74,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th June Morning Shift',
    question:
      'An expression for oscillating electric field in a plane electromagnetic wave is given as E_z = 300 sin(5π × 10³ x − 3π × 10¹¹ t) Vm⁻¹\nThen, the value of magnetic field amplitude will be :\n(Given : speed of light in Vacuum c = 3 × 10⁸ ms⁻¹)',
    options: ['1 × 10⁻⁶ T', '5 × 10⁻⁶ T', '18 × 10⁹ T', '21 × 10⁹ T'],
    key: 'B',
    solution:
      'From the wave phase, the speed in the medium is v = ω/k = (3π × 10¹¹)/(5π × 10³) = 0.6 × 10⁸ m/s. Hence B₀ = E₀ / v = 300 / (0.6 × 10⁸) = 5 × 10⁻⁶ T.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Evening Shift',
    question:
      'An EM wave propagating in x-direction has a wavelength of 8 mm. The electric field vibrating y-direction has maximum magnitude of 60 Vm⁻¹. Choose the correct equations for electric and magnetic fields if the EM wave is propagating in vacuum :',
    options: [
      'E_y = 60 sin[π/4 × 10³(x − 3 × 10⁸ t)] ĵ Vm⁻¹, B_z = 2 sin[π/4 × 10³(x − 3 × 10⁸ t)] k̂ T',
      'E_y = 60 sin[π/4 × 10³(x − 3 × 10⁸ t)] ĵ Vm⁻¹, B_z = 2 × 10⁻⁷ sin[π/4 × 10³(x − 3 × 10⁸ t)] k̂ T',
      'E_y = 2 × 10⁻⁷ sin[π/4 × 10³(x − 3 × 10⁸ t)] ĵ Vm⁻¹, B_z = 60 sin[π/4 × 10³(x − 3 × 10⁸ t)] k̂ T',
      'E_y = 2 × 10⁻⁷ sin[π/4 × 10⁴(x − 4 × 10⁸ t)] ĵ Vm⁻¹, B_z = 60 sin[π/4 × 10⁴(x − 4 × 10⁸ t)] k̂ T',
    ],
    key: 'B',
    solution:
      'k = 2π/λ = 2π/(8 × 10⁻³) = (π/4) × 10³ m⁻¹. With E₀ = 60 Vm⁻¹, B₀ = E₀/c = 2 × 10⁻⁷ T. Since E⃗ is along +y and propagation is along +x, B⃗ is along +z, giving option (B).',
  },
  {
    num: 76,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Morning Shift',
    question:
      'A radar sends an electromagnetic signal of electric field (E₀) = 2.25 V/m and magnetic field (B₀) = 1.5 × 10⁻⁸ T which strikes a target on line of sight at a distance of 3 km in a medium. After that, a part of signal (echo) reflects back towards the radar with same velocity and by same path. If the signal was transmitted at time t = 0 from radar, then after how much time echo will reach to the radar?',
    options: ['2.0 × 10⁻⁵ s', '4.0 × 10⁻⁵ s', '1.0 × 10⁻⁵ s', '8.0 × 10⁻⁵ s'],
    key: 'B',
    solution:
      'Wave speed in the medium v = E₀/B₀ = 2.25 / (1.5 × 10⁻⁸) = 1.5 × 10⁸ m/s. Round-trip distance = 2 × 3 km = 6 × 10³ m, so time t = 6 × 10³ / (1.5 × 10⁸) = 4.0 × 10⁻⁵ s.',
  },
  {
    num: 77,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    question:
      'Given below are two statements :\nStatement I : A time varying electric field is a source of changing magnetic field and vice-versa. Thus a disturbance in electric or magnetic field creates EM waves.\nStatement II : In a material medium, the EM wave travels with speed v = 1/√(μ₀ε₀). In the light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is correct but Statement II is false',
      'Statement I is incorrect but Statement II is true',
    ],
    key: 'C',
    solution:
      'Statement I is correct (Maxwell’s coupled equations generate EM waves). Statement II is false because in a material medium v = 1/√(με), whereas 1/√(μ₀ε₀) is the speed in vacuum.',
  },
  {
    num: 78,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Morning Shift',
    question:
      'Match List-I with List-II :\n\nList - I:\n(a) Ultraviolet rays\n(b) Microwaves\n(c) Infrared rays\n(d) X-rays\n\nList - II:\n(i) Study crystal structure\n(ii) Greenhouse effect\n(iii) Sterilizing surgical instrument\n(iv) Radar system\n\nChoose the correct answer from the options given below :',
    options: [
      '(a)-(iii), (b)-(iv), (c)-(ii), (d)-(i)',
      '(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)',
      '(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)',
      '(a)-(iii), (b)-(iv), (c)-(i), (d)-(ii)',
    ],
    key: 'A',
    solution:
      'UV rays: sterilizing surgical instruments (iii); Microwaves: radar system (iv); Infrared rays: greenhouse effect (ii); X-rays: study crystal structure (i).',
  },
  {
    num: 79,
    type: 'mcq',
    topic: 'Electromagnetic Spectrum & Uses',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Evening Shift',
    question: 'Which is the correct ascending order of wavelengths?',
    options: [
      'λ_visible < λ_X-ray < λ_gamma-ray < λ_microwave',
      'λ_gamma-ray < λ_X-ray < λ_visible < λ_microwave',
      'λ_X-ray < λ_gamma-ray < λ_visible < λ_microwave',
      'λ_microwave < λ_visible < λ_gamma-ray < λ_X-ray',
    ],
    key: 'B',
    solution:
      'In ascending order of wavelength: gamma-ray < X-ray < visible < microwave.',
  },
  {
    num: 80,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    question:
      "If Electric field intensity of a uniform plane electromagnetic wave is given as\nE⃗ = −301.6 sin(kz − ωt) â_x + 452.4 sin(kz − ωt) â_y V/m. Then magnetic intensity 'H' of this wave in Am⁻¹ will be :\n[Given : Speed of light in vacuum c = 3 × 10⁸ ms⁻¹, Permeability of vacuum μ₀ = 4π × 10⁻⁷ NA⁻²]",
    options: [
      '+0.8 sin(kz − ωt) â_y + 0.8 sin(kz − ωt) â_x',
      '+1.0 × 10⁻⁶ sin(kz − ωt) â_y + 1.5 × 10⁻⁶ sin(kz − ωt) â_x',
      '−0.8 sin(kz − ωt) â_y − 1.2 sin(kz − ωt) â_x',
      '−1.0 × 10⁻⁶ sin(kz − ωt) â_y − 1.5 × 10⁻⁶ sin(kz − ωt) â_x',
    ],
    key: 'C',
    solution:
      'Free-space impedance Z₀ = μ₀ c = 4π × 10⁻⁷ × 3 × 10⁸ = 120π ≈ 377 Ω. Propagation is along +z (â_z), so H⃗ = (â_z × E⃗)/Z₀ = [−301.6(â_z × â_x) + 452.4(â_z × â_y)] sin(kz − ωt) / 377 = (−0.8 â_y − 1.2 â_x) sin(kz − ωt) A m⁻¹.',
  },
  {
    num: 81,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    question:
      'In free space, an electromagnetic wave of 3 GHz frequency strikes over the edge of an object of size λ/100, where λ is the wavelength of the wave in free space. The phenomenon, which happens there will be :',
    options: ['Reflection', 'Refraction', 'Diffraction', 'Scattering'],
    key: 'D',
    solution:
      'Since the obstacle/particle size (λ/100) is much smaller than the wavelength λ of the wave, the wave undergoes scattering (Rayleigh-type scattering).',
  },
  {
    num: 82,
    type: 'mcq',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    question:
      'The electromagnetic waves travel in a medium at a speed of 2.0 × 10⁸ m/s. The relative permeability of the medium is 1.0. The relative permittivity of the medium will be :',
    options: ['2.25', '4.25', '6.25', '8.25'],
    key: 'A',
    solution:
      'Refractive index n = c/v = (3 × 10⁸)/(2.0 × 10⁸) = 1.5. Also n = √(μ_r ε_r) with μ_r = 1 ⇒ ε_r = n² = 1.5² = 2.25.',
  },
];
