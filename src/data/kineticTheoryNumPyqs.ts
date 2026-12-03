import { RawKtgQuestion } from './kineticTheoryMcqPyqsPart1';

const T_IDEAL = 'Ideal Gas Equation & Pressure';
const T_RMS = 'RMS Speed & Kinetic Temperature';
const T_DOF = 'Degrees of Freedom & Equipartition';
const T_CP_MFP = 'Specific Heats & Mean Free Path';

export const RAW_KTG_NUM_PYQS: RawKtgQuestion[] = [
  {
    num: 152,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2026',
    shift: '24th January Morning Shift',
    question:
      'A gas of certain mass filled in a closed cylinder at a pressure of 3.23 kPa has temperature 50°C. The gas is now heated to double its temperature. The modified pressure is ____ Pa.',
    key: '3730 or 6460',
    solution:
      'Interpreting temperature in Kelvin: T₁ = 323 K, T₂ = 2 × 323 = 646 K ⇒ P₂ = 2 P₁ = 6460 Pa. Interpreting doubling in Celsius scale (50°C → 100°C = 373 K): P₂ = 3230 × (373/323) = 3730 Pa. Official NTA key accepts both 3730 or 6460.',
  },
  {
    num: 153,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2026',
    shift: '22nd January Evening Shift',
    question:
      'An insulated cylinder of volume 60 cm³ is filled with a gas at 27°C and 2 atmospheric pressure. Then the gas is compressed making the final volume as 20 cm³ while allowing the temperature to rise to 77°C. The final pressure is ____ atmospheric pressure.',
    key: '7',
    solution:
      'P₂ = P₁ (V₁/V₂)(T₂/T₁) = 2 × (60/20) × (350/300) = 2 × 3 × (7/6) = 7 atm.',
  },
  {
    num: 154,
    type: 'numerical',
    topic: T_DOF,
    year: '2025',
    shift: '2nd April Evening Shift',
    question:
      'The internal energy of air in 4 m × 4 m × 3 m sized room at 1 atmospheric pressure will be ________ × 10⁶ J\n(Consider air as diatomic molecule)',
    key: '12',
    solution:
      'V = 4 × 4 × 3 = 48 m³. For diatomic air (f = 5), U = (5/2) P V = 2.5 × 10⁵ × 48 = 1.2 × 10⁷ J = 12 × 10⁶ J.',
  },
  {
    num: 155,
    type: 'numerical',
    topic: T_CP_MFP,
    year: '2025',
    shift: '2nd April Morning Shift',
    question:
      'γ_A is the specific heat ratio of monoatomic gas A having 3 translational degrees of freedom. γ_B is the specific heat ratio of polyatomic gas B having 3 translational, 3 rotational degrees of freedom and 1 vibrational mode. If γ_A / γ_B = (1 + 1/n), then the value of n is ________.',
    key: '3',
    solution:
      'γ_A = 5/3. For gas B, f_B = 3 + 3 + 2(1) = 8 ⇒ γ_B = 1 + 2/8 = 5/4. Ratio γ_A / γ_B = (5/3)/(5/4) = 4/3 = 1 + 1/3 ⇒ n = 3.',
  },
  {
    num: 156,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2025',
    shift: '29th January Morning Shift',
    question:
      'A container of fixed volume contains a gas at 27°C. To double the pressure of the gas, the temperature of gas should be raised to _____ °C.',
    key: '327',
    solution:
      'At constant volume, P ∝ T(K) ⇒ T₂ = 2 × (27 + 273) = 600 K = 327°C.',
  },
  {
    num: 157,
    type: 'numerical',
    topic: T_CP_MFP,
    year: '2022',
    shift: '29th July Morning Shift',
    question:
      'One mole of a monoatomic gas is mixed with three moles of a diatomic gas. The molecular specific heat of mixture at constant volume is (α²/4) R J/mol K; then the value of α will be ________. (Assume that the given diatomic gas has no vibrational mode).',
    key: '3',
    solution:
      'C_V,mix = (1×(3/2)R + 3×(5/2)R)/(1 + 3) = 9R / 4 = (α²/4)R ⇒ α² = 9 ⇒ α = 3.',
  },
  {
    num: 158,
    type: 'numerical',
    topic: T_DOF,
    year: '2022',
    shift: '28th June Morning Shift',
    question:
      'The total internal energy of two mole monoatomic ideal gas at temperature T = 300 K will be ________ J. (Given R = 8.31 J/mol.K)',
    key: '7479',
    solution:
      'U = (3/2) n R T = 1.5 × 2 × 8.31 × 300 = 7479 J.',
  },
  {
    num: 159,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2022',
    shift: '25th June Evening Shift',
    question:
      'When a gas filled in a closed vessel is heated by raising the temperature by 1°C, its pressure increases by 0.4%. The initial temperature of the gas is ________ K.',
    key: '250',
    solution:
      'ΔP/P = ΔT/T ⇒ 0.4/100 = 1/T ⇒ T = 250 K.',
  },
  {
    num: 160,
    type: 'numerical',
    topic: T_RMS,
    year: '2021',
    shift: '1st September Evening Shift',
    question:
      'The average translational kinetic energy of N₂ gas molecules at ..........°C becomes equal to the K.E. of an electron accelerated from rest through a potential difference of 0.1 volt. (Given k_B = 1.38 × 10⁻²³ J/K) (Fill the nearest integer).',
    key: '500',
    solution:
      '(3/2) k_B T = e V ⇒ T = (2 × 1.6 × 10⁻¹⁹ × 0.1) / (3 × 1.38 × 10⁻²³) ≈ 772.9 K = 772.9 − 273 ≈ 499.9°C ≈ 500°C.',
  },
  {
    num: 161,
    type: 'numerical',
    topic: T_CP_MFP,
    year: '2021',
    shift: '25th July Evening Shift',
    question:
      'A system consists of two types of gas molecules A and B having same number density 2 × 10²⁵ /m³. The diameter of A and B are 10 Å and 5 Å respectively. They suffer collision at room temperature. The ratio of average distance covered by the molecule A to that of B between two successive collision is ________ × 10⁻²',
    key: '25',
    solution:
      'Mean free path λ ∝ 1/(n d²). Since n is the same, λ_A / λ_B = (d_B / d_A)² = (5/10)² = 1/4 = 0.25 = 25 × 10⁻².',
  },
  {
    num: 162,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2021',
    shift: '26th February Morning Shift',
    question:
      'A container is divided into two chambers by a partition. The volume of first chamber is 4.5 litre and second chamber is 5.5 litre. The first chamber contain 3.0 moles of gas at pressure 2.0 atm and second chamber contain 4.0 moles of gas at pressure 3.0 atm. After the partition is removed and the mixture attains equilibrium, then, the common equilibrium pressure existing in the mixture is x × 10⁻¹ atm. Value of x is ______.',
    key: '25 to 26',
    solution:
      'Assuming thermal energy mixes without external work: P(V₁ + V₂) = P₁V₁ + P₂V₂ ⇒ P(4.5 + 5.5) = 2×4.5 + 3×5.5 = 9 + 16.5 = 25.5 ⇒ P = 2.55 atm = 25.5 × 10⁻¹ atm (accepted range 25 to 26).',
  },
  {
    num: 163,
    type: 'numerical',
    topic: T_RMS,
    year: '2021',
    shift: '24th February Evening Shift',
    question:
      'The root mean square speed of molecules of a given mass of a gas at 27°C and 1 atmosphere pressure is 200 m s⁻¹. The root mean square speed of molecules of the gas at 127°C and 2 atmosphere pressure is x / √3 m s⁻¹. The value of x will be ________.',
    key: '400',
    solution:
      'v_rms ∝ √T (independent of pressure). T₁ = 300 K, T₂ = 400 K ⇒ v₂ = 200 × √(400/300) = 400 / √3 m s⁻¹ ⇒ x = 400.',
  },
  {
    num: 164,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2020',
    shift: '6th September Morning Slot',
    question:
      'Initially a gas of diatomic molecules is contained in a cylinder of volume V₁ at a pressure P₁ and temperature 250 K. Assuming that 25% of the molecules get dissociated causing a change in number of moles. The pressure of the resulting gas at temperature 2000 K, when contained in a volume 2V₁ is given by P₂. The ratio P₂ / P₁ is ______.',
    key: '5',
    solution:
      'Final moles n₂ = n₁(1 − 0.25 + 2×0.25) = 1.25 n₁. P₂/P₁ = (n₂/n₁)(T₂/T₁)(V₁/V₂) = 1.25 × (2000/250) × (1/2) = 1.25 × 8 × 0.5 = 5.',
  },
  {
    num: 165,
    type: 'numerical',
    topic: T_RMS,
    year: '2020',
    shift: '5th September Evening Slot',
    question:
      'Nitrogen gas is at 300°C temperature. The temperature (in K) at which the rms speed of a H₂ molecule would be equal to the rms speed of a nitrogen molecule, is _______.\n(Molar mass of N₂ gas 28 g).',
    key: '40 to 41',
    solution:
      'T_H2 / M_H2 = T_N2 / M_N2 ⇒ T_H2 / 2 = (300 + 273) / 28 = 573 / 28 ⇒ T_H2 = 573 / 14 ≈ 40.93 K (accepted range 40 to 41).',
  },
  {
    num: 166,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2020',
    shift: '4th September Evening Slot',
    question:
      'The change in the magnitude of the volume of an ideal gas when a small additional pressure ΔP is applied at a constant temperature, is the same as the change when the temperature is reduced by a small quantity ΔT at constant pressure. The initial temperature and pressure of the gas were 300 K and 2 atm. respectively.\nIf |ΔT| = C |ΔP| then value of C in (K/atm.) is ________.',
    key: '150',
    solution:
      'Isothermal: |ΔV|/V = |ΔP|/P. Isobaric: |ΔV|/V = |ΔT|/T. Equating: |ΔT| = (T/P)|ΔP| ⇒ C = T/P = 300/2 = 150 K/atm.',
  },
  {
    num: 167,
    type: 'numerical',
    topic: T_IDEAL,
    year: '2020',
    shift: '4th September Morning Slot',
    question:
      'A closed vessel contains 0.1 mole of a monoatomic ideal gas at 200 K. If 0.05 mole of the same gas at 400 K is added to it, the final equilibrium temperature (in K) of the gas in the vessel will be close to _______.',
    key: '266 to 267',
    solution:
      'Both samples are the same monoatomic gas: T_f = (n₁T₁ + n₂T₂)/(n₁ + n₂) = (0.1×200 + 0.05×400)/(0.1 + 0.05) = 40 / 0.15 = 266.67 K (accepted range 266 to 267).',
  },
];
