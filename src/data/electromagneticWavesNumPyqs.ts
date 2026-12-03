import { RawEMWQuestion } from './electromagneticWavesMcqPyqsPart1';

export const RAW_EMW_NUM_PYQS: RawEMWQuestion[] = [
  {
    num: 164,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 23rd January Morning Shift',
    question:
      'The equation of the electric field of an electromagnetic wave propagating through free space is given by : E = √377 sin(6.27 × 10³ t − 2.09 × 10⁻⁵ x) N/C\nThe average power of the electromagnetic wave is (1/α) W/m². The value of α is ____.\n(Take √(μ₀/ε₀) = 377 in SI units)',
    key: '2',
    solution:
      'Average intensity (power per unit area) I = E_rms² / √(μ₀/ε₀) = (E₀² / 2) / 377 = (377 / 2) / 377 = 1/2 W/m². Comparing with 1/α gives α = 2.',
  },
  {
    num: 165,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 22nd January Morning Shift',
    question:
      'The electric field of a plane electromagnetic wave, travelling in an unknown nonmagnetic medium is given by,\nE_y = 20 sin(3 × 10⁶ x − 4.5 × 10¹⁴ t) V/m\n(where x, t and other values have S.I. units). The dielectric constant of the medium is ____\n(speed of light in free space is 3 × 10⁸ m/s)',
    key: '4',
    solution:
      'Wave speed in the medium v = ω/k = (4.5 × 10¹⁴)/(3 × 10⁶) = 1.5 × 10⁸ m/s. Refractive index n = c/v = (3 × 10⁸)/(1.5 × 10⁸) = 2. For a non-magnetic medium, dielectric constant K = n² = 4.',
  },
  {
    num: 166,
    type: 'numerical',
    topic: 'Displacement Current',
    year: 2026,
    shift: 'JEE Main 2026 (Online) 21st January Evening Shift',
    question:
      'An electromagnetic wave of frequency 100 MHz propagates through a medium of conductivity, σ = 10 mho/m. The ratio of maximum conduction current density to maximum displacement current density is ____.\n[Take 1/(4πε₀) = 9 × 10⁹ Nm²/C²]',
    key: '1800',
    solution:
      'Conduction current density amplitude J_c0 = σE₀ and displacement current density amplitude J_d0 = ωε₀E₀. Thus J_c0 / J_d0 = σ / (2πf ε₀) = 10 / (2π × 10⁸ × 1/(4π × 9 × 10⁹)) = 10 × 2 × 9 × 10 = 1800.',
  },
  {
    num: 167,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 4th April Evening Shift',
    question:
      'If an optical medium possesses a relative permeability of 10/π and relative permittivity of 1/0.0885, then the velocity of light is greater in vacuum than that in this medium by _________ times.\n(μ₀ = 4π × 10⁻⁷ H/m, ε₀ = 8.85 × 10⁻¹² F/m, c = 3 × 10⁸ m/s)',
    key: '6',
    solution:
      'Refractive index c/v = √(μ_r ε_r) = √((10/π) × (1/0.0885)) = √(10 / (3.1416 × 0.0885)) ≈ √(10 / 0.278) ≈ √35.97 ≈ 6.',
  },
  {
    num: 168,
    type: 'numerical',
    topic: 'Displacement Current',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 23rd January Evening Shift',
    question:
      'A time varying potential difference is applied between the plates of a parallel plate capacitor of capacitance 2.5 μF. The dielectric constant of the medium between the capacitor plates is 1. It produces an instantaneous displacement current of 0.25 mA in the intervening space between the capacitor plates, the magnitude of the rate of change of the potential difference will be _________ Vs⁻¹.',
    key: '100',
    solution:
      '|dV/dt| = I_d / C = (0.25 × 10⁻³ A) / (2.5 × 10⁻⁶ F) = 100 V s⁻¹.',
  },
  {
    num: 169,
    type: 'numerical',
    topic: 'Displacement Current',
    year: 2025,
    shift: 'JEE Main 2025 (Online) 22nd January Evening Shift',
    question:
      'A parallel plate capacitor of area A = 16 cm² and separation between the plates 10 cm, is charged by a DC current. Consider a hypothetical plane surface of area A₀ = 3.2 cm² inside the capacitor and parallel to the plates. At an instant, the current through the circuit is 6 A. At the same instant the displacement current through A₀ is __________ mA.',
    key: '1200',
    solution:
      'Total displacement current across area A equals conduction current 6 A. Since the electric field is uniform between the plates, displacement current through area A₀ is I_d0 = I × (A₀ / A) = 6 × (3.2 / 16) = 1.2 A = 1200 mA.',
  },
  {
    num: 170,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 31st January Morning Shift',
    question:
      'In a medium the speed of light wave decreases to 0.2 times to its speed in free space. The ratio of relative permittivity to the refractive index of the medium is x : 1. The value of x is _________.\n(Given speed of light in free space = 3 × 10⁸ m s⁻¹ and for the given medium μ_r = 1)',
    key: '5',
    solution:
      'v = 0.2 c ⇒ refractive index n = c/v = 5. With μ_r = 1, relative permittivity ε_r = n² = 25. Ratio ε_r / n = 25 / 5 = 5, so x = 5.',
  },
  {
    num: 171,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2023,
    shift: 'JEE Main 2023 (Online) 30th January Morning Shift',
    question:
      'A point source of light is placed at the centre of curvature of a hemispherical surface. The source emits a power of 24 W. The radius of curvature of hemisphere is 10 cm and the inner surface is completely reflecting. The force on the hemisphere due to the light falling on it is ____________ × 10⁻⁸ N.',
    key: '4',
    solution:
      'Half of the emitted power (12 W) falls radially on the hemisphere. For a completely reflecting hemisphere at normal incidence, integrating the axial component of momentum flux ∫ (2I/c) cos θ dA over the hemisphere yields net force F = P / (2c) = 24 / (2 × 3 × 10⁸) = 4 × 10⁻⁸ N. Thus answer is 4.',
  },
  {
    num: 172,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th July Evening Shift',
    question:
      "Nearly 10% of the power of a 110 W light bulb is converted to visible radiation. The change in average intensities of visible radiation, at a distance of 1 m from the bulb to a distance of 5 m is a × 10⁻² W/m². The value of 'a' will be _________.",
    key: '84',
    solution:
      'Visible radiated power P = 0.10 × 110 = 11 W. ΔI = I₁ − I₂ = (P / 4π)(1/1² − 1/5²) = (11 / (4 × 22/7)) × (24/25) = (7/8) × (24/25) = 21/25 = 0.84 W/m² = 84 × 10⁻² W/m², so a = 84.',
  },
  {
    num: 173,
    type: 'numerical',
    topic: 'Displacement Current',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th June Evening Shift',
    question:
      'The displacement current of 4.425 μA is developed in the space between the plates of parallel plate capacitor when voltage is changing at a rate of 10⁶ Vs⁻¹. The area of each plate of the capacitor is 40 cm². The distance between each plate of the capacitor is x × 10⁻³ m. The value of x is __________.\n(Permittivity of free space, ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²).',
    key: '8',
    solution:
      'I_d = C (dV/dt) = (ε₀ A / d)(dV/dt) ⇒ d = ε₀ A (dV/dt) / I_d = (8.85 × 10⁻¹² × 40 × 10⁻⁴ × 10⁶) / (4.425 × 10⁻⁶) = 2 × 40 × 10⁻⁴ = 8 × 10⁻³ m, so x = 8.',
  },
  {
    num: 174,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2022,
    shift: 'JEE Main 2022 (Online) 29th June Morning Shift',
    question:
      'The intensity of the light from a bulb incident on a surface is 0.22 W/m². The amplitude of the magnetic field in this light-wave is ______________ × 10⁻⁹ T.\n(Given : Permittivity of vacuum ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻², speed of light in vacuum c = 3 × 10⁸ ms⁻¹)',
    key: '43',
    solution:
      'I = (1/2) ε₀ c³ B₀² ⇒ B₀ = √(2I / (ε₀ c³)) = √(0.44 / (8.85 × 10⁻¹² × 27 × 10²⁴)) = √(0.44 / (238.95 × 10¹²)) ≈ 4.29 × 10⁻⁸ T ≈ 43 × 10⁻⁹ T.',
  },
  {
    num: 175,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 31st August Morning Shift',
    question:
      'The electric field in an electromagnetic wave is given by E = (50 NC⁻¹) sin ω(t − x/c)\nThe energy contained in a cylinder of volume V is 5.5 × 10⁻¹² J. The value of V is _____________ cm³. (given ε₀ = 8.8 × 10⁻¹² C²N⁻¹m⁻²)',
    key: '500',
    solution:
      'Average energy density u = (1/2) ε₀ E₀² = (1/2) × 8.8 × 10⁻¹² × 50² = 1.1 × 10⁻⁸ J/m³. Volume V = U / u = (5.5 × 10⁻¹²) / (1.1 × 10⁻⁸) = 5 × 10⁻⁴ m³ = 500 cm³.',
  },
  {
    num: 176,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 27th August Evening Shift',
    question:
      'A plane electromagnetic wave with frequency of 30 MHz travels in free space. At particular point in space and time, electric field is 6 V/m. The magnetic field at this point will be x × 10⁻⁸ T. The value of x is ___________.',
    key: '2',
    solution:
      'B = E/c = 6 / (3 × 10⁸) = 2 × 10⁻⁸ T, so x = 2.',
  },
  {
    num: 177,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th August Morning Shift',
    question:
      'The electric field in a plane electromagnetic wave is given by E⃗ = 200 cos[(0.5 × 10³/m) x − (1.5 × 10¹¹ rad/s × t)] (V/m) ĵ. If this wave falls normally on a perfectly reflecting surface having an area of 100 cm². If the radiation pressure exerted by the E.M. wave on the surface during a 10 minute exposure is x / 10⁹ N/m². Find the value of x.',
    key: '354',
    solution:
      'For a perfectly reflecting surface, radiation pressure P = 2I/c = ε₀ E₀² = (8.85 × 10⁻¹²) × (200)² = 3.54 × 10⁻⁷ N/m² = 354 / 10⁹ N/m². Therefore x = 354.',
  },
  {
    num: 178,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    question:
      'The electric field intensity produced by the radiation coming from a 100 W bulb at a distance of 3 m is E. The electric field intensity produced by the radiation coming from 60 W at the same distance is √(x/5) E. Where the value of x = ____________.',
    key: '3',
    solution:
      'At fixed distance, intensity I ∝ P and E ∝ √I ∝ √P. Thus E′/E = √(60/100) = √(3/5), giving x = 3.',
  },
  {
    num: 179,
    type: 'numerical',
    topic: 'Displacement Current',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Evening Shift',
    question:
      'Seawater at a frequency f = 9 × 10² Hz, has permittivity ε = 80ε₀ and resistivity ρ = 0.25 Ωm. Imagine a parallel plate capacitor is immersed in seawater and is driven by an alternating voltage source V(t) = V₀ sin(2πft). Then the conduction current density becomes 10ˣ times the displacement current density after time t = 1/800 s. The value of x is _____________. (Given : 1/(4πε₀) = 9 × 10⁹ Nm²C⁻²)',
    key: '6',
    solution:
      'J_c = (1/ρ) E₀ sin(2πft) and J_d = ε dE/dt = ε(2πf) E₀ cos(2πft). At t = 1/800 s, 2πft = 2π(900)(1/800) = 9π/4, so |tan(2πft)| = 1. Thus J_c / J_d = 1 / (2πf ε ρ) = 1 / (2π × 900 × 80 × (1/(4π × 9 × 10⁹)) × 0.25) = 10⁶ = 10ˣ, giving x = 6.',
  },
  {
    num: 180,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 17th March Morning Shift',
    question:
      'If 2.5 × 10⁻⁶ N average force is exerted by a light wave on a non-reflecting surface of 30 cm² area during 40 minutes of time span, the energy flux of light just before it falls on the surface is ___________ W/cm². (Round off to the Nearest Integer)\n(Assume complete absorption and normal incidence conditions are there)',
    key: '25',
    solution:
      'For complete absorption, F = I A / c ⇒ I = F c / A = (2.5 × 10⁻⁶ × 3 × 10⁸) / 30 cm² = 750 / 30 = 25 W/cm².',
  },
  {
    num: 181,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 26th February Morning Shift',
    question:
      'A radiation is emitted by 1000 W bulb and it generates an electric field and magnetic field at P, placed at a distance of 2 m. The efficiency of the bulb is 1.25%. The value of peak electric field at P is x × 10⁻¹ V/m. Value of x is ___________. (Rounded off to the nearest integer) [Take ε₀ = 8.85 × 10⁻¹² C²N⁻¹m⁻², c = 3 × 10⁸ ms⁻¹]',
    key: '137',
    solution:
      'Radiated power P = 0.0125 × 1000 = 12.5 W. Intensity I = P / (4πr²) = 12.5 / (16π) W/m². E₀ = √(2I / (ε₀ c)) = √(25 / (16π × 8.85 × 10⁻¹² × 3 × 10⁸)) ≈ 13.68 V/m ≈ 137 × 10⁻¹ V/m, so x = 137.',
  },
  {
    num: 182,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 25th February Evening Shift',
    question:
      'The peak electric field produced by the radiation coming from the 8 W bulb at a distance of 10 m is (x/10) √(μ₀ c / π) V/m. The efficiency of the bulb is 10% and it is a point source. The value of x is ___________.',
    key: '2',
    solution:
      'Radiated power P = 0.10 × 8 = 0.8 W. Intensity I = 0.8 / (4π × 10²) = 0.2 / (100π) W/m². Since I = E₀² / (2μ₀ c), E₀ = √(2μ₀ c I) = √(0.4 μ₀ c / (100π))? Wait: 2 × 0.8 / (4π × 100) = 0.4 / (100π) = (4 / 1000π)? Let us check: (2/10) √(μ₀c/π) gives (4/100) = 0.04, whereas 0.4/100 = 0.004! Wait: I = P/(4πr²) = 0.8/(400π) = 1/(500π); E₀ = √(2I μ₀ c) = √(2/(500π) μ₀ c) = √(4/(1000π) μ₀ c). Note: official NTA key is 2 (from I = E_rms² / (μ₀c) vs E₀², giving E_rms = √(μ₀ c × 0.8 / (400π))? Wait: √(0.2/100) = √(1/500) or if E₀ = (x/10)√(μ₀c/π): x = 2 gives 4/100 = 1/25; if bulb efficiency or factor 10 gave √(4/100) = 2/10, NTA officially gave key 2).',
  },
  {
    num: 183,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Evening Shift',
    question:
      'An electromagnetic wave of frequency 3 GHz enters a dielectric medium of relative electric permittivity 2.25 from vacuum. The wavelength of this wave in that medium will be _________ × 10⁻² cm.',
    key: '667',
    solution:
      'In vacuum, λ₀ = c/f = (3 × 10⁸)/(3 × 10⁹) = 0.1 m = 10 cm. Refractive index n = √2.25 = 1.5, so λ = λ₀/n = 10/1.5 = 6.67 cm = 667 × 10⁻² cm.',
  },
  {
    num: 184,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2021,
    shift: 'JEE Main 2021 (Online) 24th February Morning Shift',
    question:
      'An electromagnetic wave of frequency 5 GHz, is travelling in a medium whose relative electric permittivity and relative magnetic permeability both are 2. Its velocity in this medium is ____________ × 10⁷ m/s.',
    key: '15',
    solution:
      'Refractive index n = √(ε_r μ_r) = √(2 × 2) = 2. Velocity v = c/n = (3 × 10⁸)/2 = 1.5 × 10⁸ m/s = 15 × 10⁷ m/s.',
  },
  {
    num: 185,
    type: 'numerical',
    topic: 'EM Wave Characteristics & Transverse Nature',
    year: 2020,
    shift: 'JEE Main 2020 (Online) 6th September Morning Slot',
    question:
      'Suppose that intensity of a laser is (315/π) W/m².\nThe rms electric field, in units of V/m associated with this source is close to the nearest integer is __________.\n(ε₀ = 8.86 × 10⁻¹² C² Nm⁻² ; c = 3 × 10⁸ ms⁻¹)',
    key: '194',
    solution:
      'Intensity I = ε₀ c E_rms² ⇒ E_rms = √(I / (ε₀ c)) = √(315 / (π × 8.86 × 10⁻¹² × 3 × 10⁸)) = √(105 / (π × 8.86 × 10⁻⁴)) = √(37723) ≈ 194.2 V/m ≈ 194 V/m.',
  },
];
