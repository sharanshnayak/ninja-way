export type CapAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type CapTopic = 'Capacitors & Dielectrics' | 'Electric Potential & Dipole';

export interface RawCapQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: CapTopic;
  year: number;
  shift: string;
  question: string;
  options?: [string, string, string, string];
  key: string;
  solution: string;
}

export const RAW_CAPACITOR_MCQ_PYQS_PART1: RawCapQuestion[] = [
  {
    num: 51,
    type: 'mcq',
    topic: 'Electric Potential & Dipole',
    year: 2026,
    shift: '6th April Evening Shift',
    question:
      'A sphere of capacitance 100 pF is charged to a potential of 100 V. Another identical uncharged metal sphere is brought in contact with the charged sphere, then the change in the total energy stored on these spheres, when they touch is α × 10⁻⁷ J. The value of α is ______. (combined capacitance of spheres is 200 pF)',
    options: ['5', '5/2', '7/2', '9/2'],
    key: 'B',
    solution:
      'Initial energy Uᵢ = ½CV² = ½ × 100 × 10⁻¹² × 100² = 5 × 10⁻⁷ J. On touching, total charge Q = CV distributes over the combined capacitance 200 pF = 2C, so final energy U_f = Q² / (2 × 2C) = ½ Uᵢ = 2.5 × 10⁻⁷ J. Magnitude of energy change |ΔU| = 2.5 × 10⁻⁷ J = (5/2) × 10⁻⁷ J, so α = 5/2.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '5th April Evening Shift',
    question:
      'Under steady state condition the potential difference across the capacitor in the circuit is ____ V.',
    options: ['0.5', '1.5', '0', '2'],
    key: 'A',
    solution:
      'In steady state, no current flows through the middle branch containing the 2 μF capacitor and 4 Ω resistor. Current flows only in the outer loop: I = 2 V / (2 Ω + 6 Ω) = 0.25 A. The potential difference across the 2 Ω resistor (and hence across the capacitor branch) is V_C = I × 2 Ω = 0.25 × 2 = 0.5 V.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '4th April Evening Shift',
    question:
      'From the circuit given below, the capacitance between terminals A and B shown in the circuit is ____ μF. (take C₁ = C₂ = C₃ = 1 μF and C₄ = 2 μF.)',
    options: ['2', '7/2', '7/3', '5/2'],
    key: 'A',
    solution:
      'The top wire connects terminal A directly to the node between C₂ and C₃, placing C₁ and C₂ in parallel between A and the intermediate node X (giving C_AX = C₁ + C₂ = 2 μF). This is in series with C₄ = 2 μF to terminal B, giving (2 × 2)/(2 + 2) = 1 μF. Since C₃ = 1 μF is directly across A and B in parallel with this branch, C_AB = 1 + 1 = 2 μF.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '4th April Morning Shift',
    question:
      'A parallel plate air capacitor is connected to a battery. The plates are pulled apart at uniform speed v. If x is the separation between the plates at any instant, then the time rate of change of electrostatic energy of the capacitor is proportional to x^α, where α is ____.',
    options: ['-2', '1', '-1', '2'],
    key: 'A',
    solution:
      'With battery connected, V is constant and C = ε₀A / x, so U = ½ (ε₀A / x) V². Differentiating with respect to time t gives dU/dt = −½ ε₀AV² (1/x²)(dx/dt) = −(ε₀AV²v / 2) x⁻², which is proportional to x⁻². Hence α = -2.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '2nd April Morning Shift',
    question:
      'A parallel plate air capacitor has a capacitance C. When it is half filled as shown in figure with a dielectric constant K = 5, the percentage increase in the capacitance is ____.',
    options: ['33.34', '66.67', '200', '400'],
    key: 'B',
    solution:
      'The dielectric half (thickness d/2, capacitance 2KC) and the air half (thickness d/2, capacitance 2C) are in series: C′ = (2KC × 2C)/(2KC + 2C) = 2KC/(K + 1) = (10/6)C = (5/3)C. Percentage increase = ((C′ − C)/C) × 100% = (2/3) × 100% ≈ 66.67%.',
  },
  {
    num: 56,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '28th January Evening Shift',
    question:
      'Identify the correct statements :\nA. Effective capacitance of a series combination of capacitors is always smaller than the smallest capacitance of the capacitor in the combination.\nB. When a dielectric medium is placed between the charged plates of a capacitor, displacement of charges cannot occur due to insulation property of dielectric.\nC. Increasing of area of capacitor plate or decreasing of thickness of dielectric is an alternate method to increase the capacitance.\nD. For a point charge, concentric spherical shells centered at the location of the charge are equipotential surfaces.\nChoose the correct answer from the options given below :',
    options: [
      'A, C and D Only',
      'A, B and C Only',
      'B and D Only',
      'C and D Only',
    ],
    key: 'A',
    solution:
      'Statement A is true because 1/C_eq = Σ(1/Cᵢ) > 1/C_min ⇒ C_eq < C_min. Statement B is false because bound charges do experience slight relative displacement (polarization) inside a dielectric. Statements C (C = Kε₀A/d) and D (V = kq/r is constant on concentric spheres) are true.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '24th January Evening Shift',
    question:
      'Three parallel plate capacitors each with area A and separation d are filled with two dielectrics (k₁ and k₂) in the following fashion. Which of the following is true? (k₁ > k₂)',
    options: [
      'C_C > C_B > C_A',
      'C_B > C_C > C_A',
      'C_A > C_C > C_B',
      'C_C > C_A > C_B',
    ],
    key: 'C',
    solution:
      'Let C₀ = ε₀A/d. Treating left and right halves (area A/2) in parallel and top/bottom halves (thickness d/2) in series: C_A = C₀[k₁/2 + k₁k₂/(k₁ + k₂)], C_B = C₀[k₂/2 + k₁k₂/(k₁ + k₂)], and C_C = C₀[2k₁k₂/(k₁ + k₂)]. Since k₁ > k₂, AM > HM gives k₁/2 > k₁k₂/(k₁ + k₂) > k₂/2, so C_A > C_C > C_B.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '23rd January Evening Shift',
    question:
      'A parallel plate capacitor with plate separation 5 mm is charged by a battery. On introducing a mica sheet of 2 mm and maintaining the connections of the plates with the terminals of the battery, it is found that it draws 25% more charge from the battery. The dielectric constant of mica is ____',
    options: ['1.0', '2.5', '1.5', '2.0'],
    key: 'D',
    solution:
      'Since V is constant, Q′ = 1.25 Q ⇒ C′ = (5/4) C₀. With slab thickness t = 2 mm and d = 5 mm, C′ = ε₀A / (d − t + t/K) ⇒ 5 / (3 + 2/K) = 5/4 ⇒ 3 + 2/K = 4 ⇒ K = 2.0.',
  },
  {
    num: 59,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: '21st January Morning Shift',
    question:
      'A parallel plate capacitor has capacitance C, when there is vacuum within the parallel plates. A sheet having thickness (1/3)rd of the separation between the plates and relative permittivity K is introduced between the plates. The new capacitance of the system is :',
    options: [
      '3CK² / (2K + 1)²',
      '4KC / (3K − 1)',
      'CK / (2 + K)',
      '3KC / (2K + 1)',
    ],
    key: 'D',
    solution:
      'With t = d/3, C′ = C / (1 − t/d + t/(Kd)) = C / (2/3 + 1/(3K)) = 3KC / (2K + 1).',
  },
  {
    num: 60,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '4th April Evening Shift',
    question:
      'Three parallel plate capacitors C₁, C₂ and C₃ each of capacitance 5 μF are connected as shown in figure. The effective capacitance between points A and B, when the space between the parallel plates of C₁ capacitor is filled with a dielectric medium having dielectric constant of 4, is :',
    options: ['9 μF', '30 μF', '7.5 μF', '22.5 μF'],
    key: 'A',
    solution:
      'With dielectric K = 4 in C₁, C₁′ = 4 × 5 = 20 μF. C₁′ and C₂ = 5 μF are in series, giving (20 × 5)/(20 + 5) = 4 μF. This is in parallel with C₃ = 5 μF, so C_AB = 4 + 5 = 9 μF.',
  },
  {
    num: 61,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '3rd April Evening Shift',
    question:
      'Using a battery, a 100 pF capacitor is charged to 60 V and then the battery is removed. After that, a second uncharged capacitor is connected to the first capacitor in parallel. If the final voltage across the second capacitor is 20 V, its capacitance is: (in pF)',
    options: ['600', '100', '400', '200'],
    key: 'D',
    solution:
      'By conservation of charge, C₁V₁ = (C₁ + C₂)V_f ⇒ 100 × 60 = (100 + C₂) × 20 ⇒ 100 + C₂ = 300 ⇒ C₂ = 200 pF.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '3rd April Morning Shift',
    question:
      'A parallel plate capacitor is filled equally(half) with two dielectrics of dielectric constants ε₁ and ε₂, as shown in figures. The distance between the plates is d and area of each plate is A. If capacitance in first configuration and second configuration are C₁ and C₂ respectively, then C₁/C₂ is:',
    options: [
      'ε₀(ε₁ + ε₂) / 2',
      'ε₁ε₂² / (ε₁ + ε₂)²',
      '4ε₁ε₂ / (ε₁ + ε₂)²',
      'ε₁ε₂ / (ε₁ + ε₂)',
    ],
    key: 'C',
    solution:
      'In the first configuration, the two slabs (thickness d/2, area A) are in series: C₁ = (ε₀A/d) [2ε₁ε₂ / (ε₁ + ε₂)]. In the second configuration, the two slabs (thickness d, area A/2) are in parallel: C₂ = (ε₀A/d) [(ε₁ + ε₂)/2]. Thus C₁/C₂ = 4ε₁ε₂ / (ε₁ + ε₂)².',
  },
  {
    num: 63,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '29th January Evening Shift',
    question:
      "A capacitor, C₁ = 6 μF is charged to a potential difference of V₀ = 5 V using a 5 V battery. The battery is removed and another capacitor, C₂ = 12 μF is inserted in place of the battery. When the switch 'S' is closed, the charge flows between the capacitors for some time until equilibrium condition is reached. What are the charges (q₁ and q₂) on the capacitors C₁ and C₂ when equilibrium condition is reached.",
    options: [
      'q₁ = 10 μC, q₂ = 20 μC',
      'q₁ = 15 μC, q₂ = 30 μC',
      'q₁ = 20 μC, q₂ = 10 μC',
      'q₁ = 30 μC, q₂ = 15 μC',
    ],
    key: 'A',
    solution:
      'Initial total charge Q = C₁V₀ = 6 × 5 = 30 μC. When connected in parallel, common potential V = Q / (C₁ + C₂) = 30 / (6 + 12) = 5/3 V. Hence q₁ = 6 × (5/3) = 10 μC and q₂ = 12 × (5/3) = 20 μC.',
  },
  {
    num: 64,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '28th January Evening Shift',
    question:
      'A parallel plate capacitor of capacitance 1 μF is charged to a potential difference of 20 V. The distance between plates is 1 μm. The energy density between plates of capacitor is :',
    options: [
      '1.8 × 10³ J/m³',
      '2 × 10² J/m³',
      '2 × 10⁻⁴ J/m³',
      '1.8 × 10⁵ J/m³',
    ],
    key: 'A',
    solution:
      'Electric field E = V/d = 20 / 10⁻⁶ = 2 × 10⁷ V/m. Energy density u = ½ε₀E² = ½ × 8.85 × 10⁻¹² × (2 × 10⁷)² ≈ 1.77 × 10³ J/m³ ≈ 1.8 × 10³ J/m³.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '28th January Morning Shift',
    question:
      'Two capacitors C₁ and C₂ are connected in parallel to a battery. Charge-time graph is shown below for the two capacitors. The energy stored with them are U₁ and U₂, respectively. Which of the given statements is true?',
    options: [
      'C₂ > C₁, U₂ > U₁',
      'C₁ > C₂, U₁ > U₂',
      'C₂ > C₁, U₂ < U₁',
      'C₁ > C₂, U₁ < U₂',
    ],
    key: 'A',
    solution:
      'In parallel with the same battery voltage V, steady-state charge Q = CV and stored energy U = ½CV². Thus whichever capacitor stores greater charge has larger capacitance and larger stored energy (Q ∝ C and U ∝ C). Per the official NTA answer key, option (A) C₂ > C₁, U₂ > U₁ is correct.',
  },
  {
    num: 66,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '24th January Morning Shift',
    question:
      "Consider a parallel plate capacitor of area A (of each plate) and separation 'd' between the plates. If E is the electric field and ε₀ is the permittivity of free space between the plates, then potential energy stored in the capacitor is",
    options: ['ε₀E²Ad', '(3/4)ε₀E²Ad', '(1/4)ε₀E²Ad', '(1/2)ε₀E²Ad'],
    key: 'D',
    solution:
      'Energy density between the plates is u = ½ε₀E² and the volume is Ad. Hence total electrostatic potential energy U = u × (Ad) = ½ε₀E²Ad.',
  },
  {
    num: 67,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '24th January Morning Shift',
    question:
      'A parallel plate capacitor was made with two rectangular plates, each with a length of l = 3 cm and breadth of b = 1 cm. The distance between the plates is 3 μm. Out of the following, which are the ways to increase the capacitance by a factor of 10 ?\nA. l = 30 cm, b = 1 cm, d = 1 μm\nB. l = 3 cm, b = 1 cm, d = 30 μm\nC. l = 6 cm, b = 5 cm, d = 3 μm\nD. l = 1 cm, b = 1 cm, d = 10 μm\nE. l = 5 cm, b = 2 cm, d = 1 μm\nChoose the correct answer from the options given below:',
    options: ['C only', 'A only', 'B and D only', 'C and E only'],
    key: 'D',
    solution:
      'C = ε₀(lb)/d ∝ lb/d. Initially lb/d = (3 × 1)/3 = 1 cm²/μm. For C: (6 × 5)/3 = 10 cm²/μm (10×). For E: (5 × 2)/1 = 10 cm²/μm (10×). Thus C and E only.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '23rd January Morning Shift',
    question:
      'Identify the valid statements relevant to the given circuit at the instant when the key is closed.\nA. There will be no current through resistor R.\nB. There will be maximum current in the connecting wires.\nC. Potential difference between the capacitor plates A and B is minimum.\nD. Charge on the capacitor plates is minimum.\nChoose the correct answer from the options given below:',
    options: ['A, C Only', 'C, D Only', 'A, B, D Only', 'B, C, D Only'],
    key: 'D',
    solution:
      'At t = 0 just when the key is closed, the uncharged capacitor has minimum charge q = 0 (D true) and minimum potential difference V_C = q/C = 0 (C true). It acts like a short circuit, so maximum current I_max = 5/R flows through the resistor and connecting wires (B true, A false).',
  },
  {
    num: 69,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: '22nd January Morning Shift',
    question:
      'A parallel-plate capacitor of capacitance 40 μF is connected to a 100 V power supply. Now the intermediate space between the plates is filled with a dielectric material of dielectric constant K = 2. Due to the introduction of dielectric material, the extra charge and the change in the electrostatic energy in the capacitor, respectively, are',
    options: [
      '8 mC and 2.0 J',
      '4 mC and 0.2 J',
      '2 mC and 0.2 J',
      '2 mC and 0.4 J',
    ],
    key: 'B',
    solution:
      'With constant V = 100 V, C′ = KC = 80 μF. Extra charge ΔQ = (K − 1)CV = (2 − 1) × 40 × 10⁻⁶ × 100 = 4 mC. Change in energy ΔU = ½(K − 1)CV² = ½ × 1 × 40 × 10⁻⁶ × 100² = 0.2 J.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: '9th April Morning Shift',
    question:
      'A capacitor is made of a flat plate of area A and a second plate having a stair-like structure as shown in figure. If the area of each stair is A/3 and the height is d, the capacitance of the arrangement is :',
    options: [
      '11ε₀A / 20d',
      '13ε₀A / 17d',
      '18ε₀A / 11d',
      '11ε₀A / 18d',
    ],
    key: 'D',
    solution:
      'The three stair sections of area A/3 are at distances d, 2d, and 3d from the flat plate and are connected in parallel: C = ε₀(A/3)(1/d + 1/(2d) + 1/(3d)) = (ε₀A/3)(11/(6d)) = 11ε₀A / (18d).',
  },
  {
    num: 71,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: '8th April Evening Shift',
    question:
      'A capacitor has air as dielectric medium and two conducting plates of area 12 cm² and they are 0.6 cm apart. When a slab of dielectric having area 12 cm² and 0.6 cm thickness is inserted between the plates, one of the conducting plates has to be moved by 0.2 cm to keep the capacitance same as in previous case. The dielectric constant of the slab is : (Given ε₀ = 8.834 × 10⁻¹² F/m)',
    options: ['1.50', '0.66', '1.33', '1'],
    key: 'A',
    solution:
      'New separation d′ = 0.6 + 0.2 = 0.8 cm, leaving air gap 0.2 cm and slab thickness t = 0.6 cm. Equating effective air thickness: (d′ − t) + t/K = d ⇒ 0.2 + 0.6/K = 0.6 ⇒ 0.6/K = 0.4 ⇒ K = 1.50.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: '1st February Evening Shift',
    question:
      'A galvanometer (G) of 2 Ω resistance is connected in the given circuit. The ratio of charge stored in C₁ and C₂ is :',
    options: ['1', '2/3', '3/2', '1/2'],
    key: 'D',
    solution:
      'In steady state, no current flows through the capacitor branches. Current through 4 Ω, G (2 Ω), and 6 Ω in series is I = 6 / (4 + 2 + 6) = 0.5 A. Voltage across C₁ (parallel to 4 Ω + 2 Ω) is V₁ = 0.5 × 6 = 3 V, so Q₁ = 4 × 3 = 12 μC. Voltage across C₂ (parallel to 2 Ω + 6 Ω) is V₂ = 0.5 × 8 = 4 V, so Q₂ = 6 × 4 = 24 μC. Ratio Q₁/Q₂ = 12/24 = 1/2.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: '1st February Morning Shift',
    question:
      'Two identical capacitors have same capacitance C. One of them is charged to the potential V and other to the potential 2V. The negative ends of both are connected together. When the positive ends are also joined together, the decrease in energy of the combined system is :',
    options: ['(1/4)CV²', '(3/4)CV²', '(1/2)CV²', '2CV²'],
    key: 'A',
    solution:
      'With like plates connected together, heat lost (decrease in energy) is ΔU = ½ [C·C / (C + C)] (V₁ − V₂)² = ½ (C/2) (2V − V)² = (1/4)CV².',
  },
  {
    num: 74,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: '13th April Evening Shift',
    question:
      'In the network shown below, the charge accumulated in the capacitor in steady state will be:',
    options: ['10.3 μC', '7.2 μC', '4.8 μC', '12 μC'],
    key: 'B',
    solution:
      'In steady state, no current flows through the middle branch containing the 4 μF capacitor. The outer loop has 3 V across 4 Ω + 6 Ω = 10 Ω in series, so current I = 3/10 = 0.3 A. The potential difference across the bottom 6 Ω branch (and hence across the 4 μF capacitor) is V_C = 0.3 × 6 = 1.8 V. Charge q = 4 μF × 1.8 V = 7.2 μC.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: '11th April Morning Shift',
    question:
      'A parallel plate capacitor of capacitance 2 F is charged to a potential V, The energy stored in the capacitor is E₁. The capacitor is now connected to another uncharged identical capacitor in parallel combination. The energy stored in the combination is E₂. The ratio E₂/E₁ is :',
    options: ['1 : 2', '2 : 3', '2 : 1', '1 : 4'],
    key: 'A',
    solution:
      'Initially E₁ = Q² / (2C). After connecting an identical uncharged capacitor in parallel, total capacitance becomes 2C while charge Q remains conserved: E₂ = Q² / (2 × 2C) = E₁/2. Hence E₂ : E₁ = 1 : 2.',
  },
  {
    num: 76,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: '10th April Evening Shift',
    question:
      'The distance between two plates of a capacitor is d and its capacitance is C₁, when air is the medium between the plates. If a metal sheet of thickness 2d/3 and of the same area as plate is introduced between the plates, the capacitance of the capacitor becomes C₂. The ratio C₂/C₁ is',
    options: ['1 : 1', '3 : 1', '2 : 1', '4 : 1'],
    key: 'B',
    solution:
      'For a conducting metal slab (K = ∞) of thickness t = 2d/3, C₂ = ε₀A / (d − t) = ε₀A / (d/3) = 3C₁. Thus C₂ : C₁ = 3 : 1.',
  },
  {
    num: 77,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: '10th April Morning Shift',
    question: 'The equivalent capacitance of the combination shown is :',
    options: ['C/2', '4C', '(5/3)C', '2C'],
    key: 'D',
    solution:
      'The rightmost vertical wire directly shorts the top and bottom horizontal rails to the right terminal, so the two middle vertical capacitors both have zero potential difference across them and are short-circuited. The two left capacitors C and C remain connected in parallel between the left and right terminals, giving C_eq = C + C = 2C.',
  },
  {
    num: 78,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: '8th April Morning Shift',
    question:
      'In this figure the resistance of the coil of galvanometer G is 2 Ω. The emf of the cell is 4 V. The ratio of potential difference across C₁ and C₂ is:',
    options: ['5/4', '3/4', '1', '4/5'],
    key: 'D',
    solution:
      'In steady state, steady current flows along A → 6 Ω → B → G(2 Ω) → C → 8 Ω → D. Total resistance R = 6 + 2 + 8 = 16 Ω, so I = 4/16 = 0.25 A. C₁ is across A–C: V₁ = I(6 + 2) = 2.0 V. C₂ is across B–D: V₂ = I(2 + 8) = 2.5 V. Ratio V₁/V₂ = 2.0 / 2.5 = 4/5.',
  },
  {
    num: 79,
    type: 'mcq',
    topic: 'Electric Potential & Dipole',
    year: 2023,
    shift: '1st February Evening Shift',
    question:
      'Given below are two statements: One is labeled as Assertion A and the other is labeled as Reason R.\nAssertion A : Two metallic spheres are charged to the same potential. One of them is hollow and another is solid, and both have the same radii. Solid sphere will have lower charge than the hollow one.\nReason R : Capacitance of metallic spheres depends on the radii of spheres\nIn light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Both A and R are true but R is not the correct explanation of A',
      'Both A and R are true and R is the correct explanation of A',
      'A is false but R is true',
      'A is true but R is false',
    ],
    key: 'C',
    solution:
      'Capacitance of a metallic sphere (hollow or solid) is C = 4πε₀R, depending only on its outer radius R (so R is true). Since both have the same radius and potential, Q = CV is identical for both (so Assertion A is false).',
  },
  {
    num: 80,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: '25th January Morning Shift',
    question:
      'A parallel plate capacitor has plate area 40 cm² and plates separation 2 mm. The space between the plates is filled with a dielectric medium of a thickness 1 mm and dielectric constant 5. The capacitance of the system is :',
    options: ['10ε₀ F', '24ε₀ F', '(3/10)ε₀ F', '(10/3)ε₀ F'],
    key: 'D',
    solution:
      'C = ε₀A / (d − t + t/K) = ε₀(40 × 10⁻⁴) / [(2 − 1 + 1/5) × 10⁻³] = 4ε₀ / 1.2 = (10/3)ε₀ F.',
  },
  {
    num: 81,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '29th July Evening Shift',
    question:
      'Two identical thin metal plates have charges q₁ and q₂ respectively such that q₁ > q₂. The plates were brought close to each other to form a parallel plate capacitor of capacitance C. The potential difference between them is :',
    options: [
      '(q₁ + q₂) / C',
      '(q₁ − q₂) / C',
      '(q₁ − q₂) / (2C)',
      '2(q₁ − q₂) / C',
    ],
    key: 'C',
    solution:
      'When two plates with charges q₁ and q₂ face each other, the inner facing surfaces carry charges +(q₁ − q₂)/2 and −(q₁ − q₂)/2. Hence potential difference V = q_inner / C = (q₁ − q₂)/(2C).',
  },
  {
    num: 82,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '28th July Evening Shift',
    question:
      'A slab of dielectric constant K has the same cross-sectional area as the plates of a parallel plate capacitor and thickness (3/4)d, where d is the separation of the plates. The capacitance of the capacitor when the slab is inserted between the plates will be : (Given C₀ = capacitance of capacitor with air as medium between plates.)',
    options: [
      '4KC₀ / (3 + K)',
      '3KC₀ / (3 + K)',
      '(3 + K) / (4KC₀)',
      'K / (4 + K)',
    ],
    key: 'A',
    solution:
      'C = C₀ / (1 − 3/4 + 3/(4K)) = C₀ / (1/4 + 3/(4K)) = 4KC₀ / (K + 3).',
  },
  {
    num: 83,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '28th July Morning Shift',
    question:
      'Two capacitors, each having capacitance 40 μF are connected in series. The space between one of the capacitors is filled with dielectric material of dielectric constant K such that the equivalence capacitance of the system became 24 μF. The value of K will be :',
    options: ['1.5', '2.5', '1.2', '3'],
    key: 'A',
    solution:
      '1/24 = 1/40 + 1/(40K) ⇒ 1/(40K) = 1/24 − 1/40 = 2/120 = 1/60 ⇒ 40K = 60 ⇒ K = 1.5.',
  },
  {
    num: 84,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '26th July Evening Shift',
    question:
      "A source of potential difference V is connected to the combination of two identical capacitors as shown in the figure. When key 'K' is closed, the total energy stored across the combination is E₁. Now key 'K' is opened and dielectric of dielectric constant 5 is introduced between the plates of the capacitors. The total energy stored across the combination is now E₂. The ratio E₁/E₂ will be :",
    options: ['1/10', '2/5', '5/13', '5/26'],
    key: 'C',
    solution:
      'When K is closed, both capacitors are at potential V, so E₁ = 2 × ½CV² = CV². After K is opened and dielectric k = 5 is inserted: left capacitor remains at V with capacitance 5C, storing ½(5C)V² = (5/2)CV²; right capacitor has conserved charge Q = CV with capacitance 5C, storing Q²/(2 × 5C) = CV²/10. Total E₂ = (5/2 + 1/10)CV² = (13/5)CV². Hence E₁/E₂ = 5/13.',
  },
  {
    num: 85,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '26th July Morning Shift',
    question:
      'The total charge on the system of capacitors C₁ = 1 μF, C₂ = 2 μF, C₃ = 4 μF and C₄ = 3 μF connected in parallel is : (Assume a battery of 20 V is connected to the combination)',
    options: ['200 μC', '200 C', '10 μC', '10 C'],
    key: 'A',
    solution:
      'In parallel, C_eq = 1 + 2 + 4 + 3 = 10 μF. Total charge Q = C_eq V = 10 μF × 20 V = 200 μC.',
  },
  {
    num: 86,
    type: 'mcq',
    topic: 'Electric Potential & Dipole',
    year: 2022,
    shift: '25th July Evening Shift',
    question:
      'Capacitance of an isolated conducting sphere of radius R₁ becomes n times when it is enclosed by a concentric conducting sphere of radius R₂ connected to earth. The ratio of their radii (R₂/R₁) is :',
    options: [
      'n / (n − 1)',
      '2n / (2n + 1)',
      '(n + 1) / n',
      '(2n + 1) / n',
    ],
    key: 'A',
    solution:
      'Isolated sphere capacitance C₁ = 4πε₀R₁; spherical capacitor with outer shell earthed has C₂ = 4πε₀ R₁R₂ / (R₂ − R₁). Given C₂ = nC₁ ⇒ R₂ / (R₂ − R₁) = n ⇒ R₂/R₁ = n / (n − 1).',
  },
  {
    num: 87,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '25th July Morning Shift',
    question:
      "A condenser of 2 μF capacitance is charged steadily from 0 to 5 C. Which of the following graph represents correctly the variation of potential difference (V) across it's plates with respect to the charge (Q) on the condenser?",
    options: [
      'Linear V–Q graph from (0, 0) to (5 C, 2.5 × 10⁶ V) — Graph (A)',
      'Concave-up V–Q curve reaching 5 × 10⁶ V at 5 C — Graph (B)',
      'Linear V–Q graph from (0, 0) to (5 C, 5 × 10⁶ V) — Graph (C)',
      'Concave-down V–Q curve reaching 2.5 × 10⁶ V at 5 C — Graph (D)',
    ],
    key: 'A',
    solution:
      'Since V = Q/C, V varies linearly with Q starting from the origin. At Q = 5 C and C = 2 × 10⁻⁶ F, V = 5 / (2 × 10⁻⁶) = 2.5 × 10⁶ V, matching Graph (A).',
  },
  {
    num: 88,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '30th June Morning Shift',
    question:
      'C₀ is the capacitance of a parallel plate capacitor with air as a medium between the plates (as shown in Fig. 1). If half space between the plates is filled with a dielectric of relative permittivity εᵣ (as shown in Fig. 2), the new capacitance of the capacitor will be :',
    options: [
      '(C₀/2)(1 + εᵣ)',
      'C₀ + εᵣ',
      'C₀εᵣ / 2',
      'C₀(1 + εᵣ)',
    ],
    key: 'A',
    solution:
      'Fig. 2 splits the plate area into two halves (A/2 each) connected in parallel: one with air (C₁ = C₀/2) and one with dielectric εᵣ (C₂ = εᵣC₀/2). Total capacitance C = (C₀/2)(1 + εᵣ).',
  },
  {
    num: 89,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '29th June Evening Shift',
    question:
      'A capacitor is discharging through a resistor R. Consider in time t₁, the energy stored in the capacitor reduces to half of its initial value and in time t₂, the charge stored reduces to one eighth of its initial value. The ratio t₁/t₂ will be',
    options: ['1/2', '1/3', '1/4', '1/6'],
    key: 'D',
    solution:
      'Energy U = U₀ e^(−2t/RC) = U₀/2 ⇒ t₁ = (RC/2) ln 2. Charge q = q₀ e^(−t/RC) = q₀/8 ⇒ t₂ = RC ln 8 = 3 RC ln 2. Therefore t₁/t₂ = 1/6.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '29th June Morning Shift',
    question:
      'A parallel plate capacitor filled with a medium of dielectric constant 10, is connected across a battery and is charged. The dielectric slab is replaced by another slab of dielectric constant 15. Then the energy of capacitor will :',
    options: [
      'increase by 50%',
      'decrease by 15%',
      'increase by 25%',
      'increase by 33%',
    ],
    key: 'A',
    solution:
      'With the battery connected, V is constant so U = ½KC₀V² ∝ K. As K changes from 10 to 15, percentage increase in energy is ((15 − 10)/10) × 100% = 50%.',
  },
  {
    num: 91,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '27th June Morning Shift',
    question:
      'A force of 10 N acts on a charged particle placed between two plates of a charged capacitor. If one plate of capacitor is removed, then the force acting on that particle will be.',
    options: ['5 N', '10 N', '20 N', 'Zero'],
    key: 'A',
    solution:
      'Between two oppositely charged plates, E = σ/ε₀ (sum of σ/(2ε₀) from each plate). Removing one plate halves the field to σ/(2ε₀), so force F′ = F/2 = 5 N.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '26th June Evening Shift',
    question:
      'The charge on capacitor of capacitance 15 μF in the figure given below is :',
    options: ['60 μC', '130 μC', '260 μC', '585 μC'],
    key: 'A',
    solution:
      'The 10 μF, 15 μF, and 20 μF capacitors are in series: 1/C_eq = 1/10 + 1/15 + 1/20 = 13/60 ⇒ C_eq = 60/13 μF. In series, all carry the same charge Q = C_eq V = (60/13) × 13 = 60 μC.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '26th June Evening Shift',
    question:
      'A parallel plate capacitor with plate area A and plate separation d = 2 m has a capacitance of 4 μF. The new capacitance of the system if half of the space between them is filled with a dielectric material of dielectric constant K = 3 (as shown in figure) will be :',
    options: ['2 μF', '32 μF', '6 μF', '8 μF'],
    key: 'C',
    solution:
      'The air half (2C₀) and dielectric half (2KC₀) are in series: C′ = (2KC₀)/(K + 1) = (2 × 3 × 4)/(3 + 1) = 6 μF.',
  },
  {
    num: 94,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '26th June Morning Shift',
    question:
      'Two capacitors having capacitance C₁ and C₂ respectively are connected as shown in figure. Initially, capacitor C₁ is charged to a potential difference V volt by a battery. The battery is then removed and the charged capacitor C₁ is now connected to uncharged capacitor C₂ by closing the switch S. The amount of charge on the capacitor C₂, after equilibrium, is :',
    options: [
      'C₁C₂V / (C₁ + C₂)',
      '(C₁ + C₂)V / (C₁C₂)',
      '(C₁ + C₂)V',
      '(C₁ − C₂)V',
    ],
    key: 'A',
    solution:
      'Total charge Q = C₁V distributes across C₁ and C₂ in parallel: common potential V_f = C₁V/(C₁ + C₂). Hence charge on C₂ is q₂ = C₂V_f = C₁C₂V / (C₁ + C₂).',
  },
  {
    num: 95,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '25th June Evening Shift',
    question:
      "Two metallic plates form a parallel plate capacitor. The distance between the plates is 'd'. A metal sheet of thickness d/2 and of area equal to area of each plate is introduced between the plates. What will be the ratio of the new capacitance to the original capacitance of the capacitor?",
    options: ['2 : 1', '1 : 2', '1 : 4', '4 : 1'],
    key: 'A',
    solution:
      'Inserting a metal sheet of thickness t = d/2 reduces the effective gap to d − d/2 = d/2, doubling the capacitance: C_new / C_orig = 2 : 1.',
  },
  {
    num: 96,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '24th June Evening Shift',
    question:
      'If the charge on a capacitor is increased by 2 C, the energy stored in it increases by 44%. The original charge on the capacitor is (in C)',
    options: ['10', '20', '30', '40'],
    key: 'A',
    solution:
      'Since U = Q²/(2C) ∝ Q², ((Q + 2)/Q)² = 1.44 ⇒ (Q + 2)/Q = 1.2 ⇒ 0.2Q = 2 ⇒ Q = 10 C.',
  },
  {
    num: 97,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: '24th June Morning Shift',
    question:
      'A parallel plate capacitor is formed by two plates each of area 30π cm² separated by 1 mm. A material of dielectric strength 3.6 × 10⁷ Vm⁻¹ is filled between the plates. If the maximum charge that can be stored on the capacitor without causing any dielectric breakdown is 7 × 10⁻⁶ C, the value of dielectric constant of the material is : [Use 1/(4πε₀) = 9 × 10⁹ Nm²C⁻²]',
    options: ['1.66', '1.75', '2.25', '2.33'],
    key: 'D',
    solution:
      'Maximum electric field E_max = Q_max / (Kε₀A) ⇒ K = Q_max / (ε₀ A E_max). With ε₀ = 1/(36π × 10⁹), A = 30π × 10⁻⁴ m², E_max = 3.6 × 10⁷ V/m, and Q_max = 7 × 10⁻⁶ C: K = (7 × 10⁻⁶ × 36π × 10⁹) / (30π × 10⁻⁴ × 3.6 × 10⁷) = 7/3 ≈ 2.33.',
  },
  {
    num: 98,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '1st September Evening Shift',
    question:
      'A capacitor is connected to a 20 V battery through a resistance of 10 Ω. It is found that the potential difference across the capacitor rises to 2 V in 1 μs. The capacitance of the capacitor is ____ μF. Given : ln(10/9) = 0.105',
    options: ['9.52', '0.95', '0.105', '1.85'],
    key: 'B',
    solution:
      'V = V₀(1 − e^(−t/RC)) ⇒ 2 = 20(1 − e^(−t/RC)) ⇒ e^(−t/RC) = 9/10 ⇒ t/RC = ln(10/9) = 0.105. Thus C = t / (0.105 R) = 10⁻⁶ / (0.105 × 10) ≈ 0.95 μF.',
  },
  {
    num: 99,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '27th August Evening Shift',
    question:
      'Three capacitors C₁ = 2 μF, C₂ = 6 μF and C₃ = 12 μF are connected as shown in figure. Find the ratio of the charges on capacitors C₁, C₂ and C₃ respectively :',
    options: ['2 : 1 : 1', '2 : 3 : 3', '1 : 2 : 2', '3 : 4 : 4'],
    key: 'C',
    solution:
      'C₂ and C₃ are in series across V: C₂₃ = (6 × 12)/(6 + 12) = 4 μF, carrying equal charge Q₂ = Q₃ = 4V. C₁ = 2 μF is in parallel across V, carrying Q₁ = 2V. Thus Q₁ : Q₂ : Q₃ = 2 : 4 : 4 = 1 : 2 : 2.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '27th August Morning Shift',
    question:
      'Calculate the amount of charge on capacitor of 4 μF. The internal resistance of battery is 1 Ω :',
    options: ['8 μC', 'zero', '16 μC', '4 μC'],
    key: 'A',
    solution:
      'In steady state, no current flows through the upper capacitor branch. Current in the lower loop is I = 5 V / (4 Ω + 1 Ω) = 1 A, so potential difference across the 4 Ω resistor (and the upper branch) is 4 V. The parallel pair (2 μF || 2 μF = 4 μF) is in series with the 4 μF capacitor, giving C_branch = 2 μF. Charge on 4 μF is Q = 2 μF × 4 V = 8 μC.',
  },
  {
    num: 101,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '26th August Evening Shift',
    question:
      'A parallel plate capacitor with plate area A has separation d between the plates. Two dielectric slabs of dielectric constant K₁ and K₂ of same area A/2 and thickness d/2 are inserted in the space between the plates. The capacitance of the capacitor will be given by:',
    options: [
      '(ε₀A/d)(1/2 + K₁K₂/(K₁ + K₂))',
      '(ε₀A/d)(1/2 + K₁K₂/(2(K₁ + K₂)))',
      '(ε₀A/d)(1/2 + (K₁ + K₂)/(K₁K₂))',
      '(ε₀A/d)(1/2 + 2(K₁ + K₂)/(K₁K₂))',
    ],
    key: 'A',
    solution:
      'Left half (area A/2) is air-filled: C_left = ε₀(A/2)/d = ½(ε₀A/d). Right half (area A/2) has K₁ (thickness d/2) in series with K₂ (thickness d/2): C_right = [ε₀(A/2)/(d/2)] × K₁K₂/(K₁ + K₂) = (ε₀A/d)[K₁K₂/(K₁ + K₂)]. Adding the two parallel halves gives (ε₀A/d)(1/2 + K₁K₂/(K₁ + K₂)).',
  },
  {
    num: 102,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '26th August Morning Shift',
    question:
      'The material filled between the plates of a parallel plate capacitor has resistivity 200 Ωm. The value of capacitance of the capacitor is 2 pF. If a potential difference of 40 V is applied across the plates of the capacitor, then the value of leakage current flowing out of the capacitor is : (given the value of relative permittivity of material is 50)',
    options: ['9.0 μA', '9.0 mA', '0.9 mA', '0.9 μA'],
    key: 'C',
    solution:
      'Using RC = ρε = ρκ ε₀, resistance R = ρκ ε₀ / C. Leakage current I = V/R = VC / (ρκ ε₀) = (40 × 2 × 10⁻¹²) / (200 × 50 × 8.85 × 10⁻¹²) ≈ 0.90 mA.',
  },
  {
    num: 103,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '27th July Evening Shift',
    question:
      "A simple pendulum of mass 'm', length 'l' and charge '+q' suspended in the electric field produced by two conducting parallel plates as shown. The value of deflection of pendulum in equilibrium position will be (Here C₁ = ε₀A/(d − t) is the capacitance of the air part and C₂ = Kε₀A/t is the capacitance of the medium.)",
    options: [
      'tan⁻¹[ (q/(mg)) × C₁(V₂ − V₁) / ((C₁ + C₂)(d − t)) ]',
      'tan⁻¹[ (q/(mg)) × C₂(V₂ − V₁) / ((C₁ + C₂)(d − t)) ]',
      'tan⁻¹[ (q/(mg)) × C₂(V₁ + V₂) / ((C₁ + C₂)(d − t)) ]',
      'tan⁻¹[ (q/(mg)) × C₁(V₁ + V₂) / ((C₁ + C₂)(d − t)) ]',
    ],
    key: 'C',
    solution:
      'Potential difference across the plates is V₂ − (−V₁) = V₁ + V₂. Since the dielectric C₂ and air gap C₁ are in series, voltage across the air gap is V_air = [C₂ / (C₁ + C₂)](V₁ + V₂), so electric field in air is E_air = C₂(V₁ + V₂) / [(C₁ + C₂)(d − t)]. Equilibrium gives tan θ = qE_air / mg.',
  },
  {
    num: 104,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '27th July Morning Shift',
    question:
      'A capacitor of capacitance C = 1 μF is suddenly connected to a battery of 100 volt through a resistance R = 100 Ω. The time taken for the capacitor to be charged to get 50 V is : [Take ln 2 = 0.69]',
    options: [
      '1.44 × 10⁻⁴ s',
      '3.33 × 10⁻⁴ s',
      '0.69 × 10⁻⁴ s',
      '0.30 × 10⁻⁴ s',
    ],
    key: 'C',
    solution:
      'For V(t) = V₀/2, t = RC ln 2 = 100 × 10⁻⁶ × 0.69 = 0.69 × 10⁻⁴ s.',
  },
  {
    num: 105,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '27th July Morning Shift',
    question:
      'In the reported figure, a capacitor is formed by placing a compound dielectric between the plates of parallel plate capacitor. The expression for the capacity of the said capacitor will be : (Given area of plate = A)',
    options: [
      '(15/34)(Kε₀A/d)',
      '(15/6)(Kε₀A/d)',
      '(25/6)(Kε₀A/d)',
      '(9/6)(Kε₀A/d)',
    ],
    key: 'A',
    solution:
      'The three slabs are in series with C₁ = Kε₀A/d, C₂ = 3Kε₀A/(2d), and C₃ = 5Kε₀A/(3d). 1/C_eq = (d/Kε₀A)(1 + 2/3 + 3/5) = (34/15)(d/Kε₀A) ⇒ C_eq = (15/34)(Kε₀A/d).',
  },
  {
    num: 106,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '27th July Morning Shift',
    question:
      'Two capacitors of capacities 2C and C are joined in parallel and charged up to potential V. The battery is removed and the capacitor of capacity C is filled completely with a medium of dielectric constant K. The potential difference across the capacitors will now be :',
    options: ['V / (K + 2)', 'V / K', '3V / (K + 2)', '3V / K'],
    key: 'C',
    solution:
      'Initial total charge Q = (2C + C)V = 3CV. After inserting dielectric K into capacitor C, total capacitance becomes 2C + KC = (K + 2)C. New potential difference V′ = Q / C′ = 3V / (K + 2).',
  },
  {
    num: 107,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '25th July Evening Shift',
    question:
      'If q_f is the free charge on the capacitor plates and q_b is the bound charge on the dielectric slab of dielectric constant k placed between the capacitor plates, then bound charge q_b can be expressed as :',
    options: [
      'q_b = q_f (1 − 1/√k)',
      'q_b = q_f (1 − 1/k)',
      'q_b = q_f (1 + 1/√k)',
      'q_b = q_f (1 + 1/k)',
    ],
    key: 'B',
    solution:
      'Inside a dielectric of constant k, the net electric field reduces by a factor k: (q_f − q_b)/(Aε₀) = q_f / (kAε₀) ⇒ q_b = q_f (1 − 1/k).',
  },
  {
    num: 108,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '25th July Morning Shift',
    question:
      "A parallel plate capacitor with plate area 'A' and distance of separation 'd' is filled with a dielectric. What is the capacity of the capacitor when permittivity of the dielectric varies as :\nε(x) = ε₀ + kx, for (0 < x ≤ d/2)\nε(x) = ε₀ + k(d − x), for (d/2 ≤ x ≤ d)",
    options: [
      '(ε₀ + kd/2)^(2/kA)',
      'kA / [2 ln((2ε₀ + kd)/(2ε₀))]',
      '0',
      '(kA/2) ln(2ε₀ / (2ε₀ − kd))',
    ],
    key: 'B',
    solution:
      'By symmetry, both halves (0 to d/2 and d/2 to d) have identical capacitance and are in series: 1/C = 2 ∫₀^(d/2) dx / [A(ε₀ + kx)] = (2/kA) ln((ε₀ + kd/2)/ε₀) = (2/kA) ln((2ε₀ + kd)/(2ε₀)). Thus C = kA / [2 ln((2ε₀ + kd)/(2ε₀))].',
  },
  {
    num: 109,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '16th March Morning Shift',
    question:
      "For changing the capacitance of a given parallel plate capacitor, a dielectric material of dielectric constant K is used, which has the same area as the plates of the capacitor. The thickness of the dielectric slab is (3/4)d, where 'd' is the separation between the plates of parallel plate capacitor. The new capacitance (C′) in terms of original capacitance (C₀) is given by the following relation :",
    options: [
      'C′ = ((3 + K)/(4K)) C₀',
      'C′ = ((4 + K)/3) C₀',
      'C′ = (4K/(K + 3)) C₀',
      'C′ = (4/(3 + K)) C₀',
    ],
    key: 'C',
    solution:
      'C′ = ε₀A / (d − (3/4)d + 3d/(4K)) = C₀ / (1/4 + 3/(4K)) = (4K/(K + 3)) C₀.',
  },
  {
    num: 110,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '26th February Morning Shift',
    question:
      'Consider the combination of 2 capacitors C₁ and C₂ with C₂ > C₁, when connected in parallel, the equivalent capacitance is 15/4 times the equivalent capacitance of the same connected in series. Calculate the ratio of capacitors, C₂/C₁.',
    options: ['15/11', 'No Solutions', '29/15', '15/4'],
    key: 'B',
    solution:
      'Given C₁ + C₂ = (15/4) [C₁C₂ / (C₁ + C₂)], let r = C₂/C₁ > 1. Then (r + 1)²/r = 15/4 ⇒ 4r² − 7r + 4 = 0. Discriminant Δ = 49 − 64 = −15 < 0, so no real positive solution exists.',
  },
  {
    num: 111,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: '24th February Morning Shift',
    question:
      'Two equal capacitors are first connected in series and then in parallel. The ratio of the equivalent capacities in the two cases will be :',
    options: ['4 : 1', '1 : 2', '2 : 1', '1 : 4'],
    key: 'D',
    solution:
      'For two equal capacitors C: C_series = C/2 and C_parallel = 2C. Ratio C_series / C_parallel = (C/2) / (2C) = 1 : 4.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '6th September Morning Slot',
    question:
      'For the given input voltage waveform V_in(t), the output voltage waveform V₀(t), across the capacitor is correctly depicted by :',
    options: [
      'Waveform (A): rises to 2 V in 5 μs and stays flat afterward',
      'Waveform (B): rises to ≈ 2 V at 5 μs, decays slightly during 5–10 μs, then rises toward ≈ 3 V at 15 μs',
      'Waveform (C): rises to 2 V at 5 μs, discharges completely to 0 V at 10 μs, then repeats',
      'Waveform (D): linear triangular ramp up to 2 V and back to 0 V',
    ],
    key: 'B',
    solution:
      'Time constant τ = RC = 10³ × 10 × 10⁻⁹ = 10 μs. From 0 to 5 μs (charging from 5 V): V(5) = 5(1 − e^(−0.5)) ≈ 1.97 V ≈ 2 V. From 5 to 10 μs (discharging toward 0 V): V(10) = 1.97 e^(−0.5) ≈ 1.19 V (partial decay, not to 0). From 10 to 15 μs (charging toward 5 V): V(15) = 5 − (5 − 1.19)e^(−0.5) ≈ 2.69 V ≈ 3 V, matching Waveform (B).',
  },
  {
    num: 113,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '5th September Evening Slot',
    question:
      "A parallel plate capacitor has plate of length 'l', width 'w' and separation of plates is 'd'. It is connected to a battery of emf V. A dielectric slab of the same thickness 'd' and of dielectric constant k = 4 is being inserted between the plates of the capacitor. At what length of the slab inside plates, will the energy stored in the capacitor be two times the initial energy stored?",
    options: ['l/4', 'l/2', '2l/3', 'l/3'],
    key: 'D',
    solution:
      'At constant V, U = ½CV² ∝ C. Initially C₀ = ε₀lw/d. With slab inserted to length x: C(x) = (ε₀w/d)[kx + (l − x)] = C₀ [1 + (k − 1)x/l]. Setting C(x) = 2C₀ with k = 4 gives 1 + 3(x/l) = 2 ⇒ x = l/3.',
  },
  {
    num: 114,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '5th September Evening Slot',
    question: 'In the circuit shown, charge on the 5 μF capacitor is :',
    options: ['5.45 μC', '18.00 μC', '10.90 μC', '16.36 μC'],
    key: 'D',
    solution:
      'Taking the common central node below the 5 μF capacitor at 0 V and both outer vertical branches at +6 V (per the original JEE Main circuit), KCL at the top central node at potential V gives 2(V − 6) + 5V + 4(V − 6) = 0 ⇒ 11V = 36 ⇒ V = 36/11 V. Charge on the 5 μF capacitor is q = 5 × (36/11) = 180/11 ≈ 16.36 μC.',
  },
  {
    num: 115,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '5th September Morning Slot',
    question:
      'Two capacitors of capacitances C and 2C are charged to potential differences V and 2V, respectively. These are then connected in parallel in such a manner that the positive terminal of one is connected to the negative terminal of the other. The final energy of this configuration is :',
    options: ['Zero', '(3/2)CV²', '(9/2)CV²', '(25/6)CV²'],
    key: 'B',
    solution:
      'Charges are q₁ = CV and q₂ = 4CV. With opposite polarities connected together, net charge Q_net = 4CV − CV = 3CV on total capacitance 3C. Final energy U_f = Q_net² / (2 × 3C) = (9C²V²) / (6C) = (3/2)CV².',
  },
  {
    num: 116,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '4th September Evening Slot',
    question:
      'A capacitor C is fully charged with voltage V₀. After disconnecting the voltage source, it is connected in parallel with another uncharged capacitor of capacitance C/2. The energy loss in the process after the charge is distributed between the two capacitors is :',
    options: ['(1/2)CV₀²', '(1/4)CV₀²', '(1/3)CV₀²', '(1/6)CV₀²'],
    key: 'D',
    solution:
      'Energy loss on parallel connection is ΔU = ½ [C₁C₂ / (C₁ + C₂)] (V₁ − V₂)² = ½ [C·(C/2) / (3C/2)] V₀² = (1/6)CV₀².',
  },
];
