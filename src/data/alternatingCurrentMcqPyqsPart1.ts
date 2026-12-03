export type ACAnswerLetter = 'A' | 'B' | 'C' | 'D';

export type ACTopic =
  | 'Faraday’s, Lenz’s Laws & Eddy Currents'
  | 'Self & Mutual Inductance'
  | 'LCR Series AC Circuits & Resonance'
  | 'AC Power, Wattless Current & Transformers';

export interface RawACQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: ACTopic;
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

export const RAW_AC_MCQ_PYQS_PART1: RawACQuestion[] = [
  {
    num: 1,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 6th April Morning Shift',
    question:
      'An inductor of inductance 10 mH having resistance of 100 Ω is connected to battery of E.M.F. 1.0 V through a switch as shown in the figure below. After switch is closed, the ratio of instantaneous voltages across the inductor when the current passing through it is 2 mA and 4 mA is ____.',
    options: ['4/3', '3/4', '5/3', '3/5'],
    key: 'A',
    solution:
      'In the RL growth circuit, E = I·R + V_L, where V_L = L(dI/dt) is the instantaneous inductive voltage. Here E = 1.0 V and R = 100 Ω. When I₁ = 2 mA, V_L1 = 1.0 − (2 × 10⁻³)(100) = 0.8 V. When I₂ = 4 mA, V_L2 = 1.0 − (4 × 10⁻³)(100) = 0.6 V. Thus V_L1 / V_L2 = 0.8 / 0.6 = 4/3.',
  },
  {
    num: 2,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 6th April Morning Shift',
    question:
      'A LCR series circuit driven with E_rms = 90 V at frequency f_d = 30 Hz has resistance R = 80 Ω, an inductance with inductive reactance X_L = 20.0 Ω and capacitance with capacitive reactance X_C = 80.0 Ω. The power factor of the circuit is ____.',
    options: ['0.8', '0.64', '0.9', '0.5'],
    key: 'A',
    solution:
      'Impedance Z = √[R² + (X_L − X_C)²] = √[80² + (20 − 80)²] = √(6400 + 3600) = 100 Ω. Power factor cos φ = R / Z = 80 / 100 = 0.8.',
  },
  {
    num: 3,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Morning Shift',
    question:
      'An a.c. source of angular frequency ω is connected across a resistor R and a capacitor C in series. The current is observed as I. Now the frequency of the source is changed to ω/4, (keeping the voltage unchanged) the current is found to be I/3. The ratio of resistance to reactance at frequency ω is',
    options: ['√(6/7)', '√(3/5)', '√(7/8)', '√(3/4)'],
    key: 'C',
    solution:
      'At angular frequency ω, let X = 1/(ωC), so I = V / √(R² + X²). At ω/4, the capacitive reactance becomes 4X, so I/3 = V / √(R² + 16X²). Dividing gives R² + 16X² = 9(R² + X²) ⇒ 8R² = 7X² ⇒ R/X = √(7/8).',
  },
  {
    num: 4,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 2nd April Evening Shift',
    question:
      'The figure given below shows an LCR series circuit with two switches S₁ and S₂. When switch S₁ is closed keeping S₂ open, the phase difference (φ) between the current and source voltage is 30° and phase difference is 60° when S₂ is closed keeping S₁ open. The value of (3L₁ − L₂) is ______ H.',
    options: ['9/2', '2/9', '1/3', '3'],
    key: 'B',
    solution:
      'Here ω = 300 rad/s and C = 100 μF, so X_C = 1/(ωC) = 1/(300 × 10⁻⁴) = 100/3 Ω. When S₁ is closed (S₂ open), S₁ bypasses L₂ so the circuit contains C, R, and L₁: tan 30° = |X_L1 − X_C| / R = 1/√3. When S₂ is closed (S₁ open), S₂ bypasses L₁ so the circuit contains C, R, and L₂: tan 60° = |X_L2 − X_C| / R = √3. Taking (X_L2 − X_C) = 3(X_L1 − X_C) gives 3X_L1 − X_L2 = 2X_C = 200/3 Ω. Thus ω(3L₁ − L₂) = 200/3 ⇒ 3L₁ − L₂ = 200/(3 × 300) = 2/9 H.',
  },
  {
    num: 5,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 28th January Morning Shift',
    question:
      'The electric current in the circuit is given as i = i₀(t/T). The r.m.s current for the period t = 0 to t = T is ____.',
    options: ['i₀/√2', 'i₀/√3', 'i₀', 'i₀/√6'],
    key: 'B',
    solution:
      'i_rms = √[(1/T) ∫₀ᵀ i₀² (t²/T²) dt] = √[(i₀²/T³)(T³/3)] = i₀/√3.',
  },
  {
    num: 6,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 24th January Morning Shift',
    question:
      'For the series LCR circuit connected with 220 V, 50 Hz a.c source as shown in the figure, the power factor is α/10. The value of α is ____.',
    options: ['4', '8', '6', '10'],
    key: 'C',
    solution:
      'Impedance Z = √[R² + (X_C − X_L)²] = √[60² + (150 − 70)²] = √(3600 + 6400) = 100 Ω. Power factor cos φ = R/Z = 60/100 = 6/10, so α = 6.',
  },
  {
    num: 7,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Evening Shift',
    question:
      'Figure shows the circuit that contains three resistances (9 Ω each) and two inductors (4 mH each). The reading of ammeter at the moment switch K is turned ON, is ____ A.',
    options: ['2', '3', '1', 'zero'],
    key: 'C',
    solution:
      'Immediately after switch K is closed (t = 0⁺), inductors oppose sudden changes in current and act as open circuits. Hence current flows only through the middle branch containing a single 9 Ω resistor, so the ammeter reads I = 9 V / 9 Ω = 1 A.',
  },
  {
    num: 8,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 21st January Evening Shift',
    question:
      'A capacitor C is first charged fully with potential difference of V₀ and disconnected from the battery. The charged capacitor is connected across an inductor having inductance L. In t s, 25% of the initial energy in the capacitor is transferred to the inductor. The value of t is ________ s.',
    options: ['(π√(LC))/3', '(π√(LC))/2', 'π√(LC/2)', '(π√(LC))/6'],
    key: 'D',
    solution:
      'In an LC oscillation, q = Q₀ cos(ωt) where ω = 1/√(LC). Capacitor energy is U_C = U₀ cos²(ωt). When 25% energy is transferred to the inductor, U_C = 0.75 U₀ ⇒ cos²(ωt) = 3/4 ⇒ cos(ωt) = √3/2 ⇒ ωt = π/6 ⇒ t = (π/6)√(LC).',
  },
  {
    num: 9,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Morning Shift',
    question:
      'An ac current is represented as i = 5√2 + 10 cos(650πt + π/6) Amp. The r.m.s value of the current is',
    options: ['10 Amp', '5√2 Amp', '100 Amp', '50 Amp'],
    key: 'A',
    solution:
      'For i = i_dc + i₀ cos(ωt + φ), i_rms = √(i_dc² + i₀²/2) = √[(5√2)² + 10²/2] = √(50 + 50) = √100 = 10 A.',
  },
  {
    num: 10,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Morning Shift',
    question:
      'An alternating current is represented by the equation, i = 100√2 sin(100πt) ampere. The RMS value of current and the frequency of the given alternating current are',
    options: ['100/√2 A, 100 Hz', '50√2 A, 50 Hz', '100√2 A, 100 Hz', '100 A, 50 Hz'],
    key: 'D',
    solution:
      'Peak current I₀ = 100√2 A, so I_rms = I₀/√2 = 100 A. Angular frequency ω = 2πf = 100π ⇒ f = 50 Hz.',
  },
  {
    num: 11,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 3rd April Evening Shift',
    question:
      'An electric bulb rated as 100 W – 220 V is connected to an ac source of rms voltage 220 V. The peak value of current through the bulb is :',
    options: ['0.32 A', '0.64 A', '0.45 A', '2.2 A'],
    key: 'B',
    solution:
      'RMS current I_rms = P / V_rms = 100 / 220 = 5/11 A ≈ 0.4545 A. Peak current I₀ = √2 I_rms = 1.414 × 0.4545 ≈ 0.64 A.',
  },
  {
    num: 12,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 29th January Morning Shift',
    question:
      'Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Choke coil is simply a coil having a large inductance but a small resistance. Choke coils are used with fluorescent mercury-tube fittings. If household electric power is directly connected to a mercury tube, the tube will be damaged.\nReason (R): By using the choke coil, the voltage across the tube is reduced by a factor (R / √(R² + ω²L²)), where ω is frequency of the supply across resistor R and inductor L. If the choke coil were not used, the voltage across the resistor would be the same as the applied voltage.\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      '(A) is true but (R) is false',
      'Both (A) and (R) are true and (R) is the correct explanation of (A).',
      'Both (A) and (R) are true but (R) is not the correct explanation of (A)',
      '(A) is false but (R) is true',
    ],
    key: 'B',
    solution:
      'A choke coil (high L, low r) limits current and reduces voltage across the tube (resistance R) to V_R = V · R / √(R² + ω²L²) with minimal ohmic heat loss, protecting the tube. Both (A) and (R) are true and (R) correctly explains (A).',
  },
  {
    num: 13,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 24th January Morning Shift',
    question:
      'An alternating current is given by I = I_A sin ωt + I_B cos ωt. The r.m.s current will be',
    options: [
      '√(I_A² + I_B²) / 2',
      '√((I_A² + I_B²) / 2)',
      '|I_A + I_B| / √2',
      '√(I_A² + I_B²)',
    ],
    key: 'B',
    solution:
      'The peak amplitude of I = I_A sin ωt + I_B cos ωt is I₀ = √(I_A² + I_B²). Hence I_rms = I₀ / √2 = √((I_A² + I_B²)/2).',
  },
  {
    num: 14,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 22nd January Evening Shift',
    question:
      'A series LCR circuit is connected to an alternating source of emf E. The current amplitude at resonant frequency is I₀. If the value of resistance R becomes twice of its initial value then amplitude of current at resonance will be',
    options: ['I₀/2', 'I₀/√2', '2I₀', 'I₀'],
    key: 'A',
    solution:
      'At resonance, X_L = X_C so impedance Z = R and current amplitude I₀ = E₀ / R. If R becomes 2R, the new current amplitude at resonance becomes E₀ / (2R) = I₀/2.',
  },
  {
    num: 15,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 9th April Morning Shift',
    question:
      'A bulb and a capacitor are connected in series across an ac supply. A dielectric is then placed between the plates of the capacitor. The glow of the bulb :',
    options: ['becomes zero', 'remains same', 'increases', 'decreases'],
    key: 'C',
    solution:
      'Inserting a dielectric increases capacitance C = KC₀, which reduces capacitive reactance X_C = 1/(ωC). Total impedance Z = √(R² + X_C²) decreases, so current and power dissipated in the bulb increase (glow increases).',
  },
  {
    num: 16,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Evening Shift',
    question:
      'A coil of negligible resistance is connected in series with 90 Ω resistor across 120 V, 60 Hz supply. A voltmeter reads 36 V across resistance. Inductance of the coil is :',
    options: ['0.91 H', '0.76 H', '2.86 H', '0.286 H'],
    key: 'B',
    solution:
      'V_R = 36 V ⇒ I = 36 / 90 = 0.4 A. Voltage across the coil V_L = √(V² − V_R²) = √(120² − 36²) = √(14400 − 1296) = √13104 ≈ 114.47 V. So X_L = V_L / I = 114.47 / 0.4 ≈ 286.2 Ω. Since X_L = 2πfL = 120πL, L = 286.2 / (120 × 3.1416) ≈ 0.76 H.',
  },
  {
    num: 17,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Morning Shift',
    question:
      'A LCR circuit is at resonance for a capacitor C, inductance L and resistance R. Now the value of resistance is halved keeping all other parameters same. The current amplitude at resonance will be now:',
    options: ['halved', 'same', 'Zero', 'double'],
    key: 'D',
    solution:
      'At resonance, Z = R and current amplitude I₀ = V₀ / R. Halving R to R/2 doubles the current amplitude.',
  },
  {
    num: 18,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Morning Shift',
    question:
      'Given below are two statements :\nStatement I : In an LCR series circuit, current is maximum at resonance.\nStatement II : Current in a purely resistive circuit can never be less than that in a series LCR circuit when connected to same voltage source.\nIn the light of the above statements, choose the correct answer from the options given below :',
    options: [
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
    ],
    key: 'C',
    solution:
      'In a series LCR circuit, impedance Z = √[R² + (X_L − X_C)²] ≥ R, reaching its minimum value Z_min = R at resonance (X_L = X_C). Therefore, current I = V/Z is maximum at resonance (Statement I is true), and for a purely resistive circuit (Z = R), I = V/R ≥ V/√[R² + (X_L − X_C)²] (Statement II is true).',
  },
  {
    num: 19,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Evening Shift',
    question:
      'A series LCR circuit is subjected to an ac signal of 200 V, 50 Hz. If the voltage across the inductor (L = 10 mH) is 31.4 V, then the current in this circuit is _______.',
    options: ['10 A', '10 mA', '68 A', '63 A'],
    key: 'A',
    solution:
      'Inductive reactance X_L = 2πfL = 2 × 3.14 × 50 × 10 × 10⁻³ = 3.14 Ω. Therefore current I = V_L / X_L = 31.4 / 3.14 = 10 A.',
  },
  {
    num: 20,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Evening Shift',
    question:
      'Match List I with List II:\nList I: A. Purely capacitive circuit, B. Purely inductive circuit, C. LCR series at resonance, D. LCR series circuit\nList II: I. I leads V by 90°, II. V and I in phase, III. V leads I by θ, IV. V leads I by 90°\nChoose the correct answer from the options given below:',
    options: [
      'A-IV, B-I, C-III, D-II',
      'A-I, B-IV, C-II, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-I, B-IV, C-III, D-II',
    ],
    key: 'B',
    solution:
      'In a purely capacitive circuit, current leads voltage by 90° (A-I). In a purely inductive circuit, voltage leads current by 90° (B-IV). At resonance in series LCR, V and I are in phase (C-II). In a general inductive LCR series circuit, V leads I by angle θ (D-III). Thus A-I, B-IV, C-II, D-III.',
  },
  {
    num: 21,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Morning Shift',
    question:
      'In an ac circuit, the instantaneous current is zero, when the instantaneous voltage is maximum. In this case, the source may be connected to :\nA. pure inductor.\nB. pure capacitor.\nC. pure resistor.\nD. combination of an inductor and capacitor.\nChoose the correct answer from the options given below :',
    options: ['A, B and C only', 'A and B only', 'A, B and D only', 'B, C and D only'],
    key: 'C',
    solution:
      'When instantaneous current is zero at peak instantaneous voltage, the phase difference between voltage and current is ±π/2. This occurs in a pure inductor (A), a pure capacitor (B), or any reactive combination of an inductor and capacitor (D), where net resistance is zero.',
  },
  {
    num: 22,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Evening Shift',
    question:
      'A transformer has an efficiency of 80% and works at 10 V and 4 kW. If the secondary voltage is 240 V, then the current in the secondary coil is :',
    options: ['1.33 A', '13.33 A', '1.59 A', '15.1 A'],
    key: 'B',
    solution:
      'Output power P_out = η P_in = 0.80 × 4000 = 3200 W. Secondary current I_s = P_out / V_s = 3200 / 240 = 40/3 ≈ 13.33 A.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 1st February Morning Shift',
    question:
      'In series LCR circuit, the capacitance is changed from C to 4C. To keep the resonance frequency unchanged, the new inductance should be:',
    options: ['increased by 2 L', 'reduced by (1/4) L', 'reduced by (3/4) L', 'increased to 4 L'],
    key: 'C',
    solution:
      'Resonant frequency requires L_new C_new = L C. With C_new = 4C, L_new = L/4. Hence the inductance is reduced by L − L/4 = (3/4) L.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 31st January Evening Shift',
    question:
      'An AC voltage V = 20 sin 200πt is applied to a series LCR circuit which drives a current I = 10 sin(200πt + π/3). The average power dissipated is:',
    options: ['21.6 W', '200 W', '173.2 W', '50 W'],
    key: 'D',
    solution:
      'P_avg = (V₀ I₀ / 2) cos φ = (20 × 10 / 2) cos(π/3) = 100 × (1/2) = 50 W.',
  },
  {
    num: 25,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Evening Shift',
    question:
      'An alternating voltage V(t) = 220 sin 100πt volt is applied to a purely resistive load of 50 Ω. The time taken for the current to rise from half of the peak value to the peak value is:',
    options: ['7.2 ms', '3.3 ms', '5 ms', '2.2 ms'],
    key: 'B',
    solution:
      'For a resistive load, I(t) = I₀ sin(100πt). At I = I₀/2, 100πt₁ = π/6; at I = I₀, 100πt₂ = π/2. Thus Δt = t₂ − t₁ = (π/2 − π/6)/(100π) = (π/3)/(100π) = 1/300 s ≈ 3.33 ms.',
  },
  {
    num: 26,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    question:
      'Primary coil of a transformer is connected to 220 V ac. Primary and secondary turns of the transformer are 100 and 10 respectively. Secondary coil of transformer is connected to two series resistances shown in figure. The output voltage (V₀) is :',
    options: ['7 V', '44 V', '22 V', '15 V'],
    key: 'A',
    solution:
      'Secondary voltage V_s = V_p (N_s / N_p) = 220 × (10/100) = 22 V. By voltage division across 15 kΩ and 7 kΩ in series, V₀ = 22 × 7 / (15 + 7) = 7 V.',
  },
  {
    num: 27,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Morning Shift',
    question:
      'A series L.R circuit connected with an ac source E = (25 sin 1000t) V has a power factor of 1/√2. If the source of emf is changed to E = (20 sin 2000t) V, the new power factor of the circuit will be :',
    options: ['1/√3', '1/√2', '1/√5', '1/√7'],
    key: 'C',
    solution:
      'Initially ω₁ = 1000 rad/s and cos φ₁ = R / √(R² + ω₁²L²) = 1/√2 ⇒ ω₁L = R. When ω₂ = 2000 = 2ω₁, X_L2 = 2R. New power factor cos φ₂ = R / √(R² + (2R)²) = 1/√5.',
  },
  {
    num: 28,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Evening Shift',
    question:
      'In an a.c. circuit, voltage and current are given by: V = 100 sin(100t) V and I = 100 sin(100t + π/3) mA respectively. The average power dissipated in one cycle is:',
    options: ['5 W', '25 W', '2.5 W', '10 W'],
    key: 'C',
    solution:
      'I₀ = 100 mA = 0.1 A, V₀ = 100 V, φ = π/3. P_avg = (V₀ I₀ / 2) cos(π/3) = (100 × 0.1 / 2) × (1/2) = 2.5 W.',
  },
  {
    num: 29,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 29th January Morning Shift',
    question:
      'A capacitor of capacitance 100 μF is charged to a potential of 12 V and connected to a 6.4 mH inductor to produce oscillations. The maximum current in the circuit would be :',
    options: ['2.0 A', '3.2 A', '1.5 A', '1.2 A'],
    key: 'C',
    solution:
      'By conservation of energy, (1/2) C V² = (1/2) L I_max² ⇒ I_max = V √(C/L) = 12 √(100 × 10⁻⁶ / 6.4 × 10⁻³) = 12 √(1/64) = 12/8 = 1.5 A.',
  },
  {
    num: 30,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    question:
      'Primary side of a transformer is connected to 230 V, 50 Hz supply. Turns ratio of primary to secondary winding is 10 : 1. Load resistance connected to secondary side is 46 Ω. The power consumed in it is :',
    options: ['11.5 W', '12.5 W', '10.0 W', '12.0 W'],
    key: 'A',
    solution:
      'Secondary voltage V_s = V_p × (N_s / N_p) = 230 × (1/10) = 23 V. Power consumed P = V_s² / R_L = 23² / 46 = 529 / 46 = 11.5 W.',
  },
  {
    num: 31,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Evening Shift',
    question:
      'Given below are two statements:\nStatement I : An AC circuit undergoes electrical resonance if it contains either a capacitor or an inductor.\nStatement II : An AC circuit containing a pure capacitor or a pure inductor consumes high power due to its non-zero power factor.\nIn the light of above statements, choose the correct answer from the options given below:',
    options: [
      'Both Statement I and Statement II are false',
      'Statement I is true but statement II is false',
      'Statement I is false but statement II is true',
      'Both Statement I and Statement II are true',
    ],
    key: 'A',
    solution:
      'Electrical resonance requires BOTH an inductor and a capacitor so that X_L = X_C can cancel (Statement I is false). A pure capacitor or pure inductor has phase difference π/2, giving power factor cos(π/2) = 0 and zero average power consumption (Statement II is false).',
  },
  {
    num: 32,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 12th April Morning Shift',
    question:
      'Given below are two statements:\nStatement I : When the frequency of an a.c source in a series LCR circuit increases, the current in the circuit first increases, attains a maximum value and then decreases.\nStatement II : In a series LCR circuit, the value of power factor at resonance is one.\nIn the light of given statements, choose the most appropriate answer from the options given below.',
    options: [
      'Both Statement I and Statement II are False.',
      'Statement I is incorrect but Statement II is true.',
      'Both Statement I and Statement II are true.',
      'Statement I is correct but Statement II is false.',
    ],
    key: 'C',
    solution:
      'As frequency increases from 0 toward ∞ in a series LCR circuit, impedance decreases to minimum R at resonance and then increases, so current first increases, peaks at resonance, and then decreases (Statement I true). At resonance Z = R, so power factor R/Z = 1 (Statement II true).',
  },
  {
    num: 33,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Morning Shift',
    question:
      'As per the given graph, choose the correct representation for curve A and curve B.\nWhere X_C = reactance of pure capacitive circuit connected with A.C. source\nX_L = reactance of pure inductive circuit connected with A.C. source\nR = impedance of pure resistive circuit connected with A.C. source.\nZ = Impedance of the LCR series circuit',
    options: ['A = X_L, B = R', 'A = X_L, B = Z', 'A = X_C, B = X_L', 'A = X_C, B = R'],
    key: 'C',
    solution:
      'Capacitive reactance X_C = 1/(2πfC) varies inversely with frequency f (hyperbolic decreasing curve A). Inductive reactance X_L = 2πfL is directly proportional to f (straight line through origin, curve B).',
  },
  {
    num: 34,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 10th April Morning Shift',
    question:
      'Given below are two statements:\nStatement I : Maximum power is dissipated in a circuit containing an inductor, a capacitor and a resistor connected in series with an AC source, when resonance occurs\nStatement II : Maximum power is dissipated in a circuit containing pure resistor due to zero phase difference between current and voltage.\nIn the light of the above statements, choose the correct answer from the options given below:',
    options: [
      'Statement I is false but Statement II is true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Both Statement I and Statement II are true',
    ],
    key: 'D',
    solution:
      'In a series LCR circuit, current is maximum and power factor cos φ = 1 at resonance, giving maximum power dissipation (Statement I true). In a purely resistive circuit φ = 0°, so cos φ = 1 and power dissipation is maximum V²/R (Statement II true).',
  },
  {
    num: 35,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Evening Shift',
    question:
      'A capacitor of capacitance 150.0 μF is connected to an alternating source of emf given by E = 36 sin(120πt) V. The maximum value of current in the circuit is approximately equal to :',
    options: ['(1/√2) A', '2√2 A', '√2 A', '2 A'],
    key: 'D',
    solution:
      'I₀ = E₀ ω C = 36 × 120π × 150 × 10⁻⁶ = 0.648 π ≈ 2.036 A ≈ 2 A.',
  },
  {
    num: 36,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Morning Shift',
    question:
      'Match List - I with List - II :\nList I: A. AC generator, B. Transformer, C. Resonance phenomenon to occur, D. Sharpness of resonance\nList II: I. Presence of both L and C, II. Electromagnetic Induction, III. Quality factor, IV. Mutual Induction\nChoose the correct answer from the options given below :',
    options: [
      'A-II, B-I, C-III, D-IV',
      'A-IV, B-III, C-I, D-II',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
    ],
    key: 'C',
    solution:
      'AC generator works on electromagnetic induction (A-II); Transformer works on mutual induction (B-IV); Resonance requires both L and C (C-I); Sharpness of resonance is measured by Quality factor (D-III).',
  },
  {
    num: 37,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      'An alternating voltage source V = 260 sin(628t) is connected across a pure inductor of 5 mH. Inductive reactance in the circuit is :',
    options: ['6.28 Ω', '0.318 Ω', '0.5 Ω', '3.14 Ω'],
    key: 'D',
    solution:
      'X_L = ωL = 628 × 5 × 10⁻³ = 3.14 Ω.',
  },
  {
    num: 38,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Morning Shift',
    question:
      'If R, X_L, and X_C represent resistance, inductive reactance and capacitive reactance. Then which of the following is dimensionless :',
    options: ['R / (X_L X_C)', 'R X_L X_C', 'R / √(X_L X_C)', 'R (X_L / X_C)'],
    key: 'C',
    solution:
      'R, X_L, and X_C all have dimensions of resistance (Ω). Thus √(X_L X_C) also has dimensions of Ω, making R / √(X_L X_C) dimensionless.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Evening Shift',
    question:
      'In the given circuit, rms value of current (I_rms) through the resistor R is:',
    options: ['2√2 A', '2 A', '1/2 A', '20 A'],
    key: 'B',
    solution:
      'Z = √[R² + (X_L − X_C)²] = √[100² + (200 − 100)²] = 100√2 Ω. I_rms = V_rms / Z = (200√2) / (100√2) = 2 A.',
  },
  {
    num: 40,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Morning Shift',
    question:
      'In a series LR circuit with X_L = R, power factor P₁. If a capacitor of capacitance C with X_C = X_L is added to the circuit the power factor becomes P₂. The ratio of P₁ to P₂ will be :',
    options: ['1 : √2', '1 : 3', '1 : 2', '1 : 1'],
    key: 'A',
    solution:
      'For the LR circuit with X_L = R, P₁ = R / √(R² + R²) = 1/√2. After adding C with X_C = X_L, the circuit is at resonance so Z = R and P₂ = 1. Thus P₁ : P₂ = 1 : √2.',
  },
  {
    num: 41,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Evening Shift',
    question: 'For the given figures, choose the correct options :',
    options: [
      'The rms current in circuit (b) can be larger than that in (a)',
      'The rms current in figure (a) is always equal to that in figure (b)',
      'The rms current in circuit (b) can never be larger than that in (a)',
      'At resonance, current in (b) is less than that in (a)',
    ],
    key: 'C',
    solution:
      'Circuit (a) has impedance Z_a = R = 40 Ω. Circuit (b) is a series LCR circuit with Z_b = √[R² + (X_L − X_C)²] ≥ R = Z_a. Hence I_b = V/Z_b ≤ V/R = I_a, so the rms current in (b) can never exceed that in (a).',
  },
  {
    num: 42,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Morning Shift',
    question:
      'In an LC oscillator, if values of inductance and capacitance become twice and eight times, respectively, then the resonant frequency of oscillator becomes x times its initial resonant frequency ω₀. The value of x is :',
    options: ['1/4', '1/16', '4', '16'],
    key: 'A',
    solution:
      'ω₀ = 1/√(LC). With L′ = 2L and C′ = 8C, ω′ = 1/√(16 LC) = ω₀ / 4, so x = 1/4.',
  },
  {
    num: 43,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th July Evening Shift',
    question:
      'In an A.C circuit, V & I are given by V = 250 sin(100t) volt and I = 10 sin(100t + π/3) A respectively. The power dissipated in the circuit is:',
    options: ['2500 W', '625 W', '1250 W', '625√2 W'],
    key: 'B',
    solution:
      'P_avg = (V₀ I₀ / 2) cos φ = (250 × 10 / 2) cos(π/3) = 1250 × (1/2) = 625 W.',
  },
  {
    num: 44,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th July Evening Shift',
    question:
      'A circuit element X when connected to an a.c. supply of peak voltage 100 V gives a peak current of 5 A which is in phase with the voltage. A second element Y when connected to the same a.c. supply also gives the same value of peak current which lags behind the voltage by π/2. If X and Y are connected in series to the same supply, what will be the rms value of the current in ampere?',
    options: ['10/√2', '5/√2', '5√2', '5/2'],
    key: 'D',
    solution:
      'X is a resistor of R = 100/5 = 20 Ω. Y is an inductor of X_L = 100/5 = 20 Ω. In series, Z = √(R² + X_L²) = 20√2 Ω. Peak current I₀ = 100/(20√2) = 5/√2 A. RMS current I_rms = I₀/√2 = 5/2 A.',
  },
  {
    num: 45,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th July Morning Shift',
    question:
      'An alternating emf E = 440 sin 100πt is applied to a circuit containing an inductance of (√2/π) H. If an a.c. ammeter is connected in the circuit, its reading will be :',
    options: ['4.4 A', '1.55 A', '2.2 A', '3.11 A'],
    key: 'C',
    solution:
      'X_L = ωL = 100π × (√2/π) = 100√2 Ω. E_rms = 440/√2 V. Ammeter reads I_rms = E_rms / X_L = 440 / (√2 × 100√2) = 440/200 = 2.2 A.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th July Morning Shift',
    question:
      'A coil of inductance 1 H and resistance 100 Ω is connected to a battery of 6 V. Determine approximately :\n(a) The time elapsed before the current acquires half of its steady - state value.\n(b) The energy stored in the magnetic field associated with the coil at an instant 15 ms after the circuit is switched on. (Given ln 2 = 0.693, e⁻³/² = 0.25)',
    options: [
      't = 10 ms; U = 2 mJ',
      't = 10 ms; U = 1 mJ',
      't = 7 ms; U = 1 mJ',
      't = 7 ms; U = 2 mJ',
    ],
    key: 'C',
    solution:
      'Time constant τ = L/R = 1/100 = 10 ms. (a) I = I₀(1 − e⁻ᵗ/τ) = I₀/2 ⇒ t = τ ln 2 = 10 × 0.693 ≈ 7 ms. (b) At t = 15 ms, t/τ = 1.5, so I = (6/100)(1 − e⁻¹·⁵) = 0.06(1 − 0.25) = 0.045 A. U = (1/2) L I² = 0.5 × 1 × (0.045)² ≈ 1.01 mJ ≈ 1 mJ.',
  },
  {
    num: 47,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Evening Shift',
    question:
      'A transformer operating at primary voltage 8 kV and secondary voltage 160 V serves a load of 80 kW. Assuming the transformer to be ideal with purely resistive load and working on unity power factor, the loads in the primary and secondary circuit would be',
    options: [
      '800 Ω and 1.06 Ω',
      '10 Ω and 500 Ω',
      '800 Ω and 0.32 Ω',
      '1.06 Ω and 500 Ω',
    ],
    key: 'C',
    solution:
      'For an ideal transformer, P_p = P_s = 80 kW. Primary effective resistance R_p = V_p² / P = (8000)² / 80000 = 800 Ω. Secondary load resistance R_s = V_s² / P = 160² / 80000 = 0.32 Ω.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Morning Shift',
    question:
      'The equation of current in a purely inductive circuit is 5 sin(49 πt − 30°). If the inductance is 30 mH then the equation for the voltage across the inductor, will be : {Let π = 22/7}',
    options: [
      '1.47 sin(49πt − 30°)',
      '1.47 sin(49πt + 60°)',
      '23.1 sin(49πt − 30°)',
      '23.1 sin(49πt + 60°)',
    ],
    key: 'D',
    solution:
      'V₀ = I₀ ω L = 5 × (49 × 22/7) × 30 × 10⁻³ = 5 × 154 × 0.03 = 23.1 V. In a pure inductor, voltage leads current by 90°, so phase is (49πt − 30° + 90°) = (49πt + 60°).',
  },
  {
    num: 49,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Evening Shift',
    question:
      'A series LCR circuit has L = 0.01 H, R = 10 Ω and C = 1 μF and it is connected to ac voltage of amplitude (V_m) 50 V. At frequency 60% lower than resonant frequency, the amplitude of current will be approximately :',
    options: ['466 mA', '312 mA', '238 mA', '196 mA'],
    key: 'C',
    solution:
      'Resonant ω₀ = 1/√(LC) = 1/√(0.01 × 10⁻⁶) = 10⁴ rad/s. At 60% lower frequency, ω = 0.4 ω₀ = 4000 rad/s. X_L = 4000 × 0.01 = 40 Ω, X_C = 1/(4000 × 10⁻⁶) = 250 Ω. Z = √[10² + (250 − 40)²] = √(100 + 44100) ≈ 210.24 Ω. I_m = 50 / 210.24 ≈ 0.2378 A ≈ 238 mA.',
  },
  {
    num: 50,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Morning Shift',
    question:
      'A direct current of 4 A and an alternating current of peak value 4 A flow through resistance of 3 Ω and 2 Ω respectively. The ratio of heat produced in the two resistances in same interval of time will be :',
    options: ['3 : 2', '3 : 1', '3 : 4', '4 : 3'],
    key: 'B',
    solution:
      'H₁ = I_dc² R₁ t = 4² × 3 t = 48t. For AC, I_rms = 4/√2, so H₂ = I_rms² R₂ t = (16/2) × 2 t = 16t. Ratio H₁ : H₂ = 48 : 16 = 3 : 1.',
  },
  {
    num: 51,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Morning Shift',
    question:
      'In a series LR circuit X_L = R and power factor of the circuit is P₁. When capacitor with capacitance C such that X_L = X_C is put in series, the power factor becomes P₂. The ratio P₁/P₂ is:',
    options: ['1/2', '1/√2', '√3/√2', '2 : 1'],
    key: 'B',
    solution:
      'Initially Z = √(R² + X_L²) = R√2 ⇒ P₁ = R/Z = 1/√2. After adding C with X_C = X_L, Z = R ⇒ P₂ = 1. Thus P₁/P₂ = 1/√2.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Evening Shift',
    question:
      'When you walk through a metal detector carrying a metal object in your pocket, it raises an alarm. This phenomenon works on :',
    options: [
      'Electromagnetic induction',
      'Resonance in ac circuits',
      'Mutual induction in ac circuits',
      'Interference of electromagnetic waves',
    ],
    key: 'B',
    solution:
      'Walk-through metal detectors operate on resonance in AC circuits: the presence of metal changes the inductance of the coil, shifting the resonant frequency and altering the circuit current to trigger the alarm.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Morning Shift',
    question: 'To increase the resonant frequency in series LCR circuit,',
    options: [
      'source frequency should be increased.',
      'another resistance should be added in series with the first resistance.',
      'another capacitor should be added in series with the first capacitor.',
      'the source frequency should be decreased.',
    ],
    key: 'C',
    solution:
      'Resonant frequency f₀ = 1/(2π√(LC)). Adding another capacitor in series reduces the effective capacitance C_eq, thereby increasing f₀.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th July Morning Shift',
    question:
      'The rms value of conduction current in a parallel plate capacitor is 6.9 μA. The capacity of this capacitor, if it is connected to 230 V ac supply with an angular frequency of 600 rad/s, will be :',
    options: ['5 pF', '50 pF', '100 pF', '200 pF'],
    key: 'B',
    solution:
      'I_rms = V_rms ω C ⇒ C = I_rms / (V_rms ω) = (6.9 × 10⁻⁶) / (230 × 600) = 5 × 10⁻¹¹ F = 50 pF.',
  },
  {
    num: 55,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th June Morning Shift',
    question:
      'For a series LCR circuit, I vs ω curve is shown :\n(a) To the left of ω_r, the circuit is mainly capacitive.\n(b) To the left of ω_r, the circuit is mainly inductive.\n(c) At ω_r, impedance of the circuit is equal to the resistance of the circuit.\n(d) At ω_r, impedance of the circuit is 0.\nChoose the most appropriate answer from the options given below :',
    options: ['(a) and (d) only.', '(b) and (d) only.', '(a) and (c) only.', '(b) and (c) only.'],
    key: 'C',
    solution:
      'For ω < ω_r (left of ω_r), X_C > X_L so the circuit is predominantly capacitive (statement a is correct). At ω = ω_r, X_L = X_C so Z = R (statement c is correct).',
  },
  {
    num: 56,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Evening Shift',
    question:
      'If L, C and R are the self inductance, capacitance and resistance respectively, which of the following does not have the dimension of time?',
    options: ['RC', 'L/R', '√(LC)', 'L/C'],
    key: 'D',
    solution:
      'RC, L/R, and √(LC) all have dimensions of time [T]. However, [L/C] = [V·T/I] / [I·T/V] = [V/I]² = [R²], which has dimensions of resistance squared, not time.',
  },
  {
    num: 57,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Morning Shift',
    question:
      'The current flowing through an ac circuit is given by I = 5 sin(120πt) A. How long will the current take to reach the peak value starting from zero?',
    options: ['1/60 s', '60 s', '1/120 s', '1/240 s'],
    key: 'D',
    solution:
      '120πt = π/2 ⇒ t = 1/240 s.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    question:
      'A sinusoidal voltage V(t) = 210 sin 3000 t volt is applied to a series LCR circuit in which L = 10 mH, C = 25 μF and R = 100 Ω. The phase difference (Φ) between the applied voltage and resultant current will be :',
    options: ['tan⁻¹(0.17)', 'tan⁻¹(9.46)', 'tan⁻¹(0.30)', 'tan⁻¹(13.33)'],
    key: 'A',
    solution:
      'ω = 3000 rad/s. X_L = 3000 × 10 × 10⁻³ = 30 Ω. X_C = 1/(3000 × 25 × 10⁻⁶) = 40/3 ≈ 13.33 Ω. tan Φ = (X_L − X_C)/R = (30 − 13.33)/100 = 16.67/100 ≈ 0.17 ⇒ Φ = tan⁻¹(0.17).',
  },
  {
    num: 59,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    question:
      'Match List-I with List-II.\nList-I: (A) AC generator, (B) Galvanometer, (C) Transformer, (D) Metal detector\nList-II: (I) Detects the presence of current in the circuit, (II) Converts mechanical energy into electrical energy, (III) Works on the principle of resonance in AC circuit, (IV) Changes an alternating voltage for smaller or greater value\nChoose the correct answer from the options given below :',
    options: [
      '(A) - (II), (B) - (I), (C) - (IV), (D) - (III)',
      '(A) - (II), (B) - (I), (C) - (III), (D) - (IV)',
      '(A) - (III), (B) - (IV), (C) - (II), (D) - (I)',
      '(A) - (III), (B) - (I), (C) - (II), (D) - (IV)',
    ],
    key: 'A',
    solution:
      'AC generator converts mechanical to electrical energy (A-II); Galvanometer detects current (B-I); Transformer steps AC voltage up or down (C-IV); Metal detector uses AC resonance (D-III).',
  },
  {
    num: 60,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Morning Shift',
    question: 'If wattless current flows in the AC circuit, then the circuit is :',
    options: [
      'Purely Resistive circuit',
      'Purely Inductive circuit',
      'LCR series circuit',
      'RC series circuit only',
    ],
    key: 'B',
    solution:
      'Wattless current (zero average power, cos φ = 0 ⇒ φ = ±π/2) flows in a purely inductive or purely capacitive circuit (with R = 0).',
  },
  {
    num: 61,
    type: 'mcq',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Evening Shift',
    question:
      'Given below are two statements :\nStatement I : The reactance of an ac circuit is zero. It is possible that the circuit contains a capacitor and an inductor.\nStatement II : In ac circuit, the average power delivered by the source never becomes zero.\nIn the light of the above statements, choose the correct answer from the options given below.',
    options: [
      'Both Statement I and Statement II are true.',
      'Both Statement I and Statement II are false.',
      'Statement I is true but Statement II is false.',
      'Statement I is false but Statement II is true.',
    ],
    key: 'C',
    solution:
      'Net reactance X = X_L − X_C can be zero at resonance even when both L and C are present (Statement I true). For a purely inductive or capacitive AC circuit, φ = π/2 so average power P = V_rms I_rms cos(π/2) = 0 (Statement II false).',
  },
  {
    num: 62,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Morning Shift',
    question:
      'A resistance of 40 Ω is connected to a source of alternating current rated 220 V, 50 Hz. Find the time taken by the current to change from its maximum value to the rms value :',
    options: ['2.5 ms', '1.25 ms', '2.5 s', '0.25 s'],
    key: 'A',
    solution:
      'Let i = i₀ cos(ωt). At t = 0, i = i₀ (max). For i = i₀/√2, ωt = π/4 ⇒ 2πft = π/4 ⇒ t = 1/(8f) = 1/(8 × 50) = 1/400 s = 2.5 ms.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 1st September Evening Shift',
    question:
      'For the given circuit the current i through the battery when the key is closed and the steady state has been reached is __________.',
    options: ['6 A', '25 A', '10 A', '0 A'],
    key: 'C',
    solution:
      'In steady state, inductors act as zero-resistance short circuits. The three 3 Ω branches are in parallel, giving 3/3 = 1 Ω, in series with 2 Ω ⇒ R_eq = 3 Ω. Thus i = 30 / 3 = 10 A.',
  },
  {
    num: 64,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    question:
      'In an ac circuit, an inductor, a capacitor and a resistor are connected in series with X_L = R = X_C. Impedance of this circuit is :',
    options: ['2R²', 'Zero', 'R', 'R√2'],
    key: 'C',
    solution:
      'Z = √[R² + (X_L − X_C)²] = √[R² + 0] = R.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Evening Shift',
    question:
      'In the given circuit the AC source has ω = 100 rad s⁻¹. Considering the inductor and capacitor to be ideal, what will be the current I flowing through the circuit?',
    options: ['5.9 A', '3.16 A', '0.94 A', '6 A'],
    key: 'B',
    solution:
      'Branch 1 (RC): X_C = 1/(100 × 100 × 10⁻⁶) = 100 Ω, R₁ = 100 Ω ⇒ Z₁ = 100 − j100 Ω, I₁ = 200 / (100 − j100) = 1 + j1 A. Branch 2 (RL): X_L = 100 × 0.50 = 50 Ω, R₂ = 50 Ω ⇒ Z₂ = 50 + j50 Ω, I₂ = 200 / (50 + j50) = 2 − j2 A. Total current I = I₁ + I₂ = 3 − j1 A, whose magnitude is √(3² + 1²) = √10 ≈ 3.16 A.',
  },
  {
    num: 66,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    question:
      'A series LCR circuit driven by 300 V at a frequency of 50 Hz contains a resistance R = 3 kΩ, an inductor of inductive reactance X_L = 250 π Ω and an unknown capacitor. The value of capacitance to maximize the average power should be : (Take π² = 10)',
    options: ['4 μF', '25 μF', '400 μF', '40 μF'],
    key: 'A',
    solution:
      'Average power is maximum at resonance, X_C = X_L ⇒ 1/(2πfC) = 250π ⇒ C = 1 / (2π × 50 × 250π) = 1 / (25000 π²) = 1 / 250000 = 4 × 10⁻⁶ F = 4 μF.',
  },
  {
    num: 67,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th July Evening Shift',
    question:
      'A 100 Ω resistance, a 0.1 μF capacitor and an inductor are connected in series across a 250 V supply at variable frequency. Calculate the value of inductance of inductor at which resonance will occur. Given that the resonant frequency is 60 Hz.',
    options: ['0.70 H', '70.3 mH', '7.03 × 10⁻⁵ H', '70.3 H'],
    key: 'D',
    solution:
      'At resonance, L = 1 / (4π² f² C) = 1 / (4π² × 60² × 0.1 × 10⁻⁶) = 1 / (1.421 × 10⁻²) ≈ 70.36 H ≈ 70.3 H.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th July Morning Shift',
    question:
      'A 0.07 H inductor and a 12 Ω resistor are connected in series to a 220 V, 50 Hz ac source. The approximate current in the circuit and the phase angle between current and source voltage are respectively. [Take π as 22/7]',
    options: [
      '8.8 A and tan⁻¹(11/6)',
      '88 A and tan⁻¹(11/6)',
      '0.88 A and tan⁻¹(11/6)',
      '8.8 A and tan⁻¹(6/11)',
    ],
    key: 'A',
    solution:
      'X_L = 2 × (22/7) × 50 × 0.07 = 22 Ω. Z = √(12² + 22²) = √(144 + 484) = √628 ≈ 25.06 Ω. I = 220 / 25.06 ≈ 8.8 A. Phase angle tan φ = X_L / R = 22/12 = 11/6 ⇒ φ = tan⁻¹(11/6).',
  },
  {
    num: 69,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th July Evening Shift',
    question:
      'A 10 Ω resistance is connected across 220 V – 50 Hz AC supply. The time taken by the current to change from its maximum value to the rms value is :',
    options: ['2.5 ms', '1.5 ms', '3.0 ms', '4.5 ms'],
    key: 'A',
    solution:
      'Between peak and rms value, phase changes by π/4. Δt = (π/4) / (2πf) = 1/(8f) = 1/(8 × 50) = 2.5 ms.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 22nd July Evening Shift',
    question:
      'In a circuit consisting of a capacitance and a generator with alternating emf E_g = E_g0 sin ωt, V_C and I_C are the voltage and current. Correct phasor diagram for such circuit is',
    options: [
      'Phasor (A): V_C at ωt, I_C lagging V_C by 90°',
      'Phasor (B): I_C and V_C in phase at ωt',
      'Phasor (C): V_C at ωt, I_C leading V_C by 90°',
      'Phasor (D): V_C at ωt, I_C opposite to V_C (180°)',
    ],
    key: 'C',
    solution:
      'In a purely capacitive circuit, current I_C = I₀ sin(ωt + π/2) leads voltage V_C = V₀ sin ωt by 90° counter-clockwise, which matches phasor diagram (C).',
  },
];
