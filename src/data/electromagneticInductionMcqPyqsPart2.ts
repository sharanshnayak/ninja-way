import { RawEMIQuestion } from './electromagneticInductionMcqPyqsPart1';

export const RAW_EMI_MCQ_PYQS_PART2: RawEMIQuestion[] = [
  {
    num: 55,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 4th September Morning Slot',
    question:
      "A small bar magnet is moved through a coil at constant speed from one end to the other. Which of the following series of observations will be seen on the galvanometer G attached across the coil?\nThree positions shown describe :\n(a) the magnet's entry\n(b) magnet is completely inside and\n(c) magnet's exit.",
    options: ['Series (A)', 'Series (B)', 'Series (C)', 'Series (D)'],
    key: 'C',
    solution:
      'At entry (a), magnetic flux increases and induces a current causing deflection to one side (right). When completely inside the long coil (b), magnetic flux is constant so the galvanometer shows zero deflection. At exit (c), flux decreases so the current reverses and deflects to the opposite side (left), matching series (C).',
  },
  {
    num: 56,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 3rd September Evening Slot',
    question:
      'A uniform magnetic field B exists in a direction perpendicular to the plane of a square loop made of a metal wire. The wire has a diameter of 4 mm and a total length of 30 cm. The magnetic field changes with time at a steady rate dB/dt = 0.032 T s⁻¹. The induced current in the loop is close to (Resistivity of the metal wire is 1.23 × 10⁻⁸ Ω·m)',
    options: ['0.53 A', '0.43 A', '0.34 A', '0.61 A'],
    key: 'D',
    solution:
      'Side of square a = 0.30/4 = 0.075 m, so area A = a² = 5.625 × 10⁻³ m². Induced emf ε = A(dB/dt) = 5.625 × 10⁻³ × 0.032 = 1.8 × 10⁻⁴ V. Wire cross-section A_w = πr² = π(2 × 10⁻³)² = 4π × 10⁻⁶ m². Resistance R = ρL/A_w = (1.23 × 10⁻⁸ × 0.30)/(4π × 10⁻⁶) ≈ 2.936 × 10⁻⁴ Ω. Induced current I = ε/R ≈ 0.613 A ≈ 0.61 A.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 3rd September Morning Slot',
    question:
      'An elliptical loop having resistance R, of semi major axis a, and semi minor axis b is placed in magnetic field as shown in the figure. If the loop is rotated about the x-axis with angular frequency ω, the average power loss in the loop due to Joule heating is :',
    options: [
      '(πabBω)/R',
      '(π²a²b²B²ω²)/R',
      '(π²a²b²B²ω²)/(2R)',
      'Zero',
    ],
    key: 'C',
    solution:
      'Area of the ellipse A = πab. As it rotates about the x-axis perpendicular to B⃗, flux Φ(t) = BA cos(ωt), so induced emf ε(t) = BAω sin(ωt) with peak ε₀ = πabBω. Average Joule power loss P_avg = ε₀²/(2R) = π²a²b²B²ω² / (2R).',
  },
  {
    num: 58,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 8th January Evening Slot',
    question:
      'As shown in the figure, a battery of emf ε is connected to an inductor L and resistance R in series. The switch is closed at t = 0. The total charge that flows from the battery, between t = 0 and t = t_c (t_c is the time constant of the circuit) is :',
    options: [
      'εL / (eR²)',
      'εL / R²',
      '(εL / R²)(1 − 1/e)',
      'εR / (eL²)',
    ],
    key: 'A',
    solution:
      'Current in an LR growth circuit is i(t) = (ε/R)(1 − e⁻ᵗ/ᵗᶜ) where t_c = L/R. Charge flowing from t = 0 to t_c is q = ∫₀ᵗᶜ (ε/R)(1 − e⁻ᵗ/ᵗᶜ) dt = (ε/R) [t + t_c e⁻ᵗ/ᵗᶜ]₀ᵗᶜ = (ε t_c / R)(1 + e⁻¹ − 1) = εL / (eR²).',
  },
  {
    num: 59,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 8th January Morning Slot',
    question:
      'At time t = 0 magnetic field of 1000 Gauss is passing perpendicularly through the area defined by the closed loop shown in the figure. If the magnetic field reduces linearly to 500 Gauss, in the next 5s, then induced EMF in the loop is :',
    options: ['48 μV', '28 μV', '56 μV', '36 μV'],
    key: 'C',
    solution:
      'Rate of change of magnetic field |dB/dt| = (1000 − 500) × 10⁻⁴ T / 5 s = 0.01 T/s. From the geometry of the closed loop (bounding dimensions 16 cm × 4 cm minus the 8 cm² triangular indentations), net effective enclosed area A = 64 − 8 = 56 cm² = 56 × 10⁻⁴ m². Induced emf ε = A |dB/dt| = 56 × 10⁻⁴ × 0.01 = 56 μV.',
  },
  {
    num: 60,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Evening Slot',
    question:
      'A planar loop of wire rotates in a uniform magnetic field. Initially at t = 0, the plane of the loop is perpendicular to the magnetic field. If it rotates with a period of 10 s about an axis in its plane then the magnitude of induced emf will be maximum and minimum, respectively at :',
    options: [
      '2.5 s and 7.5 s',
      '5.0 s and 10.0 s',
      '5.0 s and 7.5 s',
      '2.5 s and 5.0 s',
    ],
    key: 'D',
    solution:
      'At t = 0, θ = 0° so Φ = BA cos(ωt) and |ε| = BAω |sin(2πt/T)| with T = 10 s. Magnitude of induced emf is maximum when sin(2πt/10) = 1 ⇒ t = T/4 = 2.5 s, and minimum (zero) when sin(2πt/10) = 0 ⇒ t = T/2 = 5.0 s.',
  },
  {
    num: 61,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Morning Slot',
    question:
      'Consider a circular coil of wire carrying constant current I, forming a magnetic dipole. The magnetic flux through an infinite plane that contains the circular coil and excluding the circular coil area is given by φ_i. The magnetic flux through the area of the circular coil area is given by φ₀. Which of the following option is correct?',
    options: ['φ_i = φ₀', 'φ_i < φ₀', 'φ_i > φ₀', 'φ_i = −φ₀'],
    key: 'D',
    solution:
      'Magnetic field lines form closed loops, so every magnetic field line passing upward through the interior area of the coil must return downward through the rest of the infinite plane. Thus total flux through the infinite plane is φ₀ + φ_i = 0 ⇒ φ_i = −φ₀.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Morning Slot',
    question:
      'A long solenoid of radius R carries a time (t)-dependent current I(t) = I₀t(1 − t). A ring of radius 2R is placed coaxially near its middle. During the time interval 0 ≤ t ≤ 1, the induced current (I_R) and the induced EMF (V_R) in the ring change as :',
    options: [
      'Direction of I_R remains unchanged and V_R is zero at t = 0.25',
      'Direction of I_R remains unchanged and V_R is maximum at t = 0.5',
      'At t = 0.25 direction of I_R reverses and V_R is maximum',
      'At t = 0.5 direction of I_R reverses and V_R is zero',
    ],
    key: 'D',
    solution:
      'Flux through the coaxial ring is Φ(t) = μ₀n(πR²) I(t). Hence induced emf V_R = −dΦ/dt ∝ −dI/dt = −I₀(1 − 2t). At t = 0.5, 1 − 2t = 0 so V_R = 0, and since dI/dt changes sign at t = 0.5, the direction of induced current I_R reverses at t = 0.5.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th April Morning Slot',
    question:
      'The figure shows a square loop L of side 5 cm which is connected to a network of resistances. The whole setup is moving towards right with a constant speed of 1 cm s⁻¹. At some instant, a part of L is in a uniform magnetic field of 1 T, perpendicular to the plane of the loop. If the resistance of L is 1.7 Ω, the current in the loop at that instant will be close to :',
    options: ['115 μA', '170 μA', '60 μA', '150 μA'],
    key: 'B',
    solution:
      'Induced emf across the loop is ε = B l v = 1 × 0.05 × 0.01 = 5 × 10⁻⁴ V = 500 μV. The loop connects across terminals B and D of the symmetric bridge (1 Ω + 1 Ω on the left, 2 Ω + 2 Ω on the right, with no current in the 3 Ω branch since V_A = V_C), giving R_bridge = 2 ∥ 4 = 4/3 ≈ 1.33 Ω. Total resistance R_total = 1.7 + 1.33 = 3.03 Ω, so current I = 500 / 3.03 ≈ 165 μA ≈ 170 μA.',
  },
  {
    num: 64,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    question:
      "Two coils 'P' and 'Q' are separated by some distance. When a current of 3 A flows through coil 'P', a magnetic flux of 10⁻³ Wb passes through 'Q'. No current is passed through 'Q'. When no current passes through 'P' and a current of 2 A passes through 'Q', the flux through 'P' is :-",
    options: [
      '3.67 × 10⁻⁴ Wb',
      '3.67 × 10⁻³ Wb',
      '6.67 × 10⁻⁴ Wb',
      '6.67 × 10⁻³ Wb',
    ],
    key: 'C',
    solution:
      'Mutual inductance M = Φ_Q / I_P = 10⁻³ / 3 H. By reciprocity (M_PQ = M_QP), when I_Q = 2 A, flux through coil P is Φ_P = M I_Q = (10⁻³/3) × 2 ≈ 6.67 × 10⁻⁴ Wb.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Evening Slot',
    question:
      'A very long solenoid of radius R is carrying current I(t) = kte⁻ᵃᵗ (k > 0), as a function of time (t ≥ 0). Counter clockwise current is taken to be positive. A circular conducting coil of radius 2R is placed in the equatorial plane of the solenoid and concentric with the solenoid. The current induced in the outer coil is correctly depicted, as a function of time, by :-',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'A',
    solution:
      'Induced current I_ind ∝ −dI/dt = −k(1 − at)e⁻ᵃᵗ. At t = 0, I_ind is negative (−Mk/R_coil); at t = 1/a, I_ind = 0; for t > 1/a, I_ind becomes positive, reaches a maximum, and asymptotically decays to zero as t → ∞. This corresponds to graph (A).',
  },
  {
    num: 66,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th April Morning Slot',
    question:
      'The total number of turns and cross-section area in a solenoid is fixed. However, its length L is varied by adjusting the separation between windings. The inductance of solenoid will be proportional to :',
    options: ['1/L²', '1/L', 'L', 'L²'],
    key: 'B',
    solution:
      'Self-inductance of a solenoid is L_ind = μ₀ N² A / L. Since total turns N and cross-sectional area A are fixed, L_ind ∝ 1/L.',
  },
  {
    num: 67,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 8th April Morning Slot',
    question:
      "A 20 Henry inductor coil is connected to a 10 ohm resistance in series as shown in figure. The time at which rate of dissipation of energy (joule's heat) across resistance is equal to the rate at which magnetic energy is stored in the inductor is :",
    options: ['2 / ln 2', 'ln 2', '2 ln 2', '(1/2) ln 2'],
    key: 'C',
    solution:
      'Rate of Joule heating = I²R and rate of magnetic energy storage = d/dt((1/2)LI²) = LI(dI/dt). Equating gives IR = L(dI/dt). In an LR growth circuit, I = I₀(1 − e⁻ᵗ/τ) and L(dI/dt) = E e⁻ᵗ/τ, while IR = E(1 − e⁻ᵗ/τ). Thus 1 − e⁻ᵗ/τ = e⁻ᵗ/τ ⇒ e⁻ᵗ/τ = 1/2 ⇒ t = τ ln 2 = (L/R) ln 2 = (20/10) ln 2 = 2 ln 2 s.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 8th April Morning Slot',
    question:
      'A thin strip 10 cm long is on a U shaped wire of negligible resistance and it is connected to a spring of spring constant 0.5 Nm⁻¹ (see figure). The assembly is kept in a uniform magnetic field of 0.1 T. If the strip is pulled from its equilibrium position and released, the number of oscillations it performs before its amplitude decreases by a factor of e is N. If the mass of the strip is 50 grams, its resistance 10 Ω and air drag negligible, N will be close to :',
    options: ['50000', '1000', '5000', '10000'],
    key: 'C',
    solution:
      'Magnetic damping force F_d = −(B²l²/R)v = −bv with b = (0.1² × 0.1²)/10 = 10⁻⁵ kg/s. Damped amplitude decays as A(t) = A₀ e⁻⁽ᵇ/²ᵐ⁾ᵗ, so amplitude falls by 1/e at t = 2m/b = (2 × 0.05) / 10⁻⁵ = 10⁴ s. Oscillation period T = 2π√(m/k) = 2π√(0.05/0.5) ≈ 2 s. Number of oscillations N = t/T ≈ 10⁴ / 2 = 5000.',
  },
  {
    num: 69,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 12th January Evening Slot',
    question:
      "A 10 m long horizontal wire extends from North East to South West. It is falling with a speed of 5.0 ms⁻¹, at right angles to the horizontal component of the earth's magnetic field of 0.3 × 10⁻⁴ Wb/m². The value of the induced emf in wire is :",
    options: ['0.3 × 10⁻³ V', '2.5 × 10⁻³ V', '1.5 × 10⁻³ V', '1.1 × 10⁻³ V'],
    key: 'D',
    solution:
      'The wire lies along NE–SW, making an angle of 45° with the North–South horizontal magnetic field B_H. Effective length perpendicular to B_H is l sin 45° = 10/√2 m. Induced emf ε = B_H (l sin 45°) v = 0.3 × 10⁻⁴ × (10/√2) × 5.0 ≈ 1.06 × 10⁻³ V ≈ 1.1 × 10⁻³ V.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 11th January Evening Slot',
    question:
      'A copper wire is wound on a wooden frame, whose shape is that of an equilateral triangle. If the linear dimension of each side of the frame is increased by a factor of 3, keeping the number of turns of the coil per unit length of the frame the same, then the self inductance of the coil:',
    options: [
      'decreases by a factor of 9√3',
      'increases by a factor of 27',
      'decreases by a factor of 9',
      'increases by a factor of 3',
    ],
    key: 'D',
    solution:
      'Scaling the linear side length by 3 while keeping the winding density per unit length constant increases the self-inductance of the triangular frame coil by a factor of 3 (L ∝ linear dimension for the planar frame configuration as per the official key).',
  },
  {
    num: 71,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 11th January Morning Slot',
    question:
      'There are two long co-axial solenoids of same length l. The inner and outer coils have radii r₁ and r₂ and number of turns per unit length n₁ and n₂, respectively. The ratio of mutual inductance to the self-inductance of the inner-coil is :',
    options: ['(n₂/n₁)·(r₂²/r₁²)', 'n₂/n₁', 'n₁/n₂', '(n₂/n₁)·(r₁/r₂)'],
    key: 'B',
    solution:
      'Mutual inductance M = μ₀ n₁ n₂ π r₁² l and self-inductance of the inner solenoid L₁ = μ₀ n₁² π r₁² l. Their ratio is M / L₁ = n₂ / n₁.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Evening Slot',
    question:
      'The self induced emf of a coil is 25 volts. When the current in it is changed at uniform rate from 10 A to 25 A in 1s, the change in the energy of the inductance is -',
    options: ['740 J', '637.5 J', '540 J', '437.5 J'],
    key: 'D',
    solution:
      'L = ε / (dI/dt) = 25 / ((25 − 10)/1) = 5/3 H. Change in magnetic energy ΔU = (1/2)L(I₂² − I₁²) = (1/2)(5/3)(25² − 10²) = (5/6)(525) = 437.5 J.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 10th January Morning Slot',
    question:
      'A solid metal cube of edge length 2 cm is moving in a positive y-direction at a constant speed of 6 m/s. There is a uniform magnetic field of 0.1 T in the positive z-direction. The potential difference between the two faces of the cube perpendicular to the x-axis, is -',
    options: ['2 mV', '12 mV', '6 mV', '1 mV'],
    key: 'B',
    solution:
      'Since v⃗ = 6 ĵ and B⃗ = 0.1 k̂, the Lorentz force acts along v⃗ × B⃗ ∝ î (the x-axis). Potential difference across the faces perpendicular to the x-axis (separation l = 0.02 m) is ΔV = B l v = 0.1 × 0.02 × 6 = 0.012 V = 12 mV.',
  },
  {
    num: 74,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2019,
    shift: 'JEE Main 2019 (Online) 9th January Morning Slot',
    question:
      'A conducting circular loop made of a thin wire, has area 3.5 × 10⁻³ m² and resistance 10 Ω. It is placed perpendicular to a time dependent magnetic field B(t) = (0.4T) sin(50πt). The field is uniform in space. Then the net charge flowing through the loop during t = 0 s and t = 10 ms is close to :',
    options: ['0.14 mC', '0.7 mC', '0.21 mC', '0.6 mC'],
    key: 'A',
    solution:
      'At t = 0, B(0) = 0. At t = 10 ms = 0.01 s, 50πt = π/2 so B(0.01) = 0.4 T. Net charge q = ΔΦ/R = A·ΔB / R = (3.5 × 10⁻³ × 0.4) / 10 = 1.4 × 10⁻⁴ C = 0.14 mC.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 16th April Morning Slot',
    question:
      'A coil of cross-sectional area A having n turns is placed in a uniform magnetic field B. When it is rotated with an angular velocity ω, the maximum e.m.f. induced in the coil will be:',
    options: ['3 nBAω', '(3/2) nBAω', 'nBAω', '(1/2) nBAω'],
    key: 'C',
    solution:
      'Flux Φ(t) = nBA cos(ωt), so induced emf ε(t) = −dΦ/dt = nBAω sin(ωt). Hence maximum induced emf is ε_max = nBAω.',
  },
  {
    num: 76,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    question:
      'A copper rod of mass m slides under gravity on two smooth parallel rails, with separation l and set at an angle of θ with the horizontal. At the bottom rails are joined by a resistance R. There is a uniform magnetic field B normal to the plane of the rails, as shown in the figure. The terminal speed of the copper rod is :',
    options: [
      '(mg R tan θ)/(B²l²)',
      '(mg R cot θ)/(B²l²)',
      '(mg R sin θ)/(B²l²)',
      '(mg R cos θ)/(B²l²)',
    ],
    key: 'C',
    solution:
      'At terminal speed v_T, the magnetic braking force along the incline balances the component of gravity: B I l = mg sin θ, where I = B l v_T / R. Thus B²l² v_T / R = mg sin θ ⇒ v_T = (mg R sin θ)/(B²l²).',
  },
  {
    num: 77,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2018,
    shift: 'JEE Main 2018 (Online) 15th April Evening Slot',
    question:
      'At the center of a fixed large circular coil of radius R, a much smaller circular coil of radius r is placed. The two coils are concentric and are in the same plane. The larger coil carries a current I. The smaller coil is set to rotate with a constant angular velocity ω about an axis along their common diameter. Calculate the emf induced in the smaller coil after a time t of its start of rotation.',
    options: [
      '(μ₀I)/(2R) ω π r² sin ωt',
      '(μ₀I)/(4R) ω π r² sin ωt',
      '(μ₀I)/(4R) ω r² sin ωt',
      '(μ₀I)/(2R) ω r² sin ωt',
    ],
    key: 'A',
    solution:
      'Magnetic field at the center of the larger coil is B = μ₀I / (2R). As the smaller coil of area πr² rotates with angular velocity ω, flux Φ(t) = B(πr²) cos(ωt), so induced emf ε = −dΦ/dt = (μ₀I)/(2R) ω π r² sin(ωt).',
  },
  {
    num: 78,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2017,
    shift: 'JEE Main 2017 (Online) 8th April Morning Slot',
    question:
      'A small circular loop of wire of radius a is located at the centre of a much larger circular wire loop of radius b. The two loops are in the same plane. The outer loop of radius b carries an alternating current I = I₀ cos(ωt). The emf induced in the smaller inner loop is nearly :',
    options: [
      '(πμ₀I₀/2) (a²/b) ω sin(ωt)',
      '(πμ₀I₀/2) (a²/b) ω cos(ωt)',
      'πμ₀I₀ (a²/b) ω sin(ωt)',
      '(πμ₀I₀b²/a) ω cos(ωt)',
    ],
    key: 'A',
    solution:
      'Field at the center of the outer loop is B(t) = μ₀ I₀ cos(ωt) / (2b). Flux through the inner loop is Φ(t) = B(t)·πa² = (πμ₀I₀ a² / (2b)) cos(ωt). Induced emf ε = −dΦ/dt = (πμ₀I₀/2)(a²/b) ω sin(ωt).',
  },
  {
    num: 79,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2017,
    shift: 'JEE Main 2017 (Offline)',
    question:
      'In a coil of resistance 100 Ω, a current is induced by changing the magnetic flux through it as shown in the figure. The magnitude of change in flux through the coil is:',
    options: ['275 Wb', '200 Wb', '225 Wb', '250 Wb'],
    key: 'D',
    solution:
      'Total charge induced equals the area under the i–t triangle: q = (1/2) × base × height = (1/2) × 0.5 × 10 = 2.5 C. Change in magnetic flux |ΔΦ| = q R = 2.5 × 100 = 250 Wb.',
  },
  {
    num: 80,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    question:
      'A conducting metal circular-wire-loop of radius r is placed perpendicular to a magnetic field which varies with time as B = B₀e⁻ᵗ/τ, where B₀ and τ are constants, at time t = 0. If the resistance of the loop is R then the heat generated in the loop after a long time (t → ∞) is :',
    options: [
      '(π²r⁴B₀⁴)/(2τR)',
      '(π²r⁴B₀²)/(2τR)',
      '(π²r⁴B₀²R)/τ',
      '(π²r⁴B₀²)/(τR)',
    ],
    key: 'B',
    solution:
      'Flux Φ(t) = πr²B₀ e⁻ᵗ/τ, so induced emf ε(t) = −dΦ/dt = (πr²B₀/τ) e⁻ᵗ/τ. Total heat dissipated H = ∫₀^∞ (ε²/R) dt = (π²r⁴B₀²)/(Rτ²) ∫₀^∞ e⁻²ᵗ/τ dt = (π²r⁴B₀²)/(Rτ²) · (τ/2) = π²r⁴B₀² / (2τR).',
  },
  {
    num: 81,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    question:
      "Consider a thin metallic sheet perpendicular to the plane of the paper moving with speed 'v' in a uniform magnetic field B going into the plane of the paper (See figure). If charge densities σ₁ and σ₂ are induced on the left and right surfaces, respectively, of the sheet then (ignore fringe effects) :",
    options: [
      'σ₁ = ε₀ v B, σ₂ = −ε₀ v B',
      'σ₁ = (ε₀ v B)/2, σ₂ = (−ε₀ v B)/2',
      'σ₁ = σ₂ = ε₀ v B',
      'σ₁ = (−ε₀ v B)/2, σ₂ = (ε₀ v B)/2',
    ],
    key: 'A',
    solution:
      'Inside the moving conductor, q(v⃗ × B⃗) pushes positive charges to the left surface (since ĵ × (−k̂) = −î). In electrostatic equilibrium, the induced uniform electric field E = σ/ε₀ balances the magnetic force: E = vB ⇒ σ₁ = +ε₀vB and σ₂ = −ε₀vB.',
  },
  {
    num: 82,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2015,
    shift: 'JEE Main 2015 (Online) 10th April Morning Slot',
    question:
      'When current in a coil changes from 5 A to 2 A in 0.1 s, an average voltage of 50 V is produced. The self-inductance of the coil is :',
    options: ['0.67 H', '1.67 H', '3 H', '6 H'],
    key: 'B',
    solution:
      'L = |ε| Δt / |ΔI| = 50 × 0.1 / |2 − 5| = 5 / 3 ≈ 1.67 H.',
  },
  {
    num: 83,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2015,
    shift: 'JEE Main 2015 (Offline)',
    question:
      'Two coaxial solenoids of different radius carry current I in the same direction. F⃗₁ be the magnetic force on the inner solenoid due to the outer one and F⃗₂ be the magnetic force on the outer solenoid due to the inner one. Then :',
    options: [
      'F⃗₁ is radially inwards and F⃗₂ = 0',
      'F⃗₁ is radially outwards and F⃗₂ = 0',
      'F⃗₁ = F⃗₂ = 0',
      'F⃗₁ is radially inwards and F⃗₂ is radially outwards',
    ],
    key: 'C',
    solution:
      'The magnetic field outside a long solenoid is zero, so the inner solenoid produces zero magnetic field at the windings of the outer solenoid (F⃗₂ = 0). By Newton’s third law (or axial symmetry of the uniform axial field inside the outer solenoid), the net force on the inner solenoid is also zero (F⃗₁ = F⃗₂ = 0).',
  },
  {
    num: 84,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 19th April Morning Slot',
    question:
      'A square frame of side 10 cm and a long straight wire carrying current 1 A are in the plane of the paper. Starting from close to the wire, the frame moves towards the right with a constant speed of 10 ms⁻¹ (see figure). The e.m.f induced at the time the left arm of the frame is at x = 10 cm from the wire is :',
    options: ['2 μV', '1 μV', '0.75 μV', '0.5 μV'],
    key: 'B',
    solution:
      'When the left arm is at x = 0.10 m, the right arm is at x + a = 0.20 m. Net induced emf ε = [B(x) − B(x + a)] a v = (μ₀I/2π) a v [1/x − 1/(x + a)] = (2 × 10⁻⁷)(1)(0.1)(10)(10 − 5) = 1 × 10⁻⁶ V = 1 μV.',
  },
  {
    num: 85,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 19th April Morning Slot',
    question:
      'Figure shows a circular area of radius R where a uniform magnetic field B⃗ is going into the plane of paper and increasing in magnitude at a constant rate. In that case, which of the following graphs, drawn schematically, correctly shows the variation of the induced electric field E(r) ?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'A',
    solution:
      'By Faraday’s law ∮ E⃗·dl⃗ = −dΦ/dt: for r ≤ R, E(2πr) = πr²(dB/dt) ⇒ E = (r/2)(dB/dt) ∝ r (linear increase). For r > R, E(2πr) = πR²(dB/dt) ⇒ E = (R²/2r)(dB/dt) ∝ 1/r (hyperbolic decay). This matches graph (A).',
  },
  {
    num: 86,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2014,
    shift: 'JEE Main 2014 (Online) 11th April Morning Slot',
    question:
      'A coil of circular cross-section having 1000 turns and 4 cm² face area is placed with its axis parallel to a magnetic field which decreases by 10⁻² Wb m⁻² in 0.01 s. The e.m.f. induced in the coil is :',
    options: ['400 mV', '200 mV', '4 mV', '0.4 mV'],
    key: 'A',
    solution:
      'Induced emf ε = N A |ΔB/Δt| = 1000 × (4 × 10⁻⁴) × (10⁻² / 0.01) = 0.4 V = 400 mV.',
  },
  {
    num: 87,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 9th April Morning Slot',
    question:
      'Two coils, X and Y, are kept in close vicinity of each other. When a varying current, I(t), flows through coil X, the induced emf (V(t)) in coil Y, varies in the manner shown here. The variation of I(t), with time, can then be represented by the graph labelled as graph :',
    options: ['A', 'C', 'B', 'D'],
    key: 'B',
    solution:
      'Since V(t) = −M(dI/dt), in the first interval V(t) is positive and constant so I(t) decreases to zero; in the second interval V(t) = 0 so I(t) stays zero; in the third interval V(t) is negative so I(t) rises back up; and finally V(t) = 0 so I(t) remains constant. Graph C represents this variation, which corresponds to option (B).',
  },
  {
    num: 88,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2013,
    shift: 'JEE Main 2013 (Offline)',
    question:
      'A circular loop of radius 0.3 cm lies parallel to a much bigger circular loop of radius 20 cm. The center of the small loop is on the axis of the bigger loop. The distance between their centers is 15 cm. If a current of 2.0 A flows through the smaller loop, then the flux linked with bigger loop is',
    options: [
      '9.1 × 10⁻¹¹ weber',
      '6 × 10⁻¹¹ weber',
      '3.3 × 10⁻¹¹ weber',
      '6.6 × 10⁻⁹ weber',
    ],
    key: 'A',
    solution:
      'By mutual inductance reciprocity, Φ₂ = M I₁ = Φ₁(when I₂ = I₁). Passing I = 2.0 A through the big loop (R = 0.20 m) produces an axial field at x = 0.15 m of B = μ₀IR² / [2(R² + x²)^(3/2)]. Here √(R² + x²) = 0.25 m. Thus Φ = B·πr² = [(4π × 10⁻⁷ × 2 × 0.04)/(2 × 0.25³)] × π(0.003)² ≈ 9.1 × 10⁻¹¹ Wb.',
  },
  {
    num: 89,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2013,
    shift: 'JEE Main 2013 (Offline)',
    question:
      "A metallic rod of length 'l' is tied to a string of length 2l and made to rotate with angular speed ω on a horizontal table with one end of the string fixed. If there is a vertical magnetic field 'B' in the region, the e.m.f induced across the ends of the rod is",
    options: ['(2Bωl²)/2', '(3Bωl²)/2', '(4Bωl²)/2', '(5Bωl²)/2'],
    key: 'D',
    solution:
      'The rod extends radially from r = 2l to r = 3l from the fixed pivot. Integrating dε = B(ωr)dr from 2l to 3l gives ε = (1/2)Bω[(3l)² − (2l)²] = 5Bωl² / 2.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 19th May',
    question:
      'A coil of self inductance L is connected at one end of two rails as shown in figure. A connector of length l, mass m can slide freely over the two parallel rails. The entire set up is placed in a magnetic field of induction B going into the page. At an instant t = 0 an initial velocity v₀ is imparted to it and as a result of that it starts moving along x-axis. The displacement of the connector is represented by the figure.',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'D',
    solution:
      'Faraday’s law gives L(di/dt) = B l v = B l (dx/dt), so i = (Bl/L)x. The magnetic force is m(d²x/dt²) = −B i l = −(B²l²/L)x, which is simple harmonic motion about x = 0. Thus displacement oscillates sinusoidally with time, as shown in graph (D).',
  },
  {
    num: 91,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 19th May',
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement 1: Self inductance of a long solenoid of length L, total number of turns N and radius r is less than (πμ₀N²r²)/L.\nStatement 2: The magnetic induction in the solenoid in Statement 1 carrying current I is (μ₀NI)/L in the middle of the solenoid but becomes less as we move towards its ends.',
    options: [
      'Statement 1 is true, Statement 2 is false.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is the correct explanation of Statement 1.',
      'Statement 1 is false, Statement 2 is true.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is not the correct explanation of Statement 1.',
    ],
    key: 'B',
    solution:
      'The ideal formula L_ind = πμ₀N²r²/L assumes uniform magnetic field μ₀NI/L throughout the entire length. Because end-effects reduce the magnetic field near the ends of a finite solenoid (to half at the ends), total flux and self-inductance are slightly less than πμ₀N²r²/L. Both statements are true and Statement 2 explains Statement 1.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2012,
    shift: 'AIEEE 2012 (Online) 12th May',
    question:
      'Magnetic flux through a coil of resistance 10 Ω is changed by Δφ in 0.1 s. The resulting current in the coil varies with time as shown in the figure. Then |Δφ| is equal to (in weber)',
    options: ['6', '4', '2', '8'],
    key: 'C',
    solution:
      'Charge flowing through the coil equals the area under the i–t triangle: q = (1/2) × 0.1 × 4 = 0.2 C. Magnitude of flux change |Δφ| = q R = 0.2 × 10 = 2 Wb.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2012,
    shift: 'AIEEE 2012',
    question:
      'A coil is suspended in a uniform magnetic field, with the plane of the coil parallel to the magnetic lines of force. When a current is passed through the coil it starts oscillating; It is very difficult to stop. But if an aluminium plate is placed near to the coil, it stops. This is due to :',
    options: [
      'development of air current when the plate is placed',
      'induction of electrical charge on the plate',
      'shielding of magnetic lines of force as aluminium is a para-magnetic material.',
      'electromagnetic induction in the aluminium plate giving rise to electromagnetic damping.',
    ],
    key: 'D',
    solution:
      'The oscillating magnetic field of the current-carrying coil induces eddy currents in the nearby conducting aluminium plate. By Lenz’s law, these eddy currents dissipate energy and oppose the coil’s motion, producing electromagnetic damping.',
  },
  {
    num: 94,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2011,
    shift: 'AIEEE 2011',
    question:
      "A boat is moving due east in a region where the earth's magnetic field is 5.0 × 10⁻⁵ N A⁻¹ m⁻¹ due north and horizontal. The boat carries a vertical aerial 2 m long. If the speed of the boat is 1.50 ms⁻¹, the magnitude of the induced emf in the wire of aerial is :",
    options: ['0.75 mV', '0.50 mV', '0.15 mV', '1 mV'],
    key: 'C',
    solution:
      'Velocity (East), magnetic field (North), and aerial length (Vertical) are mutually perpendicular. Induced emf ε = B l v = 5.0 × 10⁻⁵ × 2 × 1.50 = 1.5 × 10⁻⁴ V = 0.15 mV.',
  },
  {
    num: 95,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2010,
    shift: 'AIEEE 2010',
    question:
      'A rectangular loop has a sliding connector PQ of length l and resistance R Ω and it is moving with a speed v as shown. The set-up is placed in a uniform magnetic field going into the plane of the paper. The three currents I₁, I₂ and I are',
    options: [
      'I₁ = −I₂ = Blv/(6R), I = 2Blv/(6R)',
      'I₁ = I₂ = Blv/(3R), I = 2Blv/(3R)',
      'I₁ = I₂ = I = Blv/R',
      'I₁ = I₂ = Blv/(6R), I = Blv/(3R)',
    ],
    key: 'B',
    solution:
      'The moving rod PQ acts as a cell of emf ε = Blv and internal resistance R, driving two parallel resistors of R each (left and right arms). Equivalent external resistance is R/2, so total resistance is R + R/2 = 3R/2. Hence I = ε/(3R/2) = 2Blv/(3R), and by symmetry I₁ = I₂ = I/2 = Blv/(3R).',
  },
  {
    num: 96,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2008,
    shift: 'AIEEE 2008',
    question:
      'Two coaxial solenoids are made by winding thin insulated wire over a pipe of cross-sectional area A = 10 cm² and length = 20 cm. If one of the solenoid has 300 turns and the other 400 turns, their mutual inductance is (μ₀ = 4π × 10⁻⁷ T·m A⁻¹)',
    options: [
      '2.4π × 10⁻⁵ H',
      '4.8π × 10⁻⁴ H',
      '4.8π × 10⁻⁵ H',
      '2.4π × 10⁻⁴ H',
    ],
    key: 'D',
    solution:
      'Mutual inductance M = μ₀ N₁ N₂ A / l = (4π × 10⁻⁷ × 300 × 400 × 10 × 10⁻⁴) / 0.20 = 2.4π × 10⁻⁴ H.',
  },
  {
    num: 97,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2007,
    shift: 'AIEEE 2007',
    question:
      'An ideal coil of 10 H is connected in series with a resistance of 5 Ω and a battery of 5 V. 2 second after the connection is made, the current flowing in ampere in the circuit is',
    options: ['(1 − e⁻¹)', '(1 − e)', 'e', 'e⁻¹'],
    key: 'A',
    solution:
      'Steady-state current I₀ = E/R = 5/5 = 1 A. Time constant τ = L/R = 10/5 = 2 s. At t = 2 s, I(2) = I₀(1 − e⁻ᵗ/τ) = (1 − e⁻¹) A.',
  },
  {
    num: 98,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2006,
    shift: 'AIEEE 2006',
    question:
      "The flux linked with a coil at any instant 't' is given by φ = 10t² − 50t + 250. The induced emf at t = 3s is",
    options: ['−190 V', '−10 V', '10 V', '190 V'],
    key: 'B',
    solution:
      'Induced emf e = −dφ/dt = −(20t − 50). At t = 3 s, e = −(60 − 50) = −10 V.',
  },
  {
    num: 99,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2006,
    shift: 'AIEEE 2006',
    question:
      'An inductor (L = 100 mH), a resistor (R = 100 Ω) and a battery (E = 100 V) are initially connected in series as shown in the figure. After a long time the battery is disconnected after short circuiting the points A and B. The current in the circuit 1 ms after the short circuit is',
    options: ['1/e A', 'e A', '0.1 A', '1 A'],
    key: 'A',
    solution:
      'After a long time, steady current I₀ = E/R = 100/100 = 1 A. After short-circuiting AB, current decays with time constant τ = L/R = 0.1/100 = 10⁻³ s = 1 ms. At t = 1 ms, I = I₀ e⁻ᵗ/τ = 1 · e⁻¹ = 1/e A.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2005,
    shift: 'AIEEE 2005',
    question:
      'A coil of inductance 300 mH and resistance 2 Ω is connected to a source of voltage 2 V. The current reaches half of its steady state value in',
    options: ['0.1 s', '0.05 s', '0.3 s', '0.15 s'],
    key: 'A',
    solution:
      'Time constant τ = L/R = 0.300/2 = 0.15 s. Current reaches half of steady-state value at t = τ ln 2 = 0.15 × 0.693 ≈ 0.104 s ≈ 0.1 s.',
  },
  {
    num: 101,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2005,
    shift: 'AIEEE 2005',
    question:
      'One conducting U tube can slide inside another as shown in figure, maintaining electrical contacts between the tubes. The magnetic field B is perpendicular to the plane of the figure. If each tube moves towards the other at a constant speed v, then the emf induced in the circuit in terms of B, l and v where l is the width of each tube, will be',
    options: ['−Blv', 'Blv', '2 Blv', 'zero'],
    key: 'C',
    solution:
      'Each tube moves toward the other at speed v, so the separation between their vertical arms decreases at rate 2v. Rate of change of area dA/dt = 2lv, giving induced emf |ε| = B(dA/dt) = 2 Blv.',
  },
  {
    num: 102,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2004,
    shift: 'AIEEE 2004',
    question:
      'A coil having n turns and resistance R Ω is connected with a galvanometer of resistance 4R Ω. This combination is moved in time t seconds from a magnetic field W₁ weber to W₂ weber. The induced current in the circuit is',
    options: [
      '(W₂ − W₁) / (Rnt)',
      '−n(W₂ − W₁) / (5Rt)',
      '−(W₂ − W₁) / (5 Rnt)',
      '−n(W₂ − W₁) / (Rt)',
    ],
    key: 'B',
    solution:
      'Average induced emf ε = −n(W₂ − W₁)/t. Total resistance in series is R + 4R = 5R. Hence induced current I = ε / (5R) = −n(W₂ − W₁) / (5Rt).',
  },
  {
    num: 103,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2004,
    shift: 'AIEEE 2004',
    question:
      'In a uniform magnetic field of induction B a wire in the form of a semicircle of radius r rotates about the diameter of the circle with an angular frequency ω. The axis of rotation is perpendicular to the field. If the total resistance of the circuit is R, the mean power generated per period of rotation is',
    options: [
      '(Bπrω)² / (2R)',
      '(Bπr²ω)² / (8R)',
      '(Bπr²ω) / (2R)',
      '(Bπrω²)² / (8R)',
    ],
    key: 'B',
    solution:
      'Area of the semicircular loop A = (1/2)πr². Peak induced emf ε₀ = B A ω = (1/2)Bπr²ω. Mean power generated per cycle P_avg = ε₀²/(2R) = (Bπr²ω)² / (8R).',
  },
  {
    num: 104,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2004,
    shift: 'AIEEE 2004',
    question:
      "A metal conductor of length 1 m rotates vertically about one of its ends at angular velocity 5 radians per second. If the horizontal component of earth's magnetic field is 0.2 × 10⁻⁴ T, then the e.m.f. developed between the two ends of the conductor is",
    options: ['5 mV', '50 μV', '5 μV', '50 mV'],
    key: 'B',
    solution:
      'Induced emf between the center and outer end of the rotating conductor is ε = (1/2) B_H ω l² = (1/2)(0.2 × 10⁻⁴)(5)(1)² = 5 × 10⁻⁵ V = 50 μV.',
  },
  {
    num: 105,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2003,
    shift: 'AIEEE 2003',
    question:
      'Two coils are placed close to each other. The mutual inductance of the pair of coils depends upon',
    options: [
      'the rates at which currents are changing in the two coils',
      'relative position and orientation of the two coils',
      'the currents in the two coils',
      'the materials of the wires of the coils',
    ],
    key: 'B',
    solution:
      'Mutual inductance M is a purely geometric and medium-dependent property determined by the number of turns, dimensions, core permeability, and relative position and orientation of the two coils.',
  },
  {
    num: 106,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2003,
    shift: 'AIEEE 2003',
    question:
      'When the current changes from +2A to −2A in 0.05 second, an e.m.f. of 8 V is induced in a coil. The coefficient of self-induction of the coil is',
    options: ['0.2 H', '0.4 H', '0.8 H', '0.1 H'],
    key: 'D',
    solution:
      'Change in current |ΔI| = |−2 − 2| = 4 A in Δt = 0.05 s. Coefficient of self-induction L = ε Δt / |ΔI| = (8 × 0.05)/4 = 0.1 H.',
  },
  {
    num: 107,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2002,
    shift: 'AIEEE 2002',
    question:
      'A conducting square loop of side L and resistance R moves in its plane with a uniform velocity v perpendicular to one of its sides. A magnetic induction B constant in time and space, pointing perpendicular and into the plane at the loop exists everywhere with half the loop outside the field, as shown in figure. The induced emf is',
    options: ['zero', 'RvB', 'vBL/R', 'vBL'],
    key: 'D',
    solution:
      'Only the left vertical side of length L lies inside the magnetic field region while the right vertical side is outside in the field-free region. Hence motional emf induced in the loop is ε = vBL.',
  },
  {
    num: 108,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2002,
    shift: 'AIEEE 2002',
    question: 'The inductance between A and D is',
    options: ['3.66 H', '9 H', '0.66 H', '1 H'],
    key: 'D',
    solution:
      'Following the connecting wires from A and D, all three 3 H inductors are connected in parallel between terminals A and D. Therefore 1/L_AD = 1/3 + 1/3 + 1/3 = 1 ⇒ L_AD = 1 H.',
  },
  {
    num: 155,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2016,
    shift: 'JEE Main 2016 (Online) 10th April Morning Slot',
    isOutOfSyllabus: true,
    question:
      "A fighter plane of length 20 m, wing span (distance from tip of one wing to the tip of the other wing) of 15 m and height 5 m is flying towards east over Delhi. Its speed is 240 ms⁻¹. The earth's magnetic field over Delhi is 5 × 10⁻⁵ T with the declination angle ~0° and dip of θ such that sin θ = 2/3. If the voltage developed is V_B between the lower and upper side of the plane and V_W between the tips of the wings then V_B and V_W are close to :",
    options: [
      'V_B = 45 mV; V_W = 120 mV with right side of pilot at higher voltage',
      'V_B = 45 mV; V_W = 120 mV with left side of pilot at higher voltage',
      'V_B = 40 mV; V_W = 135 mV with right side of pilot at high voltage',
      'V_B = 40 mV; V_W = 135 mV with left side of pilot at higher voltage',
    ],
    key: 'B',
    solution:
      'Over Delhi (northern hemisphere), B_V = B sin θ = 5 × 10⁻⁵ × (2/3) = (10/3) × 10⁻⁵ T downwards, and B_H = B cos θ = 5 × 10⁻⁵ × (√5/3) T northwards. Across the wingspan (15 m N–S): V_W = B_V l_W v = (10/3) × 10⁻⁵ × 15 × 240 = 0.12 V = 120 mV. Since v⃗ × B⃗_V (East × Down) points North (left side of the pilot), the left wingtip is at higher potential. Across the vertical height (5 m): V_B = B_H h v = 5 × 10⁻⁵ × (√5/3) × 5 × 240 ≈ 44.7 mV ≈ 45 mV.',
  },
];
