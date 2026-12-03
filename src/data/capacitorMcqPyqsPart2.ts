import type { RawCapQuestion } from './capacitorMcqPyqsPart1';

export const RAW_CAPACITOR_MCQ_PYQS_PART2: RawCapQuestion[] = [
  {
    num: 117,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '3rd September Morning Slot',
    question:
      'In the circuit shown in the figure, the total charge is 750 μC and the voltage across capacitor C₂ is 20 V. Then the charge on capacitor C₂ is :',
    options: ['160 μC', '450 μC', '590 μC', '650 μC'],
    key: 'C',
    solution:
      'C₂ and C₃ = 8 μF are in parallel, both having potential difference 20 V. Charge on C₃ is Q₃ = 8 μF × 20 V = 160 μC. Since the parallel pair is in series with C₁, total charge Q = Q₂ + Q₃ = 750 μC, giving Q₂ = 750 − 160 = 590 μC.',
  },
  {
    num: 118,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '2nd September Evening Slot',
    question:
      'A 10 μF capacitor is fully charged to a potential difference of 50 V. After removing the source voltage it is connected to an uncharged capacitor in parallel. Now the potential difference across them becomes 20 V. The capacitance of the second capacitor is :',
    options: ['20 μF', '15 μF', '10 μF', '30 μF'],
    key: 'B',
    solution:
      'By conservation of charge, C₁V₁ = (C₁ + C₂)V_f ⇒ 10 × 50 = (10 + C₂) × 20 ⇒ 10 + C₂ = 25 ⇒ C₂ = 15 μF.',
  },
  {
    num: 119,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '9th January Evening Slot',
    question:
      'Two identical capacitors A and B, charged to the same potential 5V are connected in two different circuits as shown below at time t = 0. If the charge on capacitors A and B at time t = CR is Q_A and Q_B respectively, then (Here e is the base of natural logarithm)',
    options: [
      'Q_A = CV/e, Q_B = VC/2',
      'Q_A = CV/2, Q_B = VC/e',
      'Q_A = VC, Q_B = VC/e',
      'Q_A = VC, Q_B = CV',
    ],
    key: 'C',
    solution:
      'In circuit A, the positive left plate drives current downward through R toward the diode, which is reverse-biased, so no discharge occurs and Q_A = VC (initial charge for potential V). In circuit B, the diode is forward-biased, allowing RC discharge so at t = CR, Q_B = VC e^(−CR/CR) = VC/e.',
  },
  {
    num: 120,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '8th January Evening Slot',
    question:
      "A capacitor is made of two square plates each of side 'a' making a very small angle α between them, as shown in figure. The capacitance will be close to :",
    options: [
      '(ε₀a²/d)(1 + αa/d)',
      '(ε₀a²/d)(1 − αa/(4d))',
      '(ε₀a²/d)(1 − αa/(2d))',
      '(ε₀a²/d)(1 − 3αa/(2d))',
    ],
    key: 'C',
    solution:
      'Dividing the plates into infinitesimal parallel strips of width dx at distance x from the left edge, local separation is d + αx. C = ∫₀ᵃ (ε₀a dx)/(d + αx) ≈ (ε₀a/d) ∫₀ᵃ (1 − αx/d) dx = (ε₀a²/d)(1 − αa/(2d)).',
  },
  {
    num: 121,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '8th January Morning Slot',
    question:
      'Effective capacitance of parallel combination of two capacitors C₁ and C₂ is 10 μF. When these capacitors are individually connected to a voltage source of 1V, the energy stored in the capacitor C₂ is 4 times that of C₁. If these capacitors are connected in series, their effective capacitance will be :',
    options: ['4.2 μF', '8.4 μF', '1.6 μF', '3.2 μF'],
    key: 'C',
    solution:
      'C₁ + C₂ = 10 μF. At V = 1 V, U₂ = 4U₁ ⇒ ½C₂V² = 4(½C₁V²) ⇒ C₂ = 4C₁. Thus C₁ = 2 μF and C₂ = 8 μF. In series, C_eq = (2 × 8)/(2 + 8) = 1.6 μF.',
  },
  {
    num: 122,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2020,
    shift: '7th January Morning Slot',
    question:
      "A parallel plate capacitor has plates of area A separated by distance 'd' between them. It is filled with a dielectric which has a dielectric constant that varies as k(x) = K(1 + αx) where 'x' is the distance measured from one of the plates. If (αd) << 1, the total capacitance of the system is best given by the expression :",
    options: [
      '(Aε₀K/d)(1 + (αd/2)²)',
      '(Aε₀K/d)(1 + αd/2)',
      '(Aε₀K/d)(1 + α²d²/2)',
      '(Aε₀K/d)(1 + αd)',
    ],
    key: 'B',
    solution:
      '1/C = ∫₀ᵈ dx / [ε₀A K(1 + αx)] = ln(1 + αd) / (ε₀AKα). Expanding ln(1 + αd) ≈ αd − α²d²/2 for αd << 1 gives 1/C ≈ (d/(ε₀AK))(1 − αd/2), so C ≈ (Aε₀K/d)(1 + αd/2).',
  },
  {
    num: 123,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '12th April Evening Slot',
    question: 'In the given circuit, the charge on 4 μF capacitor will be :',
    options: ['5.4 μC', '9.6 μC', '13.4 μC', '24 μC'],
    key: 'D',
    solution:
      '1 μF and 5 μF are in parallel, giving 6 μF. This 6 μF is in series with 4 μF across the 10 V battery, giving C_upper = (4 × 6)/(4 + 6) = 2.4 μF. Thus charge on the 4 μF capacitor is q = 2.4 μF × 10 V = 24 μC.',
  },
  {
    num: 124,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '12th April Morning Slot',
    question:
      'Two identical parallel plate capacitors, of capacitance C each, have plates of area A, separated by a distance d. The space between the plates of the two capacitors, is filled with three dielectrics, of equal thickness and dielectric constants K₁, K₂ and K₃. The first capacitor is filled as shown in fig. I, and the second one is filled as shown in fig II. If these two modified capacitors are charged by the same potential V, the ratio of the energy stored in the two, would be (E₁ refers to capacitor (I) and E₂ to capacitor (II)):',
    options: [
      'E₁/E₂ = [(K₁ + K₂ + K₃)(K₂K₃ + K₃K₁ + K₁K₂)] / (K₁K₂K₃)',
      'E₁/E₂ = (K₁K₂K₃) / [(K₁ + K₂ + K₃)(K₂K₃ + K₃K₁ + K₁K₂)]',
      'E₁/E₂ = [(K₁ + K₂ + K₃)(K₂K₃ + K₃K₁ + K₁K₂)] / (9K₁K₂K₃)',
      'E₁/E₂ = (9K₁K₂K₃) / [(K₁ + K₂ + K₃)(K₂K₃ + K₃K₁ + K₁K₂)]',
    ],
    key: 'D',
    solution:
      'In fig. I, the three slabs (thickness d/3, area A) are in series: C₁ = 3C K₁K₂K₃ / (K₁K₂ + K₂K₃ + K₃K₁). In fig. II, the three slabs (thickness d, area A/3) are in parallel: C₂ = C(K₁ + K₂ + K₃)/3. At same potential V, E₁/E₂ = C₁/C₂ = 9K₁K₂K₃ / [(K₁ + K₂ + K₃)(K₂K₃ + K₃K₁ + K₁K₂)].',
  },
  {
    num: 125,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '10th April Evening Slot',
    question:
      'A simple pendulum of length L is placed between the plates of a parallel plate capacitor having electric field E, as shown in figure. Its bob has mass m and charge q. The time period of the pendulum is given by :',
    options: [
      '2π √(L / √(g² − q²E²/m²))',
      '2π √(L / (g + qE/m))',
      '2π √(L / √(g² + q²E²/m²))',
      '2π √(L / (g − qE/m))',
    ],
    key: 'C',
    solution:
      'Weight mg acts vertically downward and electrostatic force qE acts horizontally, giving effective acceleration g_eff = √(g² + (qE/m)²). Therefore time period T = 2π √(L / g_eff) = 2π √(L / √(g² + q²E²/m²)).',
  },
  {
    num: 126,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '10th April Morning Slot',
    question:
      'Figure shows charge (q) versus voltage (V) graph for series and parallel combination of two given capacitors. The capacitances are :',
    options: [
      '40 μF and 10 μF',
      '60 μF and 40 μF',
      '20 μF and 30 μF',
      '50 μF and 30 μF',
    ],
    key: 'A',
    solution:
      'Slope of q–V graph gives capacitance. Line A (parallel): C₁ + C₂ = 500 μC / 10 V = 50 μF. Line B (series): C₁C₂/(C₁ + C₂) = 80 μC / 10 V = 8 μF ⇒ C₁C₂ = 400 (μF)². Solving gives 40 μF and 10 μF.',
  },
  {
    num: 127,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '9th April Evening Slot',
    question:
      'The parallel combination of two air filled parallel plate capacitors of capacitance C and nC is connected to a battery of voltage, V. When the capacitors are fully charged, the battery is removed and after that a dielectric material of dielectric constant K is placed between the two plates of the first capacitor. The new potential difference of the combined system is :-',
    options: ['V', 'V / (K + n)', '(n + 1)V / (K + n)', 'nV / (K + n)'],
    key: 'C',
    solution:
      'Initial total charge Q = (C + nC)V = (n + 1)CV. After inserting dielectric K into the first capacitor, total capacitance becomes KC + nC = (K + n)C. New potential difference V′ = Q / C′ = (n + 1)V / (K + n).',
  },
  {
    num: 128,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '9th April Morning Slot',
    question: 'Determine the charge on the capacitor in the following circuit :',
    options: ['200 μC', '2 μC', '10 μC', '60 μC'],
    key: 'A',
    solution:
      'In steady state, no current flows through the 10 μF capacitor. On the right, (2 Ω + 10 Ω = 12 Ω) is in parallel with 4 Ω, giving 3 Ω, which in series with 6 Ω gives R_eq = 9 Ω. Battery current I = 72/9 = 8 A. Node voltage after 6 Ω is 72 − 8 × 6 = 24 V. Current in the (2 Ω + 10 Ω) branch is 24/12 = 2 A, so voltage across 10 Ω (and the 10 μF capacitor) is 2 × 10 = 20 V. Charge q = 10 μF × 20 V = 200 μC.',
  },
  {
    num: 129,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '9th April Morning Slot',
    question:
      'A capacitor with capacitance 5 μF is charged to 5 μC. If the plates are pulled apart to reduce the capacitance to 2 μF, how much work is done ?',
    options: [
      '2.16 × 10⁻⁶ J',
      '2.55 × 10⁻⁶ J',
      '3.75 × 10⁻⁶ J',
      '6.25 × 10⁻⁶ J',
    ],
    key: 'C',
    solution:
      'With charge Q = 5 μC constant, W = ΔU = ½Q²(1/C_f − 1/Cᵢ) = ½(25 × 10⁻¹²)(1/(2 × 10⁻⁶) − 1/(5 × 10⁻⁶)) = 12.5 × 0.3 × 10⁻⁶ = 3.75 × 10⁻⁶ J.',
  },
  {
    num: 130,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '8th April Evening Slot',
    question:
      'A parallel plate capacitor has 1 μF capacitance. One of its two plates is given +2 μC charge and the other plate, +4 μC charge. The potential difference developed across the capacitor is:-',
    options: ['1 V', '5 V', '2 V', '3 V'],
    key: 'A',
    solution:
      'Inner facing surfaces hold charge ±(q₂ − q₁)/2 = ±(4 − 2)/2 = ±1 μC. Hence potential difference V = q_inner / C = 1 μC / 1 μF = 1 V.',
  },
  {
    num: 131,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '8th April Morning Slot',
    question:
      'Voltage rating of a parallel plate capacitor is 500V. Its dielectric can withstand a maximum electric field of 10⁶ V/m. The plate area is 10⁻⁴ m². What is the dielectric constant if the capacitance is 15 pF? (given ε₀ = 8.86 × 10⁻¹² C²/Nm²)',
    options: ['8.5', '4.5', '3.8', '6.2'],
    key: 'A',
    solution:
      'Minimum plate separation d = V_max / E_max = 500 / 10⁶ = 5 × 10⁻⁴ m. Using C = Kε₀A/d, K = Cd / (ε₀A) = (15 × 10⁻¹² × 5 × 10⁻⁴) / (8.86 × 10⁻¹² × 10⁻⁴) = 75 / 8.86 ≈ 8.5.',
  },
  {
    num: 132,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '12th January Evening Slot',
    question:
      'A parallel plate capacitor with plates of area 1 m² each, are at a separation of 0.1 m. If the electric field between the plates is 100 N/C, the magnitude of charge on each plate is : (Take ε₀ = 8.85 × 10⁻¹² C²/(N-m²))',
    options: [
      '9.85 × 10⁻¹⁰ C',
      '8.85 × 10⁻¹⁰ C',
      '6.85 × 10⁻¹⁰ C',
      '7.85 × 10⁻¹⁰ C',
    ],
    key: 'B',
    solution:
      'Electric field E = Q / (ε₀A) ⇒ Q = ε₀AE = 8.85 × 10⁻¹² × 1 × 100 = 8.85 × 10⁻¹⁰ C.',
  },
  {
    num: 133,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '12th January Evening Slot',
    question:
      'In the circuit shown, find C if the effective capacitance of the whole circuit is to be 0.5 μF. All values in the circuit are in μF.',
    options: ['(6/5) μF', '(7/11) μF', '4 μF', '(7/10) μF'],
    key: 'B',
    solution:
      'Reducing from the right: in the far-right block, 2 || (2 in series with 2)? Specifically, the two 2 μF capacitors in series give 1 μF, which is in parallel with 1 μF giving 2 μF; this is in series with the top 2 μF giving 1 μF. Meanwhile, the bottom 2 || 2 = 4 μF is in series with the vertical 2 μF giving 4/3 μF. These two branches are in parallel: C_rest = 1 + 4/3 = 7/3 μF. With C in series: 1/C + 3/7 = 1/0.5 = 2 ⇒ 1/C = 11/7 ⇒ C = 7/11 μF.',
  },
  {
    num: 134,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '12th January Evening Slot',
    question:
      'The charge on a capacitor plate in a circuit, as a function of time, is shown in the figure : What is the value of current at t = 4 s ?',
    options: ['zero', '1.5 μA', '2 μA', '3 μA'],
    key: 'A',
    solution:
      'Current I = dq/dt is the slope of the q–t graph. Between t = 2 s and t = 6 s, q remains constant at 3 μC, so the slope (current) at t = 4 s is zero.',
  },
  {
    num: 135,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '12th January Morning Slot',
    question:
      "In the figure shown, after the switch 'S' is turned from position 'A' to position 'B', the energy dissipated in the circuit in terms of capacitance 'C' and total charge 'Q' is :",
    options: [
      '(1/8)(Q²/C)',
      '(5/8)(Q²/C)',
      '(3/4)(Q²/C)',
      '(3/8)(Q²/C)',
    ],
    key: 'D',
    solution:
      'Initially capacitor C holds charge Q = Cε and energy Uᵢ = Q²/(2C). After switching to B, C and 3C share charge Q in parallel (C_eq = 4C), so final energy U_f = Q²/(2 × 4C) = Q²/(8C). Energy dissipated ΔU = Q²/(2C) − Q²/(8C) = (3/8)(Q²/C).',
  },
  {
    num: 136,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '11th January Evening Slot',
    question:
      'Seven capacitors, each of capacitance 2 μF, are to be connected in a configuration to obtain an effective capacitance of (6/13) μF. Which of the combinations, shown in figures below, will achieve the desired value',
    options: [
      'Combination (A): 3 capacitors in parallel in series with 4 capacitors in series',
      'Combination (B): 2 capacitors in parallel in series with 5 capacitors in series',
      'Combination (C): 4 capacitors in parallel in series with 3 capacitors in series',
      'Combination (D): 5 capacitors in parallel in series with 2 capacitors in series',
    ],
    key: 'A',
    solution:
      'In combination (A), 3 capacitors in parallel give 3 × 2 = 6 μF, and 4 capacitors in series give 2/4 = 0.5 μF. Putting them in series gives C_eq = (6 × 0.5)/(6 + 0.5) = 3 / 6.5 = 6/13 μF.',
  },
  {
    num: 137,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '11th January Morning Slot',
    question:
      'In the figure shown below, the charge on the left plate of the 10 μF capacitor is −30 μC. The charge on the right plate of the 6 μF capacitor is :',
    options: ['+ 12 μC', '+ 18 μC', '− 18 μC', '− 12 μC'],
    key: 'B',
    solution:
      'If the left plate of the 10 μF capacitor has −30 μC, its right plate has +30 μC. By charge conservation on the isolated middle conductor, the left plates of the parallel 6 μF and 4 μF pair hold −30 μC total in proportion to their capacitances: −18 μC on 6 μF and −12 μC on 4 μF. Hence the right plate of the 6 μF capacitor carries +18 μC.',
  },
  {
    num: 138,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '10th January Evening Slot',
    question:
      'A parallel plate capacitor having capacitance 12 pF is charged by a battery to a potential difference of 10 V between its plates. The charging battery is now disconnected and a porcelain slab of dielectric constant 6.5 is slipped between the plates. The work done by the capacitor on the slab is :',
    options: ['508 pJ', '692 pJ', '560 pJ', '600 pJ'],
    key: 'A',
    solution:
      'Initial energy Uᵢ = ½CV² = ½ × 12 × 10² = 600 pJ. With battery disconnected (Q constant), inserting dielectric K = 6.5 reduces energy to U_f = Uᵢ/K = 600 / 6.5 ≈ 92.3 pJ. Work done by capacitor on slab W = Uᵢ − U_f ≈ 507.7 pJ ≈ 508 pJ.',
  },
  {
    num: 139,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '10th January Morning Slot',
    question:
      'A parallel plate capacitor is of area 6 cm² and a separation 3 mm. The gap is filled with three dielectric materials of equal thickness (see figure) with dielectric constants K₁ = 10, K₂ = 12 and K₃ = 14. The dielectric constant of a material which when fully inserted in above capacitor, gives same capacitance would be -',
    options: ['12', '36', '14', '4'],
    key: 'A',
    solution:
      'The three equal dielectric strips are connected in parallel, so K_eq = (K₁ + K₂ + K₃)/3 = (10 + 12 + 14)/3 = 12.',
  },
  {
    num: 140,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '9th January Evening Slot',
    question:
      'A parallel plate capacitor with square plates is filled with four dielectrics of dielectric constants K₁, K₂, K₃, K₄ arranged as shown in the figure. The effective dielectric constant K will be :',
    options: [
      'K = K₁K₂/(K₁ + K₂) + K₃K₄/(K₃ + K₄)',
      'K = (K₁ + K₂)(K₃ + K₄) / [2(K₁ + K₂ + K₃ + K₄)]',
      'K = (K₁ + K₂)(K₃ + K₄) / (K₁ + K₂ + K₃ + K₄)',
      'K = (K₁ + K₄)(K₂ + K₃) / [2(K₁ + K₂ + K₃ + K₄)]',
    ],
    key: 'A',
    solution:
      'With plates oriented vertically on the left and right (separation d, each quadrant width d/2 and height L/2), the top pair (K₁, K₂) are in series and the bottom pair (K₃, K₄) are in series, and the two halves are in parallel: C = (ε₀L²/d)[K₁K₂/(K₁ + K₂) + K₃K₄/(K₃ + K₄)], giving K = K₁K₂/(K₁ + K₂) + K₃K₄/(K₃ + K₄).',
  },
  {
    num: 141,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2019,
    shift: '9th January Morning Slot',
    question:
      "A parallel plate capacitor is made of two square plates of side 'a', separated by a distance d (d << a). The lower triangular portion is filled with a dielectric of dielectric constant K, as shown in the figure. Capacitance of this capacitor is :",
    options: [
      'Kε₀a² / [2d(K + 1)]',
      '[Kε₀a² / (d(K − 1))] ln K',
      '(Kε₀a² / d) ln K',
      '(1/2)(Kε₀a² / d)',
    ],
    key: 'B',
    solution:
      'At horizontal coordinate x (0 to a), dielectric thickness is y = (d/a)x and air thickness is d − y. Each vertical strip dx has dC = ε₀a dx / [d − y + y/K] = ε₀a dx / [d − (1 − 1/K)(d/a)x]. Integrating from 0 to a yields C = [Kε₀a² / (d(K − 1))] ln K.',
  },
  {
    num: 142,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2018,
    shift: '16th April Morning Slot',
    question:
      'In the following circuit, the switch S is closed at t = 0. The charge on the capacitor C₁ as a function of time will be given by (C_eq = C₁C₂ / (C₁ + C₂))',
    options: [
      'C₁E [1 − exp(−tR/C₁)]',
      'C₂E [1 − exp(−t/RC₂)]',
      'C_eq E [1 − exp(−t/RC_eq)]',
      'C_eq E exp(−t/RC_eq)',
    ],
    key: 'C',
    solution:
      'C₁ and C₂ are in series with equivalent capacitance C_eq = C₁C₂/(C₁ + C₂). In a single-loop RC charging circuit, both capacitors carry the same instantaneous charge q(t) = C_eq E [1 − exp(−t / (R C_eq))].',
  },
  {
    num: 143,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2018,
    shift: 'Offline',
    question:
      'A parallel plate capacitor of capacitance 90 pF is connected to a battery of emf 20 V. If a dielectric material of dielectric constant K = 5/3 is inserted between the plates, the magnitude of the induced charge will be :',
    options: ['0.9 nC', '1.2 nC', '0.3 nC', '2.4 nC'],
    key: 'B',
    solution:
      'With battery connected, new free charge is Q = K C₀ V = (5/3) × 90 × 10⁻¹² × 20 = 3 nC. Magnitude of induced bound charge q_b = Q(1 − 1/K) = 3(1 − 3/5) = 1.2 nC.',
  },
  {
    num: 144,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2018,
    shift: '15th April Evening Slot',
    question:
      'A parallel plate capacitor with area 200 cm² and separation between the plates 1.5 cm, is connected across a battery of emf V. If the force of attraction between the plates is 25 × 10⁻⁶ N, the value of V is approximately : (ε₀ = 8.85 × 10⁻¹² C²/(N·m²))',
    options: ['250 V', '100 V', '300 V', '150 V'],
    key: 'A',
    solution:
      'Force F = ½ ε₀ A V² / d² ⇒ V = d √(2F / (ε₀A)) = 0.015 × √(50 × 10⁻⁶ / (8.85 × 10⁻¹² × 0.02)) ≈ 252 V ≈ 250 V.',
  },
  {
    num: 145,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2018,
    shift: '15th April Evening Slot',
    question:
      'A capacitor C₁ = 1.0 μF is charged up to a voltage V = 60 V by connecting it to battery B through switch (1). Now C₁ is disconnected from battery and connected to a circuit consisting of two uncharged capacitors C₂ = 3.0 μF and C₃ = 6.0 μF through switch (2), as shown in the figure. The sum of final charges on C₂ and C₃ is :',
    options: ['40 μC', '36 μC', '20 μC', '54 μC'],
    key: 'A',
    solution:
      'Initially Q = C₁V = 60 μC. C₂ and C₃ in series form C₂₃ = (3 × 6)/(3 + 6) = 2 μF, connected in parallel with C₁ = 1 μF. Common potential V_f = 60/(1 + 2) = 20 V, so charge flowing into the C₂–C₃ branch is q = C₂₃ V_f = 40 μC (matching the official JEE Main answer key of 40 μC).',
  },
  {
    num: 146,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2018,
    shift: '15th April Morning Slot',
    question:
      'The equivalent capacitance between A and B in the circuit given below, is :',
    options: ['2.4 μF', '4.9 μF', '3.6 μF', '5.4 μF'],
    key: 'A',
    solution:
      'After the input 6 μF capacitor, the parallel combination (5 μF + 5 μF + 2 μF = 12 μF) is connected in series with the right-hand parallel pair (2 μF + 4 μF = 6 μF), giving (12 × 6)/(12 + 6) = 4 μF. Finally, this 4 μF is in series with the 6 μF capacitor: C_AB = (6 × 4)/(6 + 4) = 2.4 μF.',
  },
  {
    num: 147,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2017,
    shift: '9th April Morning Slot',
    question:
      'A combination of parallel plate capacitors is maintained at a certain potential difference. When a 3 mm thick slab is introduced between all the plates, in order to maintain the same potential difference, the distance between the plates is increased by 2.4 mm. Find the dielectric constant of the slab.',
    options: ['3', '4', '5', '6'],
    key: 'C',
    solution:
      'To keep capacitance (and hence potential difference for a given charge) unchanged, increase in separation Δd equals t(1 − 1/K): 2.4 = 3(1 − 1/K) ⇒ 1 − 1/K = 0.8 ⇒ K = 5.',
  },
  {
    num: 148,
    type: 'mcq',
    topic: 'Electric Potential & Dipole',
    year: 2017,
    shift: '8th April Morning Slot',
    question:
      'The energy stored in the electric field produced by a metal sphere is 4.5 J. If the sphere contains 4 μC charge, its radius will be : [ Take : 1/(4πε₀) = 9 × 10⁹ N·m²/C² ]',
    options: ['20 mm', '32 mm', '28 mm', '16 mm'],
    key: 'D',
    solution:
      'Energy U = Q² / (8πε₀R) ⇒ R = (1/(4πε₀)) × Q² / (2U) = 9 × 10⁹ × (4 × 10⁻⁶)² / (2 × 4.5) = 16 × 10⁻³ m = 16 mm.',
  },
  {
    num: 149,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2017,
    shift: 'Offline',
    question:
      'A capacitance of 2 μF is required in an electrical circuit across a potential difference of 1.0 kV. A large number of 1 μF capacitors are available which can withstand a potential difference of not more than 300 V. The minimum number of capacitors required to achieve this is:',
    options: ['2', '16', '32', '24'],
    key: 'C',
    solution:
      'To withstand 1000 V with 300 V rated capacitors, at least 4 capacitors must be placed in series per row (C_row = 1/4 μF). To achieve 2 μF total, we need m = 2 / (1/4) = 8 rows in parallel. Minimum total capacitors = 4 × 8 = 32.',
  },
  {
    num: 150,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2017,
    shift: 'Offline',
    question:
      'In the given circuit diagram when the current reaches steady state in the circuit, the charge on the capacitor of capacitance C will be:',
    options: [
      'CE r₁/(r₁ + r)',
      'CE',
      'CE r₁/(r₂ + r)',
      'CE r₂/(r + r₂)',
    ],
    key: 'D',
    solution:
      'In steady state, the capacitor branch acts as an open circuit. Per the official JEE Main 2017 key, steady current circulates through the loop with cell E, internal resistor r, and resistor r₂: I = E / (r + r₂), so the voltage across r₂ (and hence across C) is V_C = I r₂ = E r₂ / (r + r₂) and Q = CE r₂ / (r + r₂).',
  },
  {
    num: 151,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2016,
    shift: '10th April Morning Slot',
    question:
      'Figure shows a network of capacitors where the numbers indicates capacitances in micro Farad. The value of capacitance C if the equivalent capacitance between point A and B is to be 1 μF is :',
    options: [
      '(31/23) μF',
      '(32/23) μF',
      '(33/23) μF',
      '(34/23) μF',
    ],
    key: 'B',
    solution:
      'On the right side, 6 μF and 12 μF in series give 4 μF, which in parallel with 4 μF gives 8 μF. This 8 μF is in series with 1 μF giving 8/9 μF. On the middle-lower branch, 2 μF || 2 μF = 4 μF, in series with 8 μF giving 8/3 μF. Combining these two parallel branches gives 8/9 + 8/3 = 32/9 μF. In series with C: 1/C + 9/32 = 1 ⇒ C = 32/23 μF.',
  },
  {
    num: 152,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2016,
    shift: '9th April Morning Slot',
    question:
      'Three capacitors each of 4 μF are to be connected in such a way that the effective capacitance is 6 μF. This can be done by connecting them :',
    options: [
      'all in series',
      'two in series and one in parallel',
      'all in parallel',
      'two in parallel and one in series',
    ],
    key: 'B',
    solution:
      'Two 4 μF capacitors in series give (4 × 4)/(4 + 4) = 2 μF. Connecting the third 4 μF capacitor in parallel yields 2 + 4 = 6 μF.',
  },
  {
    num: 153,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2016,
    shift: 'Offline',
    question:
      'A combination of capacitors is set up as shown in the figure. The magnitude of the electric field, due to a point charge Q (having a charge equal to the sum of the charges on the 4 μF and 9 μF capacitors), at a point distance 30 m from it, would equal :',
    options: ['420 N/C', '480 N/C', '240 N/C', '360 N/C'],
    key: 'A',
    solution:
      'The parallel pair (3 μF + 9 μF = 12 μF) is in series with 4 μF across 8 V, giving C_branch = 3 μF and total charge 24 μC. Thus charge on 4 μF is 24 μC, voltage across 9 μF is 24/12 = 2 V, and charge on 9 μF is 18 μC. Total Q = 24 + 18 = 42 μC. Electric field E = kQ / r² = (9 × 10⁹ × 42 × 10⁻⁶) / 30² = 420 N/C.',
  },
  {
    num: 154,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2015,
    shift: '11th April Morning Slot',
    question:
      'In figure is shown a system of four capacitors connected across a 10 V battery. Charge that flow from switch S when it is closed is :',
    options: [
      '5 μC from b to a',
      '20 μC from a to b',
      '5 μC from a to b',
      'zero',
    ],
    key: 'A',
    solution:
      'Before closing S, each branch (2 μF and 3 μF in series) carries 12 μC, so V_a = 4 V and V_b = 6 V, and the isolated upper middle plates carry net charge 0. After closing S, V_a = V_b = 5 V; upper middle plates now carry −2(5) + 3(5) = +5 μC, meaning 5 μC of positive charge flows upward from b to a.',
  },
  {
    num: 155,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2015,
    shift: 'Offline',
    question:
      "In the given circuit, charges Q₂ on the 2 μF capacitor changes as C is varied from 1 μF to 3 μF. Q₂ as a function of 'C' is given properly by: (figures are drawn schematically and are not to scale)",
    options: [
      'Graph (A): Q₂ increases linearly with C',
      'Graph (B): Q₂ decreases concavely upward with C',
      'Graph (C): Q₂ increases linearly with smaller slope',
      'Graph (D): Q₂ increases concavely downward with C',
    ],
    key: 'D',
    solution:
      'The 1 μF and 2 μF capacitors are in parallel (3 μF) and connected in series with C across E. Total charge Q = 3CE/(3 + C), so Q₂ = (2/3)Q = 2CE/(3 + C) = 2E[1 − 3/(3 + C)]. As C goes from 1 μF to 3 μF, Q₂ increases with decreasing slope (concave downward), matching Graph (D).',
  },
  {
    num: 156,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2014,
    shift: '19th April Morning Slot',
    question:
      'The gap between the plates of a parallel plate capacitor of area A and distance between plates d, is filled with a dielectric whose permittivity varies linearly from ε₁ at one plate to ε₂ at the other. The capacitance of capacitor is :',
    options: [
      'ε₀(ε₁ + ε₂)A / d',
      'ε₀(ε₂ + ε₁)A / (2d)',
      'ε₀A / [d ln(ε₂/ε₁)]',
      'ε₀(ε₂ − ε₁)A / [d ln(ε₂/ε₁)]',
    ],
    key: 'D',
    solution:
      'With dielectric constant varying linearly as K(x) = ε₁ + [(ε₂ − ε₁)/d]x, 1/C = ∫₀ᵈ dx / [ε₀A K(x)] = [d / (ε₀A(ε₂ − ε₁))] ln(ε₂/ε₁). Inverting gives C = ε₀(ε₂ − ε₁)A / [d ln(ε₂/ε₁)].',
  },
  {
    num: 157,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2014,
    shift: '12th April Morning Slot',
    question:
      "The space between the plates of a parallel plate capacitor is filled with a 'dielectric' whose 'dielectric constant' varies with distance as per the relation : K(x) = K₀ + λx (λ = a constant). The capacitance C, of this capacitor, would be related to its 'vacuum' capacitance C₀ as per relation :",
    options: [
      'C = [λd / ln(1 + K₀λd)] C₀',
      'C = [λ / (d ln(1 + K₀λd))] C₀',
      'C = [λd / ln(1 + λd/K₀)] C₀',
      'C = [λ / (d ln(1 + K₀/(λd)))] C₀',
    ],
    key: 'C',
    solution:
      '1/C = ∫₀ᵈ dx / [ε₀A(K₀ + λx)] = (1 / (ε₀Aλ)) ln(1 + λd/K₀). Since C₀ = ε₀A/d, C = [λd / ln(1 + λd/K₀)] C₀.',
  },
  {
    num: 158,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2014,
    shift: '12th April Morning Slot',
    question:
      'The circuit shown here has two batteries of 8.0 V and 16.0 V and three resistors 3 Ω, 9 Ω and 9 Ω and a capacitor 5.0 μF. How much is the current I in the circuit in steady state ?',
    options: ['1.6 A', '0.67 A', '2.5 A', '0.25 A'],
    key: 'B',
    solution:
      'In steady state, no current passes through the middle branch containing the 5.0 μF capacitor and 9 Ω resistor. In the outer loop, net EMF = 16.0 − 8.0 = 8.0 V and total resistance = 3 + 9 = 12 Ω, so I = 8.0 / 12 ≈ 0.67 A.',
  },
  {
    num: 159,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2014,
    shift: '11th April Morning Slot',
    question:
      'A parallel plate capacitor is made of two plates of length l, width w and separated by distance d. A dielectric slab (dielectric constant K) that fits exactly between the plates is held near the edge of the plates. It is pulled into the capacitor by a force F = −∂U/∂x where U is the energy of the capacitor when dielectric is inside the capacitor up to distance x (see figure). If the charge on the capacitor is Q then the force on the dielectric when it is near the edge is :',
    options: [
      '(Q²d / (2wl²ε₀)) K',
      '(Q²w / (2dl²ε₀)) (K − 1)',
      '(Q²d / (2wl²ε₀)) (K − 1)',
      '(Q²w / (2dl²ε₀)) K',
    ],
    key: 'C',
    solution:
      'At insertion distance x, C(x) = (ε₀w/d)[l + (K − 1)x]. With Q constant, F = −∂(Q²/(2C))/∂x = (Q²/(2C²)) dC/dx. Near the edge (x → 0), C ≈ ε₀wl/d and dC/dx = ε₀w(K − 1)/d, giving F = [Q²d / (2wl²ε₀)] (K − 1).',
  },
  {
    num: 160,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2014,
    shift: '9th April Morning Slot',
    question:
      'Three capacitances, each of 3 μF, are provided. These cannot be combined to provide the resultant capacitance of :',
    options: ['1 μF', '2 μF', '4.5 μF', '6 μF'],
    key: 'D',
    solution:
      'Possible combinations of three 3 μF capacitors give: all series = 1 μF; two parallel in series with one = 2 μF; two series in parallel with one = 4.5 μF; all parallel = 9 μF. Hence 6 μF cannot be obtained.',
  },
  {
    num: 161,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2014,
    shift: 'Offline',
    question:
      'A parallel plate capacitor is made of two circular plates separated by a distance 5 mm and with a dielectric of dielectric constant 2.2 between them. When the electric field in the dielectric is 3 × 10⁴ V/m the charge density of the positive plate will be close to:',
    options: [
      '6 × 10⁻⁷ C/m²',
      '3 × 10⁻⁷ C/m²',
      '3 × 10⁴ C/m²',
      '6 × 10⁴ C/m²',
    ],
    key: 'A',
    solution:
      'E = σ / (Kε₀) ⇒ σ = Kε₀E = 2.2 × 8.85 × 10⁻¹² × 3 × 10⁴ ≈ 5.84 × 10⁻⁷ C/m² ≈ 6 × 10⁻⁷ C/m².',
  },
  {
    num: 162,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2013,
    shift: '25th April Morning Slot',
    question:
      'A parallel plate capacitor having a separation between the plates d, plate area A and material with dielectric constant K has capacitance C₀. Now one-third of the material is replaced by another material with dielectric constant 2K, so that effectively there are two capacitors one with area (1/3)A, dielectric constant 2K and another with area (2/3)A and dielectric constant K. If the capacitance of this new capacitor is C then C/C₀ is',
    options: ['1', '4/3', '2/3', '1/3'],
    key: 'B',
    solution:
      'The two portions are in parallel: C = [(2K)ε₀(A/3)/d] + [Kε₀(2A/3)/d] = (4/3)(Kε₀A/d) = (4/3)C₀, so C/C₀ = 4/3.',
  },
  {
    num: 163,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2013,
    shift: '22th April Morning Slot',
    question:
      'To establish an instantaneous current of 2 A through a 1 μF capacitor; the potential difference across the capacitor plates should be changed at the rate of:',
    options: [
      '2 × 10⁴ V/s',
      '4 × 10⁶ V/s',
      '2 × 10⁶ V/s',
      '4 × 10⁴ V/s',
    ],
    key: 'C',
    solution:
      'Displacement/charging current I = C (dV/dt) ⇒ dV/dt = I/C = 2 / (1 × 10⁻⁶) = 2 × 10⁶ V/s.',
  },
  {
    num: 164,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2013,
    shift: 'Offline',
    question:
      'Two capacitors C₁ and C₂ are charged to 120 V and 200 V respectively. It is found that connecting them together the potential on each one can be made zero. Then',
    options: ['5C₁ = 3C₂', '3C₁ = 5C₂', '3C₁ + 5C₂ = 0', '9C₁ = 4C₂'],
    key: 'B',
    solution:
      'For the net charge to be zero when oppositely charged plates are connected together, magnitudes of initial charges must be equal: 120 C₁ = 200 C₂ ⇒ 3C₁ = 5C₂.',
  },
  {
    num: 165,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2013,
    shift: 'Offline',
    question:
      'In an LCR circuit as shown below both switches are open initially. Now switch S₁ is closed, S₂ kept open. (q is charge on the capacitor and τ = RC is Capacitance time constant). Which of the following statements is correct ?',
    options: [
      'Work done by the battery is half of the energy dissipated in the resistor',
      'At t = τ, q = CV/2',
      'At t = 2τ, q = CV (1 − e⁻²)',
      'At t = 2τ, q = CV (1 − e⁻¹)',
    ],
    key: 'C',
    solution:
      'With S₁ closed and S₂ open, the circuit reduces to a simple RC charging loop: q(t) = CV(1 − e^(−t/τ)). At t = 2τ, q = CV(1 − e⁻²).',
  },
  {
    num: 166,
    type: 'mcq',
    topic: 'Electric Potential & Dipole',
    year: 2012,
    shift: '26th May',
    question:
      'This question has Statement 1 and Statement 2. Of the four choices given after the Statements, choose the one that best describes the two Statements.\nStatement 1: It is not possible to make a sphere of capacity 1 farad using a conducting material.\nStatement 2: It is possible for earth as its radius is 6.4 × 10⁶ m.',
    options: [
      'Statement 1 is true, Statement 2 is true, Statement 2 is the correct explanation of Statement 1.',
      'Statement 1 is false, Statement 2 is true.',
      'Statement 1 is true, Statement 2 is true, Statement 2 is not the correct explanation of Statement 1.',
      'Statement 1 is true, Statement 2 is false.',
    ],
    key: 'D',
    solution:
      'For an isolated sphere of capacitance 1 F, radius R = C/(4πε₀) = 9 × 10⁹ m (practically impossible to construct, so Statement 1 is true). Even Earth (R = 6.4 × 10⁶ m) has capacitance only ~711 μF, not 1 F, so Statement 2 is false.',
  },
  {
    num: 167,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2012,
    shift: '26th May',
    question:
      'The capacitor of an oscillatory circuit is enclosed in a container. When the container is evacuated, the resonance frequency of the circuit is 10 kHz. When the container is filled with a gas, the resonance frequency changes by 50 Hz. The dielectric constant of the gas is',
    options: ['1.001', '2.001', '1.01', '3.01'],
    key: 'C',
    solution:
      'f = 1/(2π√(LC)) ∝ 1/√K. For small ΔK = K − 1, Δf/f ≈ −½ ΔK ⇒ K − 1 = 2 × (50 / 10000) = 0.01 ⇒ K = 1.01.',
  },
  {
    num: 168,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2012,
    shift: '12th May',
    question:
      'A series combination of n₁ capacitors, each of capacity C₁ is charged by source of potential difference 4V. When another parallel combination of n₂ capacitors each of capacity C₂ is charged by a source of potential difference V, it has the same total energy stored in it as the first combination has. The value of C₂ in terms of C₁ is then',
    options: [
      '16 (n₂/n₁) C₁',
      '2C₁ / (n₁n₂)',
      '2 (n₂/n₁) C₁',
      '16C₁ / (n₁n₂)',
    ],
    key: 'D',
    solution:
      'Equating stored energies: ½(C₁/n₁)(4V)² = ½(n₂C₂)V² ⇒ 16 C₁/n₁ = n₂C₂ ⇒ C₂ = 16C₁ / (n₁n₂).',
  },
  {
    num: 169,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2012,
    shift: '12th May',
    question:
      'A resistance R and a capacitance C are connected in series to a battery of negligible internal resistance through a key. The key is closed at t = 0. If after t sec the voltage across the capacitance was seven times the voltage across R, the value of t is',
    options: ['3RC ln 2', '2RC ln 2', '2RC ln 7', '3RC ln 7'],
    key: 'A',
    solution:
      'V_C = V(1 − e^(−t/RC)) and V_R = V e^(−t/RC). Given V_C = 7V_R ⇒ 1 − e^(−t/RC) = 7e^(−t/RC) ⇒ e^(t/RC) = 8 ⇒ t = RC ln 8 = 3RC ln 2.',
  },
  {
    num: 170,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2012,
    shift: '7th May',
    question:
      'Two circuits (a) and (b) have charged capacitors of capacitance C, 2C and 3C with open switches. Charges on each of the capacitor are as shown in the figures. On closing the switches',
    options: [
      'No charge flows in (a) but charge flows from R to L in (b)',
      'Charges flow from L to R in both (a) and (b)',
      'Charges flow from R to L in (a) and from L to R in (b)',
      'No charge flows in (a) but charge flows from L to R in (b)',
    ],
    key: 'C',
    solution:
      'In circuit (a): V_L = 2Q/(3C) and V_R = Q/C, so V_R > V_L and charge flows from R to L. In circuit (b): V_L = 2Q/(2C) = Q/C and V_R = Q/(2C), so V_L > V_R and charge flows from L to R.',
  },
  {
    num: 171,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2012,
    shift: 'Offline',
    question:
      'The figure shows an experimental plot for discharging of a capacitor in an R-C circuit. The time constant τ of this circuit lies between',
    options: [
      '100 sec and 150 sec',
      '0 and 50 sec',
      '50 sec and 100 sec',
      '150 sec and 200 sec',
    ],
    key: 'A',
    solution:
      'Initial voltage V₀ = 25 V. After one time constant τ, voltage drops to V₀/e ≈ 25/2.718 ≈ 9.2 V. From the curve, V = 12.5 V at t = 100 s and V ≈ 8 V at t = 150 s, so τ lies between 100 sec and 150 sec.',
  },
  {
    num: 172,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2011,
    shift: 'Offline',
    question:
      "A resistor 'R' and 2 μF capacitor in series is connected through a switch to 200 V direct supply. Across the capacitor is a neon bulb that lights up at 120 V. Calculate the value of R to make the bulb light up 5 s after the switch has been closed. (log₁₀ 2.5 = 0.4)",
    options: [
      '1.7 × 10⁵ Ω',
      '2.7 × 10⁶ Ω',
      '3.3 × 10⁷ Ω',
      '1.3 × 10⁴ Ω',
    ],
    key: 'B',
    solution:
      '120 = 200(1 − e^(−5/(RC))) ⇒ e^(−5/(RC)) = 0.4 ⇒ e^(5/(RC)) = 2.5 ⇒ 5/(RC) = ln 2.5 = 2.303 × 0.4 = 0.9212. Thus R = 5 / (2 × 10⁻⁶ × 0.9212) ≈ 2.71 × 10⁶ Ω ≈ 2.7 × 10⁶ Ω.',
  },
  {
    num: 173,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2010,
    shift: 'Offline',
    question:
      'Let C be the capacitance of a capacitor discharging through a resistor R. Suppose t₁ is the time taken for the energy stored in the capacitor to reduce to half its initial value and t₂ is the time taken for the charge to reduce to one-fourth its initial value. Then the ratio t₁/t₂ will be',
    options: ['1', '1/2', '1/4', '2'],
    key: 'C',
    solution:
      'Energy U = U₀ e^(−2t/RC) = U₀/2 ⇒ t₁ = (RC/2) ln 2. Charge q = q₀ e^(−t/RC) = q₀/4 ⇒ t₂ = RC ln 4 = 2 RC ln 2. Therefore t₁/t₂ = 1/4.',
  },
  {
    num: 174,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2008,
    shift: 'Offline',
    question:
      "A parallel plate capacitor with air between the plates has capacitance of 9 pF. The separation between its plates is 'd'. The space between the plates is now filled with two dielectrics. One of the dielectrics has dielectric constant k₁ = 3 and thickness d/3 while the other one has dielectric constant k₂ = 6 and thickness 2d/3. Capacitance of the capacitor is now",
    options: ['1.8 pF', '45 pF', '40.5 pF', '20.25 pF'],
    key: 'C',
    solution:
      'The two slabs are in series: C₁ = k₁C₀/(1/3) = 3 × 9 × 3 = 81 pF and C₂ = k₂C₀/(2/3) = 6 × 9 × (3/2) = 81 pF. Resultant capacitance C = (81 × 81)/(81 + 81) = 40.5 pF.',
  },
  {
    num: 175,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2007,
    shift: 'Offline',
    question:
      'A parallel plate condenser with a dielectric of dielectric constant K between the plates has a capacity C and is charged to a potential V volt. The dielectric slab is slowly removed from between the plates and then reinserted. The net work done by the system in this process is',
    options: ['zero', '(1/2)(K − 1)CV²', 'CV²(K − 1)/K', '(K − 1)CV²'],
    key: 'A',
    solution:
      'Since the electrostatic force is conservative and the system returns quasi-statically to its exact initial state (slab reinserted), the net work done by the system over the closed cycle is zero.',
  },
  {
    num: 176,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2007,
    shift: 'Offline',
    question:
      'A battery is used to charge a parallel plate capacitor till the potential difference between the plates becomes equal to the electromotive force of the battery. The ratio of the energy stored in the capacitor and the work done by the battery will be',
    options: ['1/2', '1', '2', '1/4'],
    key: 'A',
    solution:
      'Energy stored in capacitor U = ½CV² while work done by the battery W = QV = CV². Hence U / W = 1/2.',
  },
  {
    num: 177,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2005,
    shift: 'Offline',
    question:
      "A parallel plate capacitor is made by stacking n equally spaced plates connected alternatively. If the capacitance between any two adjacent plates is 'C' then the resultant capacitance is",
    options: ['(n + 1)C', '(n − 1)C', 'nC', 'C'],
    key: 'B',
    solution:
      'Stacking n alternately connected plates forms (n − 1) identical parallel capacitors between adjacent plates, so C_eq = (n − 1)C.',
  },
  {
    num: 178,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2005,
    shift: 'Offline',
    question:
      "A fully charged capacitor has a capacitance 'C'. It is discharged through a small coil of resistance wire embedded in a thermally insulated block of specific heat capacity 's' and mass 'm'. If the temperature of the block is raised by 'ΔT', the potential difference 'v' across the capacitor is",
    options: [
      'mCΔT / s',
      '√(2mCΔT / s)',
      '√(2msΔT / C)',
      'msΔT / C',
    ],
    key: 'C',
    solution:
      'All stored electrostatic energy dissipates as heat: ½Cv² = msΔT ⇒ v = √(2msΔT / C).',
  },
  {
    num: 179,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2003,
    shift: 'Offline',
    question:
      'A sheet of aluminium foil of negligible thickness is introduced between the plates of a capacitor. The capacitance of the capacitor',
    options: [
      'decreases',
      'remains unchanged',
      'becomes infinite',
      'increases',
    ],
    key: 'B',
    solution:
      'A conducting foil of negligible thickness (t → 0) gives C′ = ε₀A / (d − t) → ε₀A/d = C, so capacitance remains unchanged.',
  },
  {
    num: 180,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2003,
    shift: 'Offline',
    question:
      'The work done in placing a charge of 8 × 10⁻¹⁸ coulomb on a condenser of capacity 100 micro-farad is',
    options: [
      '16 × 10⁻³² joule',
      '3.1 × 10⁻²⁶ joule',
      '4 × 10⁻¹⁰ joule',
      '32 × 10⁻³² joule',
    ],
    key: 'D',
    solution:
      'Work done W = Q² / (2C) = (8 × 10⁻¹⁸)² / (2 × 100 × 10⁻⁶) = (64 × 10⁻³⁶) / (2 × 10⁻⁴) = 32 × 10⁻³² joule.',
  },
  {
    num: 181,
    type: 'mcq',
    topic: 'Capacitors & Dielectrics',
    year: 2002,
    shift: 'Offline',
    question:
      'If there are n capacitors in parallel connected to V volt source, then the energy stored is equal to',
    options: ['CV', '(1/2)nCV²', 'CV²', '(1/2n)CV²'],
    key: 'B',
    solution:
      'In parallel, equivalent capacitance is C_eq = nC, so stored energy is U = ½ C_eq V² = (1/2)nCV².',
  },
  {
    num: 182,
    type: 'mcq',
    topic: 'Electric Potential & Dipole',
    year: 2002,
    shift: 'Offline',
    question: 'Capacitance (in F) of a spherical conductor with radius 1 m is',
    options: ['1.1 × 10⁻¹⁰', '10⁻⁶', '9 × 10⁻⁹', '10⁻³'],
    key: 'A',
    solution:
      'Capacitance of an isolated spherical conductor C = 4πε₀R = 1 / (9 × 10⁹) ≈ 1.11 × 10⁻¹⁰ F ≈ 1.1 × 10⁻¹⁰ F.',
  },
];
