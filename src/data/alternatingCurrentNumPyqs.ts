import { RawACQuestion } from './alternatingCurrentMcqPyqsPart1';

export const RAW_AC_NUM_PYQS: RawACQuestion[] = [
  {
    num: 139,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 5th April Evening Shift',
    question:
      'A series LCR circuit with R = 20 Ω, L = 1.6 H and C = 40 μF is connected to a variable frequency a.c. source. The inductive reactance at resonant frequency is ____ Ω.',
    key: '200',
    solution:
      'Resonant angular frequency ω₀ = 1/√(LC) = 1/√(1.6 × 40 × 10⁻⁶) = 1/√(64 × 10⁻⁶) = 125 rad/s. Inductive reactance X_L = ω₀L = 125 × 1.6 = 200 Ω.',
  },
  {
    num: 140,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 4th April Morning Shift',
    question:
      'An inductor of 10 mH, capacitor of 0.1 μF and a resistor of 100 Ω are connected in series across an a.c power supply 220 V, 70 Hz. The power factor of the given circuit is 0.5. The difference in the inductive reactance and capacitance reactance is √3 α Ω. The value of α is ____.',
    key: '100',
    solution:
      'Power factor cos φ = R/Z = 0.5 ⇒ Z = 2R = 200 Ω. Since Z² = R² + (X_L − X_C)², |X_L − X_C| = √(200² − 100²) = 100√3 Ω. Comparing with √3 α Ω gives α = 100.',
  },
  {
    num: 141,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 28th January Evening Shift',
    question:
      'An inductor stores 16 J of magnetic field energy and dissipates 32 W of thermal energy due to its resistance when an a.c. current of 2 A (rms) and frequency 50 Hz flows through it. The ratio of inductive reactance to its resistance is ______. (π = 3.14)',
    key: '314',
    solution:
      'Average magnetic energy U = (1/2) L I_rms² = 16 J ⇒ (1/2) L (2)² = 16 ⇒ L = 8 H. Power P = I_rms² R = 32 W ⇒ 4 R = 32 ⇒ R = 8 Ω. At 50 Hz, X_L = 2πfL = 2 × 3.14 × 50 × 8 = 2512 Ω. Ratio X_L / R = 2512 / 8 = 314.',
  },
  {
    num: 142,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    question:
      'Using a variable frequency a.c. voltage source the maximum current measured in the given LCR circuit is 50 mA for V = 5 sin(100t). The values of L and R are shown in the figure. The capacitance of the capacitor (C) used is ____ μF.',
    key: '50',
    solution:
      'Since V₀/R = 5/100 = 50 mA equals the measured maximum current, the circuit is at resonance at ω = 100 rad/s. Thus C = 1/(ω² L) = 1/(100² × 2) = 50 × 10⁻⁶ F = 50 μF.',
  },
  {
    num: 143,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Evening Shift',
    question:
      'An inductor of reactance 100 Ω, a capacitor of reactance 50 Ω, and a resistor of resistance 50 Ω are connected in series with an AC source of 10 V, 50 Hz. Average power dissipated by the circuit is ___________ W.',
    key: '1',
    solution:
      'Z = √[50² + (100 − 50)²] = 50√2 Ω. Average power P = V_rms² R / Z² = (10² × 50) / (50√2)² = 5000 / 5000 = 1 W.',
  },
  {
    num: 144,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 7th April Morning Shift',
    question:
      "For ac circuit shown in figure, R = 100 kΩ and C = 100 pF and the phase difference between V_in and (V_B − V_A) is 90°. The input signal frequency is 10ˣ rad/sec, where 'x' is __________.",
    key: '5',
    solution:
      'V_A = V_in (−j X_C)/(R − j X_C) and V_B = V_in R/(R − j X_C), so (V_B − V_A)/V_in = (R + j X_C)/(R − j X_C). Its phase angle is 2 tan⁻¹(X_C/R) = 90° ⇒ X_C = R ⇒ ω = 1/(RC) = 1/(10⁵ × 100 × 10⁻¹²) = 10⁵ rad/s, giving x = 5.',
  },
  {
    num: 145,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Evening Shift',
    question:
      'An inductor of self inductance 1 H is connected in series with a resistor of 100π ohm and an ac supply of 100π volt, 50 Hz. Maximum current flowing in the circuit is _________ A.',
    key: '1',
    solution:
      'X_L = 2πfL = 100π Ω. Impedance Z = √[(100π)² + (100π)²] = 100√2 π Ω. RMS current I_rms = V_rms/Z = 100π / (100√2 π) = 1/√2 A. Peak current I_max = √2 I_rms = 1 A.',
  },
  {
    num: 146,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Evening Shift',
    question:
      'In a series LCR circuit, a resistor of 300 Ω, a capacitor of 25 nF and an inductor of 100 mH are used. For maximum current in the circuit, the angular frequency of the ac source is _________ × 10⁴ radians s⁻¹',
    key: '2',
    solution:
      'Maximum current occurs at resonance: ω₀ = 1/√(LC) = 1/√(0.1 × 25 × 10⁻⁹) = 1/√(2.5 × 10⁻⁹) = 2 × 10⁴ rad/s.',
  },
  {
    num: 147,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 9th April Evening Shift',
    question:
      'A capacitor of reactance 4√3 Ω and a resistor of resistance 4 Ω are connected in series with an ac source of peak value 8√2 V. The power dissipation in the circuit is __________ W.',
    key: '4',
    solution:
      'V_rms = 8 V. Z = √[4² + (4√3)²] = √(16 + 48) = 8 Ω. I_rms = 8/8 = 1 A. Power dissipated P = I_rms² R = 1² × 4 = 4 W.',
  },
  {
    num: 148,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 9th April Morning Shift',
    question:
      'When a coil is connected across a 20 V dc supply, it draws a current of 5 A. When it is connected across 20 V, 50 Hz ac supply, it draws a current of 4 A. The self inductance of the coil is __________ mH. (Take π = 3)',
    key: '10',
    solution:
      'From DC: R = 20/5 = 4 Ω. From AC: Z = 20/4 = 5 Ω ⇒ X_L = √(5² − 4²) = 3 Ω. Thus L = X_L/(2πf) = 3 / (2 × 3 × 50) = 0.01 H = 10 mH.',
  },
  {
    num: 149,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 8th April Evening Shift',
    question:
      'An alternating emf E = 110√2 sin 100t volt is applied to a capacitor of 2 μF, the rms value of current in the circuit is ________ mA.',
    key: '22',
    solution:
      'E_rms = 110 V and ω = 100 rad/s. I_rms = E_rms ω C = 110 × 100 × 2 × 10⁻⁶ = 0.022 A = 22 mA.',
  },
  {
    num: 150,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Evening Shift',
    question:
      'For a given series LCR circuit it is found that maximum current is drawn when value of variable capacitance is 2.5 nF. If resistance of 200 Ω and 100 mH inductor is being used in the given circuit. The frequency of ac source is _________ × 10³ Hz (given π² = 10)',
    key: '10',
    solution:
      'At resonance, f₀ = 1/(2π√(LC)) = 1/√(4π² × 0.1 × 2.5 × 10⁻⁹) = 1/√(40 × 0.25 × 10⁻⁹) = 1/√(10⁻⁸) = 10⁴ Hz = 10 × 10³ Hz.',
  },
  {
    num: 151,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 6th April Morning Shift',
    question:
      'When a dc voltage of 100 V is applied to an inductor, a dc current of 5 A flows through it. When an ac voltage of 200 V peak value is connected to inductor, its inductive reactance is found to be 20√3 Ω. The power dissipated in the circuit is _________ W.',
    key: '250',
    solution:
      'DC resistance R = 100/5 = 20 Ω. For AC, V_rms = 200/√2 = 100√2 V, Z = √[20² + (20√3)²] = 40 Ω. Power P = V_rms² R / Z² = (20000 × 20) / 1600 = 250 W.',
  },
  {
    num: 152,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 5th April Morning Shift',
    question:
      'An ac source is connected in given series LCR circuit. The rms potential difference across the capacitor of 20 μF is __________ V.',
    key: '50',
    solution:
      'ω = 100 rad/s, V_rms = 50 V. X_L = 100 × 1 = 100 Ω, X_C = 1/(100 × 20 × 10⁻⁶) = 500 Ω, R = 300 Ω. Z = √[300² + (500 − 100)²] = 500 Ω. I_rms = 50/500 = 0.1 A, so V_C = I_rms X_C = 0.1 × 500 = 50 V.',
  },
  {
    num: 153,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 4th April Morning Shift',
    question:
      'An alternating current at any instant is given by i = [6 + √56 sin(100πt + π/3)] A. The rms value of the current is ______ A.',
    key: '8',
    solution:
      'i_rms = √[6² + (√56)²/2] = √(36 + 28) = √64 = 8 A.',
  },
  {
    num: 154,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 30th January Evening Shift',
    question:
      'A power transmission line feeds input power at 2.3 kV to a step down transformer with its primary winding having 3000 turns. The output power is delivered at 230 V by the transformer. The current in the primary of the transformer is 5 A and its efficiency is 90%. The winding of transformer is made of copper. The output current of transformer is _________ A.',
    key: '45',
    solution:
      'η = (V_s I_s)/(V_p I_p) ⇒ 0.90 = (230 × I_s)/(2300 × 5) ⇒ I_s = 45 A.',
  },
  {
    num: 155,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2024,
    shift: 'JEE Main 2024 (Online) 27th January Evening Shift',
    question:
      'A series LCR circuit with L = (100/π) mH, C = (10⁻³/π) F and R = 10 Ω, is connected across an ac source of 220 V, 50 Hz supply. The power factor of the circuit would be ________.',
    key: '1',
    solution:
      'ω = 2π(50) = 100π rad/s. X_L = ωL = 100π × (0.1/π) = 10 Ω; X_C = 1/(ωC) = 1/(100π × 10⁻³/π) = 10 Ω. Since X_L = X_C, the circuit is at resonance so power factor cos φ = 1.',
  },
  {
    num: 156,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 13th April Morning Shift',
    question:
      'In the given figure, an inductor and a resistor are connected in series with a battery of emf E volt. (Eᵃ)/(2b) J/s represents the maximum rate at which the energy is stored in the magnetic field (inductor). The numerical value of b/a will be __________.',
    key: '25',
    solution:
      'Rate of energy storage P_L = d/dt((1/2)LI²) = L I (dI/dt) = I(E − IR). Maximizing with respect to I gives dP_L/dI = E − 2IR = 0 ⇒ I = E/(2R). Thus P_L,max = E²/(4R) = E²/(4 × 25) = E²/100 = E²/(2 × 50). Comparing with Eᵃ/(2b) gives a = 2, b = 50 ⇒ b/a = 25.',
  },
  {
    num: 157,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 11th April Evening Shift',
    question:
      'A coil has an inductance of 2 H and resistance of 4 Ω. A 10 V is applied across the coil. The energy stored in the magnetic field after the current has built up to its equilibrium value will be ___________ × 10⁻² J.',
    key: '625',
    solution:
      'Equilibrium current I = 10/4 = 2.5 A. Stored magnetic energy U = (1/2) L I² = 0.5 × 2 × (2.5)² = 6.25 J = 625 × 10⁻² J.',
  },
  {
    num: 158,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Morning Shift',
    question:
      'An oscillating LC circuit consists of a 75 mH inductor and a 1.2 μF capacitor. If the maximum charge to the capacitor is 2.7 μC. The maximum current in the circuit will be ___________ mA',
    key: '9',
    solution:
      'ω = 1/√(LC) = 1/√(75 × 10⁻³ × 1.2 × 10⁻⁶) = 1/√(9 × 10⁻⁸) = 1/(3 × 10⁻⁴) rad/s. I_max = ω Q_max = (2.7 × 10⁻⁶) / (3 × 10⁻⁴) = 9 × 10⁻³ A = 9 mA.',
  },
  {
    num: 159,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 6th April Morning Shift',
    question:
      'An ideal transformer with purely resistive load operates at 12 kV on the primary side. It supplies electrical energy to a number of nearby houses at 120 V. The average rate of energy consumption in the houses served by the transformer is 60 kW. The value of resistive load (R_s) required in the secondary circuit will be ___________ mΩ.',
    key: '240',
    solution:
      'P = V_s² / R_s ⇒ R_s = 120² / 60000 = 14400 / 60000 = 0.24 Ω = 240 mΩ.',
  },
  {
    num: 160,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Evening Shift',
    question:
      'A square shaped coil of area 70 cm² having 600 turns rotates in a magnetic field of 0.4 wb m⁻², about an axis which is parallel to one of the sides of the coil and perpendicular to the direction of field. If the coil completes 500 revolutions in a minute, the instantaneous emf when the plane of the coil is inclined at 60° with the field, will be ____________ V. (Take π = 22/7)',
    key: '44',
    solution:
      'When the plane makes 60° with B, the normal makes θ = 30° with B. ω = 2π(500/60) = (50π/3) rad/s. Instantaneous emf e = N B A ω sin 30° = 600 × 0.4 × 70 × 10⁻⁴ × (50/3)(22/7) × (1/2) = 44 V.',
  },
  {
    num: 161,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 1st February Morning Shift',
    question:
      'A series LCR circuit is connected to an ac source of 220 V, 50 Hz. The circuit contain a resistance R = 100 Ω and an inductor of inductive reactance X_L = 79.6 Ω. The capacitance of the capacitor needed to maximize the average rate at which energy is supplied will be _________ μF.',
    key: '40',
    solution:
      'Maximum average power occurs at resonance (X_C = X_L = 79.6 Ω). C = 1/(2π f X_C) = 1/(100π × 79.6) ≈ 1/25000 = 40 × 10⁻⁶ F = 40 μF.',
  },
  {
    num: 162,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Evening Shift',
    question:
      'A series LCR circuit consists of R = 80 Ω, X_L = 100 Ω, and X_C = 40 Ω. The input voltage is 2500 cos(100πt) V. The amplitude of current, in the circuit, is _________ A.',
    key: '25',
    solution:
      'Z = √[80² + (100 − 40)²] = 100 Ω. Amplitude of current I₀ = V₀ / Z = 2500 / 100 = 25 A.',
  },
  {
    num: 163,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Morning Shift',
    question:
      'An inductor of 0.5 mH, a capacitor of 20 μF and resistance of 20 Ω are connected in series with a 220 V ac source. If the current is in phase with the emf, the amplitude of current of the circuit is √x A. The value of x is ___________',
    key: '242',
    solution:
      'Since current is in phase with emf, Z = R = 20 Ω. I_rms = 220/20 = 11 A, so amplitude I₀ = 11√2 = √242 A ⇒ x = 242.',
  },
  {
    num: 164,
    type: 'numerical',
    topic: 'Faraday’s, Lenz’s Laws & Eddy Currents',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Evening Shift',
    question:
      'In an ac generator, a rectangular coil of 100 turns each having area 14 × 10⁻² m² is rotated at 360 rev/min about an axis perpendicular to a uniform magnetic field of magnitude 3.0 T. The maximum value of the emf produced will be ________ V. (Take π = 22/7)',
    key: '1584',
    solution:
      'ω = 2π(360/60) = 12π rad/s. E₀ = N B A ω = 100 × 3.0 × 14 × 10⁻² × 12 × (22/7) = 1584 V.',
  },
  {
    num: 165,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 29th January Evening Shift',
    question:
      'An inductor of inductance 2 μH is connected in series with a resistance, a variable capacitor and an AC source of frequency 7 kHz. The value of capacitance for which maximum current is drawn into the circuit (1/x) F, where the value of x is ___________. (Take π = 22/7)',
    key: '3872',
    solution:
      'At resonance, C = 1/(4π² f² L) = 1 / [4 × (22/7)² × (7 × 10³)² × 2 × 10⁻⁶] = 1 / (4 × 484 × 2) = 1/3872 F, so x = 3872.',
  },
  {
    num: 166,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Evening Shift',
    question:
      'A series LCR circuit is connected to an AC source of 220 V, 50 Hz. The circuit contains a resistance R = 80 Ω, an inductor of inductive reactance X_L = 70 Ω, and a capacitor of capacitive reactance X_C = 130 Ω. The power factor of circuit is x/10. The value of x is :',
    key: '8',
    solution:
      'Z = √[80² + (70 − 130)²] = 100 Ω. Power factor cos φ = R/Z = 80/100 = 8/10 ⇒ x = 8.',
  },
  {
    num: 167,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 25th January Morning Shift',
    question:
      'An LCR series circuit of capacitance 62.5 nF and resistance of 50 Ω, is connected to an A.C. source of frequency 2.0 kHz. For maximum value of amplitude of current in circuit, the value of inductance is __________ mH. (Take π² = 10)',
    key: '100',
    solution:
      'L = 1/(4π² f² C) = 1 / (4 × 10 × 4 × 10⁶ × 62.5 × 10⁻⁹) = 1 / 10 = 0.1 H = 100 mH.',
  },
  {
    num: 168,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Evening Shift',
    question:
      'Three identical resistors with resistance R = 12 Ω and two identical inductors with self inductance L = 5 mH are connected to an ideal battery with emf of 12 V as shown in figure. The current through the battery long after the switch has been closed will be _____________ A.',
    key: '3',
    solution:
      'Long after the switch is closed (steady state), both inductors act as zero-resistance short circuits. This places all three 12 Ω resistors effectively in parallel across the 12 V battery: R_eq = 12/3 = 4 Ω, so I = 12/4 = 3 A.',
  },
  {
    num: 169,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th July Evening Shift',
    question:
      'A sinusoidal voltage V(t) = 200 sin 2000t volt is applied to a series LCR circuit in which L = 10 mH, C = 25 μF and R = 100 Ω. The impedance of the circuit is _______ Ω',
    key: '100',
    solution:
      'ω = 2000 rad/s. X_L = 2000 × 0.01 = 20 Ω, X_C = 1/(2000 × 25 × 10⁻⁶) = 20 Ω. Since X_L = X_C, Z = R = 100 Ω.',
  },
  {
    num: 170,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th July Evening Shift',
    question:
      'A capacitor of capacitance 500 μF is charged completely using a dc supply of 100 V. It is now connected to an inductor of inductance 50 mH to form an LC circuit. The maximum current in LC circuit will be _______ A.',
    key: '10',
    solution:
      'I_max = V √(C/L) = 100 √(500 × 10⁻⁶ / 50 × 10⁻³) = 100 × 0.1 = 10 A.',
  },
  {
    num: 171,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th July Morning Shift',
    question:
      'The frequencies at which the current amplitude in an LCR series circuit becomes (1/√2) times its maximum value, are 212 rad s⁻¹ and 232 rad s⁻¹. The value of resistance in the circuit is R = 5 Ω. The self inductance in the circuit is __________ mH.',
    key: '250',
    solution:
      'Bandwidth Δω = ω₂ − ω₁ = 232 − 212 = 20 rad/s = R/L. Thus L = R / Δω = 5/20 = 0.25 H = 250 mH.',
  },
  {
    num: 172,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th July Morning Shift',
    question:
      'To light, a 50 W, 100 V lamp is connected, in series with a capacitor of capacitance (50/(π√x)) μF, with 200 V, 50 Hz AC source. The value of x will be ___________.',
    key: '3',
    solution:
      'Rated current of lamp I = P/V = 50/100 = 0.5 A; resistance R = V/I = 200 Ω. For normal operation with 200 V source, required Z = 200/0.5 = 400 Ω ⇒ X_C = √(400² − 200²) = 200√3 Ω. Hence C = 1/(100π × 200√3) = 50/(π√3) μF ⇒ x = 3.',
  },
  {
    num: 173,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th July Morning Shift',
    question:
      'The effective current I in the given circuit at very high frequencies will be ___________ A.',
    key: '44',
    solution:
      'At very high frequency (ω → ∞), inductors behave as open circuits (X_L → ∞) and capacitors behave as short circuits (X_C → 0). The top branch is open-circuited due to 20 mH and 50 mH inductors, and the vertical 0.5 μF shorts the right side after the 1 Ω and 4 Ω resistors, leaving R_eq = 1 + 4 = 5 Ω across 220 V ⇒ I = 220/5 = 44 A.',
  },
  {
    num: 174,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th June Morning Shift',
    question:
      'A series LCR circuit with R = (250/11) Ω and X_L = (70/11) Ω is connected across a 220 V, 50 Hz supply. The value of capacitance needed to maximize the average power of the circuit will be _________ μF. (Take : π = 22/7)',
    key: '500',
    solution:
      'Average power is maximum at resonance: X_C = X_L = 70/11 Ω. C = 1/(2π f X_C) = 1 / [100 × (22/7) × (70/11)] = 1/2000 F = 500 μF.',
  },
  {
    num: 175,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th June Evening Shift',
    question:
      'An inductor of 0.5 mH, a capacitor of 200 μF and a resistor of 2 Ω are connected in series with a 220 V ac source. If the current is in phase with the emf, the frequency of ac source will be ____________ × 10² Hz.',
    key: '5',
    solution:
      'Current in phase implies resonance: f₀ = 1/(2π√(LC)) = 1 / [2π√(0.5 × 10⁻³ × 200 × 10⁻⁶)] = 1/(2π√(10⁻⁷)) ≈ 503.3 Hz ≈ 5 × 10² Hz.',
  },
  {
    num: 176,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Evening Shift',
    question:
      'In the given circuit, the magnitude of V_L and V_C are twice that of V_R. Given that f = 50 Hz, the inductance of the coil is (1/(Kπ)) mH. The value of K is ____________.',
    key: '0.01 or 0',
    solution:
      'Given V_L = 2 V_R ⇒ X_L = 2R = 2 × 5 = 10 Ω. Thus L = X_L/(2πf) = 10/(100π) H = 100/π mH = 1/(0.01 π) mH, giving K = 0.01 (official key accepted 0.01 or 0).',
  },
  {
    num: 177,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Morning Shift',
    question:
      'An AC source is connected to an inductance of 100 mH, a capacitance of 100 μF and a resistance of 120 Ω as shown in figure. The time in which the resistance having a thermal capacity 2 J/°C will get heated by 16°C is _____________ s.',
    key: '15',
    solution:
      'ω = 100 rad/s, V_rms = 20 V. X_L = 100 × 0.1 = 10 Ω, X_C = 1/(100 × 10⁻⁴) = 100 Ω. Z = √[120² + (100 − 10)²] = 150 Ω. I_rms = 20/150 = 2/15 A. Power P = I_rms² R = (4/225) × 120 = 32/15 W. Time t = (C_th ΔT)/P = (2 × 16)/(32/15) = 15 s.',
  },
  {
    num: 178,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 28th June Morning Shift',
    question:
      'A telegraph line of length 100 km has a capacity of 0.01 μF/km and it carries an alternating current at 0.5 kilo cycle per second. If minimum impedance is required, then the value of the inductance that needs to be introduced in series is _____________ mH. (if π = √10)',
    key: '100',
    solution:
      'Total capacitance C = 100 × 0.01 = 1 μF, frequency f = 500 Hz. Minimum impedance requires resonance: L = 1/(4π² f² C) = 1/(4 × 10 × 500² × 10⁻⁶) = 1/10 = 0.1 H = 100 mH.',
  },
  {
    num: 179,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 27th June Morning Shift',
    question:
      'A 220 V, 50 Hz AC source is connected to a 25 V, 5 W lamp and an additional resistance R in series (as shown in figure) to run the lamp at its peak brightness, then the value of R (in ohm) will be _____________.',
    key: '975',
    solution:
      'Current required by lamp I = 5/25 = 0.2 A; resistance of lamp R_L = 25/0.2 = 125 Ω. Total circuit resistance needed = 220/0.2 = 1100 Ω. Thus R = 1100 − 125 = 975 Ω.',
  },
  {
    num: 180,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 26th June Morning Shift',
    question:
      'A 110 V, 50 Hz, AC source is connected in the circuit (as shown in figure). The current through the resistance 55 Ω, at resonance in the circuit, will be __________ A.',
    key: '0',
    solution:
      'L and C are in parallel across the source/load loop. At parallel resonance (X_L = X_C), the net admittance of the LC tank is zero (infinite impedance), so zero current flows through the 55 Ω resistor.',
  },
  {
    num: 181,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 25th June Evening Shift',
    question:
      'In a series LCR circuit, the inductance, capacitance and resistance are L = 100 mH, C = 100 μF and R = 10 Ω respectively. They are connected to an AC source of voltage 220 V and frequency of 50 Hz. The approximate value of current in the circuit will be ___________ A.',
    key: '22',
    solution:
      'ω = 100π ≈ 314.16 rad/s. X_L = 31.42 Ω, X_C = 1/(314.16 × 10⁻⁴) = 31.83 Ω. Since |X_L − X_C| ≈ 0.41 Ω ≪ R = 10 Ω, Z ≈ 10 Ω and I ≈ 220/10 = 22 A.',
  },
  {
    num: 182,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 24th June Morning Shift',
    question:
      'As shown in the figure an inductor of inductance 200 mH is connected to an AC source of emf 220 V and frequency 50 Hz. The instantaneous voltage of the source is 0 V when the peak value of current is (√a / π) A. The value of a is ___________.',
    key: '242',
    solution:
      'Peak emf E₀ = 220√2 V and X_L = 2π(50)(0.2) = 20π Ω. Peak current I₀ = E₀ / X_L = 220√2 / (20π) = 11√2 / π = √242 / π A ⇒ a = 242.',
  },
  {
    num: 183,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Evening Shift',
    question:
      'At very high frequencies, the effective impedance of the given circuit will be ________________ Ω.',
    key: '2',
    solution:
      'At very high frequencies, the 20 H inductor acts as an open circuit and every 0.5 F capacitor acts as a short circuit. After simplifying the symmetric bridge with capacitors shorted, the equivalent resistance between the source terminals reduces to 2 Ω.',
  },
  {
    num: 184,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Evening Shift',
    question:
      'An ac circuit has an inductor and a resistor of resistance R in series, such that X_L = 3R. Now, a capacitor is added in series such that X_C = 2R. The ratio of new power factor with the old power factor of the circuit is √5 : x. The value of x is ___________.',
    key: '1',
    solution:
      'Old power factor P₁ = R / √(R² + (3R)²) = 1/√10. New power factor P₂ = R / √(R² + (3R − 2R)²) = 1/√2. Thus P₂/P₁ = √10/√2 = √5 : 1 ⇒ x = 1.',
  },
  {
    num: 185,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Morning Shift',
    question:
      'The alternating current is given by i = {√42 sin((2π/T)t) + 10} A. The r.m.s. value of this current is ................. A.',
    key: '11',
    solution:
      'i_rms = √[(√42)²/2 + 10²] = √(21 + 100) = √121 = 11 A.',
  },
  {
    num: 186,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th July Morning Shift',
    question:
      "Consider an electrical circuit containing a two way switch 'S'. Initially S is open and then T₁ is connected to T₂. As the current in R = 6 Ω attains a maximum value of steady state level, T₁ is disconnected from T₂ and immediately connected to T₃. Potential drop across r = 3 Ω resistor immediately after T₁ is connected to T₃ is __________ V. (Round off to the Nearest Integer)",
    key: '3',
    solution:
      'Steady-state current through L when connected to T₂ is I₀ = 6 / 6 = 1 A. Immediately after switching T₁ to T₃, inductor current remains 1 A, so potential drop across r = 3 Ω is V = 1 × 3 = 3 V.',
  },
  {
    num: 187,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th July Evening Shift',
    question:
      'Two circuits are shown in the figure (a) & (b). At a frequency of ____________ rad/s the average power dissipated in one cycle will be same in both the circuits.',
    key: '500',
    solution:
      'For equal average power dissipated with the same 220 V source and R = 5 Ω, circuit (b) must be at resonance (X_L = X_C) so Z_b = R. Thus ω = 1/√(LC) = 1/√(0.1 × 40 × 10⁻⁶) = 1/(2 × 10⁻³) = 500 rad/s.',
  },
  {
    num: 188,
    type: 'numerical',
    topic: 'Self & Mutual Inductance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th July Morning Shift',
    question:
      'An inductor of 10 mH is connected to a 20 V battery through a resistor of 10 kΩ and a switch. After a long time, when maximum current is set up in the circuit, the current is switched off. The current in the circuit after 1 μs is (x/100) mA. Then x is equal to ___________. (Take e⁻¹ = 0.37)',
    key: '74',
    solution:
      'Maximum current I₀ = 20 / (10 × 10³) = 2 mA. Time constant τ = L/R = 10 × 10⁻³ / 10⁴ = 1 μs. After t = 1 μs, I = I₀ e⁻¹ = 2 × 0.37 = 0.74 mA = 74/100 mA ⇒ x = 74.',
  },
  {
    num: 189,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Evening Shift',
    question:
      'A series LCR circuit of R = 5 Ω, L = 20 mH and C = 0.5 μF is connected across an AC supply of 250 V, having variable frequency. The power dissipated at resonance condition is ______________ × 10² W.',
    key: '125',
    solution:
      'At resonance, Z = R = 5 Ω, so P = V² / R = 250² / 5 = 12500 W = 125 × 10² W.',
  },
  {
    num: 190,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 20th July Morning Shift',
    question:
      'In an LCR series circuit, an inductor 30 mH and a resistor 1 Ω are connected to an AC source of angular frequency 300 rad/s. The value of capacitance for which, the current leads the voltage by 45° is (1/x) × 10⁻³ F. Then the value of x is ____________.',
    key: '3',
    solution:
      'X_L = ωL = 300 × 30 × 10⁻³ = 9 Ω. Since current leads by 45°, tan 45° = (X_C − X_L)/R ⇒ (X_C − 9)/1 = 1 ⇒ X_C = 10 Ω. Thus C = 1/(ω X_C) = 1/(300 × 10) = (1/3) × 10⁻³ F ⇒ x = 3.',
  },
  {
    num: 191,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 16th March Morning Shift',
    question:
      "A sinusoidal voltage of peak value 250 V is applied to a series LCR circuit, in which R = 8 Ω, L = 24 mH and C = 60 μF. The value of power dissipated at resonant condition is 'x' kW. The value of x to the nearest integer is ____________.",
    key: '4',
    solution:
      'At resonance, P = V₀² / (2R) = 250² / (2 × 8) = 62500 / 16 = 3906.25 W ≈ 3.91 kW ≈ 4 kW.',
  },
  {
    num: 192,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th February Morning Shift',
    question:
      'A transmitting station releases waves of wavelength 960 m. A capacitor of 2.56 μF is used in the resonant circuit. The self inductance of coil necessary for resonance is __________ × 10⁻⁸ H.',
    key: '10',
    solution:
      'Frequency f = c/λ = (3 × 10⁸) / 960 = 3.125 × 10⁵ Hz. ω = 2πf ≈ 1.9635 × 10⁶ rad/s. L = 1/(ω² C) ≈ 1 / [(1.9635 × 10⁶)² × 2.56 × 10⁻⁶] ≈ 10.13 × 10⁻⁸ H ≈ 10 × 10⁻⁸ H.',
  },
  {
    num: 193,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Evening Shift',
    question:
      "A series L-C-R circuit is designed to resonate at an angular frequency ω₀ = 10⁵ rad/s. The circuit draws 16 W power from 120 V source at resonance. The value of resistance 'R' in the circuit is _________ Ω.",
    key: '900',
    solution:
      'At resonance, P = V² / R ⇒ R = 120² / 16 = 14400 / 16 = 900 Ω.',
  },
  {
    num: 194,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    question:
      'A common transistor radio set requires 12 V (D.C.) for its operation. The D.C. source is constructed by using a transformer and a rectifier circuit, which are operated at 220 V (A.C.) on standard domestic A.C. supply. The number of turns of secondary coil are 24, then the number of turns of primary are ___________.',
    key: '440',
    solution:
      'N_p / N_s = V_p / V_s ⇒ N_p = 24 × (220 / 12) = 440.',
  },
  {
    num: 195,
    type: 'numerical',
    topic: 'AC Power, Wattless Current & Transformers',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 6th September Evening Slot',
    question:
      'In a series LR circuit, power of 400 W is dissipated from a source of 250 V, 50 Hz. The power factor of the circuit is 0.8. In order to bring the power factor to unity, a capacitor of value C is added in series to the L and R. Taking the value of C as (n/(3π)) μF, then value of n is __________.',
    key: '400',
    solution:
      'For LR circuit, P = (V² / R) cos² φ ⇒ R = (250² × 0.8²)/400 = 100 Ω. Since cos φ = R/Z = 0.8, Z = 125 Ω ⇒ X_L = √(125² − 100²) = 75 Ω. For unity power factor, X_C = X_L = 75 Ω ⇒ C = 1/(100π × 75) = 1/(7500π) F = 400/(3π) μF ⇒ n = 400.',
  },
  // Out of Syllabus (Q196–Q204)
  {
    num: 196,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 30th June Morning Shift',
    question:
      'In series RLC resonator, if the self inductance and capacitance become double, the new resonant frequency (f₂) and new quality factor (Q₂) will be : (f₁ = original resonant frequency, Q₁ = original quality factor)',
    options: [
      'f₂ = f₁/2 and Q₂ = Q₁',
      'f₂ = f₁ and Q₂ = Q₁/Q₂',
      'f₂ = 2f₁ and Q₂ = Q₁',
      'f₂ = f₁ and Q₂ = 2Q₁',
    ],
    key: 'A',
    isOutOfSyllabus: true,
    solution:
      'f = 1/(2π√(LC)), so doubling both L and C halves the resonant frequency: f₂ = f₁/2. Quality factor Q = (1/R)√(L/C); since both L and C double, L/C is unchanged and Q₂ = Q₁.',
  },
  {
    num: 197,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 6th September Morning Slot',
    question:
      'An AC circuit has R = 100 Ω, C = 2 μF and L = 80 mH, connected in series. The quality factor of the circuit is :',
    options: ['20', '2', '0.5', '400'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'Q = (1/R)√(L/C) = (1/100)√(80 × 10⁻³ / (2 × 10⁻⁶)) = (1/100)√(40000) = 200/100 = 2.',
  },
  {
    num: 198,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2018,
    shift: 'JEE Main 2018 (Offline)',
    question:
      'For an RLC circuit driven with voltage of amplitude v_m and frequency ω₀ = 1/√(LC) the current exhibits resonance. The quality factor, Q is given by :',
    options: ['CR / ω₀', '(ω₀ L) / R', '(ω₀ R) / L', 'R / (ω₀ C)'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'The quality factor of a series RLC resonant circuit is Q = (ω₀ L) / R = 1/(ω₀ C R).',
  },
  {
    num: 199,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 23rd April Morning Slot',
    question:
      'The plot given below is of the average power delivered to an LRC circuit versus frequency. The quality factor of the circuit is :',
    options: ['5.0', '2.0', '2.5', '0.4'],
    key: 'B',
    isOutOfSyllabus: true,
    solution:
      'From the plot, resonant frequency f₀ = 5 kHz and the half-power bandwidth Δf ≈ 6.25 − 3.75 = 2.5 kHz. Thus Q = f₀ / Δf = 5 / 2.5 = 2.0.',
  },
  {
    num: 200,
    type: 'mcq',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2013,
    shift: 'JEE Main 2013 (Online) 22nd April Morning Slot',
    question:
      'In a series L - C - R circuit, C = 10⁻¹¹ Farad, L = 10⁻⁵ Henry and R = 100 Ohm, when a constant D.C. voltage E is applied to the circuit, the capacitor acquires a charge 10⁻⁹ C. The D.C. source is replaced by a sinusoidal voltage source in which the peak voltage E₀ is equal to the constant D.C. voltage E. At resonance the peak value of the charge acquired by the capacitor will be :',
    options: ['10⁻¹⁵ C', '10⁻⁶ C', '10⁻¹⁰ C', '10⁻⁸ C'],
    key: 'D',
    isOutOfSyllabus: true,
    solution:
      'For DC, q₀ = C E = 10⁻⁹ C. At AC resonance with peak E₀ = E, V_C,max = Q E₀ where quality factor Q = (1/R)√(L/C) = (1/100)√(10⁻⁵/10⁻¹¹) = 10. Thus peak charge q_max = C V_C,max = Q (C E) = 10 × 10⁻⁹ = 10⁻⁸ C.',
  },
  {
    num: 201,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 8th April Evening Shift',
    question:
      'A series combination of resistor of resistance 100 Ω, inductor of inductance 1 H and capacitor of capacitance 6.25 μF is connected to an ac source. The quality factor of the circuit will be __________',
    key: '4',
    isOutOfSyllabus: true,
    solution:
      'Q = (1/R)√(L/C) = (1/100)√(1 / (6.25 × 10⁻⁶)) = (1/100) × 400 = 4.',
  },
  {
    num: 202,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 24th January Morning Shift',
    question:
      'In the circuit shown in the figure, the ratio of the quality factor and the band width is ___________ s.',
    key: '10',
    isOutOfSyllabus: true,
    solution:
      'Resonant angular frequency ω₀ = 1/√(3.0 × 27 × 10⁻⁶) = 1000/9 rad/s. Quality factor Q = ω₀ L / R and bandwidth Δω = R / L. Hence Q / Δω = (ω₀ L²)/R² = (1000/9) × (3² / 10²) = 10 s.',
  },
  {
    num: 203,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    question:
      'In a series LCR resonant circuit, the quality factor is measured as 100. If the inductance is increased by two fold and resistance is decreased by two fold, then the quality factor after this change will be __________.',
    key: '283',
    isOutOfSyllabus: true,
    solution:
      'Q = (1/R)√(L/C). With L′ = 2L and R′ = R/2, Q′ = Q × 2√2 = 100 × 2.828 ≈ 283.',
  },
  {
    num: 204,
    type: 'numerical',
    topic: 'LCR Series AC Circuits & Resonance',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    question:
      'A resonance circuit having inductance and resistance 2 × 10⁻⁴ H and 6.28 Ω respectively oscillates at 10 MHz frequency. The value of quality factor of this resonator is ___________. [π = 3.14]',
    key: '2000',
    isOutOfSyllabus: true,
    solution:
      'Q = ω₀ L / R = (2πfL) / R = (2 × 3.14 × 10⁷ × 2 × 10⁻⁴) / 6.28 = 2000.',
  },
];
