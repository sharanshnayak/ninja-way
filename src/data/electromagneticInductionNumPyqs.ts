import { RawEMIQuestion } from './electromagneticInductionMcqPyqsPart1';

export const RAW_EMI_NUM_PYQS: RawEMIQuestion[] = [
  {
    num: 109,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Evening Shift',
    question:
      'A circular loop of radius 20 cm and resistance 2 Ω is placed in a time varying magnetic field B⃗ = (2t² + 2t + 3) T. At t = 0, for the plane of the loop being perpendicular to the magnetic field, the induced current in the loop at t = 3 s is α/50 A. The value of α is ______. (Take π = 22/7)',
    key: '44',
    solution:
      'Area A = πr² = (22/7)(0.20)² = 0.04π m². Induced emf |ε| = A(dB/dt) = A(4t + 2). At t = 3 s, dB/dt = 14 T/s, so |ε| = (22/7)(0.04)(14) = 1.76 V. Induced current I = |ε|/R = 1.76/2 = 0.88 A = 44/50 A, giving α = 44.',
  },
  {
    num: 110,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Morning Shift',
    question:
      'In the given circuit below inductance values of L₁, L₂ and L₃ are same. The magnetic energy stored in the entire circuit is (U_t) and that stored in the L₂ inductor is (U_l). U_t / U_l is ____.\n(Ignore the mutual inductance if any)',
    key: '6',
    solution:
      'Let the current entering L₁ be I. Since L₂ and L₃ are identical and in parallel, current splits equally as I/2 through each. Total magnetic energy U_t = (1/2)L·I² + (1/2)L(I/2)² + (1/2)L(I/2)² = (3/4)LI². Energy in L₂ is U_l = (1/2)L(I/2)² = (1/8)LI². Hence U_t / U_l = (3/4)/(1/8) = 6.',
  },
  {
    num: 111,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    question:
      'A simple pendulum made of mass 10 g and a metallic wire of length 10 cm is suspended vertically in a uniform magnetic field of 2 T. The magnetic field direction is perpendicular to the plane of oscillations of the pendulum. If the pendulum is released from an angle of 60° with vertical, then maximum induced EMF between the point of suspension and point of oscillation is ____ mV. (Take g = 10 m/s²)',
    key: '100',
    solution:
      'At the lowest point, maximum bob speed v = √[2gl(1 − cos 60°)] = √(gl) = √(10 × 0.10) = 1 m/s, so maximum angular speed ω = v/l = 10 rad/s. Maximum induced emf between suspension and bob is ε_max = (1/2) B ω l² = (1/2) B v l = (1/2)(2)(1)(0.10) = 0.1 V = 100 mV.',
  },
  {
    num: 112,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Evening Shift',
    question:
      'A conducting circular loop is rotated about its diameter at a constant angular speed of 100 rad/s in a magnetic field of 0.5 T perpendicular to the axis of rotation. When the loop is rotated by 30° from the horizontal position, the induced EMF is 15.4 mV. The radius of the loop is ____ mm. (Take π = 22/7)',
    key: '14',
    solution:
      'At 30° from the initial horizontal position (flux zero or aligned per orientation), induced emf ε = B (πr²) ω sin 30° = 0.5 × (22/7)r² × 100 × (1/2) = (550/7)r². Setting (550/7)r² = 15.4 × 10⁻³ gives r² = 196 × 10⁻⁶ m² ⇒ r = 14 × 10⁻³ m = 14 mm.',
  },
  {
    num: 113,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Morning Shift',
    question:
      'Inductance of a coil with 10⁴ turns is 10 mH and it is connected to a dc source of 10 V with internal resistance of 10 Ω. The energy density in the inductor when the current reaches (1/e) of its maximum value is απ × (1/e²) J/m³. The value of α is ____.\n(μ₀ = 4π × 10⁻⁷ T·m/A).',
    key: '20',
    solution:
      'Maximum current I_max = E/R = 10/10 = 1 A. When current reaches I = I_max/e = (1/e) A, magnetic field inside the coil (per unit length l = 1 m) is B = μ₀ N I = (4π × 10⁻⁷)(10⁴)(1/e) = (4π × 10⁻³)/e T. Energy density u = B²/(2μ₀) = (16π² × 10⁻⁶ / e²) / (8π × 10⁻⁷) = 20π × (1/e²) J/m³, so α = 20.',
  },
  {
    num: 114,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Morning Shift',
    question:
      'Conductor wire ABCDE with each arm 10 cm in length is placed in magnetic field of 1/√2 Tesla, perpendicular to its plane. When conductor is pulled towards right with constant velocity of 10 cm/s, induced emf between points A and E is ________ mV.',
    key: '10',
    solution:
      'Arms AB and DE are parallel to velocity v⃗, so they contribute zero motional emf. The effective length of BCD perpendicular to v⃗ is the vertical projection between B and D: l_eff = 10 sin 45° + 10 sin 45° = 10√2 cm = 0.1√2 m. Induced emf ε = B l_eff v = (1/√2) × 0.1√2 × 0.1 = 0.01 V = 10 mV.',
  },
  {
    num: 115,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 28th January Evening Shift',
    question:
      'A conducting bar moves on two conducting rails as shown in the figure. A constant magnetic field B exists into the page. The bar starts to move from the vertex at time t = 0 with a constant velocity. If the induced EMF is E ∝ tⁿ, then value of n is _________.',
    key: '1',
    solution:
      'At time t, the distance moved from the vertex is x = vt, so the active length of the bar spanning the diverging rails is l(t) = 2xtan(θ/2) ∝ t. Induced emf E = B l(t) v ∝ t¹, hence n = 1.',
  },
  {
    num: 116,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Morning Shift',
    question:
      'In the given circuit the sliding contact is pulled outwards such that electric current in the circuit changes at the rate of 8 A/s. At an instant when R is 12 Ω, the value of the current in the circuit will be ________ A.',
    key: '3',
    solution:
      'As the sliding contact is pulled outwards, resistance R increases and current decreases, so dI/dt = −8 A/s. Applying Kirchhoff’s loop law: E − L(dI/dt) − IR = 0 ⇒ 12 − 3(−8) = I(12) ⇒ 36 = 12I ⇒ I = 3 A.',
  },
  {
    num: 117,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Morning Shift',
    question:
      'A square loop PQRS having 10 turns, area 3.6 × 10⁻³ m² and resistance 100 Ω is slowly and uniformly being pulled out of a uniform magnetic field of magnitude B = 0.5 T as shown. Work done in pulling the loop out of the field in 1.0 s is _________ × 10⁻⁶ J.',
    key: '3',
    solution:
      'Total flux change ΔΦ = N B A = 10 × 0.5 × 3.6 × 10⁻³ = 1.8 × 10⁻² Wb. Induced emf ε = ΔΦ/Δt = 1.8 × 10⁻² V. Work done equals Joule heat dissipated: W = (ε²/R)t = (1.8 × 10⁻²)² / 100 × 1.0 = 3.24 × 10⁻⁶ J ≈ 3 × 10⁻⁶ J (rounded to nearest integer per official key).',
  },
  {
    num: 118,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    question:
      'The current in an inductor is given by I = (3t + 8) where t is in second. The magnitude of induced emf produced in the inductor is 12 mV. The self-inductance of the inductor _________ mH.',
    key: '4',
    solution:
      'Rate of change of current dI/dt = 3 A/s. Self-inductance L = |ε| / (dI/dt) = 12 mV / 3 = 4 mH.',
  },
  {
    num: 119,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Evening Shift',
    question:
      'A rod of length 60 cm rotates with a uniform angular velocity 20 rad s⁻¹ about its perpendicular bisector, in a uniform magnetic field 0.5 T. The direction of magnetic field is parallel to the axis of rotation. The potential difference between the two ends of the rod is _________ V.',
    key: '0',
    solution:
      'Since the rod rotates about its midpoint (perpendicular bisector), both halves of length l/2 sweep symmetrically through the magnetic field. The midpoint is at the same potential difference relative to both outer ends, so the net potential difference between the two ends is 0 V.',
  },
  {
    num: 120,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    question:
      'A coil of 200 turns and area 0.20 m² is rotated at half a revolution per second and is placed in uniform magnetic field of 0.01 T perpendicular to axis of rotation of the coil. The maximum voltage generated in the coil is (2π/β) volt. The value of β is _______.',
    key: '5',
    solution:
      'Angular frequency ω = 2πf = 2π(0.5) = π rad/s. Maximum induced voltage ε_max = N B A ω = 200 × 0.01 × 0.20 × π = 0.4π = 2π/5 V, so β = 5.',
  },
  {
    num: 121,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    question:
      'A rectangular loop of sides 12 cm and 5 cm, with its sides parallel to the x-axis and y-axis respectively, moves with a velocity of 5 cm/s in the positive x axis direction, in a space containing a variable magnetic field in the positive z direction. The field has a gradient of 10⁻³ T/cm along the negative x direction and it is decreasing with time at the rate of 10⁻³ T/s. If the resistance of the loop is 6 mΩ, the power dissipated by the loop as heat is __________ × 10⁻⁹ W.',
    key: '216',
    solution:
      'Area A = 0.12 × 0.05 = 6 × 10⁻³ m². Both the spatial motion along +x against the −x gradient (|∂B/∂x| v = (10⁻³ T/cm)(5 cm/s) = 5 × 10⁻³ T/s) and the explicit time decay (10⁻³ T/s) decrease flux through the loop, giving total |dΦ/dt| = A(5 × 10⁻³ + 10⁻³) = 6 × 10⁻³ × 6 × 10⁻³ = 36 × 10⁻⁶ V. Power dissipated P = ε²/R = (36 × 10⁻⁶)² / (6 × 10⁻³) = 216 × 10⁻⁹ W.',
  },
  {
    num: 122,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Evening Shift',
    question:
      'The magnetic flux φ (in weber) linked with a closed circuit of resistance 8 Ω varies with time (in seconds) as φ = 5t² − 36t + 1. The induced current in the circuit at t = 2 s is __________ A.',
    key: '2',
    solution:
      'Induced emf |ε| = |dφ/dt| = |10t − 36|. At t = 2 s, |ε| = |20 − 36| = 16 V. Induced current I = |ε|/R = 16/8 = 2 A.',
  },
  {
    num: 123,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    question:
      'A small square loop of wire of side l is placed inside a large square loop of wire of side L (L = l²). The loops are coplanar and their centers coincide. The value of the mutual inductance of the system is √x × 10⁻⁷ H, where x = _________.',
    key: '128',
    solution:
      'Mutual inductance between the concentric coplanar square loops (with L ≫ l) is M = (2√2 μ₀ l²)/(πL). Substituting L = l² and μ₀ = 4π × 10⁻⁷ T·m/A gives M = 8√2 × 10⁻⁷ = √128 × 10⁻⁷ H, so x = 128.',
  },
  {
    num: 124,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    question:
      'A ceiling fan having 3 blades of length 80 cm each is rotating with an angular velocity of 1200 rpm. The magnetic field of earth in that region is 0.5 G and angle of dip is 30°. The emf induced across the blades is Nπ × 10⁻⁵ V. The value of N is _________.',
    key: '32',
    solution:
      'Angular speed ω = 1200 × (2π/60) = 40π rad/s. The blades cut the vertical component B_V = B sin 30° = 0.5 × 10⁻⁴ × 0.5 = 0.25 × 10⁻⁴ T. Induced emf across each blade (and across the parallel blades from center to rim) is ε = (1/2) B_V ω l² = (1/2)(0.25 × 10⁻⁴)(40π)(0.80)² = 32π × 10⁻⁵ V, so N = 32.',
  },
  {
    num: 125,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    question:
      'A horizontal straight wire 5 m long extending from east to west is falling freely at right angle to horizontal component of earths magnetic field 0.60 × 10⁻⁴ Wb m⁻². The instantaneous value of emf induced in the wire when its velocity is 10 ms⁻¹ is _________ × 10⁻³ V.',
    key: '3',
    solution:
      'Induced emf ε = B_H l v = 0.60 × 10⁻⁴ × 5 × 10 = 3 × 10⁻³ V.',
  },
  {
    num: 126,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    question:
      'A square loop of side 10 cm and resistance 0.7 Ω is placed vertically in east-west plane. A uniform magnetic field of 0.20 T is set up across the plane in north east direction. The magnetic field is decreased to zero in 1 s at a steady rate. Then, magnitude of induced emf is √x × 10⁻³ V. The value of x is __________.',
    key: '2',
    solution:
      'The normal to the E–W vertical plane points North–South, making an angle θ = 45° with the NE magnetic field. Area A = (0.10)² = 10⁻² m². Induced emf |ε| = (ΔB/Δt) A cos 45° = (0.20/1) × 10⁻² × (1/√2) = √2 × 10⁻³ V, so x = 2.',
  },
  {
    num: 127,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    question:
      'Two coils have mutual inductance 0.002 H. The current changes in the first coil according to the relation i = i₀ sin ωt, where i₀ = 5 A and ω = 50π rad/s. The maximum value of emf in the second coil is (π/α) V. The value of α is _______.',
    key: '2',
    solution:
      'Induced emf e₂ = −M(di/dt) = −M i₀ ω cos(ωt). Maximum emf ε_max = M i₀ ω = 0.002 × 5 × 50π = 0.5π = π/2 V, so α = 2.',
  },
  {
    num: 128,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    question:
      'A 20 cm long metallic rod is rotated with 210 rpm about an axis normal to the rod passing through its one end. The other end of the rod is in contact with a circular metallic ring. A constant and uniform magnetic field 0.2 T parallel to the axis exists everywhere. The emf developed between the centre and the ring is ____________ mV.\nTake π = 22/7',
    key: '88',
    solution:
      'Angular speed ω = 210 × (2π/60) = 7π = 7 × (22/7) = 22 rad/s. Induced emf ε = (1/2) B ω l² = (1/2)(0.2)(22)(0.20)² = 0.088 V = 88 mV.',
  },
  {
    num: 129,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Evening Shift',
    question:
      'An insulated copper wire of 100 turns is wrapped around a wooden cylindrical core of the cross-sectional area 24 cm². The two ends of the wire are connected to a resistor. The total resistance in the circuit is 12 Ω. If an externally applied uniform magnetic field in the core along its axis changes from 1.5 T in one direction to 1.5 T in the opposite direction, the charge flowing through a point in the circuit during the change of magnetic field will be ___________ mC.',
    key: '60',
    solution:
      'Magnitude of change in magnetic field ΔB = 1.5 − (−1.5) = 3.0 T. Total charge flown q = N A ΔB / R = (100 × 24 × 10⁻⁴ × 3.0) / 12 = 0.06 C = 60 mC.',
  },
  {
    num: 130,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 12th April Morning Shift',
    question:
      'A conducting circular loop is placed in a uniform magnetic field of 0.4 T with its plane perpendicular to the field. Somehow, the radius of the loop starts expanding at a constant rate of 1 mm/s. The magnitude of induced emf in the loop at an instant when the radius of the loop is 2 cm will be ___________ μV.',
    key: '50',
    solution:
      'Flux Φ = B π r², so induced emf |ε| = B (2πr)(dr/dt) = 0.4 × 2π × (2 × 10⁻²) × (1 × 10⁻³) = 16π × 10⁻⁶ V ≈ 50.2 μV ≈ 50 μV.',
  },
  {
    num: 131,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'A metallic cube of side 15 cm moving along y-axis at a uniform velocity of 2 ms⁻¹. In a region of uniform magnetic field of magnitude 0.5 T directed along z-axis. In equilibrium the potential difference between the faces of higher and lower potential developed because of the motion through the field will be _________ mV.',
    key: '150',
    solution:
      'With v⃗ along +y and B⃗ along +z, charges separate along the x-axis across width l = 0.15 m. Potential difference ΔV = B l v = 0.5 × 0.15 × 2 = 0.15 V = 150 mV.',
  },
  {
    num: 132,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Morning Shift',
    question:
      'The magnetic field B crossing normally a square metallic plate of area 4 m² is changing with time as shown in figure. The magnitude of induced emf in the plate during t = 2s to t = 4s, is __________ mV.',
    key: '8',
    solution:
      'From the B(mT)–t(s) graph, B increases linearly from 0 mT at t = 0 to 10 mT at t = 5 s, so slope dB/dt = 10/5 = 2 mT/s throughout. Induced emf |ε| = A(dB/dt) = 4 × 2 = 8 mV.',
  },
  {
    num: 133,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Evening Shift',
    question:
      'A square loop of side 2.0 cm is placed inside a long solenoid that has 50 turns per centimetre and carries a sinusoidally varying current of amplitude 2.5 A and angular frequency 700 rad s⁻¹. The central axes of the loop and solenoid coincide. The amplitude of the emf induced in the loop is x × 10⁻⁴ V. The value of x is __________.\n(Take, π = 22/7)',
    key: '44',
    solution:
      'Turn density n = 50 cm⁻¹ = 5000 m⁻¹. Peak field B₀ = μ₀ n I₀ = (4π × 10⁻⁷)(5000)(2.5) = 5π × 10⁻³ T. Loop area A = (0.02)² = 4 × 10⁻⁴ m². Amplitude of induced emf ε₀ = B₀ A ω = 5π × 10⁻³ × 4 × 10⁻⁴ × 700 = 1.4π × 10⁻³ = 1.4 × (22/7) × 10⁻³ = 44 × 10⁻⁴ V, so x = 44.',
  },
  {
    num: 134,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Morning Shift',
    question:
      'A 1 m long metal rod XY completes the circuit as shown in figure. The plane of the circuit is perpendicular to the magnetic field of flux density 0.15 T. If the resistance of the circuit is 5 Ω, the force needed to move the rod in direction, as indicated, with a constant speed of 4 m/s will be ____________ × 10⁻³ N.',
    key: '18',
    solution:
      'Force needed F = B² l² v / R = (0.15² × 1² × 4) / 5 = 0.09 / 5 = 0.018 N = 18 × 10⁻³ N.',
  },
  {
    num: 135,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    question:
      'Two concentric circular coils with radii 1 cm and 1000 cm, and number of turns 10 and 200 respectively are placed coaxially with centers coinciding. The mutual inductance of this arrangement will be _____________ × 10⁻⁸ H. (Take, π² = 10)',
    key: '4',
    solution:
      'Here r₁ = 0.01 m, r₂ = 10 m, N₁ = 10, N₂ = 200. Mutual inductance M = μ₀ N₁ N₂ π r₁² / (2 r₂) = [4π × 10⁻⁷ × 10 × 200 × π × (0.01)²] / (2 × 10) = 4π² × 10⁻⁹ = 4 × 10⁻⁸ H.',
  },
  {
    num: 136,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Morning Shift',
    question:
      'As per the given figure, if dI/dt = −1 A/s then the value of V_AB at this instant will be ____________ V.',
    key: '30',
    solution:
      'Moving from A to B around the branch against current I = 2 A: V_A + IR + L(dI/dt) + E = V_B ⇒ V_B − V_A = 2(12) + 6(−1) + 12 = 24 − 6 + 12 = 30 V (magnitude |V_AB| = 30 V).',
  },
  {
    num: 137,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    question:
      'A certain elastic conducting material is stretched into a circular loop. It is placed with its plane perpendicular to a uniform magnetic field B = 0.8 T. When released the radius of the loop starts shrinking at a constant rate of 2 cm s⁻¹. The induced emf in the loop at an instant when the radius of the loop is 10 cm will be __________ mV.',
    key: '10',
    solution:
      'Induced emf |ε| = B (2πr)|dr/dt| = 0.8 × 2π × 0.10 × 0.02 = 0.0032π ≈ 0.01005 V ≈ 10 mV.',
  },
  {
    num: 138,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Evening Shift',
    question:
      "For the given circuit the current through battery of 6 V just after closing the switch 'S' will be _________ A.",
    key: '1',
    solution:
      'Just after closing switch S, the 2 H inductor behaves as an open circuit, blocking current through the right-hand branch. Current flows only through the 2 Ω resistor and the middle 4 Ω resistor in series: R_eq = 2 + 4 = 6 Ω, so I = 6 V / 6 Ω = 1 A.',
  },
  {
    num: 139,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    question:
      'A conducting circular loop is placed in X − Y plane in presence of magnetic field B⃗ = (3t³ ĵ + 3t² k̂) in SI unit. If the radius of the loop is 1 m, the induced emf in the loop, at time, t = 2 s is nπ V. The value of n is ___________.',
    key: '12',
    solution:
      'Area vector of the loop in the XY plane is A⃗ = π(1)² k̂ = π k̂. Magnetic flux Φ = B⃗·A⃗ = 3πt². Induced emf |ε| = |dΦ/dt| = 6πt. At t = 2 s, |ε| = 12π V, so n = 12.',
  },
  {
    num: 140,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Evening Shift',
    question:
      'In a coil of resistance 8 Ω, the magnetic flux due to an external magnetic field varies with time as φ = (2/3)(9 − t²). The value of total heat produced in the coil, till the flux becomes zero, will be _____________ J.',
    key: '2',
    solution:
      'Flux φ becomes zero at t = 3 s. Induced emf |ε| = |dφ/dt| = (4/3)t. Total heat produced H = ∫₀³ (ε²/R) dt = (1/8) ∫₀³ (16/9) t² dt = (2/9) [t³/3]₀³ = (2/9)(9) = 2 J.',
  },
  {
    num: 141,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Evening Shift',
    question:
      'Magnetic flux (in weber) in a closed circuit of resistance 20 Ω varies with time t(s) as φ = 8t² − 9t + 5. The magnitude of the induced current at t = 0.25 s will be ____________ mA.',
    key: '250',
    solution:
      'Induced emf |ε| = |16t − 9|. At t = 0.25 s, |ε| = |4 − 9| = 5 V. Induced current I = 5/20 = 0.25 A = 250 mA.',
  },
  {
    num: 142,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    question:
      "A metallic rod of length 20 cm is placed in North-South direction and is moved at a constant speed of 20 m/s towards East. The horizontal component of the Earth's magnetic field at that place is 4 × 10⁻³ T and the angle of dip is 45°. The emf induced in the rod is ___________ mV.",
    key: '16',
    solution:
      'Since tan θ = B_V / B_H and θ = 45°, vertical field B_V = B_H = 4 × 10⁻³ T. Moving East cuts the vertical component B_V: ε = B_V l v = 4 × 10⁻³ × 0.20 × 20 = 16 × 10⁻³ V = 16 mV.',
  },
  {
    num: 143,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    question:
      'A 10 Ω, 20 mH coil carrying constant current is connected to a battery of 20 V through a switch. Now after switch is opened current becomes zero in 100 μs. The average e.m.f. induced in the coil is ____________ V.',
    key: '400',
    solution:
      'Steady current I = V/R = 20/10 = 2 A. Average induced emf |ε| = L |ΔI/Δt| = (20 × 10⁻³ × 2) / (100 × 10⁻⁶) = 400 V.',
  },
  {
    num: 144,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    question:
      'The current in a coil of self inductance 2.0 H is increasing according to I = 2 sin(t²) A. The amount of energy spent during the period when current changes from 0 to 2 A is ____________ J.',
    key: '4',
    solution:
      'Energy spent against self-inductance equals the magnetic energy stored: U = (1/2) L I² = (1/2)(2.0)(2)² = 4 J.',
  },
  {
    num: 145,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Evening Shift',
    question:
      'A circular coil of 1000 turns each with area 1 m² is rotated about its vertical diameter at the rate of one revolution per second in a uniform horizontal magnetic field of 0.07 T. The maximum voltage generation will be ___________ V.',
    key: '440',
    solution:
      'Maximum voltage ε_max = N B A ω = 1000 × 0.07 × 1 × (2π × 1) = 140 × (22/7) = 440 V.',
  },
  {
    num: 146,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    question:
      'A circular coil of radius 8.0 cm and 20 turns is rotated about its vertical diameter with an angular speed of 50 rad s⁻¹ in a uniform horizontal magnetic field of 3.0 × 10⁻² T. The maximum emf induced in the coil will be ................. × 10⁻² volt (rounded off to the nearest integer)',
    key: '60',
    solution:
      'Maximum emf ε_max = N B A ω = 20 × (3.0 × 10⁻²) × π(0.08)² × 50 = 0.192π ≈ 0.603 V ≈ 60 × 10⁻² V.',
  },
  {
    num: 147,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th July Evening Shift',
    question:
      'In the given figure the magnetic flux through the loop increases according to the relation φ_B(t) = 10t² + 20t, where φ_B is in milliwebers and t is in seconds.\nThe magnitude of current through R = 2 Ω resistor at t = 5 s is ___________ mA.',
    key: '60',
    solution:
      'Induced emf ε(t) = dφ_B/dt = 20t + 20 mV. At t = 5 s, ε = 120 mV. Current I = ε/R = 120 mV / 2 Ω = 60 mA.',
  },
  {
    num: 148,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th July Morning Shift',
    question:
      'A circular conducting coil of radius 1 m is being heated by the change of magnetic field B⃗ passing perpendicular to the plane in which the coil is laid. The resistance of the coil is 2 μΩ. The magnetic field is slowly switched off such that its magnitude changes in time as\nB = (4/π) × 10⁻³ T (1 − t/100)\nThe energy dissipated by the coil before the magnetic field is switched off completely is E = ___________ mJ.',
    key: '80',
    solution:
      'Area A = π(1)² = π m², so Φ(t) = BA = 4 × 10⁻³ (1 − t/100) Wb. Magnetic field switches off completely at t = 100 s. Constant induced emf |ε| = |dΦ/dt| = 4 × 10⁻⁵ V. Total energy dissipated E = (ε²/R)t = [(4 × 10⁻⁵)² / (2 × 10⁻⁶)] × 100 = 0.08 J = 80 mJ.',
  },
  {
    num: 149,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th February Morning Shift',
    question:
      'A coil of inductance 2 H having negligible resistance is connected to a source of supply whose voltage is given by V = 3t volt (where t is in second). If the voltage is applied when t = 0, then the energy stored in the coil after 4 s is _______ J.',
    key: '144',
    solution:
      'Since L(dI/dt) = V = 3t ⇒ 2(dI/dt) = 3t ⇒ I(t) = (3/4)t². At t = 4 s, I = (3/4)(16) = 12 A. Energy stored U = (1/2)LI² = (1/2)(2)(12)² = 144 J.',
  },
  {
    num: 150,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 6th September Morning Slot',
    question:
      'A part of a complete circuit is shown in the figure. At some instant, the value of current I is 1A and it is decreasing at a rate of 10² A s⁻¹. The value of the potential difference V_P − V_Q, (in volts) at that instant, is _________.',
    key: '33',
    solution:
      'With current I = 1 A flowing from Q to P and decreasing at |dI/dt| = 100 A/s, tracing from Q to P gives: V_Q − IR + 30 + L|dI/dt| = V_P ⇒ V_P − V_Q = −(1)(2) + 30 + (0.05)(100) = −2 + 30 + 5 = 33 V.',
  },
  {
    num: 151,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Morning Slot',
    question:
      'Two concentric circular coils, C₁ and C₂ are placed in the XY plane. C₁ has 500 turns, and a radius of 1 cm. C₂ has 200 turns and radius of 20 cm. C₂ carries a time dependent current I(t) = (5t² − 2t + 3) A where t is in s. The emf induced in C₁ (in mV), at the instant t = 1 s is 4/x. The value of x is ___ .',
    key: '5',
    solution:
      'Mutual inductance M = μ₀ N₁ N₂ π r₁² / (2 r₂) = [4π × 10⁻⁷ × 500 × 200 × π × (0.01)²] / (2 × 0.20) = π² × 10⁻⁵ H ≈ 10⁻⁴ H. At t = 1 s, dI/dt = 10t − 2 = 8 A/s. Induced emf |ε₁| = M |dI/dt| ≈ 8 × 10⁻⁴ V = 0.8 mV = 4/5 mV, so x = 5.',
  },
  {
    num: 152,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Morning Slot',
    question:
      'A circular coil of radius 10 cm is placed in a uniform magnetic field of 3.0 × 10⁻⁵ T with its plane perpendicular to the field initially. It is rotated at constant angular speed about an axis along the diameter of coil and perpendicular to magnetic field so that it undergoes half of rotation in 0.2 s. The maximum value of EMF induced (in μV) in the coil will be close to the integer _______.',
    key: '15',
    solution:
      'Half rotation (π rad) in 0.2 s gives angular speed ω = π/0.2 = 5π rad/s. Maximum induced emf ε_max = B A ω = (3.0 × 10⁻⁵) × π(0.10)² × 5π = 15π² × 10⁻⁷ V ≈ 14.8 × 10⁻⁶ V ≈ 15 μV.',
  },
  {
    num: 153,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 9th January Morning Slot',
    question:
      'In a fluorescent lamp choke (a small transformer) 100 V of reverse voltage is produced when the choke current changes uniformly from 0.25 A to 0 in a duration of 0.025 ms. The self-inductance of the choke (in mH) is estimated to be ________.',
    key: '10',
    solution:
      'Self-inductance L = |ε| Δt / |ΔI| = (100 × 0.025 × 10⁻³) / 0.25 = 10 × 10⁻³ H = 10 mH.',
  },
  {
    num: 154,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Morning Slot',
    question:
      'A loop ABCDEFA of straight edges has six corner points A(0, 0, 0), B(5, 0, 0), C(5, 5, 0), D(0, 5, 0), E(0, 5, 5) and F(0, 0, 5). The magnetic field in this region is B⃗ = (3î + 4k̂) T. The quantity of flux through the loop ABCDEFA (in Wb) is _______.',
    key: '175',
    solution:
      'The closed loop ABCDEFA forms two perpendicular square faces of side 5 m: ABCD in the XY plane (area vector A⃗₁ = 25 k̂ m²) and DEFA in the YZ plane (area vector A⃗₂ = 25 î m²). Total area vector A⃗ = 25 î + 25 k̂ m². Magnetic flux Φ = B⃗·A⃗ = (3î + 4k̂)·(25î + 25k̂) = 75 + 100 = 175 Wb.',
  },
];
