export type EMIAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type EMITopic =
  | 'Faraday’s, Lenz’s Laws & Eddy Currents'
  | 'Self & Mutual Inductance';

export interface RawEMIQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: EMITopic;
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

export const RAW_EMI_MCQ_PYQS_PART1: RawEMIQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 8th April Evening Shift',
    question:
      'A 30 cm long solenoid has 10 turns per cm and area of 5 cm². The current through the solenoid coil varies from 2 A to 4 A in 3.14 s. The e.m.f. induced in the coil is α × 10⁻⁵ V. The value α is ____.',
    options: ['60', '12', '120', '34'],
    key: 'B',
    solution:
      'Number of turns per unit length n = 10 cm⁻¹ = 1000 m⁻¹, length l = 0.30 m, and cross-sectional area A = 5 × 10⁻⁴ m². Self-inductance L = μ₀n²Al = (4π × 10⁻⁷) × (1000)² × (5 × 10⁻⁴) × 0.30 = 6π × 10⁻⁵ H. Induced emf |ε| = L(ΔI/Δt) = 6π × 10⁻⁵ × (4 − 2)/3.14 ≈ 12 × 10⁻⁵ V, so α = 12.',
  },
  {
    num: 2,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 6th April Evening Shift',
    question:
      'A square loop of side 2 cm is placed in a time varying magnetic field with magnitude as B = 0.4 sin(300t) Tesla. The normal to the plane of loop makes an angle of 60° with the field. The maximum induced emf produced in the loop is ____ mV.',
    options: ['12', '18', '21', '24'],
    key: 'D',
    solution:
      'Area A = (0.02)² = 4 × 10⁻⁴ m². Magnetic flux φ(t) = B·A cos 60° = 0.4 sin(300t) × (4 × 10⁻⁴) × 0.5 = 8 × 10⁻⁵ sin(300t) Wb. Induced emf |ε| = |dφ/dt| = 8 × 10⁻⁵ × 300 |cos(300t)|, so maximum emf ε_max = 24 × 10⁻³ V = 24 mV.',
  },
  {
    num: 3,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Evening Shift',
    question:
      'A metal rod of length L rotates about one end at origin with a uniform angular velocity ω. The magnetic field radially falls off as B(r) = B₀e⁻λʳ, λ being a positive constant. The emf induced (neglecting the centripetal force on electrons in the rod) is :',
    options: [
      'B₀ω [1/λ² − e⁻λᴸ(1/λ² + L/λ)]',
      'B₀ω [1/λ² + e⁻λᴸ(1/λ² + L/λ)]',
      'B₀ω [4/λ² − e⁻²λᴸ(1/λ² + 2L/λ)]',
      'B₀ω [3/λ² − e⁻³λᴸ(3/λ² + L/λ)]',
    ],
    key: 'A',
    solution:
      'For an element dr at distance r from the pivot, motional emf dε = B(r)(ωr)dr = B₀ω r e⁻λʳ dr. Integrating from r = 0 to L by parts: ε = B₀ω [−(r/λ)e⁻λʳ − (1/λ²)e⁻λʳ]₀ᴸ = B₀ω [1/λ² − e⁻λᴸ(1/λ² + L/λ)].',
  },
  {
    num: 4,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 2nd April Evening Shift',
    question:
      'A circular current loop of radius R is placed inside square loop of side length L (L ≫ R) such that they are co-planar and their centers coincide. The permeability of free space is μ₀. The mutual inductance between circular loop and square loop is ______.',
    options: [
      '2√2 (μ₀L²)/R',
      '√2 (μ₀L²)/R',
      '√2 (μ₀R²)/L',
      '2√2 (μ₀R²)/L',
    ],
    key: 'D',
    solution:
      'Magnetic field at the center of a square loop of side L carrying current I is B = 4 × [μ₀I / (4π(L/2))](sin 45° + sin 45°) = 2√2 μ₀I / (πL). Since L ≫ R, the flux through the circular loop is Φ = B·(πR²) = (2√2 μ₀R²/L) I. Hence mutual inductance M = 2√2 μ₀R² / L.',
  },
  {
    num: 5,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 2nd April Morning Shift',
    question:
      'When a coil is placed in a time dependent magnetic field the power dissipated in it is P. The number of turns, area of the coil and radius of the coil wire are N, A and r respectively. For a second coil number of turns, area of the coil and radius of the coil wire are 2N, 2A and 3r respectively. When the first coil is replaced with second coil the power dissipated in it is √2 α P. The value of α is ______.',
    options: ['36', '128√2', '16', '64'],
    key: 'A',
    solution:
      'Induced emf ε = N A (dB/dt) ∝ NA. Resistance of the coil R = ρ L_wire / (πr²) ∝ (N √A)/r². Therefore, power dissipated P = ε²/R ∝ (N²A² r²) / (N√A) = N A^(3/2) r². For the second coil: P₂/P₁ = (2N/N) × (2A/A)^(3/2) × (3r/r)² = 2 × 2√2 × 9 = 36√2. Comparing with √2 α P gives α = 36.',
  },
  {
    num: 6,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Evening Shift',
    question:
      'A circular loop of radius 7 cm is placed in uniform magnetic field of 0.2 T directed perpendicular to plane of loop. The loop is converted into a square loop in 0.5 s. The EMF induced in the loop is ____ mV.',
    options: ['13.2', '6.6', '1.32', '8.25'],
    key: 'C',
    solution:
      'Perimeter of the circular loop = 2πr = 2 × (22/7) × 7 = 44 cm, so the side of the square is a = 44/4 = 11 cm. Area changes from A₁ = πr² = (22/7) × 49 = 154 cm² to A₂ = 11² = 121 cm². Thus |ΔA| = 33 cm² = 33 × 10⁻⁴ m². Induced emf ε = B|ΔA|/Δt = 0.2 × (33 × 10⁻⁴)/0.5 = 1.32 × 10⁻³ V = 1.32 mV.',
  },
  {
    num: 7,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Evening Shift',
    question:
      'Suppose a long solenoid of 100 cm length, radius 2 cm having 500 turns per unit length, carries a current I = 10 sin(ωt) A, where ω = 1000 rad/s. A circular conducting loop (B) of radius 1 cm coaxially slided through the solenoid at a speed v = 1 cm/s. The r.m.s. current through the loop when the coil B is inserted 10 cm inside the solenoid is (α/√2) μA. The value of α is ____.\n[Resistance of the loop = 10 Ω]',
    options: ['80', '280', '100', '197'],
    key: 'D',
    solution:
      'Inside the solenoid (n = 500 m⁻¹), magnetic field B(t) = μ₀nI(t) = (4π × 10⁻⁷)(500)(10 sin ωt) = 2π × 10⁻³ sin(ωt) T. Magnetic flux through the coaxial loop of radius r = 1 cm is Φ(t) = B(t)·πr² = 2π² × 10⁻⁷ sin(ωt) Wb. Peak induced emf ε₀ = 2π² × 10⁻⁷ × 1000 = 2π² × 10⁻⁴ V ≈ 1.974 × 10⁻³ V. Peak current I₀ = ε₀/R ≈ 197.4 μA, so I_rms = 197/√2 μA and α = 197.',
  },
  {
    num: 8,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    question:
      'A 20 m long uniform copper wire held horizontally is allowed to fall under the gravity (g = 10 m/s²) through a uniform horizontal magnetic field of 0.5 Gauss perpendicular to the length of the wire. The induced EMF across the wire when it travels a vertical distance of 200 m is ____ mV.',
    options: ['200√10', '0.2√10', '20√10', '2√10'],
    key: 'C',
    solution:
      'After falling h = 200 m, speed v = √(2gh) = √(2 × 10 × 200) = 20√10 m/s. Since v, B, and the wire length l = 20 m are mutually perpendicular, induced emf ε = B l v = (0.5 × 10⁻⁴ T)(20 m)(20√10 m/s) = 20√10 × 10⁻³ V = 20√10 mV.',
  },
  {
    num: 9,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Morning Shift',
    question:
      'XPQY is a vertical smooth long loop having a total resistance R where PX is parallel to QY and separation between them is l. A constant magnetic field B perpendicular to the plane of the loop exists in the entire space. A rod CD of length L (L > l) and mass m is made to slide down from rest under the gravity as shown in figure. The terminal speed acquired by the rod is ____ m/s. (g = acceleration due to gravity)',
    options: ['(mgR)/(B²l²)', '(2mgR)/(B²L²)', '(2mgR)/(B²l²)', '(8mgR)/(B²l²)'],
    key: 'A',
    solution:
      'Only the segment of length l between the rails PX and QY forms part of the closed loop. At speed v, motional emf ε = B l v, induced current I = B l v / R, and upward magnetic braking force F_B = B I l = B²l²v / R. At terminal speed, F_B = mg ⇒ v = mgR / (B²l²).',
  },
  {
    num: 10,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Morning Shift',
    question:
      'Three identical coils C₁, C₂ and C₃ are closely placed such that they share a common axis. C₂ is exactly midway. C₁ carries current I in anti-clockwise direction while C₃ carries current I in clockwise direction. An induced current flows through C₂ will be in clockwise direction when',
    options: [
      'C₁ and C₃ move with equal speeds away from C₂',
      'C₁ moves towards C₂ and C₃ moves away from C₂',
      'C₁ and C₃ move with equal speeds towards C₂',
      'C₁ moves away from C₂ and C₃ moves towards C₂',
    ],
    key: 'B',
    solution:
      'Viewing along the common axis from C₁ towards C₃, the anti-clockwise current in C₁ produces magnetic flux pointing away from C₂ (towards C₁), while the clockwise current in C₃ produces magnetic flux pointing away from C₂ (towards C₃). To induce a clockwise current in C₂, the induced magnetic field must point towards C₃ (or oppose a net increase towards C₁ / decrease towards C₃). When C₁ moves towards C₂, flux towards C₁ increases; when C₃ moves away from C₂, flux towards C₃ decreases. Both changes add constructively to induce a clockwise current in C₂.',
  },
  {
    num: 11,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 21st January Morning Shift',
    question:
      'A conducting circular loop of area 1.0 m² is placed perpendicular to a magnetic field which varies as B = sin(100t) Tesla. If the resistance of the loop is 100 Ω, then the average thermal energy dissipated in the loop in one period is ____ J.',
    options: ['π²', 'π/2', 'π', '2π'],
    key: 'C',
    solution:
      'Flux Φ(t) = BA = sin(100t) Wb. Induced emf ε(t) = −dΦ/dt = −100 cos(100t) V, so ε_rms = 100/√2 V. Average power P_avg = ε_rms² / R = (100²/2) / 100 = 50 W. Time period T = 2π/ω = 2π/100 = π/50 s. Thermal energy dissipated in one period E = P_avg · T = 50 × (π/50) = π J.',
  },
  {
    num: 12,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 21st January Morning Shift',
    question:
      'A 1 m long metal rod AB completes the circuit as shown in figure. The area of circuit is perpendicular to the magnetic field of 0.10 T. If the resistance of the total circuit is 2 Ω then the force needed to move the rod towards right with constant speed (v) of 1.5 m/s is ____ N.',
    options: ['5.7 × 10⁻²', '7.5 × 10⁻³', '5.7 × 10⁻³', '7.5 × 10⁻²'],
    key: 'B',
    solution:
      'Induced emf ε = B l v = 0.10 × 1 × 1.5 = 0.15 V. Induced current I = ε/R = 0.15/2 = 0.075 A. Force required to maintain constant velocity F = B I l = 0.10 × 0.075 × 1 = 7.5 × 10⁻³ N.',
  },
  {
    num: 13,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 2nd April Evening Shift',
    question:
      "A solenoid having area A and length 'l' is filled with a material having relative permeability 2. The magnetic energy stored in the solenoid is :",
    options: ['B²Al / (4μ₀)', 'B²Al / (2μ₀)', 'B²Al / μ₀', 'B²Al'],
    key: 'A',
    solution:
      'Magnetic energy density inside a medium of permeability μ = μ_r μ₀ = 2μ₀ is u = B²/(2μ) = B²/(4μ₀). Multiplying by the volume Al of the solenoid gives total magnetic energy U = B²Al / (4μ₀).',
  },
  {
    num: 14,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 29th January Morning Shift',
    question:
      'A coil of area A and N turns is rotating with angular velocity ω in a uniform magnetic field B⃗ about an axis perpendicular to B⃗. Magnetic flux φ and induced emf ε across it, at an instant when B⃗ is parallel to the plane of coil, are :',
    options: ['φ = AB, ε = NABω', 'φ = AB, ε = 0', 'φ = 0, ε = 0', 'φ = 0, ε = NABω'],
    key: 'D',
    solution:
      'When B⃗ is parallel to the plane of the coil, the normal to the coil makes an angle θ = 90° with B⃗. Hence φ = BA cos 90° = 0, while the induced emf ε = NABω sin 90° = NABω is at its maximum.',
  },
  {
    num: 15,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 29th January Morning Shift',
    question:
      'Consider I₁ and I₂ are the currents flowing simultaneously in two nearby coils 1 & 2, respectively. If L₁ = self inductance of coil 1, M₁₂ = mutual inductance of coil 1 with respect to coil 2, then the value of induced emf in coil 1 will be :',
    options: [
      'e₁ = −L₁(dI₂/dt) − M₁₂(dI₁/dt)',
      'e₁ = −L₁(dI₁/dt) + M₁₂(dI₂/dt)',
      'e₁ = −L₁(dI₁/dt) − M₁₂(dI₁/dt)',
      'e₁ = −L₁(dI₁/dt) − M₁₂(dI₂/dt)',
    ],
    key: 'D',
    solution:
      'Total magnetic flux linked with coil 1 is Φ₁ = L₁I₁ + M₁₂I₂. By Faraday’s law, the induced emf in coil 1 is e₁ = −dΦ₁/dt = −L₁(dI₁/dt) − M₁₂(dI₂/dt).',
  },
  {
    num: 16,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 28th January Evening Shift',
    question:
      'A uniform magnetic field of 0.4 T acts perpendicular to a circular copper disc 20 cm in radius. The disc is having a uniform angular velocity of 10π rad s⁻¹ about an axis through its centre and perpendicular to the disc. What is the potential difference developed between the axis of the disc and the rim? (π = 3.14)',
    options: ['0.5024 V', '0.0628 V', '0.2512 V', '0.1256 V'],
    key: 'C',
    solution:
      'Potential difference between the center and the rim of a rotating conducting disc is ΔV = (1/2) B ω R² = (1/2)(0.4)(10π)(0.20)² = 0.08π = 0.08 × 3.14 = 0.2512 V.',
  },
  {
    num: 17,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Morning Shift',
    question:
      'Regarding self-inductance:\nA. The self-inductance of the coil depends on its geometry.\nB. Self-inductance does not depend on the permeability of the medium.\nC. Self-induced e.m.f. opposes any change in the current in a circuit.\nD. Self-inductance is electromagnetic analogue of mass in mechanics.\nE. Work needs to be done against self-induced e.m.f. in establishing the current.\nChoose the correct answer from the options given below:',
    options: ['A, B, C, E only', 'A, B, C, D only', 'A, C, D, E only', 'B, C, D, E only'],
    key: 'C',
    solution:
      'Self-inductance depends on both geometry and permeability of the medium (L = μ₀μ_r n²Al), so statement B is false. Statements A, C, D, and E are all correct.',
  },
  {
    num: 18,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 22nd January Evening Shift',
    question:
      'A rectangular metallic loop is moving out of a uniform magnetic field region to a field free region with a constant speed. When the loop is partially inside the magnetic field, the plot of magnitude of induced emf (ε) with time (t) is given by',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'B',
    solution:
      'While partially inside the uniform magnetic field and moving out at constant speed v, the magnitude of induced emf is ε = B l v, which remains constant with time. This corresponds to the horizontal line in graph (B).',
  },
  {
    num: 19,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 9th April Evening Shift',
    question:
      'A square loop of side 15 cm is being moved towards right at a constant speed of 2 cm/s as shown in figure. The front edge enters the 50 cm wide magnetic field at t = 0. The value of induced emf in the loop at t = 10 s will be :',
    options: ['zero', '4.5 mV', '0.3 mV', '3 mV'],
    key: 'A',
    solution:
      'At t = 10 s, the front edge has travelled x = v·t = 2 × 10 = 20 cm into the 50 cm wide uniform magnetic field. Since 15 cm < 20 cm < 50 cm, the entire square loop is completely inside the uniform magnetic field, so magnetic flux is constant and induced emf is zero.',
  },
  {
    num: 20,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    question:
      'In a coil, the current changes from −2 A to +2 A in 0.2 s and induces an emf of 0.1 V. The self inductance of the coil is :',
    options: ['4 mH', '2.5 mH', '1 mH', '5 mH'],
    key: 'D',
    solution:
      'Change in current ΔI = 2 − (−2) = 4 A in Δt = 0.2 s. Self-inductance L = |ε| / (ΔI/Δt) = 0.1 / (4/0.2) = 0.005 H = 5 mH.',
  },
  {
    num: 21,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    question:
      'Two conducting circular loops A and B are placed in the same plane with their centres coinciding as shown in figure. The mutual inductance between them is:',
    options: ['(μ₀/2π)·(b²/a)', '(μ₀πa²)/(2b)', '(μ₀πb²)/(2a)', '(μ₀/2π)·(a²/b)'],
    key: 'B',
    solution:
      'Passing current I through the larger outer loop B (radius b) creates a magnetic field at its center B_center = μ₀I / (2b). Since b ≫ a, the field across the smaller loop A (radius a) is uniform, so Φ_A = B_center · πa² = (μ₀πa²/2b) I. Thus M = μ₀πa² / (2b).',
  },
  {
    num: 22,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    question:
      'A coil is placed perpendicular to a magnetic field of 5000 T. When the field is changed to 3000 T in 2 s, an induced emf of 22 V is produced in the coil. If the diameter of the coil is 0.02 m, then the number of turns in the coil is:',
    options: ['35', '70', '7', '140'],
    key: 'B',
    solution:
      'Radius r = 0.01 m, so A = π(0.01)² = (22/7) × 10⁻⁴ m². Induced emf ε = N A |ΔB/Δt| ⇒ 22 = N × (22/7) × 10⁻⁴ × (5000 − 3000)/2 = N × (22/7) × 10⁻¹ ⇒ N = 70.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    question:
      'A rectangular loop of length 2.5 m and width 2 m is placed at 60° to a magnetic field of 4 T. The loop is removed from the field in 10 sec. The average emf induced in the loop during this time is',
    options: ['−2 V', '+2 V', '+1 V', '−1 V'],
    key: 'C',
    solution:
      'Area A = 2.5 × 2 = 5 m². Initial flux Φ_i = B A cos 60° = 4 × 5 × (1/2) = 10 Wb. Final flux Φ_f = 0. Average induced emf ε = −(Φ_f − Φ_i)/Δt = −(0 − 10)/10 = +1 V.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    question:
      '12 V battery connected to a coil of resistance 6 Ω through a switch, drives a constant current in the circuit. The switch is opened in 1 ms. The emf induced across the coil is 20 V. The inductance of the coil is :',
    options: ['5 mH', '8 mH', '10 mH', '12 mH'],
    key: 'C',
    solution:
      'Steady current I = V/R = 12/6 = 2 A. When the switch is opened in Δt = 1 ms = 10⁻³ s, L = |ε| Δt / ΔI = (20 × 10⁻³) / 2 = 10 × 10⁻³ H = 10 mH.',
  },
  {
    num: 25,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R\nAssertion A: A bar magnet dropped through a metallic cylindrical pipe takes more time to come down compared to a non-magnetic bar with same geometry and mass.\nReason R: For the magnetic bar, Eddy currents are produced in the metallic pipe which oppose the motion of the magnetic bar.\nIn the light of the above statements, choose the correct answer from the options given below',
    options: [
      'A is true but R is false',
      'A is false but R is true',
      'Both A and R are true but R is NOT the correct explanation of A',
      'Both A and R are true and R is the correct explanation of A',
    ],
    key: 'D',
    solution:
      'As the bar magnet falls through the metallic pipe, changing magnetic flux induces eddy currents in the pipe wall. By Lenz’s law, these eddy currents exert an upward opposing magnetic force, slowing the fall of the magnet. Both A and R are true and R correctly explains A.',
  },
  {
    num: 26,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Evening Shift',
    question:
      'A bar magnet is released from rest along the axis of a very long vertical copper tube. After some time the magnet will',
    options: [
      'move down with almost constant speed',
      'move down with an acceleration equal to g',
      'move down with an acceleration greater than g',
      'oscillate inside the tube',
    ],
    key: 'A',
    solution:
      'Induced eddy currents in the copper tube produce an upward retarding force proportional to the magnet’s speed. Eventually, this opposing force balances gravity, and the magnet reaches a constant terminal speed.',
  },
  {
    num: 27,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Evening Shift',
    question:
      'An emf of 0.08 V is induced in a metal rod of length 10 cm held normal to a uniform magnetic field of 0.4 T, when moves with a velocity of:',
    options: ['20 ms⁻¹', '2 ms⁻¹', '3.2 ms⁻¹', '0.5 ms⁻¹'],
    key: 'B',
    solution:
      'Motional emf ε = B l v ⇒ v = ε / (Bl) = 0.08 / (0.4 × 0.10) = 2 m s⁻¹.',
  },
  {
    num: 28,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Morning Shift',
    question:
      'Certain galvanometers have a fixed core made of non magnetic metallic material. The function of this metallic material is',
    options: [
      'to bring the coil to rest quickly',
      'to produce large deflecting torque on the coil',
      'to oscillate the coil in magnetic field for longer period of time',
      'to make the magnetic field radial',
    ],
    key: 'A',
    solution:
      'Eddy currents induced in the non-magnetic metallic core produce electromagnetic damping, bringing the oscillating galvanometer coil quickly to rest (dead-beat galvanometer).',
  },
  {
    num: 29,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    question:
      'The induced emf can be produced in a coil by\nA. moving the coil with uniform speed inside uniform magnetic field\nB. moving the coil with non uniform speed inside uniform magnetic field\nC. rotating the coil inside the uniform magnetic field\nD. changing the area of the coil inside the uniform magnetic field\nChoose the correct answer from the options given below:',
    options: ['A and C only', 'C and D only', 'B and D only', 'B and C only'],
    key: 'B',
    solution:
      'Translating a coil (at uniform or non-uniform speed) entirely inside a uniform magnetic field does not change the magnetic flux through it. Only rotating the coil (changing θ) or changing its area A alters the flux Φ = BA cos θ and induces an emf.',
  },
  {
    num: 30,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Evening Shift',
    question:
      'A coil is placed in magnetic field such that plane of coil is perpendicular to the direction of magnetic field. The magnetic flux through a coil can be changed :\nA. By changing the magnitude of the magnetic field within the coil.\nB. By changing the area of coil within the magnetic field.\nC. By changing the angle between the direction of magnetic field and the plane of the coil.\nD. By reversing the magnetic field direction abruptly without changing its magnitude.\nChoose the most appropriate answer from the options given below :',
    options: ['A, B and D only', 'A, B and C only', 'A and B only', 'A and C only'],
    key: 'B',
    solution:
      'Magnetic flux Φ = B A cos θ can be changed continuously by varying B (A), varying A (B), or varying orientation θ (C). Statement D flips sign only abruptly; in standard NCERT/NTA formulation, A, B, and C are the three ways to change magnetic flux.',
  },
  {
    num: 31,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Morning Shift',
    question:
      'Spherical insulating ball and a spherical metallic ball of same size and mass are dropped from the same height. Choose the correct statement out of the following\n{Assume negligible air friction}',
    options: [
      "Metal ball will reach the earth's surface earlier than the insulating ball",
      "Both will reach the earth's surface simultaneously.",
      "Insulating ball will reach the earth's surface earlier than the metal ball",
      "Time taken by them to reach the earth's surface will be independent of the properties of their materials",
    ],
    key: 'C',
    solution:
      'As the metallic ball falls through Earth’s non-uniform/horizontal magnetic field, eddy currents are induced in it, opposing its downward motion. No eddy currents form in the insulating ball, so the insulating ball reaches the Earth’s surface earlier.',
  },
  {
    num: 32,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Evening Shift',
    question:
      'A square loop of area 25 cm² has a resistance of 10 Ω. The loop is placed in uniform magnetic field of magnitude 40.0 T. The plane of loop is perpendicular to the magnetic field. The work done in pulling the loop out of the magnetic field slowly and uniformly in 1.0 sec, will be',
    options: ['1.0 × 10⁻³ J', '5 × 10⁻³ J', '2.5 × 10⁻³ J', '1.0 × 10⁻⁴ J'],
    key: 'A',
    solution:
      'Change in flux ΔΦ = B A = 40.0 × 25 × 10⁻⁴ = 0.1 Wb. Induced emf ε = ΔΦ/Δt = 0.1/1.0 = 0.1 V. Work done against magnetic braking equals heat dissipated: W = (ε²/R)Δt = (0.1² / 10) × 1.0 = 1.0 × 10⁻³ J.',
  },
  {
    num: 33,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Morning Shift',
    question:
      "Find the mutual inductance in the arrangement, when a small circular loop of wire of radius 'R' is placed inside a large square loop of wire of side L (L ≫ R). The loops are coplanar and their centres coincide :",
    options: [
      'M = (√2 μ₀R)/L²',
      'M = (2√2 μ₀R)/L²',
      'M = (2√2 μ₀R²)/L',
      'M = (√2 μ₀R²)/L',
    ],
    key: 'C',
    solution:
      'Magnetic field at the center of the square loop of side L carrying current I is B = 4 × [μ₀I / (4π(L/2))](sin 45° + sin 45°) = 2√2 μ₀I / (πL). Flux through the small circular loop of radius R is Φ = B·πR² = (2√2 μ₀R²/L) I, so M = 2√2 μ₀R² / L.',
  },
  {
    num: 34,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Evening Shift',
    question:
      'A wire of length 1m moving with velocity 8 m/s at right angles to a magnetic field of 2T. The magnitude of induced emf, between the ends of wire will be __________.',
    options: ['20 V', '8 V', '16 V', '12 V'],
    key: 'C',
    solution:
      'Motional emf ε = B l v = 2 × 1 × 8 = 16 V.',
  },
  {
    num: 35,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Evening Shift',
    question:
      "A metallic rod of length 'L' is rotated with an angular speed of 'ω' normal to a uniform magnetic field 'B' about an axis passing through one end of rod as shown in figure. The induced emf will be :",
    options: ['(1/2) B²L²ω', '(1/2) BL²ω', '(1/4) BL²ω', '(1/4) B²Lω'],
    key: 'B',
    solution:
      'For a metallic rod of length L rotating about one end with angular speed ω perpendicular to a uniform magnetic field B, the induced emf between its ends is ε = ∫₀ᴸ B(ωr)dr = (1/2) B L² ω.',
  },
  {
    num: 36,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Morning Shift',
    question:
      'A conducting circular loop of radius 10/√π cm is placed perpendicular to a uniform magnetic field of 0.5 T. The magnetic field is decreased to zero in 0.5 s at a steady rate. The induced emf in the circular loop at 0.25 s is :',
    options: ['emf = 10 mV', 'emf = 5 mV', 'emf = 100 mV', 'emf = 1 mV'],
    key: 'A',
    solution:
      'Area A = πr² = π(10/√π)² cm² = 100 cm² = 10⁻² m². Since B decreases steadily, ε = A |dB/dt| = 10⁻² × (0.5 / 0.5) = 10⁻² V = 10 mV (constant throughout 0 to 0.5 s).',
  },
  {
    num: 37,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Morning Shift',
    question:
      'A small square loop of wire of side l is placed inside a large square loop of wire L (L ≫ l). Both loops are coplanar and their centres coincide at point O as shown in figure. The mutual inductance of the system is :',
    options: [
      '(2√2 μ₀ L²)/(π l)',
      '(μ₀ l²)/(2√2 π L)',
      '(2√2 μ₀ l²)/(π L)',
      '(μ₀ L²)/(2√2 π l)',
    ],
    key: 'C',
    solution:
      'Field at the center of the larger square loop of side L carrying current I is B = 2√2 μ₀I / (πL). Flux through the smaller square loop of area l² is Φ = B l² = (2√2 μ₀ l² / (πL)) I, giving M = 2√2 μ₀ l² / (πL).',
  },
  {
    num: 38,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Evening Shift',
    question:
      'A coil is placed in a time varying magnetic field. If the number of turns in the coil were to be halved and the radius of wire doubled, the electrical power dissipated due to the current induced in the coil would be :\n(Assume the coil to be short circuited.)',
    options: ['Halved', 'Quadrupled', 'The same', 'Doubled'],
    key: 'D',
    solution:
      'Induced emf ε = N A (dB/dt) ∝ N, while wire resistance R = ρ(N · 2πR_coil)/(πr_wire²) ∝ N / r_wire². Hence power dissipated P = ε²/R ∝ N² / (N / r_wire²) = N r_wire². Halving N and doubling r_wire changes P by (1/2) × 2² = 2, i.e., doubled.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Evening Shift',
    question:
      'Two coils of self inductance L₁ and L₂ are connected in series combination having mutual inductance of the coils as M. The equivalent self inductance of the combination will be :',
    options: ['1/L₁ + 1/L₂ + 1/M', 'L₁ + L₂ + M', 'L₁ + L₂ + 2M', 'L₁ + L₂ − 2M'],
    key: 'D',
    solution:
      'From the winding/current orientation shown in the figure, the magnetic fluxes of the two series coils oppose each other, so the equivalent inductance is L_eq = L₁ + L₂ − 2M.',
  },
  {
    num: 40,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Evening Shift',
    question:
      "A metallic conductor of length 1 m rotates in a vertical plane parallel to east-west direction about one of its end with angular velocity 5 rad s⁻¹. If the horizontal component of earth's magnetic field is 0.2 × 10⁻⁴ T, then emf induced between the two ends of the conductor is :",
    options: ['5 μV', '50 μV', '5 mV', '50 mV'],
    key: 'B',
    solution:
      'Since the conductor rotates in the E–W vertical plane, it sweeps perpendicular to the horizontal (N–S) component B_H of Earth’s magnetic field. Thus ε = (1/2) B_H ω l² = (1/2)(0.2 × 10⁻⁴)(5)(1)² = 5 × 10⁻⁵ V = 50 μV.',
  },
  {
    num: 41,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    question:
      'The magnetic flux through a coil perpendicular to its plane is varying according to the relation φ = (5t³ + 4t² + 2t − 5) Weber. If the resistance of the coil is 5 ohm, then the induced current through the coil at t = 2 s will be,',
    options: ['15.6 A', '16.6 A', '17.6 A', '18.6 A'],
    key: 'A',
    solution:
      'Magnitude of induced emf |ε| = |dφ/dt| = 15t² + 8t + 2. At t = 2 s, |ε| = 15(4) + 8(2) + 2 = 78 V. Induced current I = |ε|/R = 78/5 = 15.6 A.',
  },
  {
    num: 42,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 1st September Evening Shift',
    question:
      'A square loop of side 20 cm and resistance 1 Ω is moved towards right with a constant speed v₀. The right arm of the loop is in a uniform magnetic field of 5 T. The field is perpendicular to the plane of the loop and is going into it. The loop is connected to a network of resistors each of value 4 Ω. What should be the value of v₀ so that a steady current of 2 mA flows in the loop?',
    options: ['1 m/s', '1 cm/s', '10² m/s', '10⁻² cm/s'],
    key: 'B',
    solution:
      'In the resistor network, branch P (two 4 Ω in series = 8 Ω) and branch Q (two 4 Ω in series = 8 Ω) are in parallel, giving R_net = 8 ∥ 8 = 4 Ω. Total circuit resistance R_total = 1 + 4 = 5 Ω. Induced emf ε = B l v₀ = I R_total ⇒ 5 × 0.20 × v₀ = (2 × 10⁻³) × 5 ⇒ v₀ = 0.01 m/s = 1 cm/s.',
  },
  {
    num: 43,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Evening Shift',
    question: 'A coil is placed in a magnetic field B⃗ as shown below :\nA current is induced in the coil because B⃗ is :',
    options: [
      'Outward and decreasing with time',
      'Parallel to the plane of coil and decreasing with time',
      'Outward and increasing with time',
      'Parallel to the plane of coil and increasing with time',
    ],
    key: 'A',
    solution:
      'The induced current is anti-clockwise, which produces an outward magnetic field (by the right-hand thumb rule) to oppose the change in flux. Therefore, the external outward magnetic flux must be decreasing with time.',
  },
  {
    num: 44,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    question:
      "A small square loop of side 'a' and one turn is placed inside a larger square loop of side b and one turn (b ≫ a). The two loops are coplanar with their centres coinciding. If a current I is passed in the square loop of side 'b', then the coefficient of mutual inductance between the two loops is :",
    options: [
      '(μ₀/4π) 8√2 (a²/b)',
      '(μ₀/4π) (8√2)/a',
      '(μ₀/4π) 8√2 (b²/a)',
      '(μ₀/4π) (8√2)/b',
    ],
    key: 'A',
    solution:
      'Field at the center of the larger square loop of side b is B = 4 × [μ₀I / (4π(b/2))](sin 45° + sin 45°) = (μ₀/4π) · (8√2 I / b). Flux linked with the inner square loop of area a² is Φ = B a² ⇒ M = (μ₀/4π) 8√2 (a²/b).',
  },
  {
    num: 45,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Evening Shift',
    question:
      'A constant magnetic field of 1T is applied in the x > 0 region. A metallic circular ring of radius 1m is moving with a constant velocity of 1 m/s along the x-axis. At t = 0s, the centre O of the ring is at x = −1m. What will be the value of the induced emf in the ring at t = 1s? (Assume the velocity of the ring does not change.)',
    options: ['1V', '2πV', '2V', '0V'],
    key: 'C',
    solution:
      'At t = 1 s, the center O has moved from x = −1 m to x = 0. Thus the vertical diameter (effective length l_eff = 2R = 2 m) lies right at the boundary x = 0 entering the field region. Induced emf ε = B l_eff v = 1 × 2 × 1 = 2 V.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Morning Shift',
    question:
      'A bar magnet is passing through a conducting loop of radius R with velocity v. The radius of the bar magnet is such that it just passes through the loop. The induced e.m.f. in the loop can be represented by the approximate curve :',
    options: ['Curve (A)', 'Curve (B)', 'Curve (C)', 'Curve (D)'],
    key: 'C',
    solution:
      'When the N-pole enters the loop, magnetic flux increases rapidly, producing a sharp emf spike. Inside the middle of the magnet (duration ~l/v), flux is nearly uniform so emf is ~0. When the S-pole exits, flux decreases, producing an equal and opposite emf spike. Thus the two pulses have opposite polarity, matching curve (C).',
  },
  {
    num: 47,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    question:
      'An inductor coil stores 64 J of magnetic field energy and dissipates energy at the rate of 640 W when a current of 8A is passed through it. If this coil is joined across an ideal battery, find the time constant of the circuit in seconds :',
    options: ['0.4', '0.8', '0.125', '0.2'],
    key: 'D',
    solution:
      'From U = (1/2)LI² = 64 with I = 8 A, we get L = 128/64 = 2 H. From P = I²R = 640 W, we get R = 640/64 = 10 Ω. Time constant τ = L/R = 2/10 = 0.2 s.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    question:
      'The arm PQ of a rectangular conductor is moving from x = 0 to x = 2b outwards and then inwards from x = 2b to x = 0 as shown in the figure. A uniform magnetic field perpendicular to the plane is acting from x = 0 to x = b. Identify the graph showing the variation of different quantities with distance.',
    options: [
      'A-Flux, B-Power dissipated, C-EMF',
      'A-Flux, B-EMF, C-Power dissipated',
      'A-Power dissipated, B-Flux, C-EMF',
      'A-EMF, B-Power dissipated, C-Flux',
    ],
    key: 'B',
    solution:
      'Magnetic flux Φ increases linearly from x = 0 to b, stays constant from b to 2b and back to b, then decreases linearly from b to 0 (curve A). Induced emf ε = −dΦ/dt is positive/constant for 0 → b, zero for b → 2b → b, and opposite sign for b → 0 (curve B). Power dissipated P = ε²/R ≥ 0 is positive and equal in both 0 → b and b → 0 regions (curve C).',
  },
  {
    num: 49,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 18th March Evening Shift',
    question:
      'The time taken for the magnetic energy to reach 25% of its maximum value, when a solenoid of resistance R, inductance L is connected to a battery, is :',
    options: ['infinite', '(L/R) ln 10', '(L/R) ln 2', '(L/R) ln 5'],
    key: 'C',
    solution:
      'Magnetic energy U = (1/2)LI² is 25% of U_max when I = 0.5 I_max. Since I(t) = I_max(1 − e⁻ᵗᴿ/ᴸ), setting 1 − e⁻ᵗᴿ/ᴸ = 0.5 gives e⁻ᵗᴿ/ᴸ = 0.5 ⇒ t = (L/R) ln 2.',
  },
  {
    num: 50,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Evening Shift',
    question:
      'The magnetic field in a region is given by B⃗ = B₀(x/a) k̂. A square loop of side d is placed with its edges along the x and y axes. The loop is moved with a constant velocity v⃗ = v₀ î. The emf induced in the loop is :',
    options: ['(B₀v₀d²)/(2a)', '(B₀v₀²d)/(2a)', '(B₀v₀d)/(2a)', '(B₀v₀d²)/a'],
    key: 'D',
    solution:
      'At position x, the two vertical sides of length d at x and x + d experience magnetic fields B₀(x/a) and B₀((x + d)/a). Net induced emf ε = [B(x + d) − B(x)] d v₀ = B₀(d/a) d v₀ = B₀v₀d² / a.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Morning Shift',
    question:
      'A conducting bar of length L is free to slide on two parallel conducting rails as shown in the figure\nTwo resistors R₁ and R₂ are connected across the ends of the rails. There is a uniform magnetic field B⃗ pointing into the page. An external agent pulls the bar to the left at a constant speed v.\nThe correct statement about the directions of induced currents I₁ and I₂ flowing through R₁ and R₂ respectively is :',
    options: [
      'Both I₁ and I₂ are in clockwise direction',
      'I₁ is in clockwise direction and I₂ is in anticlockwise direction',
      'I₁ is in anticlockwise direction and I₂ is in clockwise direction',
      'Both I₁ and I₂ are in anticlockwise direction',
    ],
    key: 'B',
    solution:
      'As the bar moves left, the inward flux through the left loop (containing R₁) decreases, so by Lenz’s law I₁ flows clockwise to support the inward field. Simultaneously, the inward flux through the right loop (containing R₂) increases, so I₂ flows anticlockwise to oppose it.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th February Evening Shift',
    question:
      "An aeroplane, with its wings spread 10 m, is flying at a speed of 180 km/h in a horizontal direction. The total intensity of earth's field at that part is 2.5 × 10⁻⁴ Wb/m² and the angle of dip is 60°. The emf induced between the tips of the plane wings will be __________.",
    options: ['88.37 mV', '62.50 mV', '54.125 mV', '108.25 mV'],
    key: 'D',
    solution:
      'Speed v = 180 km/h = 50 m/s. Vertical component of Earth’s field B_V = B sin 60° = 2.5 × 10⁻⁴ × (√3/2) T. Induced emf ε = B_V l v = (2.5 × 10⁻⁴ × √3/2) × 10 × 50 = 62.5√3 mV ≈ 108.25 mV.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Evening Shift',
    question:
      "Figure shows a circuit that contains four identical resistors with resistance R = 2.0 Ω, two identical inductors with inductance L = 2.0 mH and an ideal battery with emf E = 9V. The current 'i' just after the switch 'S' is closed will be :",
    options: ['3.0 A', '3.37 A', '9 A', '2.25 A'],
    key: 'D',
    solution:
      'Just after switch S is closed, both inductors oppose any sudden change in current and behave as open branches. Current flows only through the middle resistor R and the bottom resistor R in series: R_eq = 2 + 2 = 4 Ω, so i = E / R_eq = 9 / 4 = 2.25 A.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 5th September Evening Slot',
    question:
      'An infinitely long, straight wire carrying current I, one side opened rectangular loop and a conductor C with a sliding connector are located in the same plane, as shown, in the figure. The connector has length l and resistance R. It slides to the right with a velocity v. The resistance of the conductor and the self inductance of the loop are negligible. The induced current in the loop, as a function of separation r, between the connector and the straight wire is :',
    options: [
      '(μ₀/4π) (Ivl)/(Rr)',
      '(μ₀/π) (Ivl)/(Rr)',
      '(μ₀/2π) (Ivl)/(Rr)',
      '(2μ₀/π) (Ivl)/(Rr)',
    ],
    key: 'C',
    solution:
      'Magnetic field at distance r from the long straight wire is B = μ₀I / (2πr), perpendicular to the plane of the loop. Motional emf induced across the sliding connector of length l is ε = B l v = μ₀I l v / (2πr). Thus induced current i = ε/R = (μ₀/2π) (Ivl)/(Rr).',
  },
];
