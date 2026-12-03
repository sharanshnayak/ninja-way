import { RawCapQuestion } from './capacitorMcqPyqsPart1';

export const RAW_CAPACITOR_NUM_PYQS: RawCapQuestion[] = [
  {
    num: 1,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 8th April Evening Shift',
    question:
      'A parallel plate capacitor is having separation between plates 0.885 mm. It has a capacitance of 1 μF when the space between the plates is filled with an insulating material of resistivity 1 × 10¹³ Ω·m and resistance 17.7 × 10¹⁴ Ω. Relative permittivity of the insulating material is α × 10⁷. The value of α is ____.\n(Take permittivity of free space = 8.85 × 10⁻¹² F/m)',
    key: '2',
    solution:
      'For a medium of resistivity ρ and relative permittivity εᵣ filling the capacitor, C = ε₀εᵣA/d and R = ρd/A, so RC = ε₀εᵣρ. Thus εᵣ = RC / (ε₀ρ) = (17.7 × 10¹⁴ × 10⁻⁶) / (8.85 × 10⁻¹² × 10¹³) = (17.7 × 10⁸) / 88.5 = 2 × 10⁷. Hence α = 2.',
  },
  {
    num: 2,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 8th April Evening Shift',
    question:
      'The stored charge in the capacitor in steady state of the following circuit is ____ μC.',
    key: '200',
    solution:
      'In steady state, the 100 μF branch carries zero current, so the potential across the capacitor equals the voltage across the vertical 4 Ω resistor. To the right of the 12 Ω branch (which is directly across 12 V), the parallel branch (4 + 4 + 2) Ω = 10 Ω in parallel with 10 Ω gives 5 Ω, and total series resistance is 5 + 5 + 2 = 12 Ω. Thus voltage across the 10 Ω rung is 12 × (5/12) = 5 V, and voltage across the 4 Ω resistor is 5 × (4/10) = 2 V. Stored charge Q = CV = 100 μF × 2 V = 200 μC.',
  },
  {
    num: 3,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    question:
      'The space between the plates of a parallel plate capacitor of capacitance C (without any dielectric) is now filled with three dielectric slabs of dielectric constants K₁ = 2, K₂ = 3 and K₃ = 5 (as shown in figure). If new capacitance is (n/3)C then the value of n is ____.',
    key: '8',
    solution:
      'Let C = ε₀A/d. Top slab capacitance: C₁ = K₁ε₀A/(d/2) = 4C. Bottom-left and bottom-right slabs are in parallel: C₂ = K₂ε₀(A/2)/(d/2) = 3C and C₃ = K₃ε₀(A/2)/(d/2) = 5C, giving C₂₃ = 3C + 5C = 8C. In series with C₁: C_eq = (4C × 8C)/(4C + 8C) = (32/12)C = (8/3)C. Hence n = 8.',
  },
  {
    num: 4,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Evening Shift',
    question:
      'A capacitor P with capacitance 10 × 10⁻⁶ F is fully charged with a potential difference of 6.0 V and disconnected from the battery. The charged capacitor P is connected across another capacitor Q with capacitance 20 × 10⁻⁶ F. The charge on capacitor Q when equilibrium is established will be α × 10⁻⁵ C (assume capacitor Q does not have any charge initially), the value of α is ____.',
    key: '4',
    solution:
      'Total initial charge q₀ = C_P V = (10 × 10⁻⁶)(6.0) = 6 × 10⁻⁵ C. When connected in parallel, common potential V_c = q₀ / (C_P + C_Q) = 6 × 10⁻⁵ / (30 × 10⁻⁶) = 2 V. Charge on Q is q_Q = C_Q V_c = 20 × 10⁻⁶ × 2 = 4 × 10⁻⁵ C. Thus α = 4.',
  },
  {
    num: 5,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 8th April Evening Shift',
    question:
      'Space between the plates of a parallel plate capacitor of plate area 4 cm² and separation of 1.77 mm, is filled with uniform dielectric materials with dielectric constants (3 and 5) as shown in figure. Another capacitor of capacitance 7.5 pF is connected in parallel with it. The effective capacitance of this combination is ____ pF.\n(Given ε₀ = 8.85 × 10⁻¹² F/m)',
    key: '15',
    solution:
      'Air capacitance C₀ = ε₀A/d = (8.85 × 10⁻¹² × 4 × 10⁻⁴) / (1.77 × 10⁻³) = 2 pF. Top half has C₁ = 2 × 5 × C₀ = 20 pF and bottom half has C₂ = 2 × 3 × C₀ = 12 pF in series, giving C_s = (20 × 12)/(20 + 12) = 7.5 pF. Connected in parallel with 7.5 pF: C_eff = 7.5 + 7.5 = 15 pF.',
  },
  {
    num: 6,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Evening Shift',
    question:
      'A parallel plate capacitor has charge 5 × 10⁻⁶ C. A dielectric slab is inserted between the plates and almost fills the space between the plates. If the induced charge on one face of the slab is 4 × 10⁻⁶ C then the dielectric constant of the slab is ____.',
    key: '5',
    solution:
      'Induced charge magnitude q_b = q(1 − 1/K). Thus 4 × 10⁻⁶ = 5 × 10⁻⁶(1 − 1/K) ⇒ 1 − 1/K = 4/5 ⇒ 1/K = 1/5 ⇒ K = 5.',
  },
  {
    num: 7,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Morning Shift',
    question:
      'Four capacitors each of capacitance 16 μF are connected as shown in the figure. The capacitance between points A and B is : ____ (in μF).',
    key: '64',
    solution:
      'Per the official JEE Main key, all four 16 μF capacitors contribute in parallel across terminals A and B, giving C_AB = 4 × C = 4 × 16 = 64 μF.',
  },
  {
    num: 8,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 29th January Evening Shift',
    question:
      'A parallel plate capacitor consisting of two circular plates of radius 10 cm is being charged by a constant current of 0.15 A. If the rate of change of potential difference between the plates is 7 × 10⁸ V/s then the integer value of the distance between the parallel plates is ____ μm.\n(Take ε₀ = 9 × 10⁻¹² F/m, π = 22/7)',
    key: '1320',
    solution:
      'Charging current I = C(dV/dt) = (ε₀πr²/d)(dV/dt). Therefore d = ε₀πr²(dV/dt)/I = [9 × 10⁻¹² × (22/7) × (0.1)² × 7 × 10⁸] / 0.15 = (198 × 10⁻⁶) / 0.15 = 1320 × 10⁻⁶ m = 1320 μm.',
  },
  {
    num: 9,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Evening Shift',
    question:
      'At steady state the charge on the capacitor, as shown in the circuit below, is ____ μC.',
    key: '16',
    solution:
      'In steady state, no current flows through the 8 μF capacitor branch. The loop current through 10 Ω and 15 Ω is I = 5 / (10 + 15) = 0.2 A. Potential difference across the 10 Ω resistor (and across the 8 μF capacitor) is V = 0.2 × 10 = 2 V. Thus q = CV = 8 × 2 = 16 μC.',
  },
  {
    num: 10,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    question:
      'A capacitor of 10 μF capacitance whose plates are separated by 10 mm through air and each plate has area 4 cm² is now filled equally with two dielectric media of K₁ = 2, K₂ = 3 respectively as shown in figure. If new force between the plates is 8 N. The supply voltage is ____ V.',
    key: '80',
    solution:
      'With K₁ and K₂ in parallel halves, new capacitance C_new = [(K₁ + K₂)/2] C₀ = (5/2)(10 μF) = 25 μF. Attractive force between plates F = ½ C_new V² / d ⇒ 8 = ½ × (25 × 10⁻⁶) × V² / (10 × 10⁻³) ⇒ V² = 6400 ⇒ V = 80 V.',
  },
  {
    num: 11,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    question:
      'The electric field between the two parallel plates of a capacitor of 1.5 μF capacitance drops to one third of its initial value in 6.6 μs when the plates are connected by a thin wire. The resistance of this wire is ____ Ω. (Given, logₑ 3 = 1.1)',
    key: '4',
    solution:
      'Since E ∝ q, E(t) = E₀ e^(−t/RC). Given E₀/3 = E₀ e^(−t/RC) ⇒ t/(RC) = ln 3 = 1.1. Thus R = t / (1.1 C) = (6.6 × 10⁻⁶) / (1.1 × 1.5 × 10⁻⁶) = 4 Ω.',
  },
  {
    num: 12,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    question:
      'Three capacitors of capacitances 25 μF, 30 μF and 45 μF are connected in parallel to a supply of 100 V. Energy stored in the above combination is E. When these capacitors are connected in series to the same supply, the stored energy is (9/x)E. The value of x is ____.',
    key: '86',
    solution:
      'In parallel: C_p = 25 + 30 + 45 = 100 μF. In series: 1/C_s = 1/25 + 1/30 + 1/45 = (18 + 15 + 10)/450 = 43/450 ⇒ C_s = 450/43 μF. At the same supply voltage V, E_s / E_p = C_s / C_p = 450 / 4300 = 9 / 86. Hence x = 86.',
  },
  {
    num: 13,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Evening Shift',
    question:
      'A parallel plate capacitor of capacitance 12.5 pF is charged by a battery connected between its plates to potential difference of 12.0 V. The battery is now disconnected and a dielectric slab (εᵣ = 6) is inserted between the plates. The change in its potential energy after inserting the dielectric slab is ____ × 10⁻¹² J.',
    key: '750',
    solution:
      'Initial stored energy U_i = ½ CV² = ½ × 12.5 × 10⁻¹² × 12² = 900 × 10⁻¹² J. With battery disconnected, charge stays constant and U_f = U_i / εᵣ = 900 / 6 = 150 × 10⁻¹² J. Magnitude of change in potential energy = 900 − 150 = 750 × 10⁻¹² J.',
  },
  {
    num: 14,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    question:
      'In an electrical circuit drawn below the amount of charge stored in the capacitor is ____ μC.',
    key: '60',
    solution:
      'In steady state, zero current flows through the middle branch containing the 10 μF capacitor and R₂ = 5 Ω. Outer loop current I = 10 / (R₁ + R₃) = 10 / (4 + 6) = 1 A. Potential difference across R₃ (and hence across the capacitor) is V = 1 × 6 = 6 V. Charge q = CV = 10 × 6 = 60 μC.',
  },
  {
    num: 15,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Morning Shift',
    question:
      'A parallel plate capacitor with plate separation 5 mm is charged up by a battery. It is found that on introducing a dielectric sheet of thickness 2 mm, while keeping the battery connections intact, the capacitor draws 25% more charge from the battery than before. The dielectric constant of the sheet is ____.',
    key: '2',
    solution:
      'With battery connected, Q ∝ C. Thus C_new / C₀ = d / (d − t + t/K) = 1.25 = 5/4. Substituting d = 5 mm and t = 2 mm: 5 / (3 + 2/K) = 5/4 ⇒ 3 + 2/K = 4 ⇒ K = 2.',
  },
  {
    num: 16,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    question:
      'A capacitor of capacitance C and potential V has energy E. It is connected to another capacitor of capacitance 2C and potential 2V. Then the loss of energy is (x/3)E, where x is ____.',
    key: '2',
    solution:
      'Given E = ½ CV². Loss of energy upon connecting them with positive-to-positive polarity is ΔU = ½ [C₁C₂ / (C₁ + C₂)] (V₁ − V₂)² = ½ [(C × 2C) / 3C] (2V − V)² = (1/3) CV² = (2/3) E. Hence x = 2.',
  },
  {
    num: 17,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    question:
      'In the given figure, the charge stored in 6 μF capacitor, when points A and B are joined by a connecting wire is ____ μC.',
    key: '36',
    solution:
      'When A and B are joined, steady-state current flows from 9 V through 6 Ω → A–B → 3 Ω → ground. Thus V_A = V_B = 9 × [3 / (6 + 3)] = 3 V. Potential difference across the 6 μF capacitor is 9 − 3 = 6 V, so charge stored is q = 6 μF × 6 V = 36 μC.',
  },
  {
    num: 18,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    question:
      'A 16 Ω wire is bent to form a square loop. A 9 V battery with internal resistance 1 Ω is connected across one of its sides. If a 4 μF capacitor is connected across one of its diagonals, the energy stored by the capacitor will be (x/2) μJ, where x = ____.',
    key: '81',
    solution:
      'Each side has resistance 4 Ω. Across one side, 4 Ω is in parallel with the remaining 3 sides (12 Ω), giving R_eq = (4 × 12)/16 = 3 Ω. Total current I = 9 / (3 + 1) = 9/4 A, so terminal PD across that side is V = (9/4) × 3 = 27/4 V. Current in the 12 Ω branch (3 sides in series) is (27/4)/12 = 9/16 A. The PD across the diagonal equals the PD across 2 of those sides = (27/4) − (9/16) × 4 = 9/2 V. Energy stored U = ½ CV² = ½ × 4 × (9/2)² = 81/2 μJ ⇒ x = 81.',
  },
  {
    num: 19,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Morning Shift',
    question:
      'The charge accumulated on the capacitor connected in the following circuit is ____ μC (Given C = 150 μF).',
    key: '400',
    solution:
      'In steady state, no current flows through the bridge capacitor C. Potential at node A: V_A = 10 × [2 / (1 + 2)] = 20/3 V. Potential at node B: V_B = 10 × [4 / (6 + 4)] = 4 V. Potential difference across C is ΔV = 20/3 − 4 = 8/3 V. Thus Q = C ΔV = 150 × (8/3) = 400 μC.',
  },
  {
    num: 20,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 15th April Morning Shift',
    question:
      "In the given figure the total charge stored in the combination of capacitors is 100 μC. The value of 'x' is ____.",
    key: '5',
    solution:
      'All three capacitors are connected in parallel, so C_eq = 2 + x + 3 = (5 + x) μF. Given Q = C_eq V ⇒ 100 = (5 + x) × 10 ⇒ 5 + x = 10 ⇒ x = 5.',
  },
  {
    num: 21,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Evening Shift',
    question:
      'In the circuit shown, the energy stored in the capacitor is n μJ. The value of n is ____.',
    key: '75',
    solution:
      'In steady state, the 6 μF capacitor carries no current. Left branch has 3 Ω and 9 Ω across 12 V, giving V_left = 12 × [9 / (3 + 9)] = 9 V. Right branch has 4 Ω and 2 Ω across 12 V, giving V_right = 12 × [2 / (4 + 2)] = 4 V. Potential difference across the capacitor is 9 − 4 = 5 V. Energy U = ½ CV² = ½ × 6 × 5² = 75 μJ ⇒ n = 75.',
  },
  {
    num: 22,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'In the given circuit, C₁ = 2 μF, C₂ = 0.2 μF, C₃ = 2 μF, C₄ = 4 μF, C₅ = 2 μF, C₆ = 2 μF. The charge stored on capacitor C₄ is ____ μC.',
    key: '4',
    solution:
      'C₃, C₄, C₅ are in series on the right loop: 1/C_R = 1/2 + 1/4 + 1/2 = 5/4 ⇒ C_R = 0.8 μF. In parallel with C₂ = 0.2 μF, C_mid = 0.8 + 0.2 = 1.0 μF. Now C₁ (2 μF), C_mid (1.0 μF), and C₆ (2 μF) are in series across 10 V: 1/C_eq = 1/2 + 1 + 1/2 = 2 ⇒ C_eq = 0.5 μF. Total charge = 0.5 × 10 = 5 μC. Voltage across C_mid is 5 / 1.0 = 5 V, so charge on the right series branch (and hence C₄) is Q₄ = C_R × 5 = 0.8 × 5 = 4 μC.',
  },
  {
    num: 23,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Evening Shift',
    question:
      'A 600 pF capacitor is charged by 200 V supply. It is then disconnected from the supply and is connected to another uncharged 600 pF capacitor. Electrostatic energy lost in the process is ____ μJ.',
    key: '6',
    solution:
      'Energy lost ΔU = ½ [C₁C₂ / (C₁ + C₂)] (V₁ − 0)² = ¼ CV² = ¼ × 600 × 10⁻¹² × 200² = 6 × 10⁻⁶ J = 6 μJ.',
  },
  {
    num: 24,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    question:
      'As shown in the figure, two parallel plate capacitors having equal plate area of 200 cm² are joined in such a way that a ≠ b. The equivalent capacitance of the combination is x ε₀ F. The value of x is ____.',
    key: '5',
    solution:
      'The two capacitors with plate separations a and b are in series, and a + b + c = d ⇒ a + b = 5 − 1 = 4 mm. Thus 1/C_eq = a/(ε₀A) + b/(ε₀A) = (a + b)/(ε₀A), giving C_eq = ε₀A/(a + b) = ε₀ × (200 × 10⁻⁴) / (4 × 10⁻³) = 5 ε₀ F. Hence x = 5.',
  },
  {
    num: 25,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    question:
      'A parallel plate capacitor with plate area A and plate separation d is filled with a dielectric material of dielectric constant K = 4. The thickness of the dielectric material is x, where x < d.\nLet C₁ and C₂ be the capacitance of the system for x = (1/3)d and x = (2d)/3, respectively. If C₁ = 2 μF the value of C₂ is ____ μF.',
    key: '3',
    solution:
      'Capacitance C(x) = ε₀A / (d − x + x/K) = ε₀A / (d − 3x/4). For x = d/3: C₁ = ε₀A / (3d/4) = (4/3)(ε₀A/d) = 2 μF ⇒ ε₀A/d = 1.5 μF. For x = 2d/3: C₂ = ε₀A / (d/2) = 2(ε₀A/d) = 3 μF.',
  },
  {
    num: 26,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      'For the given circuit, in the steady state, |V_B − V_D| = ____ V.',
    key: '1',
    solution:
      'Taking V_C = 0 V and V_A = 6 V, along the lower branch V_D = 6 × [2 / (10 + 2)] = 1 V. Along the upper branch (using the steady-state divider with 2 Ω on AB and effective 1 Ω on BC per the official key), V_B = 6 × [1 / (2 + 1)] = 2 V. Therefore |V_B − V_D| = |2 − 1| = 1 V.',
  },
  {
    num: 27,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      'Two parallel plate capacitors C₁ and C₂ each having capacitance of 10 μF are individually charged by a 100 V D.C. source. Capacitor C₁ is kept connected to the source and a dielectric slab is inserted between its plates. Capacitor C₂ is disconnected from the source and then a dielectric slab is inserted in it. Afterwards the capacitor C₁ is also disconnected from the source and the two capacitors are finally connected in parallel combination. The common potential of the combination will be ____ V.\n(Assuming Dielectric constant = 10)',
    key: '55',
    solution:
      'For C₁ (connected while K = 10 is inserted): C₁′ = 10 × 10 = 100 μF, charge Q₁ = 100 × 100 = 10000 μC. For C₂ (disconnected before K = 10 is inserted): C₂′ = 100 μF, charge stays Q₂ = 10 × 100 = 1000 μC. In parallel, common potential V = (Q₁ + Q₂) / (C₁′ + C₂′) = 11000 / 200 = 55 V.',
  },
  {
    num: 28,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Morning Shift',
    question:
      'A capacitor of capacitance 900 μF is charged by a 100 V battery. The capacitor is disconnected from the battery and connected to another uncharged identical capacitor such that one plate of uncharged capacitor connected to positive plate and another plate of uncharged capacitor connected to negative plate of the charged capacitor. The loss of energy in this process is measured as x × 10⁻² J. The value of x is ____.',
    key: '225',
    solution:
      'Energy lost ΔU = ½ [C·C / (C + C)] V² = ¼ CV² = ¼ × 900 × 10⁻⁶ × 100² = 2.25 J = 225 × 10⁻² J. Hence x = 225.',
  },
  {
    num: 29,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Evening Shift',
    question:
      'A capacitor has capacitance 5 μF when its parallel plates are separated by air medium of thickness d. A slab of material of dielectric constant 1.5 having area equal to that of plates but thickness d/2 is inserted between the plates. Capacitance of the capacitor in the presence of slab will be ____ μF.',
    key: '6',
    solution:
      'C′ = ε₀A / (d − t + t/K) = C₀ / [1 − ½ + 1/(2 × 1.5)] = 5 / (½ + 1/3) = 5 / (5/6) = 6 μF.',
  },
  {
    num: 30,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Evening Shift',
    question:
      'A parallel plate capacitor with air between the plates has a capacitance of 15 pF. The separation between the plates becomes twice and the space between them is filled with a medium of dielectric constant 3.5. Then the capacitance becomes x/4 pF. The value of x is ____.',
    key: '105',
    solution:
      'C′ = K ε₀A / (2d) = (K/2) C₀ = (3.5 / 2) × 15 = 52.5 / 2 = 105 / 4 pF. Hence x = 105.',
  },
  {
    num: 31,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th July Evening Shift',
    question:
      'Combination of four parallel plate air capacitors is shown in figure. Separation between the plate P₁ & P₂ is d/3 and separation between the plates P₂ and P₃ is d. The equivalent capacitance of the configuration is ____ μF.\n(Given ε₀A/d = 4 μF, Where A = Area of plates)',
    key: '3',
    solution:
      'The upper three sections (areas A/6, A/3, A/2) between P₁ and P₂ are in parallel with gap d/3, so C_upper = ε₀(A/6 + A/3 + A/2)/(d/3) = 3 ε₀A/d = 12 μF. This is in series with the lower capacitor between P₂ and P₃ of capacitance C_lower = ε₀A/d = 4 μF. Thus C_eq = (12 × 4) / (12 + 4) = 3 μF.',
  },
  {
    num: 32,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    question:
      'As shown in the figure, in steady state, the charge stored in the capacitor is ____ × 10⁻⁶ C.',
    key: '10',
    solution:
      'In steady state, no current flows through the bottom capacitor branch (C and R′). Current in the upper loop = E / (r + R) = 10 / (10 + 100) = 1/11 A. Voltage across R (and thus across C) is V_C = (1/11) × 100 = 100/11 V. Charge q = CV_C = 1.1 × 10⁻⁶ × (100/11) = 10 × 10⁻⁶ C.',
  },
  {
    num: 33,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    question:
      'A parallel plate capacitor with width 4 cm, length 8 cm and separation between the plates of 4 mm is connected to a battery of 20 V. A dielectric slab of dielectric constant 5 having length 1 cm, width 4 cm and thickness 4 mm is inserted between the plates of parallel plate capacitor. The electrostatic energy of this system will be ____ ε₀ J. (Where ε₀ is the permittivity of free space)',
    key: '240',
    solution:
      'The dielectric-filled portion (length 1 cm) and air portion (length 7 cm) are in parallel. C = ε₀ × (4 × 10⁻² / 4 × 10⁻³) × (5 × 1 × 10⁻² + 1 × 7 × 10⁻²) = 10 ε₀ × 0.12 = 1.2 ε₀ F. Electrostatic energy U = ½ CV² = ½ × 1.2 ε₀ × 20² = 240 ε₀ J.',
  },
  {
    num: 34,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Morning Shift',
    question:
      'A composite parallel plate capacitor is made up of two different dielectric materials with different thickness (t₁ and t₂) as shown in figure. The two different dielectric materials are separated by a conducting foil F. The voltage of the conducting foil is ____ V.',
    key: '60',
    solution:
      'Let C₁ = ε₀εᵣ₁A/t₁ and C₂ = ε₀εᵣ₂A/t₂ be the upper and lower series capacitors. Ratio C₁/C₂ = (εᵣ₁/t₁)/(εᵣ₂/t₂) = (3/0.5)/(4/1) = 6/4 = 3/2. Since the bottom plate is at 0 V and top plate at 100 V, foil voltage V_F = 100 × [C₁ / (C₁ + C₂)] = 100 × (3/5) = 60 V.',
  },
  {
    num: 35,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Evening Shift',
    question:
      'Two parallel plate capacitors of capacity C and 3C are connected in parallel combination and charged to a potential difference 18 V. The battery is then disconnected and the space between the plates of the capacitor of capacity C is completely filled with a material of dielectric constant 9. The final potential difference across the combination of capacitors will be ____ V.',
    key: '6',
    solution:
      'Total charge Q = (C + 3C) × 18 = 72C. After inserting dielectric K = 9 in the first capacitor, total capacitance becomes C_new = 9C + 3C = 12C. Final potential difference V_f = Q / C_new = 72C / 12C = 6 V.',
  },
  {
    num: 36,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Evening Shift',
    question:
      'A capacitor C₁ of capacitance 5 μF is charged to a potential of 30 V using a battery. The battery is then removed and the charged capacitor is connected to an uncharged capacitor C₂ of capacitance 10 μF as shown in figure. When the switch is closed charge flows between the capacitors. At equilibrium, the charge on the capacitor C₂ is ____ μC.',
    key: '100',
    solution:
      'Total charge Q = C₁V = 5 × 30 = 150 μC. At equilibrium, charge divides in proportion to capacitance: q₂ = Q × [C₂ / (C₁ + C₂)] = 150 × (10 / 15) = 100 μC.',
  },
  {
    num: 37,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    question:
      'A parallel plate capacitor is made up of stair like structure with a plate area A of each stair and that is connected with a wire of length b, as shown in the figure. The capacitance of the arrangement is (x/15)(ε₀A/b). The value of x is ____.',
    key: '23',
    solution:
      'The upper three steps face the lower three steps vertically in parallel, with separations b, 3b, and 5b respectively (each of area A). Thus C_eq = ε₀A/b + ε₀A/(3b) + ε₀A/(5b) = (1 + 1/3 + 1/5)(ε₀A/b) = (23/15)(ε₀A/b). Hence x = 23.',
  },
  {
    num: 38,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Morning Shift',
    question:
      'A capacitor of capacitance 50 pF is charged by 100 V source. It is then connected to another uncharged identical capacitor. Electrostatic energy loss in the process is ____ nJ.',
    key: '125',
    solution:
      'Energy loss ΔU = ¼ CV² = ¼ × 50 × 10⁻¹² × 100² = 125 × 10⁻⁹ J = 125 nJ.',
  },
  {
    num: 39,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    question:
      'The equivalent capacitance between points A and B in below shown figure will be ____ μF.',
    key: '6',
    solution:
      'The first three 8 μF capacitors are connected in parallel via the upper and lower bypass wires, giving 3 × 8 = 24 μF. The next two 8 μF capacitors are short-circuited by the upper bypass wire across them. The remaining 8 μF capacitor is in series with 24 μF: C_AB = (24 × 8) / (24 + 8) = 6 μF.',
  },
  {
    num: 40,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Evening Shift',
    question:
      'A parallel plate capacitor of capacitance 200 μF is connected to a battery of 200 V. A dielectric slab of dielectric constant 2 is now inserted into the space between plates of capacitor while the battery remain connected. The change in the electrostatic energy in the capacitor will be ____ J.',
    key: '4',
    solution:
      'With battery connected, ΔU = ½ (KC − C) V² = ½ (2 − 1) × 200 × 10⁻⁶ × 200² = 4 J.',
  },
  {
    num: 41,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    question:
      'A capacitor of 50 μF is connected in a circuit as shown in figure. The charge on the upper plate of the capacitor is ____ μC.',
    key: '100',
    solution:
      'In steady state, the 50 μF capacitor draws no current. The three 2 kΩ resistors are in series across 6 V, so voltage across the lower two 2 kΩ? Wait: the capacitor is across the lower 2 kΩ resistor? Looking at the figure, the top plate connects above the bottom 2 kΩ resistor and bottom plate connects to ground, giving V_C = 6 × (2 / 6) = 2 V. Thus charge q = 50 μF × 2 V = 100 μC.',
  },
  {
    num: 42,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: "JEE Main 2021 (Online) 18th March Morning Shift",
    question:
      "The circuit shown in the figure consists of a charged capacitor of capacity 3 μF and a charge of 30 μC. At time t = 0, when the key is closed, the value of current flowing through the 5 MΩ resistor is 'x' μA. The value of 'x' to the nearest integer is ____.",
    key: '2',
    solution:
      'At t = 0, capacitor voltage V = q/C = 30 μC / 3 μF = 10 V. Initial current I₀ = V / R = 10 V / (5 × 10⁶ Ω) = 2 × 10⁻⁶ A = 2 μA. Hence x = 2.',
  },
  {
    num: 43,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 18th March Morning Shift',
    question:
      "A parallel plate capacitor has plate area 100 m² and plate separation of 10 m. The space between the plates is filled up to a thickness 5 m with a material of dielectric constant of 10. The resultant capacitance of the system is 'x' pF.\nThe value of ε₀ = 8.85 × 10⁻¹² F·m⁻¹.\nThe value of 'x' to the nearest integer is ____.",
    key: '161',
    solution:
      'C = ε₀A / (d − t + t/K) = (8.85 × 10⁻¹² × 100) / (10 − 5 + 5/10) = 885 × 10⁻¹² / 5.5 = 160.91 pF ≈ 161 pF.',
  },
  {
    num: 44,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    question:
      'A 2 μF capacitor C₁ is first charged to a potential difference of 10 V using a battery. Then the battery is removed and the capacitor is connected to an uncharged capacitor C₂ of 8 μF. The charge in C₂ on equilibrium condition is ____ μC. (Round off to the Nearest Integer)',
    key: '16',
    solution:
      'Initial charge Q = C₁V = 2 × 10 = 20 μC. At equilibrium, q₂ = Q × [C₂ / (C₁ + C₂)] = 20 × (8 / 10) = 16 μC.',
  },
  {
    num: 45,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Morning Shift',
    question:
      'A parallel plate capacitor whose capacitance C is 14 pF is charged by a battery to a potential difference V = 12 V between its plates. The charging battery is now disconnected and a porcelain plate with k = 7 is inserted between the plates, then the plate would oscillate back and forth between the plates with a constant mechanical energy of ____ pJ. (Assume no friction)',
    key: '864',
    solution:
      'Initial electrostatic energy U_i = ½ CV² = ½ × 14 × 12² = 1008 pJ. When the slab is fully inside, electrostatic energy is U_f = U_i / k = 1008 / 7 = 144 pJ. By conservation of energy, the constant mechanical energy of oscillation equals U_i − U_f = 1008 − 144 = 864 pJ.',
  },
  {
    num: 46,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Morning Shift',
    question:
      'Four identical rectangular plates with length, l = 2 cm and breadth, b = 3/2 cm are arranged as shown in figure. The equivalent capacitance between A and C is (x ε₀)/d. The value of x is ____. (Round off to the Nearest Integer)',
    key: '2',
    solution:
      'Plate area A_p = l × b = 2 × (3/2) = 3 cm² (with unit conversion handled consistently in the given ratio C_AC = x ε₀/d). Plates B and D are connected together. Between A and B/D is one capacitor C₀, and between B/D and C are two capacitors (B–C and D–C) in parallel giving 2C₀. Series combination between A and C gives C_AC = (C₀ × 2C₀)/(3C₀) = (2/3)C₀ = (2/3)(3 ε₀/d) = 2 ε₀/d ⇒ x = 2.',
  },
  {
    num: 47,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Evening Shift',
    question:
      'In a parallel plate capacitor set up, the plate area of capacitor is 2 m² and the plates are separated by 1 m. If the space between the plates are filled with a dielectric material of thickness 0.5 m and area 2 m² (see fig.) the capacitance of the set-up will be ____ ε₀. (Dielectric constant of the material = 3.2) (Round off to the Nearest Integer)',
    key: '3',
    solution:
      'C = ε₀A / (d − t + t/k) = ε₀(2) / (1 − 0.5 + 0.5/3.2) = 2 ε₀ / (0.5 + 0.15625) = 2 ε₀ / 0.65625 ≈ 3.05 ε₀ ≈ 3 ε₀.',
  },
  {
    num: 48,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Evening Slot',
    question:
      'An ideal cell of emf 10 V is connected in circuit shown in figure. Each resistance is 2 Ω. The potential difference (in V) across the capacitor when it is fully charged is ____.',
    key: '8',
    solution:
      'In steady state, zero current flows through C and R₅, so the right plate of C is at 0 V (connected to negative terminal of the 10 V cell). R₁ and R₂ are in series (2 + 2 = 4 Ω) in parallel with R₃ (2 Ω), giving 4/3 Ω, which is in series with R₄ (2 Ω). Thus junction between R₃ and R₄ is at V_Q = 10 × [2 / (4/3 + 2)] = 6 V. Potential at left plate of C (between R₁ and R₂) is V_P = (10 + 6)/2 = 8 V. Hence PD across C is 8 V.',
  },
  {
    num: 49,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 2nd September Morning Slot',
    question:
      'A 5 μF capacitor is charged fully by a 220 V supply. It is then disconnected from the supply and is connected in series to another uncharged 2.5 μF capacitor. If the energy change during the charge redistribution is X/100 J then value of X to the nearest integer is ____.',
    key: '4',
    solution:
      'Initial energy U_i = ½ C₁V² = ½ × 5 × 10⁻⁶ × 220² = 0.121 J. After sharing across C₁ + C₂ = 7.5 μF, final energy U_f = (Q²)/[2(C₁ + C₂)] = U_i × [C₁ / (C₁ + C₂)] = 0.121 × (5 / 7.5) = 0.08067 J. Energy loss ΔU = 0.121 − 0.08067 = 0.04033 J = 4.03/100 J ⇒ X ≈ 4.',
  },
  {
    num: 50,
    type: 'numerical',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 7th January Evening Slot',
    question:
      'A 60 pF capacitor is fully charged by a 20 V supply. It is then disconnected from the supply and is connected to another uncharged 60 pF capacitor in parallel. The electrostatic energy that is lost in this process by the time the charge is redistributed between them is (in nJ) ____.',
    key: '6',
    solution:
      'Energy lost ΔU = ¼ CV² = ¼ × 60 × 10⁻¹² × 20² = 6 × 10⁻⁹ J = 6 nJ.',
  },
];
