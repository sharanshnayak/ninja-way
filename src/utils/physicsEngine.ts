import {
  PhysicsTopicDef,
  PhysicsEngineModelId,
  PhysicsSimulationOutput,
  SimulationParameterDef,
  GraphTabData,
  PhysicsCalculationStep,
  PhysicsSyllabusGroup,
} from '../types/lab';

const P = (
  key: string,
  label: string,
  unit: string,
  min: number,
  max: number,
  step: number,
  defaultValue: number
): SimulationParameterDef => ({ key, label, unit, min, max, step, defaultValue });

const MODEL_PARAMS: Record<PhysicsEngineModelId, SimulationParameterDef[]> = {
  inclined_plane: [
    P('mass', 'Mass (m)', 'kg', 1, 50, 0.5, 5),
    P('angle', 'Incline Angle (θ)', '°', 5, 75, 1, 30),
    P('mu', 'Friction Coeff (μ)', '', 0, 1.0, 0.02, 0.2),
    P('g', 'Gravity (g)', 'm/s²', 1.6, 20, 0.1, 9.8),
    P('v0', 'Initial Speed Down (v₀)', 'm/s', 0, 15, 0.5, 0),
    P('length', 'Plane Length (L)', 'm', 4, 30, 1, 12),
  ],
  free_fall_vertical: [
    P('height', 'Drop Height (H)', 'm', 5, 120, 1, 45),
    P('u0', 'Initial Upward Speed (u₀)', 'm/s', -20, 40, 1, 0),
    P('g', 'Gravity (g)', 'm/s²', 1.6, 20, 0.1, 9.8),
    P('mass', 'Body Mass (m)', 'kg', 0.5, 20, 0.5, 2),
  ],
  projectile_motion: [
    P('u', 'Launch Speed (u)', 'm/s', 5, 60, 1, 25),
    P('angle', 'Launch Angle (θ)', '°', 0, 89, 1, 45),
    P('h0', 'Tower Height (h₀)', 'm', 0, 60, 1, 0),
    P('g', 'Gravity (g)', 'm/s²', 1.6, 20, 0.1, 9.8),
  ],
  circular_banking: [
    P('radius', 'Track Radius (R)', 'm', 10, 150, 5, 50),
    P('speed', 'Speed (v)', 'm/s', 2, 45, 1, 20),
    P('bankAngle', 'Banking Angle (θ)', '°', 0, 45, 1, 15),
    P('mu', 'Tyre Friction (μ)', '', 0, 0.8, 0.05, 0.2),
    P('mass', 'Mass (m)', 'kg', 1, 1500, 10, 100),
  ],
  newtons_laws_friction: [
    P('mass', 'Block Mass (m)', 'kg', 1, 40, 1, 10),
    P('force', 'Applied Pull (F)', 'N', 0, 250, 2, 60),
    P('pullAngle', 'Pull Angle (θ)', '°', 0, 60, 1, 0),
    P('muS', 'Static Friction (μs)', '', 0, 1.0, 0.05, 0.4),
    P('muK', 'Kinetic Friction (μk)', '', 0, 0.9, 0.05, 0.3),
  ],
  pulley_atwood_blocks: [
    P('m1', 'Mass m₁ (Left)', 'kg', 1, 30, 0.5, 8),
    P('m2', 'Mass m₂ (Right)', 'kg', 1, 30, 0.5, 5),
    P('pulleyI', 'Pulley I/R² (Eff. Mass)', 'kg', 0, 10, 0.5, 0),
    P('g', 'Gravity (g)', 'm/s²', 1.6, 20, 0.1, 9.8),
  ],
  wedge_block: [
    P('m', 'Block Mass (m)', 'kg', 1, 20, 0.5, 4),
    P('M', 'Wedge Mass (M)', 'kg', 2, 60, 1, 12),
    P('angle', 'Wedge Angle (θ)', '°', 10, 70, 1, 37),
    P('g', 'Gravity (g)', 'm/s²', 1.6, 20, 0.1, 9.8),
  ],
  work_energy_spring: [
    P('mass', 'Block Mass (m)', 'kg', 0.5, 20, 0.5, 2),
    P('k', 'Spring Stiffness (k)', 'N/m', 20, 500, 10, 200),
    P('v0', 'Impact Speed (v₀)', 'm/s', 1, 20, 0.5, 8),
    P('mu', 'Surface Friction (μ)', '', 0, 0.6, 0.02, 0),
  ],
  collisions_com: [
    P('m1', 'Mass m₁', 'kg', 1, 20, 0.5, 4),
    P('u1', 'Initial Velocity u₁', 'm/s', -15, 20, 0.5, 10),
    P('m2', 'Mass m₂', 'kg', 1, 20, 0.5, 2),
    P('u2', 'Initial Velocity u₂', 'm/s', -15, 15, 0.5, 0),
    P('e', 'Restitution (e)', '', 0, 1, 0.05, 1),
  ],
  rotational_rolling: [
    P('mass', 'Mass (m)', 'kg', 1, 30, 0.5, 5),
    P('radius', 'Radius (R)', 'm', 0.1, 2, 0.05, 0.4),
    P('angle', 'Incline Angle (θ)', '°', 5, 60, 1, 30),
    P('shapeFactor', 'Shape I/(mR²) [0.4=SolSph, 0.5=Disc, 1=Ring]', '', 0.4, 1.0, 0.1, 0.5),
    P('torque', 'External Torque (τ)', 'N·m', 0, 40, 1, 0),
  ],
  gravitation_kepler: [
    P('massPlanet', 'Central Mass (×10²⁴ kg)', '×10²⁴ kg', 0.5, 20, 0.1, 5.97),
    P('orbitR', 'Orbit Radius (×10⁶ m)', '×10⁶ m', 6.4, 45, 0.2, 12.8),
    P('eccentricity', 'Orbit Eccentricity (e)', '', 0, 0.75, 0.05, 0.2),
  ],
  pendulum_shm: [
    P('length', 'Pendulum / Spring Eff. L', 'm', 0.2, 5, 0.05, 1.2),
    P('ampDeg', 'Initial Amplitude (θ₀ / A)', '°', 2, 30, 1, 12),
    P('g', 'Gravity (g)', 'm/s²', 1.6, 20, 0.1, 9.8),
    P('mass', 'Bob Mass (m)', 'kg', 0.2, 10, 0.2, 1),
  ],
  waves_standing: [
    P('tension', 'String Tension (T)', 'N', 10, 400, 5, 100),
    P('muLine', 'Linear Density (μ)', 'g/m', 1, 25, 0.5, 4),
    P('length', 'String Length (L)', 'm', 0.5, 4, 0.1, 2),
    P('harmonic', 'Harmonic Mode (n)', '', 1, 6, 1, 3),
    P('amp', 'Wave Amplitude (A)', 'mm', 2, 25, 1, 12),
  ],
  doppler_sound: [
    P('f0', 'Source Frequency (f₀)', 'Hz', 100, 1200, 10, 500),
    P('vs', 'Source Speed (vₛ -> obs)', 'm/s', -80, 150, 2, 34),
    P('vo', 'Observer Speed (vₒ -> src)', 'm/s', -80, 100, 2, 0),
    P('vSound', 'Speed of Sound (c)', 'm/s', 300, 380, 2, 340),
  ],
  fluid_pressure_buoyancy: [
    P('rhoFluid', 'Fluid Density (ρf)', 'kg/m³', 600, 2000, 50, 1000),
    P('rhoObj', 'Object Density (ρs)', 'kg/m³', 200, 3000, 50, 750),
    P('volLitre', 'Object Volume (V)', 'L', 1, 25, 0.5, 10),
    P('depth', 'Gauge Depth (h)', 'm', 0.5, 20, 0.5, 5),
  ],
  bernoulli_torricelli: [
    P('H', 'Tank Fluid Level (H)', 'm', 1, 15, 0.2, 6),
    P('hHole', 'Orifice Height (h)', 'm', 0.2, 12, 0.2, 2),
    P('d1', 'Pipe Diameter d₁', 'cm', 4, 20, 0.5, 10),
    P('d2', 'Pipe Diameter d₂', 'cm', 1, 12, 0.5, 4),
    P('v1', 'Inlet Speed v₁', 'm/s', 0.5, 8, 0.2, 2),
  ],
  viscosity_capillary: [
    P('radiusMm', 'Tube / Sphere Radius (r)', 'mm', 0.2, 6, 0.1, 1.5),
    P('eta', 'Viscosity (η)', 'Pa·s', 0.01, 2.0, 0.02, 0.6),
    P('surfaceT', 'Surface Tension (γ)', 'mN/m', 20, 100, 2, 72),
    P('rhoDrop', 'Density Contrast Δρ', 'kg/m³', 500, 8000, 100, 2500),
  ],
  boat_fluid_drag: [
    P('mass', 'Boat Mass (m)', 'kg', 10, 1000, 5, 200),
    P('v0', 'Initial / Boat Speed (v₀)', 'm/s', 1, 30, 0.5, 10),
    P('dragK', 'Water Drag Coeff (k)', 'kg/s', 1, 150, 1, 20),
    P('vRiver', 'River Current (v_r)', 'm/s', 0, 12, 0.5, 0),
    P('width', 'Crossing Width (d)', 'm', 20, 400, 10, 100),
  ],
  calorimetry_expansion: [
    P('m1', 'Hot Mass m₁', 'kg', 0.1, 5, 0.1, 0.5),
    P('t1', 'Hot Temp T₁', '°C', 40, 200, 2, 95),
    P('m2', 'Water Mass m₂', 'kg', 0.2, 5, 0.1, 1.0),
    P('t2', 'Water Temp T₂', '°C', 5, 40, 1, 25),
    P('c1', 'Metal Specific Heat', 'J/kg·K', 200, 1200, 20, 460),
    P('alpha', 'Linear Alpha (×10⁻⁶)', '/K', 5, 35, 1, 18),
  ],
  heat_transfer: [
    P('kCond', 'Conductivity (k)', 'W/m·K', 10, 400, 5, 205),
    P('tHot', 'Hot End T_H', 'K', 320, 1200, 10, 600),
    P('tCold', 'Cold End T_C', 'K', 250, 400, 5, 300),
    P('length', 'Rod Length (L)', 'm', 0.1, 2.0, 0.05, 0.5),
    P('areaCm2', 'Cross-Section (A)', 'cm²', 1, 50, 1, 10),
  ],
  ktg_gas_laws: [
    P('nMoles', 'Moles (n)', 'mol', 0.5, 5, 0.5, 1),
    P('tempK', 'Temperature (T)', 'K', 150, 900, 10, 300),
    P('volL', 'Volume (V)', 'L', 2, 50, 1, 24.6),
    P('molarMass', 'Molar Mass (M)', 'g/mol', 2, 64, 2, 28),
  ],
  pv_thermodynamics_carnot: [
    P('p1', 'Initial Pressure P₁', 'atm', 1, 10, 0.5, 4),
    P('v1', 'Initial Volume V₁', 'L', 1, 15, 0.5, 2),
    P('v2', 'Final Volume V₂', 'L', 2, 30, 0.5, 8),
    P('gamma', 'Adiabatic Index (γ)', '', 1.2, 1.67, 0.01, 1.4),
    P('tHot', 'Carnot Source T_H', 'K', 400, 1200, 20, 600),
    P('tCold', 'Carnot Sink T_C', 'K', 200, 500, 10, 300),
    P('procMode', 'Process [1=IsoT, 2=Adiab, 3=IsoP, 4=IsoV]', '', 1, 4, 1, 1),
  ],
  electrostatics_field: [
    P('q1', 'Charge q₁', 'μC', -10, 10, 0.5, 4),
    P('q2', 'Charge q₂', 'μC', -10, 10, 0.5, -2),
    P('dist', 'Separation (r)', 'm', 0.2, 5, 0.1, 1.2),
  ],
  capacitor_rc: [
    P('emf', 'Source EMF (ε)', 'V', 2, 24, 1, 12),
    P('resK', 'Resistance (R)', 'kΩ', 1, 100, 1, 20),
    P('capUF', 'Capacitance (C)', 'μF', 10, 1000, 10, 200),
    P('mode', 'Mode [1=Charge, 0=Discharge]', '', 0, 1, 1, 1),
  ],
  dc_circuits_bridges: [
    P('emf', 'Battery Voltage (V)', 'V', 2, 24, 1, 12),
    P('r1', 'Resistor R₁', 'Ω', 2, 100, 1, 10),
    P('r2', 'Resistor R₂', 'Ω', 2, 100, 1, 20),
    P('r3', 'Resistor R₃', 'Ω', 2, 100, 1, 15),
    P('r4', 'Resistor R₄', 'Ω', 2, 100, 1, 30),
  ],
  magnetism_force: [
    P('current', 'Wire Current (I)', 'A', 1, 30, 0.5, 10),
    P('bField', 'Magnetic Field (B)', 'T', 0.05, 2.0, 0.05, 0.5),
    P('vel', 'Charge Velocity (v)', 'm/s', 10, 500, 10, 200),
    P('angle', 'Angle v vs B (θ)', '°', 0, 90, 5, 90),
    P('distCm', 'Radial Dist from Wire (r)', 'cm', 1, 30, 1, 5),
  ],
  emi_ac_transformer: [
    P('vPeak', 'AC Peak Voltage (V₀)', 'V', 20, 320, 10, 220),
    P('freq', 'AC Frequency (f)', 'Hz', 10, 200, 5, 50),
    P('indMh', 'Inductance (L)', 'mH', 10, 500, 10, 150),
    P('capUf', 'Capacitance (C)', 'μF', 5, 200, 5, 50),
    P('res', 'Resistance (R)', 'Ω', 5, 200, 5, 40),
    P('turnsRatio', 'Transformer N₂/N₁', '', 0.2, 5, 0.1, 2),
  ],
  refraction_prism_lens: [
    P('n1', 'Medium 1 Index (n₁)', '', 1.0, 2.0, 0.05, 1.5),
    P('n2', 'Medium 2 Index (n₂)', '', 1.0, 2.0, 0.05, 1.0),
    P('incDeg', 'Incidence / Prism i₁', '°', 5, 85, 1, 45),
    P('focalCm', 'Lens Focal Length (f)', 'cm', -40, 40, 1, 15),
    P('objDistCm', 'Object Distance |u|', 'cm', 5, 80, 1, 25),
    P('prismA', 'Prism Angle (A)', '°', 30, 75, 1, 60),
  ],
  ydse_diffraction: [
    P('lambdaNm', 'Wavelength (λ)', 'nm', 380, 750, 5, 550),
    P('slitMm', 'Slit Sep d (or Width a)', 'mm', 0.1, 2.5, 0.05, 0.5),
    P('screenM', 'Screen Distance (D)', 'm', 0.5, 3.0, 0.1, 1.5),
  ],
  photoelectric_bohr_nuclear: [
    P('lambdaNm', 'Photon λ (Photoelectric)', 'nm', 150, 700, 5, 300),
    P('phiEv', 'Work Function (φ₀)', 'eV', 1.5, 5.5, 0.1, 2.3),
    P('nUpper', 'Bohr Upper Level n₂', '', 2, 6, 1, 4),
    P('nLower', 'Bohr Lower Level n₁', '', 1, 5, 1, 2),
    P('halfLife', 'Half-Life (T₁/₂)', 's', 1, 20, 0.5, 4),
    P('n0', 'Initial Nuclei (N₀)', '', 100, 2000, 50, 1000),
  ],
};

function defTopic(
  id: string,
  title: string,
  group: PhysicsSyllabusGroup,
  modelId: PhysicsEngineModelId,
  jeeLevel: 'JEE Main' | 'JEE Advanced' | 'Main & Adv',
  summary: string,
  theorySteps: string[],
  whySimple: string,
  whyAdv: string,
  challengePrompt: string,
  challengeLabel: string,
  challengeUnit: string,
  challengeHint: string,
  presetParams?: Record<string, number>
): PhysicsTopicDef {
  return {
    id,
    title,
    group,
    modelId,
    jeeLevel,
    summary,
    parameters: MODEL_PARAMS[modelId],
    presetParams,
    theorySteps,
    whyItHappensSimple: whySimple,
    whyItHappensAdvanced: whyAdv,
    challengeQuestion: {
      prompt: challengePrompt,
      targetMetricLabel: challengeLabel,
      unit: challengeUnit,
      hint: challengeHint,
    },
  };
}

// Helper for concise syllabus expansion
const M = 'Mechanics' as PhysicsSyllabusGroup;
const O = 'Oscillations and Waves' as PhysicsSyllabusGroup;
const F = 'Fluids' as PhysicsSyllabusGroup;
const T = 'Thermal Physics' as PhysicsSyllabusGroup;
const E = 'Electricity and Magnetism' as PhysicsSyllabusGroup;
const POPT = 'Optics and Modern Physics' as PhysicsSyllabusGroup;

export const PHYSICS_LAB_TOPICS: PhysicsTopicDef[] = [
  // MECHANICS
  defTopic(
    'inclined_plane',
    'Inclined Plane Dynamics & FBD',
    M,
    'inclined_plane',
    'Main & Adv',
    'Analyze normal reaction N, gravity components mg sinθ & mg cosθ, kinetic friction μN, and sliding kinematics.',
    [
      'Resolve weight mg into parallel (mg sinθ) and perpendicular (mg cosθ) components.',
      'Equilibrium perpendicular to ramp gives Normal force N = mg cosθ.',
      'If tanθ > μ (or v₀ > 0), friction acts up-slope with fk = μN = μmg cosθ.',
      'Net acceleration down ramp: a = g(sinθ − μ cosθ); displacement s(t) = v₀t + ½at².',
    ],
    'A steeper ramp tilts more of the block’s weight along the slope while pressing it less tightly into the surface, so both driving gravity increases and friction drops.',
    'In JEE problems with angle of repose tanθc = μs, block remains static for θ ≤ θc unless pushed; once sliding, net acceleration becomes independent of mass m.',
    'Predict the block acceleration a down the plane for your chosen θ and μ.',
    'Net Acceleration (a)',
    'm/s²',
    'Compute a = max(0, g(sinθ − μ cosθ)) in m/s².',
    { mass: 5, angle: 35, mu: 0.2, g: 9.8, v0: 0, length: 12 }
  ),
  defTopic(
    'free_fall',
    'Free Fall Under Uniform Gravity',
    M,
    'free_fall_vertical',
    'JEE Main',
    'Vertical drop from height H showing Galileo odd-number distance ratios and v² = 2gH.',
    [
      'Acceleration is constant downward: a = -g.',
      'Velocity grows linearly: v(t) = -gt.',
      'Fall time: t = √(2H/g) and impact speed: v_impact = √(2gH).',
    ],
    'Gravity pulls every kilogram with equal acceleration g regardless of mass (ignoring air drag).',
    'Potential energy mgH converts directly into ½mv²; watch the parabolic h–t curve steepen uniformly.',
    'Predict total time of flight to reach the ground.',
    'Time to Impact',
    's',
    'Use H = ½gt² when u₀ = 0.',
    { height: 45, u0: 0, g: 9.8, mass: 2 }
  ),
  defTopic(
    'vertical_motion',
    'Vertical Throw & Kinematics Under Gravity',
    M,
    'free_fall_vertical',
    'JEE Main',
    'Launch vertically upward from height H and inspect apex height, velocity reversal, and total flight time.',
    [
      'At apex velocity becomes v = 0 at t_apex = u₀/g.',
      'Maximum elevation above launch: ΔH = u₀²/(2g).',
      'Total displacement equation: y(t) = H + u₀t − ½gt² = 0 at impact.',
    ],
    'Going up, gravity slows the ball at 9.8 m/s every second until it pauses instantaneously at the peak and speeds back down.',
    'Notice acceleration remains -g even at the exact top instant where v = 0!',
    'Predict total flight duration before striking ground (y = 0).',
    'Time to Impact',
    's',
    'Solve ½gt² - u₀t - H = 0.',
    { height: 20, u0: 20, g: 9.8, mass: 2 }
  ),
  defTopic(
    'projectile_motion',
    'Oblique Projectile Motion',
    M,
    'projectile_motion',
    'Main & Adv',
    '2D parabolic trajectory with independent horizontal (vx = const) and vertical (vy = u sinθ − gt) motion.',
    [
      'Resolve initial velocity: ux = u cosθ, uy = u sinθ.',
      'Time of flight (for h₀ = 0): T = 2u sinθ / g.',
      'Max height H = u² sin²θ / (2g); Horizontal Range R = u² sin(2θ) / g.',
    ],
    'Gravity only pulls downward, so horizontal speed never slows down while vertical speed rises and falls like a vertical throw.',
    'At any angle complementary (θ and 90°−θ), range on level ground is identical. Tower height h₀ extends flight via quadratic root.',
    'Predict the Horizontal Range R achieved by this projectile.',
    'Horizontal Range (R)',
    'm',
    'Multiply u cosθ by total time of flight T.',
    { u: 25, angle: 45, h0: 0, g: 9.8 }
  ),
  defTopic(
    'horizontal_projectile',
    'Horizontal Projectile from Tower',
    M,
    'projectile_motion',
    'JEE Main',
    'Launch horizontally (θ = 0°) from elevated height h₀ and trace impact angle & range.',
    [
      'Initial vertical speed uy = 0 -> fall time T = √(2h₀/g).',
      'Horizontal displacement R = u × √(2h₀/g).',
      'Impact speed v = √(u² + 2gh₀).',
    ],
    'A ball kicked horizontally off a cliff hits the ground at the exact same time as one dropped straight down from the same height.',
    'Trajectory equation y = h₀ − (g / 2u²)x² forms an inverted half-parabola.',
    'Predict Horizontal Range R for this elevated launch.',
    'Horizontal Range (R)',
    'm',
    'R = u × √(2h₀/g).',
    { u: 20, angle: 0, h0: 45, g: 9.8 }
  ),
  defTopic(
    'circular_motion',
    'Uniform Circular Motion & Kinematics',
    M,
    'circular_banking',
    'JEE Main',
    'Inspect angular velocity ω = v/R, centripetal acceleration v²/R, and tangential vector rotation.',
    [
      'Angular speed ω = v / R (rad/s).',
      'Centripetal acceleration ac = v² / R directed inward toward center.',
      'Period T = 2πR / v.',
    ],
    'Even at constant speed, turning around a curve constantly changes velocity direction, requiring an inward push.',
    'Work done by centripetal force is always zero because F⃗ ⊥ v⃗ at every instant.',
    'Predict the centripetal force Fc magnitude in Newtons.',
    'Centripetal Force (Fc)',
    'N',
    'Use Fc = m v² / R.',
    { radius: 50, speed: 20, bankAngle: 0, mu: 0.4, mass: 100 }
  ),
  defTopic(
    'centripetal_force',
    'Centripetal Force Dynamics',
    M,
    'circular_banking',
    'Main & Adv',
    'Balance inward radial forces (N sinθ + f cosθ) to prevent outward skidding on curved paths.',
    [
      'Required radial force F_req = mv² / R.',
      'Radial equilibrium: N sinθ + μN cosθ = mv² / R (at vmax).',
    ],
    'Friction or road tilt supplies the inward force needed to bend the car’s straight-line inertia into a curve.',
    'Always resolve forces perpendicular to motion toward center—never treat "centrifugal force" as an external inertial force.',
    'Predict the centripetal force needed.',
    'Centripetal Force (Fc)',
    'N',
    'Fc = mv²/R.',
    { radius: 40, speed: 18, bankAngle: 0, mu: 0.5, mass: 800 }
  ),
  defTopic(
    'banking_roads',
    'Banking of Curved Roads (with Friction)',
    M,
    'circular_banking',
    'Main & Adv',
    'Compute optimum safe speed v_opt = √(Rg tanθ) and maximum safe speed v_max with tyre friction μ.',
    [
      'No-friction ideal banking speed: v_opt = √(Rg tanθ).',
      'Maximum safe speed: v_max = √[ Rg(tanθ + μ) / (1 − μ tanθ) ].',
    ],
    'Tilting the road tilts the normal push inward so the car can corner safely even on slippery ice.',
    'When μ tanθ ≥ 1, upward normal reaction plus static friction theoretically prevents skidding at any speed (self-locking limit).',
    'Predict the friction-free ideal banking speed v_opt.',
    'Ideal Banking Speed',
    'm/s',
    'Use v_opt = √(Rg tanθ).',
    { radius: 60, speed: 22, bankAngle: 20, mu: 0.25, mass: 1000 }
  ),
  defTopic(
    'newtons_first_law',
    'Newton’s First Law & Inertia',
    M,
    'newtons_laws_friction',
    'JEE Main',
    'Observe inertial persistence at zero net force and threshold static friction to break rest.',
    [
      'If ΣF = 0, acceleration a = 0 and velocity remains constant.',
      'Applied force must exceed f_s,max = μs N to initiate motion.',
    ],
    'Objects stay still or keep cruising smoothly unless an unbalanced push overcomes friction.',
    'Defines inertial reference frames where zero net real force implies constant momentum.',
    'Predict net acceleration a when pulling below/above static threshold.',
    'Net Acceleration (a)',
    'm/s²',
    'Check if F cosθ > μs N.',
    { mass: 10, force: 30, pullAngle: 0, muS: 0.4, muK: 0.3 }
  ),
  defTopic(
    'newtons_second_law',
    'Newton’s Second Law (F = ma)',
    M,
    'newtons_laws_friction',
    'Main & Adv',
    'Vary net force and mass at arbitrary pull angle θ to watch F_net = dp/dt drive real-time acceleration.',
    [
      'Normal force N = mg − F sinθ.',
      'Horizontal pull component Fx = F cosθ.',
      'Net acceleration a = (Fx − f_k) / m when Fx > μs N.',
    ],
    'Pulling slightly upward reduces how hard the block presses the floor, lowering friction while accelerating the block forward.',
    'Optimal pulling angle for maximum acceleration on rough surface is tanθ = μk!',
    'Predict horizontal acceleration a in m/s².',
    'Net Acceleration (a)',
    'm/s²',
    'Find N = mg - F sinθ, then a = (F cosθ - μk N)/m.',
    { mass: 10, force: 80, pullAngle: 15, muS: 0.35, muK: 0.25 }
  ),
  defTopic(
    'newtons_third_law',
    'Newton’s Third Law (Action–Reaction Pairs)',
    M,
    'collisions_com',
    'JEE Main',
    'Impulse conservation during two-body interaction showing equal and opposite F₁₂ = −F₂₁.',
    [
      'F₁₂(t) = −F₂₁(t) during entire contact.',
      'Therefore Δp₁ = −Δp₂ -> total momentum m₁u₁ + m₂u₂ is conserved.',
    ],
    'Whenever body A pushes body B, body B pushes body A back with the exact same force in the opposite direction.',
    'Action and reaction always act on DIFFERENT bodies and belong to the same fundamental force type.',
    'Predict final velocity v₁ of mass m₁ after collision.',
    'Final Speed v₁',
    'm/s',
    'Apply conservation of momentum & restitution e.',
    { m1: 4, u1: 10, m2: 4, u2: -2, e: 1 }
  ),
  defTopic(
    'static_kinetic_friction',
    'Static vs Kinetic Friction Threshold',
    M,
    'newtons_laws_friction',
    'Main & Adv',
    'Compare self-adjusting static friction f ≤ μs N with constant kinetic drag f_k = μk N.',
    [
      'Limiting friction f_max = μs N.',
      'If Fx ≤ f_max: static f = Fx, a = 0.',
      'If Fx > f_max: drops to kinetic fk = μk N.',
    ],
    'Microscopic surface welds lock tighter when stationary (μs > μk), so starting motion takes a bigger push than keeping it moving.',
    'Watch the force–time jump as static friction snaps down to kinetic friction upon slip.',
    'Predict the active friction force f in Newtons.',
    'Friction Force (f)',
    'N',
    'Equals F cosθ if static, else μk N.',
    { mass: 10, force: 45, pullAngle: 0, muS: 0.5, muK: 0.3 }
  ),
  defTopic(
    'connected_blocks',
    'Connected Blocks & Tension',
    M,
    'pulley_atwood_blocks',
    'Main & Adv',
    'Coupled masses sharing taut inextensible string tension T and common constraint acceleration a.',
    [
      'Constraint: x₁ + x₂ = const => |a₁| = |a₂| = a.',
      'Common acceleration a = (m₁ − m₂)g / (m₁ + m₂ + I/R²).',
      'String tension balances heavier downward and lighter upward dynamics.',
    ],
    'Both blocks are tied by an unstretchable rope, so however fast one drops, the other rises at the exact same rate.',
    'Constraint relations plus FBD equations on each block eliminate internal tension T immediately.',
    'Predict the system acceleration magnitude |a|.',
    'System Acceleration (a)',
    'm/s²',
    'Use |m₁ - m₂|g / (m₁ + m₂ + I/R²).',
    { m1: 9, m2: 3, pulleyI: 0, g: 9.8 }
  ),
  defTopic(
    'pulley_systems',
    'Pulley Constraints & Massive Pulley',
    M,
    'pulley_atwood_blocks',
    'JEE Advanced',
    'Compare ideal massless pulley (T₁ = T₂) with massive rotating pulley (T₁ ≠ T₂, τ = Iα).',
    [
      'For massive pulley: (T₁ − T₂)R = Iα = I(a/R).',
      'Denominator picks up effective inertia term I/R².',
    ],
    'A heavy pulley wheel resists spinning up, soaking up some gravitational pull and making tensions differ on left vs right.',
    'Classic JEE Advanced twist: massless pulley has equal tensions, massive pulley creates ΔT = (I/R²)a.',
    'Predict system acceleration a with pulley inertia included.',
    'System Acceleration (a)',
    'm/s²',
    'a = |m₁ - m₂|g / (m₁ + m₂ + pulleyI).',
    { m1: 10, m2: 4, pulleyI: 2, g: 9.8 }
  ),
  defTopic(
    'atwood_machine',
    'Atwood Machine',
    M,
    'pulley_atwood_blocks',
    'Main & Adv',
    'Two vertical masses over a frictionless/massive pulley calculating acceleration and string tensions.',
    [
      'm₁g − T₁ = m₁a; T₂ − m₂g = m₂a.',
      'For massless pulley: T = 2m₁m₂g / (m₁ + m₂).',
    ],
    'Only the weight difference drives motion, while the sum of all inertias slows it down.',
    'Note tension T always lies strictly between the two weights m₁g and m₂g.',
    'Predict string tension T₁ on mass m₁.',
    'Tension (T₁)',
    'N',
    'Compute m₁(g − a_down).',
    { m1: 7, m2: 3, pulleyI: 0, g: 9.8 }
  ),
  defTopic(
    'wedge_block',
    'Movable Wedge & Block System',
    M,
    'wedge_block',
    'JEE Advanced',
    'Frictionless block sliding down a free-to-slide wedge on smooth floor (horizontal momentum conservation + pseudo force).',
    [
      'Horizontal momentum conserved: M·vx_wedge + m·vx_block = 0.',
      'Wedge acceleration A = mg sinθ cosθ / (M + m sin²θ).',
      'Relative acceleration of block along wedge a_rel = (M + m)g sinθ / (M + m sin²θ).',
    ],
    'As the block slides right/down, its normal push shoves the smooth wedge backward to the left!',
    'Solved cleanly in the wedge’s non-inertial frame by adding leftward pseudo force mA along with normal N perpendicular to incline.',
    'Predict the wedge recoil acceleration A.',
    'Wedge Acceleration (A)',
    'm/s²',
    'Use A = mg sinθ cosθ / (M + m sin²θ).',
    { m: 4, M: 10, angle: 37, g: 9.8 }
  ),
  defTopic(
    'normal_reaction',
    'Normal Reaction on Inclines & Curves',
    M,
    'inclined_plane',
    'JEE Main',
    'Visualize constraint normal force vector N = mg cosθ keeping block on surface.',
    [
      'Normal force always acts perpendicular to contact plane.',
      'N = mg cosθ for stationary/sliding block on flat ramp.',
    ],
    'Surfaces bend microscopically just enough to push back perpendicularly and stop objects passing through them.',
    'Zero normal force N = 0 marks the exact moment of loss of contact!',
    'Predict Normal Force N in Newtons.',
    'Normal Reaction (N)',
    'N',
    'N = m g cosθ.',
    { mass: 5, angle: 30, mu: 0, g: 9.8, v0: 0, length: 10 }
  ),
  defTopic(
    'work_energy_theorem',
    'Work–Energy Theorem',
    M,
    'work_energy_spring',
    'Main & Adv',
    'Track W_spring + W_friction = ΔKE to calculate exact stopping compression x_max.',
    [
      'Total work W_total = -½kx² − μmgx = 0 − ½mv₀².',
      'Solve quadratic ½kx² + μmgx − ½mv₀² = 0 for maximum compression.',
    ],
    'Every joule of kinetic energy either coils into spring potential energy or turns into thermal heat via friction.',
    'Work-energy theorem holds in all frames (remember to include pseudo-force work in accelerating frames!).',
    'Predict maximum spring compression x_max.',
    'Max Compression (x_max)',
    'm',
    'Use ½kx² + μmgx = ½mv₀².',
    { mass: 2, k: 200, v0: 8, mu: 0.1 }
  ),
  defTopic(
    'conservation_energy',
    'Conservation of Mechanical Energy',
    M,
    'work_energy_spring',
    'JEE Main',
    'Zero-friction exchange between ½mv² and ½kx² keeping Total Mechanical Energy constant.',
    [
      'With μ = 0 (only conservative forces), E = KE + PE = ½mv₀² = const.',
      'Max compression x_max = v₀ √(m/k).',
    ],
    'In an ideal frictionless spring-block crash, energy sloshes effortlessly from motion into compression and back again.',
    'Verify the flat horizontal Total E(t) line in the live energy graph.',
    'Predict maximum compression x_max at μ = 0.',
    'Max Compression (x_max)',
    'm',
    'x_max = v₀ √(m/k).',
    { mass: 2, k: 200, v0: 6, mu: 0 }
  ),
  defTopic(
    'spring_mass',
    'Spring–Mass System & Hooke’s Law',
    M,
    'work_energy_spring',
    'Main & Adv',
    'Hooke’s restoring force F = -kx, potential energy U = ½kx², and collision compression.',
    [
      'Restoring force F = -kx opposes compression.',
      'Angular frequency ω = √(k/m), period T = 2π√(m/k).',
    ],
    'The harder you squeeze a spring, the stronger it pushes back proportionally to compression distance.',
    'Notice F–x graph is a straight line whose area equals stored elastic potential energy.',
    'Predict oscillation period T = 2π√(m/k).',
    'Time Period (T)',
    's',
    'T = 2π √(m/k).',
    { mass: 2, k: 200, v0: 8, mu: 0 }
  ),
  defTopic(
    'collisions',
    'Elastic & Inelastic 1D Collisions',
    M,
    'collisions_com',
    'Main & Adv',
    'Vary restitution e ∈ [0,1] from perfectly plastic (e=0) to perfectly elastic (e=1) and track KE loss.',
    [
      'Momentum conservation: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.',
      'Newton’s impact law: v₂ − v₁ = e(u₁ − u₂).',
      'KE lost = ½ μ_red (u₁ − u₂)² (1 − e²), where μ_red = m₁m₂/(m₁+m₂).',
    ],
    'In a bouncy elastic crash (e=1), relative approach speed equals separation speed; in a sticky crash (e=0), they lock together.',
    'Maximum KE loss occurs when e = 0, converting relative kinetic energy ½ μ_red v_rel² completely into heat/deformation.',
    'Predict final velocity v₂ of the second mass.',
    'Final Speed v₂',
    'm/s',
    'v₂ = [m₂u₂ + m₁u₁ + m₁e(u₁−u₂)] / (m₁ + m₂).',
    { m1: 4, u1: 10, m2: 2, u2: 0, e: 1 }
  ),
  defTopic(
    'centre_of_mass',
    'Centre of Mass Motion & Frame',
    M,
    'collisions_com',
    'Main & Adv',
    'Observe constant-velocity Center of Mass trajectory V_com = (m₁u₁ + m₂u₂)/(m₁ + m₂) unaffected by internal collision forces.',
    [
      'V_com = (m₁u₁ + m₂u₂) / (m₁ + m₂).',
      'Since external F_ext = 0, V_com remains invariant before, during, and after impact!',
    ],
    'No matter how violently two colliding blocks bounce off each other, their weighted average midpoint keeps gliding at fixed speed.',
    'In the COM frame, total momentum is zero both before and after impact, simplifying KE loss to ½ μ v_rel²(1 − e²).',
    'Predict Center of Mass velocity V_com.',
    'V_com',
    'm/s',
    'Divide total initial momentum by (m₁ + m₂).',
    { m1: 6, u1: 8, m2: 2, u2: -4, e: 0.8 }
  ),
  defTopic(
    'rotational_motion',
    'Rotational Dynamics & Kinematics',
    M,
    'rotational_rolling',
    'Main & Adv',
    'Explore rigid-body rotation, torque τ = Iα, angular acceleration, and rotational energy ½Iω².',
    [
      'Moment of inertia I = β m R² (β = 0.4 solid sphere, 0.5 disc, 1.0 ring).',
      'Angular acceleration α = a_cm / R (rolling) or τ / I.',
    ],
    'Mass placed near the outer rim makes a wheel harder to spin up than the same mass packed near the hub.',
    'Pure rolling constrains v_cm = ωR and a_cm = αR so contact point stays instantaneously at rest.',
    'Predict center-of-mass acceleration a_cm down the incline.',
    'Rolling Accel (a_cm)',
    'm/s²',
    'a_cm = g sinθ / (1 + β).',
    { mass: 5, radius: 0.4, angle: 30, shapeFactor: 0.5, torque: 0 }
  ),
  defTopic(
    'torque',
    'Torque & Rotational Equilibrium',
    M,
    'rotational_rolling',
    'JEE Main',
    'Apply external torque τ and observe angular acceleration α = τ_net / I.',
    [
      'Net torque τ_net = I α.',
      'Rotational kinetic energy K_rot = ½ I ω².',
    ],
    'Torque is the rotational twist equivalent of force—farther lever arms create greater rotational acceleration.',
    'On an incline, static friction supplies torque τ = f_s R without doing net work during pure rolling.',
    'Predict Moment of Inertia I in kg·m².',
    'Moment of Inertia (I)',
    'kg·m²',
    'I = shapeFactor × m × R².',
    { mass: 6, radius: 0.5, angle: 25, shapeFactor: 0.5, torque: 12 }
  ),
  defTopic(
    'moment_of_inertia',
    'Moment of Inertia Comparison (Sphere vs Disc vs Ring)',
    M,
    'rotational_rolling',
    'Main & Adv',
    'Race different rigid shapes (β = 0.4 Sphere, 0.5 Disc, 1.0 Ring) down the exact same incline!',
    [
      'I = β m R².',
      'a = g sinθ / (1 + β) -> independent of mass and radius!',
    ],
    'A solid sphere always beats a disc, and a disc always beats a hoop down any slope because less energy gets tied up in spinning.',
    'Minimum required static friction for pure rolling is μ_min = (β / (1+β)) tanθ.',
    'Predict pure rolling acceleration a_cm for chosen β.',
    'Rolling Accel (a_cm)',
    'm/s²',
    'a_cm = g sinθ / (1 + β).',
    { mass: 5, radius: 0.4, angle: 30, shapeFactor: 0.4, torque: 0 }
  ),
  defTopic(
    'rolling_motion',
    'Pure Rolling Down Inclined Plane',
    M,
    'rotational_rolling',
    'JEE Advanced',
    'No-slip rolling motion combining translation (½mv²) and rotation (½Iω²) down an incline.',
    [
      'Conservation of energy: mgh = ½mv²(1 + I/mR²).',
      'a_cm = g sinθ / (1 + β); friction f_s = β m a_cm.',
    ],
    'Static friction gently twists the wheel into rotation without rubbing away mechanical energy as heat.',
    'Notice v_top = 2 v_cm at the top rim and v_bottom = 0 at ground contact.',
    'Predict final speed v_cm after rolling down ramp.',
    'Final v_cm (at s=5m)',
    'm/s',
    'v = √(2 × a_cm × 5).',
    { mass: 4, radius: 0.3, angle: 30, shapeFactor: 0.67, torque: 0 }
  ),
  defTopic(
    'angular_momentum',
    'Angular Momentum L = Iω + r × p',
    M,
    'rotational_rolling',
    'Main & Adv',
    'Track spin angular momentum L = Iω growing linearly under constant torque τ = dL/dt.',
    [
      'dL/dt = τ_ext -> L(t) = I ω(t).',
      'Total angular momentum about contact point stays conserved when external torque about it is zero.',
    ],
    'Spinning wheels build angular momentum the way moving cars build linear momentum.',
    'Always specify the reference point O for L = I_cm ω + R_cm × M V_cm.',
    'Predict Moment of Inertia I.',
    'Moment of Inertia (I)',
    'kg·m²',
    'I = β m R².',
    { mass: 5, radius: 0.4, angle: 30, shapeFactor: 0.5, torque: 5 }
  ),
  defTopic(
    'gravitation',
    'Newton’s Law of Gravitation & Field g',
    M,
    'gravitation_kepler',
    'JEE Main',
    'Compute gravitational acceleration g(r) = GM/r², orbital speed, and binding energy around a planet.',
    [
      'g(r) = GM / r² (G = 6.674×10⁻¹¹ N·m²/kg²).',
      'Potential energy U = -GMm/r.',
    ],
    'Gravity weakens rapidly with the square of orbital distance from the planet’s center.',
    'Negative total mechanical energy E = -GMm/(2a) confirms a bound closed orbit.',
    'Predict local gravitational acceleration g(r) at orbit radius.',
    'Local Gravity g(r)',
    'm/s²',
    'Use g = G × M / r².',
    { massPlanet: 5.97, orbitR: 12.8, eccentricity: 0 }
  ),
  defTopic(
    'satellite_motion',
    'Orbital Satellite Velocity & Time Period',
    M,
    'gravitation_kepler',
    'Main & Adv',
    'Circular & elliptical satellite orbits balancing GMm/r² = mv²/r.',
    [
      'Circular orbital velocity v_o = √(GM / r).',
      'Orbital period T = 2π √(r³ / GM).',
    ],
    'A satellite is perpetually falling around the planet—moving sideways fast enough that the surface curves away underneath it.',
    'Notice v_escape = √2 × v_orbital at any radius r.',
    'Predict circular orbital velocity v_o in km/s.',
    'Orbital Speed (v_o)',
    'km/s',
    'v_o = √(GM/r) ÷ 1000.',
    { massPlanet: 5.97, orbitR: 10.0, eccentricity: 0 }
  ),
  defTopic(
    'escape_velocity',
    'Escape Velocity from Gravitational Well',
    M,
    'gravitation_kepler',
    'Main & Adv',
    'Exact kinetic threshold ½mv² = GMm/r required to reach infinity with zero residual speed.',
    [
      'Total Energy E ≥ 0 => ½mv_esc² − GMm/r = 0.',
      'v_esc = √(2GM / r).',
    ],
    'Launch slower than v_esc and gravity pulls you back; launch at v_esc and you coast infinitely far away.',
    'Independent of projectile mass and launch direction (ignoring atmosphere).',
    'Predict Escape Velocity v_esc in km/s at chosen radius r.',
    'Escape Velocity (v_esc)',
    'km/s',
    'v_esc = √(2GM/r) in km/s.',
    { massPlanet: 5.97, orbitR: 6.4, eccentricity: 0 }
  ),
  defTopic(
    'keplers_laws',
    'Kepler’s Elliptical Orbits & Equal Areas',
    M,
    'gravitation_kepler',
    'Main & Adv',
    'Vary eccentricity e ∈ [0, 0.75] to inspect perihelion/aphelion speed ratio and T² ∝ a³.',
    [
      'Angular momentum conservation: r_min v_max = r_max v_min.',
      'Semi-major axis a relates period by T² = (4π²/GM) a³.',
    ],
    'Planets whip fastest near the Sun (perihelion) and linger slowest far away (aphelion), sweeping equal triangular areas per second.',
    'Area speed dA/dt = L/(2m) = constant because gravitational torque is identically zero.',
    'Predict the Orbital Period T in hours.',
    'Orbital Period (T)',
    'hr',
    'Compute 2π √(a³/GM) in hours.',
    { massPlanet: 5.97, orbitR: 16.0, eccentricity: 0.45 }
  ),

  // OSCILLATIONS AND WAVES
  defTopic(
    'simple_pendulum',
    'Simple Pendulum Oscillations',
    O,
    'pendulum_shm',
    'Main & Adv',
    'Swinging bob kinematics θ(t) = θ₀ cos(ωt), arc restoring force mg sinθ, and phase portraits.',
    [
      'For small angles, sinθ ≈ θ => d²θ/dt² + (g/L)θ = 0.',
      'Angular frequency ω = √(g/L); Time period T = 2π √(L/g).',
    ],
    'Only string length and gravity control how quickly a pendulum ticks—heavy and light bobs swing in perfect unison.',
    'Tension at the bottom exceeds weight: T_max = mg + mv_max²/L = mg(1 + θ₀²).',
    'Predict pendulum time period T in seconds.',
    'Time Period (T)',
    's',
    'T = 2π √(L/g).',
    { length: 1.5, ampDeg: 15, g: 9.8, mass: 1 }
  ),
  defTopic(
    'time_period_pendulum',
    'Time Period Dependence on L and g',
    O,
    'pendulum_shm',
    'JEE Main',
    'Adjust g (Moon 1.62, Earth 9.8, elevator acceleration) & length L to observe T ∝ √(L/g).',
    [
      'T = 2π √(L / g_eff).',
      'Doubling length increases period by √2; second’s pendulum (T=2s) has L ≈ 0.993 m on Earth.',
    ],
    'Shorter strings whip back and forth fast; weaker gravity (like the Moon) makes swings sluggish.',
    'In an accelerating lift, replace g with |g⃗ − a⃗_frame| inside the square root.',
    'Predict Time Period T for your chosen L and g.',
    'Time Period (T)',
    's',
    'T = 2π √(L/g).',
    { length: 1.0, ampDeg: 10, g: 9.8, mass: 1 }
  ),
  defTopic(
    'spring_oscillation',
    'Spring Harmonic Oscillation',
    O,
    'pendulum_shm',
    'JEE Main',
    'Sinusoidal restoring motion showing displacement, velocity quadrature (90° lead), and opposite acceleration.',
    [
      'x(t) = A cos(ωt), v(t) = -Aω sin(ωt), a(t) = -ω²x(t).',
    ],
    'Speed peaks right through equilibrium where acceleration momentarily vanishes, and drops to zero at both turning points.',
    'v(x) = ω √(A² − x²) traces an ellipse in phase space.',
    'Predict maximum linear speed v_max.',
    'Max Speed (v_max)',
    'm/s',
    'v_max = A_m × ω.',
    { length: 0.8, ampDeg: 20, g: 9.8, mass: 2 }
  ),
  defTopic(
    'shm',
    'Simple Harmonic Motion (SHM Kinematics)',
    O,
    'pendulum_shm',
    'Main & Adv',
    'Live synchronized x(t), v(t), and a(t) waveforms proving a = −ω²x.',
    [
      'Restoring acceleration is strictly proportional and opposite to displacement: a = −ω²x.',
      'Frequency f = 1/T = ω/(2π).',
    ],
    'SHM is the shadow of uniform circular motion projected onto a straight diameter.',
    'Mean kinetic energy and mean potential energy over a full cycle are both ¼ mω²A².',
    'Predict angular frequency ω in rad/s.',
    'Angular Freq (ω)',
    'rad/s',
    'ω = √(g/L).',
    { length: 1.2, ampDeg: 14, g: 9.8, mass: 1 }
  ),
  defTopic(
    'energy_shm',
    'Kinetic & Potential Energy Exchange in SHM',
    O,
    'pendulum_shm',
    'Main & Adv',
    'Compare live oscillating KE(t) = ½mv² and PE(t) = ½kx² summing to invariant E_total.',
    [
      'KE(t) = E sin²(ωt), PE(t) = E cos²(ωt).',
      'Both KE and PE oscillate at TWICE the SHM frequency (2f)!',
    ],
    'Energy pours smoothly from height/stretch into speed and back twice every complete swing.',
    'KE equals PE exactly at displacement x = ±A/√2.',
    'Predict Total Mechanical Energy E in mJ/J.',
    'Total Energy (E)',
    'J',
    'E = m g L (1 - cos θ₀) ≈ ½ m g L θ₀².',
    { length: 1.5, ampDeg: 18, g: 9.8, mass: 2 }
  ),
  defTopic(
    'wave_motion',
    'Transverse Travelling Wave on String',
    O,
    'waves_standing',
    'JEE Main',
    'Observe wave speed v = √(T/μ), wavelength λ = 2L/n, and transverse particle velocity ∂y/∂t.',
    [
      'Wave speed v = √(T / μ).',
      'Max particle speed v_p,max = ω A ≠ wave speed v!',
    ],
    'The wave crest glides horizontally across the string while individual string beads merely bob up and down in place.',
    'Check slope relation: v_particle = −v_wave × (∂y/∂x).',
    'Predict transverse wave speed v = √(T/μ).',
    'Wave Speed (v)',
    'm/s',
    'Convert μ from g/m to kg/m (÷1000) before taking √(T/μ).',
    { tension: 100, muLine: 4, length: 2, harmonic: 1, amp: 12 }
  ),
  defTopic(
    'standing_waves',
    'Standing Waves, Nodes & Antinodes',
    O,
    'waves_standing',
    'Main & Adv',
    'Superpose forward & reflected waves y = 2A sin(kx) cos(ωt) forming stationary nodes and antinodes.',
    [
      'Harmonic n has n loops, n+1 nodes, and n antinodes.',
      'λ_n = 2L/n; Resonant frequency f_n = (n / 2L) √(T / μ).',
    ],
    'Identical opposite-traveling waves interfere destructively at fixed nodes and constructively at pulsing antinodes.',
    'No net energy crosses any node; adjacent segments between nodes oscillate exactly π (180°) out of phase.',
    'Predict fundamental/harmonic resonant frequency f_n.',
    'Resonant Freq (f_n)',
    'Hz',
    'f_n = (n / 2L) √(T / μ).',
    { tension: 144, muLine: 4, length: 2, harmonic: 3, amp: 15 }
  ),
  defTopic(
    'string_vibrations',
    'Sonometer & Stretched String Harmonics',
    O,
    'waves_standing',
    'JEE Main',
    'Verify Mersenne’s laws: f ∝ 1/L, f ∝ √T, and f ∝ 1/√μ.',
    [
      'f₁ = (1 / 2L) √(T / μ).',
      'All integral harmonics 1:2:3:4... exist on a string fixed at both ends.',
    ],
    'Tightening a guitar peg raises tension T, boosting pitch; pressing a fret shortens L, also raising pitch.',
    'Matches practical sonometer experiment directly.',
    'Predict wavelength λ_n = 2L/n in meters.',
    'Wavelength (λ_n)',
    'm',
    'λ_n = 2L / n.',
    { tension: 100, muLine: 5, length: 1.5, harmonic: 2, amp: 10 }
  ),
  defTopic(
    'sound_waves',
    'Sound Wave Propagation & Intensity',
    O,
    'doppler_sound',
    'JEE Main',
    'Explore acoustic wavelength compression ahead of source and longitudinal speed c = √(γRT/M).',
    [
      'In stationary medium: λ₀ = c / f₀.',
      'Compressed wavelength ahead of moving source: λ′ = (c − v_s) / f₀.',
    ],
    'Sound travels as pressure ripples squeezing air molecules back and forth along the wave travel direction.',
    'Laplace correction c = √(γP/ρ) accounts for adiabatic air compressions rather than Newton’s isothermal formula.',
    'Predict stationary wavelength λ₀ in meters.',
    'Front Wavelength (λ′)',
    'm',
    'Use (c − v_s)/f₀.',
    { f0: 500, vs: 0, vo: 0, vSound: 340 }
  ),
  defTopic(
    'doppler_effect',
    'Doppler Effect in Sound',
    O,
    'doppler_sound',
    'Main & Adv',
    'Interactive moving emitter & listener showing asymmetrical wavefront crowding and observed frequency shift.',
    [
      'Apparent frequency: f′ = f₀ × (c + v_o) / (c − v_s).',
      'Positive v_s = source moving toward observer; positive v_o = observer toward source.',
    ],
    'When a siren races toward you, each sound pulse starts closer than the last, squishing crests closer together so you hear a higher pitch.',
    'Sign convention memory trick: numerator boosts pitch if observer approaches; denominator boosts pitch if source approaches.',
    'Predict apparent observed frequency f′ in Hz.',
    'Observed Freq (f′)',
    'Hz',
    'f′ = f₀ (c + v_o) / (c − v_s).',
    { f0: 600, vs: 34, vo: 17, vSound: 340 }
  ),

  // FLUIDS
  defTopic(
    'liquid_pressure',
    'Hydrostatic Liquid Pressure',
    F,
    'fluid_pressure_buoyancy',
    'JEE Main',
    'Gauge & absolute pressure variation P = P₀ + ρgh with depth h and liquid density ρ.',
    [
      'Hydrostatic gauge pressure ΔP = ρ_f g h.',
      'Absolute pressure P_abs = 101325 + ρ_f g h.',
    ],
    'Deeper underwater means holding up the weight of a taller column of fluid above you.',
    'Depends ONLY on vertical depth h, not container width or shape (hydrostatic paradox).',
    'Predict hydrostatic gauge pressure ΔP in kPa.',
    'Gauge Pressure (ΔP)',
    'kPa',
    'ΔP = ρ_f × 9.8 × h ÷ 1000.',
    { rhoFluid: 1000, rhoObj: 800, volLitre: 10, depth: 8 }
  ),
  defTopic(
    'pascals_law',
    'Pascal’s Law & Hydraulic Transmission',
    F,
    'fluid_pressure_buoyancy',
    'JEE Main',
    'Uniform pressure transmission ΔP = F₁/A₁ = F₂/A₂ amplifying hydraulic force.',
    [
      'Applied pressure ΔP transmits undiminished everywhere in enclosed incompressible fluid.',
      'Hydraulic multiplication: F₂ = F₁ (A₂ / A₁).',
    ],
    'A gentle push on a narrow syringe piston exerts tremendous lifting force across a wide hydraulic ram at the same pressure.',
    'Work is still conserved: F₁ d₁ = F₂ d₂, so the big piston rises proportionally less.',
    'Predict gauge pressure ΔP available for transmission.',
    'Gauge Pressure (ΔP)',
    'kPa',
    'ΔP = ρ_f g h / 1000.',
    { rhoFluid: 900, rhoObj: 900, volLitre: 10, depth: 5 }
  ),
  defTopic(
    'archimedes_principle',
    'Archimedes’ Principle & Upthrust',
    F,
    'fluid_pressure_buoyancy',
    'Main & Adv',
    'Compare weight W = ρ_s V g with buoyant upthrust F_B = ρ_f V_sub g and apparent weight.',
    [
      'Submerged fraction if ρ_s < ρ_f: f_sub = ρ_s / ρ_f.',
      'Full buoyant force F_B = ρ_f V g if ρ_s ≥ ρ_f.',
    ],
    'Water pushes upward on the bottom of an object harder than on its top—giving an upthrust equal to the weight of displaced fluid.',
    'Note in an accelerating elevator, both W and F_B scale by g_eff so floating submerged fraction DOES NOT change!',
    'Predict equilibrium submerged percentage (%) or net buoyant force.',
    'Buoyant Force (F_B)',
    'N',
    'If floating, F_B equals weight ρ_s V g; if sunk, ρ_f V g.',
    { rhoFluid: 1000, rhoObj: 600, volLitre: 12, depth: 4 }
  ),
  defTopic(
    'buoyancy',
    'Floatation Stability & Apparent Weight',
    F,
    'fluid_pressure_buoyancy',
    'Main & Adv',
    'Tune solid vs liquid density to toggle between floatation equilibrium and accelerated sinking.',
    [
      'If ρ_s < ρ_f: floats with (ρ_s/ρ_f)×100% submerged.',
      'If ρ_s > ρ_f: sinks with downward acceleration a = g(1 − ρ_f/ρ_s).',
    ],
    'Objects less dense than the fluid bob upward until displaced fluid weight balances their own weight.',
    'Adding oil atop water shares buoyancy: V_water ρ_w + V_oil ρ_oil = V_solid ρ_s.',
    'Predict % volume submerged in equilibrium.',
    'Submerged %',
    '%',
    'min(100, (ρ_s/ρ_f)×100).',
    { rhoFluid: 1000, rhoObj: 750, volLitre: 10, depth: 5 }
  ),
  defTopic(
    'continuity_equation',
    'Equation of Continuity (A₁v₁ = A₂v₂)',
    F,
    'bernoulli_torricelli',
    'JEE Main',
    'Incompressible steady flow speeding up dramatically inside constricted pipe throats.',
    [
      'Mass conservation: A₁ v₁ = A₂ v₂ => v₂ = v₁ (d₁ / d₂)².',
      'Dynamic pressure drop ΔP = ½ρ(v₂² − v₁²).',
    ],
    'Just like pinching a garden hose nozzle, narrowing the pipe forces the same liters/second through a smaller doorway, accelerating the stream.',
    'Notice velocity depends on diameter SQUARED: halving pipe diameter quadruples flow speed!',
    'Predict narrowed throat velocity v₂.',
    'Throat Speed (v₂)',
    'm/s',
    'v₂ = v₁ × (d₁ / d₂)².',
    { H: 6, hHole: 2, d1: 10, d2: 5, v1: 2 }
  ),
  defTopic(
    'boat_water_resistance',
    'Boat Motion & Hydrodynamic Water Resistance',
    F,
    'boat_fluid_drag',
    'Main & Adv',
    'Simulate exponential velocity decay under linear water drag F_d = −kv or river-boat crossing drift.',
    [
      'With engine off in still water, drag force F_d = −k v => m(dv/dt) = −kv.',
      'Integrating gives exponential speed decay: v(t) = v₀ e^(−kt/m) and distance x(t) = (mv₀/k)(1 − e^(−kt/m)).',
      'Maximum stopping distance as t → ∞: s_max = m v₀ / k. For river crossing, t_cross = d / v₀ and drift = v_r × t_cross.',
    ],
    'Water pushes back harder when the boat moves faster; as the boat slows down, the water drag weakens too, so speed decays smoothly along an exponential curve.',
    'Notice a = dv/dt = −(k/m)v implies v(x) = v₀ − (k/m)x: velocity drops linearly with distance traveled even though it decays exponentially with time!',
    'Predict the total stopping distance s_max = mv₀/k (or crossing time when v_r > 0).',
    'Stopping Dist (s_max)',
    'm',
    'Use s_max = (m × v₀) / k.',
    { mass: 200, v0: 10, dragK: 20, vRiver: 0, width: 100 }
  ),
  defTopic(
    'bernoullis_principle',
    'Bernoulli’s Theorem & Venturi Pressure Drop',
    F,
    'bernoulli_torricelli',
    'Main & Adv',
    'Energy balance P₁ + ½ρv₁² = P₂ + ½ρv₂² showing fast streamlines drop local static pressure.',
    [
      'P₁ − P₂ = ½ρ(v₂² − v₁²) (for horizontal pipe).',
      'Energy per unit volume stays constant along a steady inviscid streamline.',
    ],
    'When fluid accelerates into a constriction, it draws energy from internal pressure, causing pressure gauges at the narrow throat to dip.',
    'Basis of Venturi meters, Pitot tubes, and airfoil lift differentials.',
    'Predict Bernoulli pressure drop ΔP = P₁ − P₂ in kPa.',
    'Venturi ΔP',
    'kPa',
    'ΔP = 0.5 × 1000 × (v₂² − v₁²) / 1000.',
    { H: 6, hHole: 2, d1: 12, d2: 4, v1: 2 }
  ),
  defTopic(
    'torricellis_theorem',
    'Torricelli’s Efflux Velocity & Jet Range',
    F,
    'bernoulli_torricelli',
    'Main & Adv',
    'Orifice jet speed v = √(2g(H − h)) and parabolic floor range R = 2√(h(H − h)).',
    [
      'Depth below free surface: Δh = H − h.',
      'Efflux speed v_jet = √(2g Δh); Ground range R = 2 √(h(H − h)).',
    ],
    'A hole near the bottom shoots faster but hits ground sooner; punching at exact midpoint h = H/2 achieves maximum splash distance R = H!',
    'Area correction applies if hole area a is non-negligible vs tank A: v = √(2gΔh / (1 − a²/A²)).',
    'Predict horizontal splash range R on the floor.',
    'Efflux Range (R)',
    'm',
    'R = 2 √(h × (H − h)).',
    { H: 8, hHole: 4, d1: 10, d2: 4, v1: 2 }
  ),
  defTopic(
    'viscosity',
    'Stokes’ Law & Viscous Drag',
    F,
    'viscosity_capillary',
    'Main & Adv',
    'Laminar viscous drag F_d = 6πηrv opposing sphere fall inside thick fluids.',
    [
      'Stokes drag: F_d = 6 π η r v.',
      'Terminal balance: 6πηr v_T = (4/3)πr³ Δρ g.',
    ],
    'Syrupy fluids drag against moving objects proportionally to speed, radius, and fluid viscosity η.',
    'Valid strictly at low Reynolds number (Re < 1, laminar creeping flow).',
    'Predict terminal velocity v_T in m/s.',
    'Terminal Speed (v_T)',
    'm/s',
    'v_T = (2 r² Δρ g) / (9 η). Remember to convert r from mm to m!',
    { radiusMm: 2, eta: 0.8, surfaceT: 72, rhoDrop: 2500 }
  ),
  defTopic(
    'terminal_velocity',
    'Terminal Velocity in Viscous Medium',
    F,
    'viscosity_capillary',
    'Main & Adv',
    'Exponential velocity approach v(t) = v_T(1 − e^{-t/τ}) where v_T = 2r²Δρg / (9η).',
    [
      'v_T = (2 r² Δρ g) / (9 η).',
      'Doubling sphere radius quadruples terminal speed (v_T ∝ r²)!',
    ],
    'As a ball speeds up, fluid drag catches up until drag plus upthrust exactly cancel weight—halting acceleration forever.',
    'Explains why tiny mist droplets drift down slowly while large raindrops fall rapidly.',
    'Predict terminal speed v_T.',
    'Terminal Speed (v_T)',
    'm/s',
    'v_T = 2 r² Δρ g / (9η).',
    { radiusMm: 1.5, eta: 0.4, surfaceT: 72, rhoDrop: 3000 }
  ),
  defTopic(
    'surface_tension',
    'Surface Tension & Excess Pressure (2γ/R)',
    F,
    'viscosity_capillary',
    'Main & Adv',
    'Compute excess Laplace pressure 2γ/R in liquid drops (4γ/R in soap bubbles) and surface energy.',
    [
      'Liquid drop excess pressure ΔP = 2γ / r.',
      'Soap bubble (two air interfaces) ΔP = 4γ / r.',
    ],
    'Surface molecules get pulled inward by neighbors, creating a tight elastic skin that squeezes small droplets harder than big ones.',
    'Smaller bubbles have HIGHER internal pressure, so when connected to a larger bubble, the small one shrinks into the big one!',
    'Predict excess pressure ΔP inside a spherical drop.',
    'Drop Excess ΔP',
    'Pa',
    'ΔP = 2 γ / r (γ in N/m = mN/m ÷ 1000, r in m).',
    { radiusMm: 1, eta: 0.01, surfaceT: 72, rhoDrop: 1000 }
  ),
  defTopic(
    'capillary_action',
    'Capillary Rise (h = 2γ cosθ / rρg)',
    F,
    'viscosity_capillary',
    'Main & Adv',
    'Adhesive meniscus ascent inside narrow glass capillaries: h = 2γ/(rρg) (for θ = 0°).',
    [
      'Jurin’s Law: h = 2 γ cosθ / (r ρ g).',
      'Wait: in a tube of insufficient length L < h, meniscus flattens radius R′ so R′·L = const—water NEVER overflows!',
    ],
    'Water climbs narrow straws on its own because glass attracts water stronger than water attracts itself, pulling the column upward.',
    'In weightlessness (g → 0), water climbs cleanly to the top end and stops at a flat meniscus.',
    'Predict capillary rise height h (water, θ=0°) in mm.',
    'Capillary Rise (h)',
    'mm',
    'h(m) = 2γ / (r × 1000 × 9.8).',
    { radiusMm: 0.5, eta: 0.01, surfaceT: 72, rhoDrop: 1000 }
  ),

  // THERMAL PHYSICS
  defTopic(
    'calorimetry',
    'Calorimetry & Thermal Mixing Equilibrium',
    T,
    'calorimetry_expansion',
    'JEE Main',
    'Apply Principle of Calorimetry (Heat Lost = Heat Gained) to solve equilibrium temperature T_eq.',
    [
      'm₁ c₁ (T₁ − T_eq) = m₂ c₂ (T_eq − T₂), with water c₂ = 4186 J/kg·K.',
      'T_eq = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂).',
    ],
    'Heat flows naturally from the hotter metal into cooler water until both settle at the exact same final temperature.',
    'Check phase boundaries (0°C/100°C) for latent heat mL plateaus when water mixes with ice or steam.',
    'Predict final equilibrium temperature T_eq in °C.',
    'Equilibrium Temp (T_eq)',
    '°C',
    'Weighted average with water c₂ = 4186 J/kg·K.',
    { m1: 0.5, t1: 120, m2: 1.0, t2: 20, c1: 900, alpha: 18 }
  ),
  defTopic(
    'thermal_expansion',
    'Thermal Linear, Area & Volume Expansion',
    T,
    'calorimetry_expansion',
    'Main & Adv',
    'Compute thermal strain ΔL/L = αΔT, β = 2α, γ = 3α, and thermal stress YαΔT when clamped.',
    [
      'ΔL / L = α ΔT; Area β = 2α; Volume γ = 3α.',
      'Clamped thermal stress σ = Y α ΔT.',
    ],
    'Warming solids jiggles atoms farther apart—even hollow holes expand outward just like solid metal!',
    'Watch pendulum time period shift fractionally: ΔT/T = ½ α Δθ.',
    'Predict fractional length change ΔL/L in parts per thousand (‰).',
    'Expansion (ΔL/L)',
    '‰',
    'Multiply α(10⁻⁶) × |T₁ - T₂| × 1000.',
    { m1: 1, t1: 150, m2: 1, t2: 25, c1: 460, alpha: 20 }
  ),
  defTopic(
    'heat_transfer',
    'Combined Heat Transfer Overview',
    T,
    'heat_transfer',
    'Main & Adv',
    'Compare steady-state Fourier conduction rate vs Stefan–Boltzmann radiation emission.',
    [
      'Conduction: dQ/dt = k A (T_H − T_C) / L.',
      'Radiation (blackbody): P_rad = σ A (T_H⁴ − T_C⁴).',
    ],
    'Heat travels through solids via atomic vibrations (conduction), fluid swirls (convection), and glowing EM waves (radiation).',
    'Thermal resistance R_th = L/(kA) obeys exact series/parallel laws just like electrical resistors!',
    'Predict steady conductive heat flow H = dQ/dt in Watts.',
    'Conduction Rate (H)',
    'W',
    'H = k A (T_H − T_C) / L (convert A from cm² to m² by ×10⁻⁴).',
    { kCond: 205, tHot: 600, tCold: 300, length: 0.5, areaCm2: 10 }
  ),
  defTopic(
    'conduction',
    'Fourier Thermal Conduction',
    T,
    'heat_transfer',
    'Main & Adv',
    'Steady-state temperature gradient along conducting rod with R_th = L/(kA).',
    [
      'Thermal current H = ΔT / R_th = k A (T_H − T_C) / L.',
      'Temperature drops linearly from T_H to T_C along uniform rod.',
    ],
    'Good conductors like copper & silver transfer thermal vibrations fast; longer rods choke heat flow.',
    'In series rods, H is identical; in parallel rods, ΔT is identical.',
    'Predict Conductive Heat Current H in Watts.',
    'Conduction Rate (H)',
    'W',
    'H = k A ΔT / L.',
    { kCond: 385, tHot: 500, tCold: 300, length: 0.4, areaCm2: 12 }
  ),
  defTopic(
    'convection',
    'Convection & Newton Cooling Approximation',
    T,
    'heat_transfer',
    'JEE Main',
    'Buoyancy-driven heat transport and linearized cooling rate dT/dt ∝ −(T − T₀).',
    [
      'Newton cooling law applies when ΔT ≪ T₀.',
      'Fluid rising from warm surface carries thermal energy upward.',
    ],
    'Hot fluid expands, becomes less dense, rises, and cooler denser fluid sinks to take its place.',
    'Cooling curves follow exponential decay toward ambient T_C.',
    'Predict Conduction vs Radiation ratio at current T.',
    'Radiation Net (P_rad)',
    'W',
    'P_rad = 5.67×10⁻⁸ × A_m2 × (T_H⁴ − T_C⁴).',
    { kCond: 50, tHot: 420, tCold: 300, length: 0.5, areaCm2: 20 }
  ),
  defTopic(
    'radiation',
    'Stefan–Boltzmann Radiation & Wien’s Law',
    T,
    'heat_transfer',
    'Main & Adv',
    '4th-power radiant emission P = eσAT⁴ and Wien peak wavelength λ_m = b/T.',
    [
      'Stefan law: P = σ A (T_H⁴ − T_C⁴), σ = 5.67×10⁻⁸ W/m²K⁴.',
      'Wien displacement: λ_max = 2.898×10⁻³ / T (m).',
    ],
    'Hotter glowing objects radiate overwhelmingly more energy (doubling Kelvin temp raises output 16×!) and shift color toward blue.',
    'Kirchhoff law: good absorbers are always equally good emitters (a_λ = e_λ).',
    'Predict Wien peak emission wavelength λ_m in μm.',
    'Wien Peak (λ_m)',
    'μm',
    'λ_m(μm) = 2898 / T_H.',
    { kCond: 200, tHot: 1000, tCold: 300, length: 0.5, areaCm2: 10 }
  ),
  defTopic(
    'specific_heat',
    'Specific Heat Capacity & Molar Heat C',
    T,
    'calorimetry_expansion',
    'JEE Main',
    'Compare high specific heat of water (4186 J/kg·K) against metals during thermal mixing.',
    [
      'Q = m c ΔT.',
      'Water absorbs over 9× more heat per kg·K than iron/copper!',
    ],
    'High specific heat acts as thermal inertia—water resists temperature swings much more stubbornly than metals.',
    'Dulon-Petit law: molar heat capacity of most solid elements near room temp ≈ 3R ≈ 25 J/mol·K.',
    'Predict equilibrium temperature T_eq.',
    'Equilibrium Temp (T_eq)',
    '°C',
    'T_eq = (m₁c₁T₁ + m₂·4186·T₂) / (m₁c₁ + m₂·4186).',
    { m1: 0.8, t1: 150, m2: 1.0, t2: 25, c1: 390, alpha: 17 }
  ),
  defTopic(
    'gas_laws',
    'Ideal Gas Laws (PV = nRT)',
    T,
    'ktg_gas_laws',
    'JEE Main',
    'Interactive piston-cylinder chamber coupling Pressure, Volume, Temperature, and moles n.',
    [
      'Ideal Gas Equation: P = n R T / V (R = 8.314 J/mol·K).',
      'Watch P rise linearly with T at fixed V, and drop inversely with V at fixed T.',
    ],
    'Gas pressure comes from trillions of molecules hammering piston walls—heating speeds them up, squeezing volume packs hits tighter.',
    '1 atm ≈ 101.325 kPa; 1 L = 10⁻³ m³.',
    'Predict Gas Pressure P in atm.',
    'Gas Pressure (P)',
    'atm',
    'P(atm) = n × 0.0821 × T / V(L).',
    { nMoles: 1, tempK: 300, volL: 24.6, molarMass: 28 }
  ),
  defTopic(
    'ktg',
    'Kinetic Theory of Gases (v_rms, v_avg, v_mp)',
    T,
    'ktg_gas_laws',
    'Main & Adv',
    'Visualize Maxwell–Boltzmann speed distribution and compute v_rms = √(3RT/M) & translational KE.',
    [
      'v_rms = √(3RT/M), v_avg = √(8RT/πM), v_mp = √(2RT/M).',
      'Translational KE per mole = (3/2) RT (depends ONLY on T!).',
    ],
    'Lighter gases like H₂ zip around far faster than heavy CO₂ at the exact same room temperature so both carry equal average kinetic energy.',
    'Ratio v_mp : v_avg : v_rms = 1 : 1.128 : 1.224 regardless of gas identity.',
    'Predict root-mean-square speed v_rms in m/s.',
    'RMS Speed (v_rms)',
    'm/s',
    'v_rms = √(3 × 8.314 × T / (M/1000)).',
    { nMoles: 1, tempK: 300, volL: 24.6, molarMass: 28 }
  ),
  defTopic(
    'pv_diagrams',
    'Thermodynamic P–V Diagrams & Work',
    T,
    'pv_thermodynamics_carnot',
    'Main & Adv',
    'Interactive area-under-curve ∫PdV work visualizer across Isothermal, Adiabatic, Isobaric & Isochoric paths.',
    [
      'Work W = ∫ P dV (positive in expansion, negative in compression).',
      'First Law: ΔQ = ΔU + W, where ΔU = n C_v ΔT.',
    ],
    'Work equals the shaded area under the P–V curve—steeper drops during expansion perform less external work.',
    'Closed clockwise loops produce net positive mechanical work.',
    'Predict gas work W done during expansion.',
    'Process Work (W)',
    'kJ',
    'Select process mode 1–4 and integrate P dV.',
    { p1: 4, v1: 2, v2: 8, gamma: 1.4, tHot: 600, tCold: 300, procMode: 1 }
  ),
  defTopic(
    'isothermal_process',
    'Isothermal Process (PV = const)',
    T,
    'pv_thermodynamics_carnot',
    'Main & Adv',
    'Constant-temperature hyperbola T = const where ΔU = 0 and Q = W = nRT ln(V₂/V₁).',
    [
      'P₂ = P₁ V₁ / V₂; ΔU = 0.',
      'W = Q = P₁ V₁ ln(V₂ / V₁).',
    ],
    'Because temperature stays locked by a heat bath, every joule of heat absorbed goes straight into pushing the piston outward.',
    'Slope of isotherm dP/dV = -P/V (gentler than adiabat -γP/V).',
    'Predict Isothermal Work W in kJ.',
    'Process Work (W)',
    'kJ',
    'W(kJ) = 0.101325 × P₁(atm) × V₁(L) × ln(V₂/V₁).',
    { p1: 4, v1: 2, v2: 8, gamma: 1.4, tHot: 600, tCold: 300, procMode: 1 }
  ),
  defTopic(
    'adiabatic_process',
    'Adiabatic Process (PV^γ = const)',
    T,
    'pv_thermodynamics_carnot',
    'Main & Adv',
    'Insulated expansion (Q = 0) cooling the gas: P₁V₁^γ = P₂V₂^γ, W = (P₁V₁ − P₂V₂)/(γ − 1).',
    [
      'Q = 0 => W = −ΔU = (P₁V₁ − P₂V₂) / (γ − 1).',
      'Adiabat drops steeper than isotherm because internal energy drains to do expansion work.',
    ],
    'Expanding rapidly without heat input forces gas molecules to spend their own thermal motion pushing the piston, cooling the cylinder down.',
    'Watch temperature plummet during adiabatic expansion (T V^(γ−1) = const).',
    'Predict Adiabatic Work W in kJ.',
    'Process Work (W)',
    'kJ',
    'W = (P₁V₁ − P₂V₂)/(γ−1) converted to kJ.',
    { p1: 5, v1: 2, v2: 6, gamma: 1.4, tHot: 600, tCold: 300, procMode: 2 }
  ),
  defTopic(
    'isobaric_process',
    'Isobaric Process (P = const)',
    T,
    'pv_thermodynamics_carnot',
    'JEE Main',
    'Constant-pressure horizontal P–V path: W = P ΔV, ΔU = f/2 P ΔV, Q = (f/2 + 1) P ΔV.',
    [
      'W = P₁ (V₂ − V₁); Q = n C_p ΔT.',
      'Fraction of heat becoming work: W/Q = 1 − 1/γ (2/5 for air, 2/5=40%, 2/7 for diatomic ≈ 28.6%).',
    ],
    'Under a constant weighted piston, expanding requires BOTH heating the gas up and lifting the piston.',
    'Horizontal rectangle area on P–V chart makes work trivial: P(V₂ − V₁).',
    'Predict Isobaric Work W in kJ.',
    'Process Work (W)',
    'kJ',
    'W(kJ) = 0.101325 × P₁ × (V₂ − V₁).',
    { p1: 3, v1: 2, v2: 8, gamma: 1.4, tHot: 600, tCold: 300, procMode: 3 }
  ),
  defTopic(
    'isochoric_process',
    'Isochoric Process (V = const)',
    T,
    'pv_thermodynamics_carnot',
    'JEE Main',
    'Rigid-tank constant-volume heating/cooling where dV = 0 -> W = 0 and ΔQ = ΔU.',
    [
      'Work W = 0 strictly.',
      'All added heat changes internal energy: Q = ΔU = n C_v ΔT.',
    ],
    'With a bolted piston that cannot move, zero mechanical work is possible—heat purely raises internal pressure and temperature.',
    'Vertical line on P–V diagram encloses zero horizontal area.',
    'Predict Carnot theoretical limit η_max.',
    'Carnot Eff (η)',
    '%',
    'η = (1 − T_C/T_H) × 100%.',
    { p1: 4, v1: 4, v2: 4, gamma: 1.4, tHot: 600, tCold: 300, procMode: 4 }
  ),
  defTopic(
    'carnot_engine',
    'Carnot Reversible Heat Engine Cycle',
    T,
    'pv_thermodynamics_carnot',
    'Main & Adv',
    'Ideal 4-stage cycle (2 Isotherms + 2 Adiabats) bounding maximum possible efficiency η = 1 − T_C/T_H.',
    [
      'Carnot Theorem: η_max = 1 − (T_C / T_H) with Kelvin temperatures.',
      'Refrigerator COP_max = T_C / (T_H − T_C).',
    ],
    'No heat engine working between two temperatures can beat Carnot efficiency—you can never convert 100% of heat into work unless sink hits 0 K.',
    'Always convert °C to Kelvin BEFORE computing 1 − T_C/T_H!',
    'Predict Carnot maximum efficiency η in %.',
    'Carnot Eff (η)',
    '%',
    'η = (1 − T_C/T_H)×100.',
    { p1: 6, v1: 2, v2: 8, gamma: 1.4, tHot: 800, tCold: 300, procMode: 1 }
  ),

  // ELECTRICITY AND MAGNETISM
  defTopic(
    'coulombs_law',
    'Coulomb’s Electrostatic Law',
    E,
    'electrostatics_field',
    'JEE Main',
    'Attraction/repulsion F = k q₁q₂ / r² and dipole interaction potential energy.',
    [
      'Force magnitude F = k |q₁ q₂| / r² (k = 8.99×10⁹ N·m²/C²).',
      'Potential Energy U = k q₁ q₂ / r.',
    ],
    'Opposite charges pull inward while like charges shove apart, weakening sharply by 1/r² with separation.',
    'Remember k = 1/(4πε₀) scales inversely by dielectric constant κ inside insulating media.',
    'Predict electrostatic force magnitude |F| in mN.',
    'Coulomb Force |F|',
    'mN',
    'F(N) = 8.99×10⁹ × |q₁q₂|×10⁻¹² / r²; ×1000 for mN.',
    { q1: 4, q2: -2, dist: 1.2 }
  ),
  defTopic(
    'electric_field',
    'Electric Field Lines & Vector Superposition',
    E,
    'electrostatics_field',
    'Main & Adv',
    'Visualize 2-charge electric field vectors, null-point locations, and axial intensity E(x).',
    [
      'E⃗ = E⃗₁ + E⃗₂ = kq₁/r₁² r̂₁ + kq₂/r₂² r̂₂.',
      'Field lines originate on +q and terminate on -q without crossing.',
    ],
    'Electric field shows the exact push per coulomb felt by a tiny +1 C test charge placed at any point in space.',
    'For opposite charges, zero-field null point lies OUTSIDE the pair closer to the smaller-magnitude charge!',
    'Predict net Electric Field E at the exact midpoint (r/2).',
    'Midpoint Field |E|',
    'kN/C',
    '|E_mid| = k |q₁ − q₂| / (r/2)².',
    { q1: 5, q2: -3, dist: 1.0 }
  ),
  defTopic(
    'electric_potential',
    'Electric Potential V(x) & Equipotentials',
    E,
    'electrostatics_field',
    'Main & Adv',
    'Scalar potential superposition V = kq₁/r₁ + kq₂/r₂ and zero-potential points.',
    [
      'V = k (q₁ / r₁ + q₂ / r₂) — keeps algebraic signs of charges!',
      'Electric field points downhill down steepest potential drop: E = −dV/dx.',
    ],
    'Unlike vector forces, electric potential is a pure scalar energy height—plus and minus charges simply add or cancel directly.',
    'Zero potential V = 0 can occur right between opposite charges even where Electric Field E ≠ 0!',
    'Predict Electric Potential V at the midpoint in kV.',
    'Midpoint Potential (V)',
    'kV',
    'V = k(q₁ + q₂)/(r/2).',
    { q1: 6, q2: -2, dist: 1.2 }
  ),
  defTopic(
    'capacitors',
    'Capacitor Energy & Charge Storage',
    E,
    'capacitor_rc',
    'Main & Adv',
    'Inspect stored charge Q = C ε, electrostatic energy U = ½ C ε², and dielectric scaling.',
    [
      'Steady charge Q_max = C ε.',
      'Stored Energy U = ½ C ε² = Q²/(2C).',
    ],
    'A capacitor stores separated + and − charges on facing plates like a tiny fast-acting electric spring.',
    'Wait: half of battery work Qε is always lost as Joule heat during constant-voltage charging!',
    'Predict maximum stored energy U_max in mJ.',
    'Max Energy (U_max)',
    'mJ',
    'U(mJ) = 0.5 × C(μF) × 10⁻⁶ × ε² × 1000.',
    { emf: 12, resK: 20, capUF: 200, mode: 1 }
  ),
  defTopic(
    'capacitor_rc',
    'RC Charging & Discharging Curves',
    E,
    'capacitor_rc',
    'Main & Adv',
    'Live exponential q(t), V_c(t), and decaying current I(t) governed by time constant τ = RC.',
    [
      'Time constant τ = R × C (seconds).',
      'Charging: q(t) = Q₀(1 − e^{-t/τ}), I(t) = (ε/R)e^{-t/τ}.',
      'Discharging: q(t) = Q₀ e^{-t/τ}.',
    ],
    'At t = 0 an empty capacitor acts like a short-circuit wire; as it fills, rising plate voltage chokes current down to zero.',
    'At t = τ, capacitor charges to 63.2% (1 − 1/e) of max voltage during charge, or drops to 36.8% during discharge.',
    'Predict the RC Time Constant τ in seconds.',
    'Time Constant (τ)',
    's',
    'τ = (R in kΩ × 10³) × (C in μF × 10⁻⁶) = R_kΩ × C_μF × 10⁻³.',
    { emf: 12, resK: 25, capUF: 400, mode: 1 }
  ),
  defTopic(
    'ohms_law',
    'Ohm’s Law & V–I Slope',
    E,
    'dc_circuits_bridges',
    'JEE Main',
    'Linear current–voltage proportionality I = V / R_eq and dissipated Joule power P = V² / R_eq.',
    [
      'R_series = R₁ + R₂; V = I R.',
      'Power dissipated P = I² R = V² / R.',
    ],
    'Doubling battery voltage across an ohmic resistor doubles electron drift current proportionally.',
    'Microscopic form: J⃗ = σ E⃗ where conductivity σ = ne²τ/m.',
    'Predict total circuit current I in mA.',
    'Total Current (I)',
    'mA',
    'Calculate R_eq of the 4-resistor bridge and divide V / R_eq.',
    { emf: 12, r1: 10, r2: 20, r3: 15, r4: 30 }
  ),
  defTopic(
    'series_parallel',
    'Series & Parallel Resistor Networks',
    E,
    'dc_circuits_bridges',
    'JEE Main',
    'Solve branch currents and parallel/series equivalent resistance cleanly.',
    [
      'Parallel branch 1: R₁ + R₃ in series or Wheatstone arms.',
      'Series adds R; parallel drops R_eq below the smallest branch resistor.',
    ],
    'Opening parallel paths gives current extra lanes to flow, always lowering overall circuit resistance.',
    'Identical n resistors in parallel yield R/n.',
    'Predict Equivalent Resistance R_eq.',
    'Equiv Resistance (R_eq)',
    'Ω',
    'When balanced (R₁R₄ = R₂R₃), R_eq = (R₁+R₂) || (R₃+R₄).',
    { emf: 12, r1: 10, r2: 20, r3: 15, r4: 30 }
  ),
  defTopic(
    'kirchhoff_laws',
    'Kirchhoff’s KCL & KVL Nodal Analysis',
    E,
    'dc_circuits_bridges',
    'Main & Adv',
    'Unbalanced bridge nodal solver finding exact node potentials V_A, V_B and galvanometer branch current.',
    [
      'KCL at nodes: Σ I_in = Σ I_out.',
      'KVL around loops: Σ ΔV = 0 (conservation of electrostatic energy).',
    ],
    'Charge never piles up at wire junctions (KCL), and walking a closed circuit loop brings voltage back to zero (KVL).',
    'Notice when R₁/R₂ ≠ R₃/R₄, galvanometer branch carries exact current determined by nodal solution!',
    'Predict Galvanometer Bridge Imbalance Voltage ΔV_AB.',
    'Bridge ΔV_AB',
    'V',
    'V_A − V_B using nodal / Thevenin voltage divider.',
    { emf: 12, r1: 10, r2: 30, r3: 20, r4: 20 }
  ),
  defTopic(
    'wheatstone_bridge',
    'Balanced & Unbalanced Wheatstone Bridge',
    E,
    'dc_circuits_bridges',
    'Main & Adv',
    'Tune arms R₁..R₄ to null galvanometer voltage (R₁/R₂ = R₃/R₄) and observe unbalanced current.',
    [
      'Balance condition: R₁ / R₂ = R₃ / R₄ => V_A = V_B and I_g = 0.',
      'Sensitivity peaks when all 4 arms have comparable resistance.',
    ],
    'When left and right voltage dividers match proportions, zero voltage difference exists across the middle meter so no current crosses it.',
    'Once balanced, swapping battery and galvanometer STILL maintains exact balance!',
    'Predict Bridge Imbalance ΔV_AB in Volts.',
    'Bridge ΔV_AB',
    'V',
    'Zero when R₁R₄ = R₂R₃.',
    { emf: 10, r1: 10, r2: 20, r3: 15, r4: 30 }
  ),
  defTopic(
    'meter_bridge',
    'Meter Bridge Null-Point Simulation',
    E,
    'dc_circuits_bridges',
    'JEE Main',
    'Balanced slide-wire Wheatstone application X = R (100 − l) / l (linked to P10 practical too).',
    [
      'Left resistance R₁, Right resistance R₂ -> Null fraction l = R₁/(R₁+R₂).',
    ],
    'Sliding the jockey adjusts two wire lengths until their ratio mirrors the two top resistors.',
    'End corrections α, β shift effective length slightly due to copper-strip solder resistance.',
    'Predict Null Point Balance % along wire.',
    'Equiv Resistance (R_eq)',
    'Ω',
    'Solved from 4-arm resistance.',
    { emf: 6, r1: 12, r2: 18, r3: 10, r4: 15 }
  ),
  defTopic(
    'potentiometer',
    'Potentiometer Zero-Current EMF Balance',
    E,
    'dc_circuits_bridges',
    'Main & Adv',
    'Potential gradient k = V/L measuring true EMF without drawing internal battery current.',
    [
      'Balanced bridge node voltage matches test branch -> zero galvanometer draw.',
    ],
    'Unlike a voltmeter that steals tiny current, a balanced potentiometer draws ZERO current and reads true open-circuit EMF.',
    'Sensitivity increases when wire length L increases (smaller potential gradient k = V/L).',
    'Predict Total Current I in mA.',
    'Total Current (I)',
    'mA',
    'I = V / R_eq.',
    { emf: 12, r1: 20, r2: 20, r3: 30, r4: 30 }
  ),
  defTopic(
    'magnetic_wire',
    'Biot–Savart Magnetic Field Around Wire',
    E,
    'magnetism_force',
    'Main & Adv',
    'Concentric circular B-field lines B = μ₀I / (2πr) obeying Right-Hand Thumb Rule.',
    [
      'B = μ₀ I / (2 π r), where μ₀ = 4π × 10⁻⁷ T·m/A.',
      'Field decays inversely with distance 1/r.',
    ],
    'Electric current wraps concentric magnetic rings around the wire—stronger closer to the copper core.',
    'Inside a thick solid wire of radius R, B grows linearly B ∝ r (Ampère’s law).',
    'Predict Magnetic Field B_wire at radial distance r in μT.',
    'Wire B-Field (B_w)',
    'μT',
    'B(μT) = 0.2 × I(A) / r(m).',
    { current: 15, bField: 0.5, vel: 200, angle: 90, distCm: 5 }
  ),
  defTopic(
    'magnetic_force',
    'Lorentz Magnetic Force (qvB sinθ & IlB sinθ)',
    E,
    'magnetism_force',
    'Main & Adv',
    'Cyclotron radius R_c = mv/(qB), helical pitch at θ ≠ 90°, and force on current-carrying conductor.',
    [
      'F_mag = q v B sinθ (for proton/unit mC) and F_wire = I L B sinθ (per meter).',
      'Cyclotron radius r = mv sinθ / (qB); Period T = 2πm/(qB) independent of speed!',
    ],
    'Magnetic force pushes sideways perpendicular to velocity—curving charged particles into circles or helices without changing their speed.',
    'Helical pitch = (v cosθ) × T = (2πm v cosθ)/(qB).',
    'Predict magnetic force per meter F/L on wire in N/m.',
    'Wire Force/m (F/L)',
    'N/m',
    'F/L = I × B × sinθ.',
    { current: 10, bField: 0.6, vel: 250, angle: 90, distCm: 5 }
  ),
  defTopic(
    'electromagnet',
    'Solenoid & Electromagnet Field Control',
    E,
    'magnetism_force',
    'JEE Main',
    'Compare straight-wire field vs concentrated solenoid B = μ₀ n I field scaling with current.',
    [
      'Solenoid core field B = μ₀ μ_r n I.',
      'Reversing current reverses N/S magnetic poles instantly.',
    ],
    'Coiling wire concentrates field lines down the core, creating an on-demand switchable magnet.',
    'End field of semi-infinite solenoid drops cleanly to half: B_end = ½ μ₀ n I.',
    'Predict wire B-field B_w in μT.',
    'Wire B-Field (B_w)',
    'μT',
    'B_w = 2×10⁻⁷ I / r.',
    { current: 20, bField: 1.0, vel: 150, angle: 90, distCm: 4 }
  ),
  defTopic(
    'emi',
    'Electromagnetic Induction (Φ_B & Induced EMF)',
    E,
    'emi_ac_transformer',
    'Main & Adv',
    'Time-varying flux linkage producing alternating EMF ε = -N dΦ/dt.',
    [
      'Faraday law: |ε| = dΦ_B / dt.',
      'AC Peak EMF induces sinusoidal current lagging/leading by impedance phase φ.',
    ],
    'Changing magnetic flux through any conducting loop forces charges around the loop—steady static flux induces zero voltage!',
    'Total induced charge Δq = ΔΦ / R depends ONLY on net flux change, not how fast it changed!',
    'Predict AC RMS Voltage V_rms in Volts.',
    'V_rms',
    'V',
    'V_rms = V₀ / √2.',
    { vPeak: 220, freq: 50, indMh: 150, capUf: 50, res: 40, turnsRatio: 2 }
  ),
  defTopic(
    'faradays_law',
    'Faraday’s Law of Induction',
    E,
    'emi_ac_transformer',
    'Main & Adv',
    'Quantify rate-of-change of flux & reactive voltage drops V_L = I X_L across coils.',
    [
      'Inductive reactance X_L = 2π f L.',
      'Peak inductive voltage V_L = I₀ X_L.',
    ],
    'Faster oscillations (higher f) change magnetic flux faster, generating larger counter-EMFs inside coils.',
    'Motional EMF in rod B l v comes from Lorentz magnetic separation along moving conductor.',
    'Predict Inductive Reactance X_L in Ω.',
    'Inductive X_L',
    'Ω',
    'X_L = 2π f (L_mH / 1000).',
    { vPeak: 200, freq: 60, indMh: 200, capUf: 50, res: 50, turnsRatio: 1 }
  ),
  defTopic(
    'lenzs_law',
    'Lenz’s Law (Opposition to Flux Change)',
    E,
    'emi_ac_transformer',
    'JEE Main',
    'Energy conservation rule forcing induced current to oppose whatever flux change created it.',
    [
      'ε = − dΦ_B / dt (minus sign = energy conservation).',
      'Phase shift φ tracks inductive (current lags) vs capacitive (current leads) opposition.',
    ],
    'Nature resists magnetic change—trying to shove a magnet into a coil makes the coil push back to brake your hand.',
    'If Lenz’s law didn’t hold, induced currents would reinforce flux forever creating free energy!',
    'Predict RLC Series Impedance Z in Ω.',
    'Impedance (Z)',
    'Ω',
    'Z = √(R² + (X_L − X_C)²).',
    { vPeak: 220, freq: 50, indMh: 250, capUf: 40, res: 30, turnsRatio: 1 }
  ),
  defTopic(
    'ac_circuits',
    'Series RLC Alternating Current & Resonance',
    E,
    'emi_ac_transformer',
    'Main & Adv',
    'Tune frequency f, L, C, R to find X_L = X_C resonance, impedance Z, phase φ, and power factor cosφ.',
    [
      'X_L = ωL, X_C = 1/(ωC), Z = √(R² + (X_L − X_C)²).',
      'Resonant frequency f_r = 1 / (2π √(LC)); Power P_avg = V_rms I_rms cosφ.',
    ],
    'At the exact resonance sweet spot, coil lag and capacitor lead cancel out cleanly, letting maximum current surge through R alone.',
    'Watch Voltage Quality Factor Q = (1/R)√(L/C) magnify coil/capacitor voltage above source voltage!',
    'Predict Series RLC Resonance Frequency f_r in Hz.',
    'Resonance (f_r)',
    'Hz',
    'f_r = 1 / (2π √(L×10⁻³ × C×10⁻⁶)).',
    { vPeak: 220, freq: 50, indMh: 200, capUf: 50, res: 25, turnsRatio: 1 }
  ),
  defTopic(
    'transformers',
    'Ideal Step-Up / Step-Down Transformer',
    E,
    'emi_ac_transformer',
    'Main & Adv',
    'Adjust secondary/primary turns ratio N₂/N₁ to step AC voltage up or down while conserving V₁I₁ = V₂I₂.',
    [
      'V₂ / V₁ = N₂ / N₁; I₂ / I₁ = N₁ / N₂.',
      'Works ONLY on AC (steady DC produces dΦ/dt = 0 -> zero secondary output).',
    ],
    'Stepping voltage up by 10× cuts transmission current by 10×, slashing power-line I²R heat waste by 100×!',
    'Real transformers minimize eddy currents using laminated silicon-steel cores.',
    'Predict Secondary Peak Voltage V₂ in Volts.',
    'Secondary V₂',
    'V',
    'V₂ = V₀ × (N₂/N₁).',
    { vPeak: 220, freq: 50, indMh: 150, capUf: 50, res: 40, turnsRatio: 2.5 }
  ),
  defTopic(
    'galvanometer',
    'Moving Coil Galvanometer & Shunt Conversion',
    E,
    'magnetism_force',
    'Main & Adv',
    'Balance magnetic coil torque NIAB = kθ to inspect current sensitivity and ammeter/voltmeter shunt math.',
    [
      'Magnetic torque τ = N I A B = k θ.',
      'Ammeter shunt S = I_g G / (I − I_g) in parallel.',
    ],
    'Radial pole magnets keep field always perpendicular to coil edges so deflection angle θ stays strictly linear with current!',
    'Linked to P11 practical for full half-deflection resistance measurement.',
    'Predict Lorentz wire force F/L driving the coil arm.',
    'Wire Force/m (F/L)',
    'N/m',
    'F/L = I × B × sinθ.',
    { current: 5, bField: 0.4, vel: 100, angle: 90, distCm: 2 }
  ),

  // OPTICS AND MODERN PHYSICS
  defTopic(
    'reflection',
    'Laws of Reflection & Mirror Optics',
    POPT,
    'refraction_prism_lens',
    'JEE Main',
    'Compare reflected ray geometry θ_r = θ_i with spherical focal imaging.',
    [
      'Angle of incidence equals angle of reflection: θ_i = θ_r.',
      'Incident, reflected ray, and normal lie coplanar.',
    ],
    'Light bounces off smooth mirrors symmetrically so incoming and outgoing angles to the normal always match.',
    'Rotating a mirror by δ rotates the reflected ray by 2δ.',
    'Predict Lens/Mirror Image Distance |v| or Critical Angle.',
    'Refracted / Crit',
    '°',
    'Check Snell/TIR or Lens output.',
    { n1: 1.0, n2: 1.5, incDeg: 35, focalCm: 15, objDistCm: 30, prismA: 60 }
  ),
  defTopic(
    'refraction',
    'Refraction Across Planar Interface',
    POPT,
    'refraction_prism_lens',
    'JEE Main',
    'Watch light bend toward/away from normal as speed changes v = c/n between media n₁ and n₂.',
    [
      'n₁ sin(i) = n₂ sin(r).',
      'Wavelength shifts λ₂ = λ₁ (n₁/n₂) while frequency ν remains invariant.',
    ],
    'Stepping into denser glass slows light down, bending the wavefront toward the normal like a car axle hitting mud at an angle.',
    'Optical path length n × d represents equivalent vacuum distance.',
    'Predict refracted angle r in degrees.',
    'Refracted Angle (r)',
    '°',
    'r = arcsin((n₁/n₂) sin i).',
    { n1: 1.0, n2: 1.5, incDeg: 45, focalCm: 15, objDistCm: 25, prismA: 60 }
  ),
  defTopic(
    'snells_law',
    'Snell’s Law & Critical Threshold',
    POPT,
    'refraction_prism_lens',
    'Main & Adv',
    'Full Snell vector refraction solver with live detection of Total Internal Reflection when n₁ sin i > n₂.',
    [
      'n₁ sin θ₁ = n₂ sin θ₂.',
      'Critical angle θ_c = arcsin(n₂ / n₁) when n₁ > n₂.',
    ],
    'Passing from dense glass into air bends light away from the normal until at θ_c it skims flat along the boundary.',
    'For stacked parallel slabs, n₁ sin i₁ = n₂ sin i₂ = n_k sin i_k directly!',
    'Predict Critical Angle θ_c (or "None" if n₁ ≤ n₂).',
    'Critical Angle (θ_c)',
    '°',
    'θ_c = arcsin(n₂ / n₁).',
    { n1: 1.5, n2: 1.0, incDeg: 40, focalCm: 15, objDistCm: 25, prismA: 60 }
  ),
  defTopic(
    'tir',
    'Total Internal Reflection (Optical Fibers)',
    POPT,
    'refraction_prism_lens',
    'Main & Adv',
    'Exceed θ_c = arcsin(n₂/n₁) to trigger 100% lossless reflection inside denser core.',
    [
      'Requires 1) light travels from denser (n₁) to rarer (n₂), and 2) i > θ_c.',
      'Critical angle for glass–air (n=1.5): θ_c ≈ 41.8°.',
    ],
    'Beyond the critical angle, refraction becomes mathematically impossible (sin r > 1), so 100% of the beam bounces back inside!',
    'Basis of diamond sparkle, Prisms, Mirages, and fiber-optic internet cables.',
    'Predict critical angle θ_c in degrees.',
    'Critical Angle (θ_c)',
    '°',
    'θ_c = arcsin(n₂/n₁).',
    { n1: 1.6, n2: 1.0, incDeg: 45, focalCm: 15, objDistCm: 25, prismA: 60 }
  ),
  defTopic(
    'prism_deviation',
    'Triangular Prism Deviation & δ_min',
    POPT,
    'refraction_prism_lens',
    'Main & Adv',
    'Trace ray angles (i₁, r₁, r₂, e) inside prism of apex A and refractive index n₁.',
    [
      'r₁ + r₂ = A; Total deviation δ = i₁ + e − A.',
      'Minimum deviation δ_min occurs at symmetric passage (i₁ = e): n = sin((A+δ_m)/2) / sin(A/2).',
    ],
    'A glass prism bends the beam twice in the same direction, reaching minimum bending when light cuts symmetrically through the middle.',
    'Emergent ray undergoes TIR at second face if r₁ > A − θ_c.',
    'Predict total prism deviation δ in degrees.',
    'Prism Deviation (δ)',
    '°',
    'Compute r₁ = arcsin(sin i₁ / n), r₂ = A − r₁, e = arcsin(n sin r₂), δ = i₁ + e − A.',
    { n1: 1.5, n2: 1.0, incDeg: 48, focalCm: 15, objDistCm: 25, prismA: 60 }
  ),
  defTopic(
    'lens_formula',
    'Thin Lens Formula & Magnification',
    POPT,
    'refraction_prism_lens',
    'Main & Adv',
    'Sign-convention imaging 1/v − 1/u = 1/f showing real/inverted vs virtual/erect magnification m = v/u.',
    [
      'Cartesian sign convention: object u = −|u|; Converging f > 0, Diverging f < 0.',
      'Image position v = uf / (u + f); Magnification m = v / u.',
    ],
    'Moving an object inside the focal point of a magnifying glass flips the image from inverted real projection to huge upright virtual view.',
    'Minimum distance between object and real screen image on bench = 4f!',
    'Predict image coordinate v in cm.',
    'Image Distance (v)',
    'cm',
    'v = (-|u| × f) / (-|u| + f).',
    { n1: 1.5, n2: 1.0, incDeg: 40, focalCm: 15, objDistCm: 25, prismA: 60 }
  ),
  defTopic(
    'lenses_convex_concave',
    'Convex vs Concave Lens Ray Diagrams',
    POPT,
    'refraction_prism_lens',
    'JEE Main',
    'Flip focal length sign +f (converging) ↔ −f (diverging) to inspect principal rays.',
    [
      'Convex (+f) forms real images when |u| > f; virtual upright when |u| < f.',
      'Concave (−f) ALWAYS produces diminished, upright virtual image between F and O.',
    ],
    'Converging lenses focus parallel sunbeams to a bright real point; diverging lenses spread rays out from a virtual focus behind them.',
    'Power P = 1/f(m) in Diopters; touching lenses add powers P = P₁ + P₂.',
    'Predict lateral magnification m = v/u.',
    'Magnification (m)',
    '×',
    'm = v / (-|u|).',
    { n1: 1.5, n2: 1.0, incDeg: 40, focalCm: -20, objDistCm: 30, prismA: 60 }
  ),
  defTopic(
    'ydse',
    'Young’s Double Slit Interference (YDSE)',
    POPT,
    'ydse_diffraction',
    'Main & Adv',
    'Superpose coherent slits spaced by d onto screen at D showing fringe width β = λD/d & I(y) cos² pattern.',
    [
      'Fringe width β = λ D / d (equal spacing across bright & dark fringes).',
      'Intensity I(y) = 4 I₀ cos²(π y d / (λ D)).',
    ],
    'Light waves from two slits overlap—landing in step yields bright crests, while half-wavelength delay cancels them completely to dark!',
    'Submerging setup in water of index μ shrinks fringe width β′ = β / μ because wavelength shortens.',
    'Predict Fringe Width β in mm.',
    'Fringe Width (β)',
    'mm',
    'β(mm) = (λ_nm × 10⁻⁶) × D(m) / d(mm) × 1000.',
    { lambdaNm: 550, slitMm: 0.5, screenM: 1.5 }
  ),
  defTopic(
    'interference_diffraction',
    'Single-Slit Diffraction & Envelope',
    POPT,
    'ydse_diffraction',
    'Main & Adv',
    'Compare uniform YDSE fringes with Fraunhofer central diffraction peak width 2λD/a.',
    [
      'First diffraction minimum at sinθ = λ / a -> central bright width = 2 λ D / a.',
      'Secondary maxima drop rapidly in intensity (~4.7%, 1.6%).',
    ],
    'Unlike double-slit fringes of uniform brightness, single-slit diffraction packs almost all light into a double-wide central band!',
    'In real YDSE, finite slit width causes missing interference orders whenever d/a = integer.',
    'Predict Central Diffraction Peak Width in mm.',
    'Central Max Width',
    'mm',
    'Width = 2 × λ × D / a.',
    { lambdaNm: 600, slitMm: 0.25, screenM: 1.5 }
  ),
  defTopic(
    'photoelectric_effect',
    'Einstein’s Photoelectric Effect & Stopping Potential',
    POPT,
    'photoelectric_bohr_nuclear',
    'Main & Adv',
    'Photon energy hν = hc/λ vs metal work function φ₀ showing threshold λ₀ and V_stop = (hν − φ₀)/e.',
    [
      'Photon energy E_ph(eV) = 1240 / λ(nm).',
      'Max photoelectron KE: K_max = E_ph − φ₀; Stopping potential V_s = K_max / e.',
    ],
    'Dim ultraviolet light ejects fast electrons immediately, whereas blinding bright red light below cutoff frequency ejects zero electrons!',
    'Notice intensity controls electron COUNT (photocurrent), whereas frequency/λ controls electron SPEED (stopping potential).',
    'Predict Stopping Potential V_s in Volts (0 if below threshold).',
    'Stopping V_s',
    'V',
    'Compute max(0, 1240/λ − φ₀).',
    { lambdaNm: 280, phiEv: 2.3, nUpper: 4, nLower: 2, halfLife: 4, n0: 1000 }
  ),
  defTopic(
    'bohr_model',
    'Bohr Hydrogen Atom & Spectral Transitions',
    POPT,
    'photoelectric_bohr_nuclear',
    'Main & Adv',
    'Quantized orbits r_n = 0.529 n² Å and Balmer/Lyman photon transitions ΔE = 13.6(1/n₁² − 1/n₂²) eV.',
    [
      'Orbit energy E_n = −13.6 / n² eV.',
      'Emitted photon energy ΔE = 13.6 (1/n₁² − 1/n₂²) eV; λ = 1240 / ΔE nm.',
    ],
    'Electrons orbit only on discrete energy rungs—jumping down releases a photon of exact color matching the energy gap.',
    'Total distinct emission lines from level n back to ground: n(n−1)/2.',
    'Predict emitted transition photon wavelength λ_emit in nm.',
    'Bohr Transition λ',
    'nm',
    'Find ΔE = 13.6(1/n₁² − 1/n₂²), then λ = 1240 / ΔE.',
    { lambdaNm: 300, phiEv: 2.3, nUpper: 3, nLower: 2, halfLife: 4, n0: 1000 }
  ),
  defTopic(
    'radioactive_decay',
    'Radioactive Decay N(t) = N₀ e^(-λt) & Activity',
    POPT,
    'photoelectric_bohr_nuclear',
    'Main & Adv',
    'Live stochastic half-life decay curve plotting remaining nuclei N(t), daughter nuclei, and activity.',
    [
      'Decay constant λ_dec = ln(2) / T₁/₂ ≈ 0.693 / T₁/₂.',
      'N(t) = N₀ e^{-λt} = N₀ (1/2)^{t / T₁/₂}.',
    ],
    'After every fixed half-life T₁/₂, half of the surviving unstable nuclei decay—independent of age, temperature, or pressure.',
    'Mean lifetime τ_avg = 1 / λ = 1.44 × T₁/₂.',
    'Predict remaining nuclei N after 2 half-lives.',
    'Decay Const (λ)',
    's⁻¹',
    'Compute ln(2) / T₁/₂.',
    { lambdaNm: 300, phiEv: 2.3, nUpper: 4, nLower: 2, halfLife: 4, n0: 1000 }
  ),
  defTopic(
    'nuclear_reactions',
    'Nuclear Binding Energy & Q-Value',
    POPT,
    'photoelectric_bohr_nuclear',
    'Main & Adv',
    'Mass defect Δm c² = 931.5 MeV/u energy release and daughter recoil momentum balance.',
    [
      'Q-value = (BE_products − BE_reactants) = Δm × 931.5 MeV.',
      'Fe-56 sits near the binding energy peak (~8.8 MeV/nucleon), explaining fusion for light nuclei and fission for heavy nuclei.',
    ],
    'Light nuclei fusing (like H→He in stars) or heavy nuclei splitting (like U-235) both climb toward tighter binding, releasing mass as kinetic energy.',
    'During alpha decay, lighter α particle carries (A−4)/A fraction of total Q kinetic energy!',
    'Predict Decay Constant λ_dec = 0.693 / T₁/₂.',
    'Decay Const (λ)',
    's⁻¹',
    '0.6931 / halfLife.',
    { lambdaNm: 250, phiEv: 2.3, nUpper: 4, nLower: 1, halfLife: 5, n0: 1200 }
  ),
];

export const PHYSICS_SYLLABUS_GROUPS: PhysicsSyllabusGroup[] = [
  'Mechanics',
  'Oscillations and Waves',
  'Fluids',
  'Thermal Physics',
  'Electricity and Magnetism',
  'Optics and Modern Physics',
  'Apparatus Practicals (P01–P19)',
];

// Deterministic solver computing both exact JEE math + live time-series curves + instant animation state
export function runPhysicsSimulation(
  topic: PhysicsTopicDef,
  params: Record<string, number>
): PhysicsSimulationOutput {
  const gVal = (k: string, fb: number) => (params[k] !== undefined ? params[k] : fb);
  const f2 = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : '0.00');
  const f3 = (n: number) => (Number.isFinite(n) ? n.toFixed(3) : '0.000');

  switch (topic.modelId) {
    case 'inclined_plane': {
      const m = gVal('mass', 5);
      const deg = gVal('angle', 30);
      const mu = gVal('mu', 0.2);
      const g = gVal('g', 9.8);
      const v0 = gVal('v0', 0);
      const L = gVal('length', 12);
      const rad = (deg * Math.PI) / 180;
      const mgSin = m * g * Math.sin(rad);
      const N = m * g * Math.cos(rad);
      const fMax = mu * N;
      const isStatic = v0 === 0 && mgSin <= fMax;
      const fActive = isStatic ? mgSin : fMax;
      const a = isStatic ? 0 : (mgSin - fActive) / m;
      // Solve L = v0 t + 0.5 a t^2
      let duration = 4;
      if (a > 0.01) {
        duration = Math.min(8, (-v0 + Math.sqrt(v0 * v0 + 2 * a * L)) / a);
      } else if (v0 > 0 && a < 0) {
        duration = Math.min(6, Math.max(2, -v0 / a));
      }

      const steps: PhysicsCalculationStep[] = [
        { label: 'Gravity Parallel', formula: 'F∥ = m g sinθ', substitution: `${m} × ${g} × sin(${deg}°)`, result: `${f2(mgSin)} N` },
        { label: 'Normal Reaction', formula: 'N = m g cosθ', substitution: `${m} × ${g} × cos(${deg}°)`, result: `${f2(N)} N` },
        { label: isStatic ? 'Static Friction (Holds)' : 'Kinetic Friction', formula: isStatic ? 'f = F∥ ≤ μN' : 'f_k = μ N', substitution: `${mu} × ${f2(N)}`, result: `${f2(fActive)} N (max ${f2(fMax)} N)` },
        { label: 'Net Acceleration', formula: 'a = (F∥ − f) / m', substitution: `(${f2(mgSin)} − ${f2(fActive)}) / ${m}`, result: `${f2(a)} m/s²` },
      ];

      const xPts = [], vPts = [], aPts = [], ePts = [];
      const samples = 40;
      for (let i = 0; i <= samples; i++) {
        const t = (i / samples) * duration;
        const s = Math.min(L, Math.max(0, v0 * t + 0.5 * a * t * t));
        const v = Math.max(0, v0 + a * t);
        xPts.push({ x: Number(t.toFixed(2)), y: Number(s.toFixed(2)) });
        vPts.push({ x: Number(t.toFixed(2)), y: Number(v.toFixed(2)) });
        aPts.push({ x: Number(t.toFixed(2)), y: Number(a.toFixed(2)) });
        ePts.push({ x: Number(t.toFixed(2)), y: Number((0.5 * m * v * v).toFixed(1)) });
      }

      const graphs: GraphTabData[] = [
        {
          id: 'kinematics',
          title: 's–t & v–t Motion',
          xLabel: 't (s)',
          yLabel: 'Value',
          series: [
            { id: 'x', label: 'Displacement s', unit: 'm', color: '#F97316', points: xPts },
            { id: 'v', label: 'Velocity v', unit: 'm/s', color: '#06B6D4', points: vPts },
          ],
        },
        {
          id: 'accel_energy',
          title: 'a–t & KE–t',
          xLabel: 't (s)',
          yLabel: 'Value',
          series: [
            { id: 'a', label: 'Accel a', unit: 'm/s²', color: '#A855F7', points: aPts },
            { id: 'ke', label: 'Kinetic E', unit: 'J', color: '#10B981', points: ePts },
          ],
        },
      ];

      return {
        headlineMetric: { label: 'Net Acceleration (a)', value: f2(a), unit: 'm/s²' },
        secondaryMetrics: [
          { label: 'Normal Force (N)', value: f2(N), unit: 'N' },
          { label: 'Friction (f)', value: f2(fActive), unit: 'N' },
          { label: 'F∥ Component', value: f2(mgSin), unit: 'N' },
          { label: 'Status', value: isStatic ? 'STATIC' : a >= 0 ? 'SLIDING' : 'DECEL', unit: '' },
        ],
        steps,
        graphs,
        durationSeconds: duration,
        stateAtTime: (t: number) => {
          const tc = Math.min(t, duration);
          const s = Math.min(L, Math.max(0, v0 * tc + 0.5 * a * tc * tc));
          const v = Math.max(0, v0 + a * tc);
          return { s, v, a, N, mgSin, fActive, deg, L, progress: s / L, isStatic };
        },
      };
    }

    case 'free_fall_vertical': {
      const H = gVal('height', 45);
      const u0 = gVal('u0', 0);
      const g = gVal('g', 9.8);
      const m = gVal('mass', 2);
      // 0 = H + u0 t - 0.5 g t^2 => 0.5 g t^2 - u0 t - H = 0
      const disc = u0 * u0 + 2 * g * H;
      const tTotal = (u0 + Math.sqrt(disc)) / g;
      const hMax = u0 > 0 ? H + (u0 * u0) / (2 * g) : H;
      const vImpact = Math.sqrt(disc);

      const steps: PhysicsCalculationStep[] = [
        { label: 'Flight Time', formula: '½gt² − u₀t − H = 0', substitution: `t = (${u0} + √(${u0}² + 2×${g}×${H})) / ${g}`, result: `${f2(tTotal)} s` },
        { label: 'Apex Elevation', formula: 'H_max = H + max(0, u₀)²/(2g)', substitution: `${H} + ${u0 > 0 ? f2((u0 * u0) / (2 * g)) : '0'}`, result: `${f2(hMax)} m` },
        { label: 'Impact Speed', formula: 'v_imp = √(u₀² + 2gH)', substitution: `√(${u0}² + 2×${g}×${H})`, result: `${f2(vImpact)} m/s` },
      ];

      const yPts = [], vPts = [], kePts = [], pePts = [];
      const N = 40;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * tTotal;
        const y = Math.max(0, H + u0 * t - 0.5 * g * t * t);
        const v = u0 - g * t;
        yPts.push({ x: Number(t.toFixed(2)), y: Number(y.toFixed(2)) });
        vPts.push({ x: Number(t.toFixed(2)), y: Number(v.toFixed(2)) });
        kePts.push({ x: Number(t.toFixed(2)), y: Number((0.5 * m * v * v).toFixed(1)) });
        pePts.push({ x: Number(t.toFixed(2)), y: Number((m * g * y).toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Time to Impact', value: f2(tTotal), unit: 's' },
        secondaryMetrics: [
          { label: 'Max Height', value: f2(hMax), unit: 'm' },
          { label: 'Impact Speed', value: f2(vImpact), unit: 'm/s' },
          { label: 'Total Energy', value: f2(m * g * hMax), unit: 'J' },
        ],
        steps,
        graphs: [
          { id: 'yt', title: 'Height y–t & v–t', xLabel: 't (s)', yLabel: 'Value', series: [{ id: 'y', label: 'Height y', unit: 'm', color: '#F97316', points: yPts }, { id: 'v', label: 'Velocity v', unit: 'm/s', color: '#06B6D4', points: vPts }] },
          { id: 'et', title: 'Energy KE vs PE', xLabel: 't (s)', yLabel: 'J', series: [{ id: 'ke', label: 'Kinetic KE', unit: 'J', color: '#10B981', points: kePts }, { id: 'pe', label: 'Potential PE', unit: 'J', color: '#A855F7', points: pePts }] },
        ],
        durationSeconds: Math.max(1.5, tTotal),
        stateAtTime: (t) => {
          const tc = Math.min(t, tTotal);
          const y = Math.max(0, H + u0 * tc - 0.5 * g * tc * tc);
          const v = u0 - g * tc;
          return { y, v, hMax, H, progress: tc / tTotal };
        },
      };
    }

    case 'projectile_motion': {
      const u = gVal('u', 25);
      const deg = gVal('angle', 45);
      const h0 = gVal('h0', 0);
      const g = gVal('g', 9.8);
      const rad = (deg * Math.PI) / 180;
      const ux = u * Math.cos(rad);
      const uy = u * Math.sin(rad);
      const tTotal = (uy + Math.sqrt(uy * uy + 2 * g * h0)) / g;
      const R = ux * tTotal;
      const Hmax = h0 + (uy * uy) / (2 * g);

      const steps: PhysicsCalculationStep[] = [
        { label: 'Velocity Components', formula: 'ux = u cosθ, uy = u sinθ', substitution: `ux = ${f2(ux)}, uy = ${f2(uy)}`, result: `m/s` },
        { label: 'Time of Flight', formula: 'T = (uy + √(uy² + 2gh₀)) / g', substitution: `(${f2(uy)} + √(${f2(uy)}² + 2×${g}×${h0})) / ${g}`, result: `${f2(tTotal)} s` },
        { label: 'Max Height & Range', formula: 'H = h₀ + uy²/(2g), R = ux·T', substitution: `${f2(ux)} × ${f2(tTotal)}`, result: `H=${f2(Hmax)} m · R=${f2(R)} m` },
      ];

      const pathPts = [], yPts = [], vyPts = [];
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * tTotal;
        const x = ux * t;
        const y = Math.max(0, h0 + uy * t - 0.5 * g * t * t);
        const vy = uy - g * t;
        pathPts.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
        yPts.push({ x: Number(t.toFixed(2)), y: Number(y.toFixed(1)) });
        vyPts.push({ x: Number(t.toFixed(2)), y: Number(vy.toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Horizontal Range (R)', value: f2(R), unit: 'm' },
        secondaryMetrics: [
          { label: 'Max Height (H)', value: f2(Hmax), unit: 'm' },
          { label: 'Flight Time (T)', value: f2(tTotal), unit: 's' },
          { label: 'Apex Speed (ux)', value: f2(ux), unit: 'm/s' },
        ],
        steps,
        graphs: [
          { id: 'traj', title: 'Trajectory y(x)', xLabel: 'x (m)', yLabel: 'y (m)', series: [{ id: 'yx', label: 'Height y(x)', unit: 'm', color: '#F97316', points: pathPts }] },
          { id: 'vt', title: 'y(t) & vy(t)', xLabel: 't (s)', yLabel: 'Value', series: [{ id: 'yt', label: 'y(t)', unit: 'm', color: '#10B981', points: yPts }, { id: 'vyt', label: 'vy(t)', unit: 'm/s', color: '#06B6D4', points: vyPts }] },
        ],
        durationSeconds: Math.max(1.5, tTotal),
        stateAtTime: (t) => {
          const tc = Math.min(t, tTotal);
          const x = ux * tc;
          const y = Math.max(0, h0 + uy * tc - 0.5 * g * tc * tc);
          const vy = uy - g * tc;
          return { x, y, vx: ux, vy, R, Hmax, h0, tTotal };
        },
      };
    }

    case 'circular_banking': {
      const R = gVal('radius', 50);
      const v = gVal('speed', 20);
      const deg = gVal('bankAngle', 15);
      const mu = gVal('mu', 0.2);
      const m = gVal('mass', 100);
      const g = 9.8;
      const rad = (deg * Math.PI) / 180;
      const omega = v / R;
      const ac = (v * v) / R;
      const Fc = m * ac;
      const vOpt = Math.sqrt(R * g * Math.tan(rad));
      const denom = 1 - mu * Math.tan(rad);
      const vMax = denom > 0.05 ? Math.sqrt((R * g * (Math.tan(rad) + mu)) / denom) : 999;
      const safe = v <= vMax;

      const steps: PhysicsCalculationStep[] = [
        { label: 'Centripetal Force', formula: 'Fc = m v² / R', substitution: `${m} × ${v}² / ${R}`, result: `${f2(Fc)} N (ac=${f2(ac)} m/s²)` },
        { label: 'Ideal Banking Speed', formula: 'v_opt = √(R g tanθ)', substitution: `√(${R} × 9.8 × tan(${deg}°))`, result: `${f2(vOpt)} m/s` },
        { label: 'Max Safe Speed', formula: 'v_max = √[Rg(tanθ+μ)/(1−μtanθ)]', substitution: `μ=${mu}, θ=${deg}°`, result: vMax > 500 ? 'No Skid Limit' : `${f2(vMax)} m/s` },
      ];

      const fcPts = [], speedGrid = [];
      for (let i = 1; i <= 25; i++) {
        const sp = i * 2;
        fcPts.push({ x: sp, y: Number(((m * sp * sp) / R).toFixed(0)) });
        speedGrid.push({ x: sp, y: Number(((sp * sp) / R).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Centripetal Force (Fc)', value: f2(Fc), unit: 'N' },
        secondaryMetrics: [
          { label: 'Ideal Banking Speed', value: f2(vOpt), unit: 'm/s' },
          { label: 'Max Safe Speed', value: vMax > 500 ? '∞' : f2(vMax), unit: 'm/s' },
          { label: 'Cornering Status', value: safe ? 'SAFE GRIP' : 'SKID RISK', unit: '' },
        ],
        steps,
        graphs: [
          { id: 'fcv', title: 'Fc vs Speed v', xLabel: 'v (m/s)', yLabel: 'Fc (N)', series: [{ id: 'fc', label: 'Fc(v)', unit: 'N', color: '#F97316', points: fcPts }] },
          { id: 'acv', title: 'ac vs Speed v', xLabel: 'v (m/s)', yLabel: 'm/s²', series: [{ id: 'ac', label: 'ac = v²/R', unit: 'm/s²', color: '#06B6D4', points: speedGrid }] },
        ],
        durationSeconds: 4,
        stateAtTime: (t) => ({ theta: omega * t * 0.6, v, R, ac, Fc, safe, deg }),
      };
    }

    case 'newtons_laws_friction': {
      const m = gVal('mass', 10);
      const F = gVal('force', 60);
      const deg = gVal('pullAngle', 0);
      const muS = gVal('muS', 0.4);
      const muK = gVal('muK', 0.3);
      const g = 9.8;
      const rad = (deg * Math.PI) / 180;
      const Fx = F * Math.cos(rad);
      const Fy = F * Math.sin(rad);
      const N = Math.max(0, m * g - Fy);
      const fSmax = muS * N;
      const moving = Fx > fSmax;
      const fActive = moving ? muK * N : Fx;
      const a = moving ? (Fx - fActive) / m : 0;

      const steps: PhysicsCalculationStep[] = [
        { label: 'Normal Force', formula: 'N = mg − F sinθ', substitution: `${m}×9.8 − ${F} sin(${deg}°)`, result: `${f2(N)} N` },
        { label: 'Static Limit', formula: 'f_s,max = μs N', substitution: `${muS} × ${f2(N)}`, result: `${f2(fSmax)} N` },
        { label: 'Motion Decision', formula: moving ? 'Fx > f_s,max -> Slips (fk = μkN)' : 'Fx ≤ f_s,max -> Static', substitution: `Fx=${f2(Fx)} N, f=${f2(fActive)} N`, result: `a = ${f2(a)} m/s²` },
      ];

      const fCurve = [], xt = [], vt = [];
      for (let fp = 0; fp <= 150; fp += 5) {
        const fxP = fp * Math.cos(rad);
        const nP = Math.max(0, m * g - fp * Math.sin(rad));
        const frP = fxP > muS * nP ? muK * nP : fxP;
        fCurve.push({ x: fp, y: Number(frP.toFixed(1)) });
      }
      for (let i = 0; i <= 30; i++) {
        const t = i * 0.15;
        xt.push({ x: Number(t.toFixed(2)), y: Number((0.5 * a * t * t).toFixed(2)) });
        vt.push({ x: Number(t.toFixed(2)), y: Number((a * t).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Net Acceleration (a)', value: f2(a), unit: 'm/s²' },
        secondaryMetrics: [
          { label: 'Friction Force (f)', value: f2(fActive), unit: 'N' },
          { label: 'Normal (N)', value: f2(N), unit: 'N' },
          { label: 'State', value: moving ? 'SLIDING' : 'STATIC', unit: '' },
        ],
        steps,
        graphs: [
          { id: 'fric', title: 'Friction f vs Pull F', xLabel: 'F (N)', yLabel: 'f (N)', series: [{ id: 'f', label: 'Friction f', unit: 'N', color: '#F97316', points: fCurve }] },
          { id: 'kin', title: 'x(t) & v(t)', xLabel: 't (s)', yLabel: 'Value', series: [{ id: 'x', label: 'Displacement', unit: 'm', color: '#10B981', points: xt }, { id: 'v', label: 'Speed', unit: 'm/s', color: '#06B6D4', points: vt }] },
        ],
        durationSeconds: 4.5,
        stateAtTime: (t) => ({ s: Math.min(12, 0.5 * a * t * t), v: a * t, moving, F, deg, fActive, N }),
      };
    }

    case 'pulley_atwood_blocks': {
      const m1 = gVal('m1', 8);
      const m2 = gVal('m2', 5);
      const pI = gVal('pulleyI', 0);
      const g = gVal('g', 9.8);
      const dir = m1 >= m2 ? 1 : -1;
      const a = (Math.abs(m1 - m2) * g) / (m1 + m2 + pI);
      const T1 = dir === 1 ? m1 * (g - a) : m1 * (g + a);
      const T2 = dir === 1 ? m2 * (g + a) : m2 * (g - a);

      const steps: PhysicsCalculationStep[] = [
        { label: 'System Acceleration', formula: 'a = |m₁ − m₂|g / (m₁ + m₂ + I/R²)', substitution: `|${m1}−${m2}|×${g} / (${m1}+${m2}+${pI})`, result: `${f2(a)} m/s²` },
        { label: 'Left Tension T₁', formula: dir === 1 ? 'T₁ = m₁(g − a)' : 'T₁ = m₁(g + a)', substitution: `${m1}×(${g}${dir === 1 ? '−' : '+'}${f2(a)})`, result: `${f2(T1)} N` },
        { label: 'Right Tension T₂', formula: dir === 1 ? 'T₂ = m₂(g + a)' : 'T₂ = m₂(g − a)', substitution: `${m2}×(${g}${dir === 1 ? '+' : '−'}${f2(a)})`, result: `${f2(T2)} N` },
      ];

      const vt = [], xt = [];
      for (let i = 0; i <= 30; i++) {
        const t = i * 0.1;
        xt.push({ x: Number(t.toFixed(2)), y: Number((0.5 * a * t * t).toFixed(2)) });
        vt.push({ x: Number(t.toFixed(2)), y: Number((a * t).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'System Acceleration (a)', value: f2(a), unit: 'm/s²' },
        secondaryMetrics: [
          { label: 'Tension (T₁)', value: f2(T1), unit: 'N' },
          { label: 'Tension (T₂)', value: f2(T2), unit: 'N' },
          { label: 'Net Torque ΔT', value: f2(Math.abs(T1 - T2)), unit: 'N' },
        ],
        steps,
        graphs: [
          { id: 'atw', title: 'Travel s(t) & v(t)', xLabel: 't (s)', yLabel: 'Value', series: [{ id: 's', label: 'Shift s', unit: 'm', color: '#F97316', points: xt }, { id: 'v', label: 'Speed v', unit: 'm/s', color: '#06B6D4', points: vt }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ shift: dir * Math.min(2.2, 0.5 * a * t * t), v: a * t, m1, m2, T1, T2 }),
      };
    }

    case 'wedge_block': {
      const m = gVal('m', 4);
      const M = gVal('M', 12);
      const deg = gVal('angle', 37);
      const g = gVal('g', 9.8);
      const rad = (deg * Math.PI) / 180;
      const sin = Math.sin(rad);
      const cos = Math.cos(rad);
      const denom = M + m * sin * sin;
      const A = (m * g * sin * cos) / denom;
      const aRel = ((M + m) * g * sin) / denom;
      const N = (M * m * g * cos) / denom;

      const steps: PhysicsCalculationStep[] = [
        { label: 'Normal Reaction', formula: 'N = M m g cosθ / (M + m sin²θ)', substitution: `${M}×${m}×${g}cos(${deg}°)/${f2(denom)}`, result: `${f2(N)} N` },
        { label: 'Wedge Recoil A', formula: 'A = m g sinθ cosθ / (M + m sin²θ)', substitution: `${f2(m * g * sin * cos)} / ${f2(denom)}`, result: `${f2(A)} m/s²` },
        { label: 'Block Relative Accel', formula: 'a_rel = (M + m)g sinθ / (M + m sin²θ)', substitution: `${M + m}×${g}sin(${deg}°)/${f2(denom)}`, result: `${f2(aRel)} m/s²` },
      ];

      const wPts = [], bPts = [];
      for (let i = 0; i <= 30; i++) {
        const t = i * 0.08;
        wPts.push({ x: Number(t.toFixed(2)), y: Number((0.5 * A * t * t).toFixed(2)) });
        bPts.push({ x: Number(t.toFixed(2)), y: Number((0.5 * aRel * t * t).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Wedge Acceleration (A)', value: f2(A), unit: 'm/s²' },
        secondaryMetrics: [
          { label: 'Block a_rel', value: f2(aRel), unit: 'm/s²' },
          { label: 'Normal (N)', value: f2(N), unit: 'N' },
        ],
        steps,
        graphs: [
          { id: 'wedge', title: 'Wedge vs Block Shift', xLabel: 't (s)', yLabel: 'm', series: [{ id: 'w', label: 'Wedge |X|', unit: 'm', color: '#A855F7', points: wPts }, { id: 'b', label: 'Block s_rel', unit: 'm', color: '#F97316', points: bPts }] },
        ],
        durationSeconds: 2.4,
        stateAtTime: (t) => ({ wedgeShift: Math.min(2.5, 0.5 * A * t * t), relSlide: Math.min(4.5, 0.5 * aRel * t * t), deg }),
      };
    }

    case 'work_energy_spring': {
      const m = gVal('mass', 2);
      const k = gVal('k', 200);
      const v0 = gVal('v0', 8);
      const mu = gVal('mu', 0);
      const g = 9.8;
      // 0.5 k x^2 + mu m g x - 0.5 m v0^2 = 0
      const A = 0.5 * k;
      const B = mu * m * g;
      const C = -0.5 * m * v0 * v0;
      const xMax = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
      const Tspring = 2 * Math.PI * Math.sqrt(m / k);
      const omega = Math.sqrt(k / m);
      const wFric = -mu * m * g * xMax;

      const fxPts = [], kePts = [], pePts = [];
      for (let i = 0; i <= 30; i++) {
        const frac = i / 30;
        const x = frac * xMax;
        fxPts.push({ x: Number(x.toFixed(3)), y: Number((k * x).toFixed(1)) });
        const t = frac * (Tspring / 2);
        const curX = xMax * Math.sin(Math.min(Math.PI / 2, omega * t));
        const pe = 0.5 * k * curX * curX;
        const ke = Math.max(0, 0.5 * m * v0 * v0 - pe - mu * m * g * curX);
        kePts.push({ x: Number(t.toFixed(2)), y: Number(ke.toFixed(1)) });
        pePts.push({ x: Number(t.toFixed(2)), y: Number(pe.toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Max Compression (x_max)', value: f3(xMax), unit: 'm' },
        secondaryMetrics: [
          { label: 'Time Period (T)', value: f2(Tspring), unit: 's' },
          { label: 'Initial KE', value: f2(0.5 * m * v0 * v0), unit: 'J' },
          { label: 'Friction Heat |Wf|', value: f2(Math.abs(wFric)), unit: 'J' },
        ],
        steps: [
          { label: 'Initial Kinetic Energy', formula: 'K₀ = ½ m v₀²', substitution: `0.5 × ${m} × ${v0}²`, result: `${f2(0.5 * m * v0 * v0)} J` },
          { label: 'Work–Energy Balance', formula: '½kx² + μmgx = K₀', substitution: `${0.5 * k}x² + ${f2(B)}x − ${f2(-C)} = 0`, result: `x_max = ${f3(xMax)} m` },
          { label: 'Spring Natural Period', formula: 'T = 2π √(m/k)', substitution: `2π √(${m}/${k})`, result: `${f2(Tspring)} s` },
        ],
        graphs: [
          { id: 'fx', title: 'Spring Force F–x', xLabel: 'x (m)', yLabel: 'F (N)', series: [{ id: 'f', label: 'Restoring F', unit: 'N', color: '#F97316', points: fxPts }] },
          { id: 'e', title: 'KE vs Elastic PE', xLabel: 't (s)', yLabel: 'J', series: [{ id: 'ke', label: 'KE', unit: 'J', color: '#10B981', points: kePts }, { id: 'pe', label: 'Spring PE', unit: 'J', color: '#06B6D4', points: pePts }] },
        ],
        durationSeconds: Math.max(2, Tspring),
        stateAtTime: (t) => {
          const damp = Math.exp(-mu * 0.4 * t);
          const comp = xMax * Math.abs(Math.sin(omega * t)) * damp;
          return { comp, xMax, ke: 0.5 * m * v0 * v0 * Math.pow(Math.cos(omega * t), 2) * damp };
        },
      };
    }

    case 'collisions_com': {
      const m1 = gVal('m1', 4);
      const u1 = gVal('u1', 10);
      const m2 = gVal('m2', 2);
      const u2 = gVal('u2', 0);
      const e = gVal('e', 1);
      const vCom = (m1 * u1 + m2 * u2) / (m1 + m2);
      const v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2);
      const v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2);
      const muRed = (m1 * m2) / (m1 + m2);
      const dKE = 0.5 * muRed * (u1 - u2) * (u1 - u2) * (1 - e * e);

      const tColl = 1.2;
      const x1Pts = [], x2Pts = [], comPts = [];
      for (let i = 0; i <= 32; i++) {
        const t = i * 0.1;
        const xCom = vCom * t;
        const x1 = t <= tColl ? u1 * (t - tColl) : v1 * (t - tColl);
        const x2 = t <= tColl ? u2 * (t - tColl) : v2 * (t - tColl);
        x1Pts.push({ x: Number(t.toFixed(2)), y: Number(x1.toFixed(2)) });
        x2Pts.push({ x: Number(t.toFixed(2)), y: Number(x2.toFixed(2)) });
        comPts.push({ x: Number(t.toFixed(2)), y: Number((xCom - vCom * tColl).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Final Speed v₁ / v₂', value: `${f2(v1)} / ${f2(v2)}`, unit: 'm/s' },
        secondaryMetrics: [
          { label: 'Final v₁', value: f2(v1), unit: 'm/s' },
          { label: 'Final v₂', value: f2(v2), unit: 'm/s' },
          { label: 'V_com', value: f2(vCom), unit: 'm/s' },
          { label: 'KE Lost', value: f2(dKE), unit: 'J' },
        ],
        steps: [
          { label: 'COM Velocity', formula: 'V_com = (m₁u₁+m₂u₂)/(m₁+m₂)', substitution: `(${m1}×${u1}+${m2}×${u2})/${m1 + m2}`, result: `${f2(vCom)} m/s` },
          { label: 'Post-Impact Velocities', formula: 'v₂ − v₁ = e(u₁ − u₂)', substitution: `e = ${e}`, result: `v₁=${f2(v1)} m/s · v₂=${f2(v2)} m/s` },
          { label: 'Energy Dissipation', formula: 'ΔKE = ½ μ_red (u₁−u₂)²(1−e²)', substitution: `μ_red=${f2(muRed)} kg`, result: `${f2(dKE)} J` },
        ],
        graphs: [
          { id: 'pos', title: 'Positions x₁, x₂ & COM', xLabel: 't (s)', yLabel: 'x (m)', series: [{ id: 'x1', label: 'Mass 1', unit: 'm', color: '#F97316', points: x1Pts }, { id: 'x2', label: 'Mass 2', unit: 'm', color: '#06B6D4', points: x2Pts }, { id: 'com', label: 'COM', unit: 'm', color: '#10B981', points: comPts }] },
        ],
        durationSeconds: 3.2,
        stateAtTime: (t) => {
          const hit = t >= tColl;
          const rel1 = hit ? v1 * (t - tColl) : u1 * (t - tColl);
          const rel2 = hit ? v2 * (t - tColl) : u2 * (t - tColl);
          return { rel1, rel2, hit, m1, m2, v1, v2, vCom };
        },
      };
    }

    case 'rotational_rolling': {
      const m = gVal('mass', 5);
      const R = gVal('radius', 0.4);
      const deg = gVal('angle', 30);
      const beta = gVal('shapeFactor', 0.5);
      const tau = gVal('torque', 0);
      const g = 9.8;
      const rad = (deg * Math.PI) / 180;
      const I = beta * m * R * R;
      const aCm = (g * Math.sin(rad)) / (1 + beta) + tau / (m * R * (1 + beta));
      const fReq = (beta / (1 + beta)) * m * g * Math.sin(rad);
      const vAt5 = Math.sqrt(2 * aCm * 5);

      const vPts = [], wPts = [];
      for (let i = 0; i <= 30; i++) {
        const t = i * 0.1;
        vPts.push({ x: Number(t.toFixed(2)), y: Number((aCm * t).toFixed(2)) });
        wPts.push({ x: Number(t.toFixed(2)), y: Number(((aCm * t) / R).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Rolling Accel (a_cm)', value: f2(aCm), unit: 'm/s²' },
        secondaryMetrics: [
          { label: 'Moment of Inertia (I)', value: f3(I), unit: 'kg·m²' },
          { label: 'Final v_cm (at s=5m)', value: f2(vAt5), unit: 'm/s' },
          { label: 'Static Grip f_s', value: f2(fReq), unit: 'N' },
        ],
        steps: [
          { label: 'Moment of Inertia', formula: 'I = β m R²', substitution: `${beta} × ${m} × ${R}²`, result: `${f3(I)} kg·m²` },
          { label: 'Pure Rolling Accel', formula: 'a_cm = g sinθ / (1 + β)', substitution: `9.8 sin(${deg}°) / (1 + ${beta})`, result: `${f2(aCm)} m/s²` },
          { label: 'Rotational Energy Share', formula: 'K_rot / K_tot = β / (1 + β)', substitution: `${beta} / ${f2(1 + beta)}`, result: `${f2((beta / (1 + beta)) * 100)}%` },
        ],
        graphs: [
          { id: 'roll', title: 'v_cm(t) & ω(t)', xLabel: 't (s)', yLabel: 'Value', series: [{ id: 'v', label: 'v_cm', unit: 'm/s', color: '#F97316', points: vPts }, { id: 'w', label: 'ω', unit: 'rad/s', color: '#A855F7', points: wPts }] },
        ],
        durationSeconds: 3.0,
        stateAtTime: (t) => {
          const s = Math.min(8, 0.5 * aCm * t * t);
          return { s, angleSpin: s / R, deg, beta };
        },
      };
    }

    case 'gravitation_kepler': {
      const M24 = gVal('massPlanet', 5.97);
      const r6 = gVal('orbitR', 12.8);
      const ecc = gVal('eccentricity', 0.2);
      const G = 6.674e-11;
      const M = M24 * 1e24;
      const a = r6 * 1e6;
      const gLocal = (G * M) / (a * a);
      const vOrbKm = Math.sqrt((G * M) / a) / 1000;
      const vEscKm = Math.sqrt((2 * G * M) / a) / 1000;
      const Tsec = 2 * Math.PI * Math.sqrt((a * a * a) / (G * M));
      const Thours = Tsec / 3600;

      const rPts = [], vPts = [];
      for (let i = 0; i <= 40; i++) {
        const theta = (i / 40) * Math.PI * 2;
        const r = (a * (1 - ecc * ecc)) / (1 + ecc * Math.cos(theta));
        const vVis = Math.sqrt(G * M * (2 / r - 1 / a)) / 1000;
        rPts.push({ x: Math.round((theta * 180) / Math.PI), y: Number((r / 1e6).toFixed(2)) });
        vPts.push({ x: Math.round((theta * 180) / Math.PI), y: Number(vVis.toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Orbital Speed (v_o)', value: f2(vOrbKm), unit: 'km/s' },
        secondaryMetrics: [
          { label: 'Escape Velocity (v_esc)', value: f2(vEscKm), unit: 'km/s' },
          { label: 'Orbital Period (T)', value: f2(Thours), unit: 'hr' },
          { label: 'Local Gravity g(r)', value: f2(gLocal), unit: 'm/s²' },
        ],
        steps: [
          { label: 'Orbital Velocity', formula: 'v_o = √(GM / r)', substitution: `√(6.674e-11×${M24}e24 / ${r6}e6)`, result: `${f2(vOrbKm)} km/s` },
          { label: 'Escape Velocity', formula: 'v_esc = √2 v_o', substitution: `1.414 × ${f2(vOrbKm)}`, result: `${f2(vEscKm)} km/s` },
          { label: 'Kepler 3rd Law', formula: 'T = 2π √(a³/GM)', substitution: `a = ${r6}×10⁶ m`, result: `${f2(Thours)} hours` },
        ],
        graphs: [
          { id: 'orb', title: 'Radius & Speed vs Angle θ', xLabel: 'θ (°)', yLabel: 'Value', series: [{ id: 'r', label: 'r (10⁶ m)', unit: 'Mm', color: '#06B6D4', points: rPts }, { id: 'v', label: 'v (km/s)', unit: 'km/s', color: '#F97316', points: vPts }] },
        ],
        durationSeconds: 6,
        stateAtTime: (t) => {
          const ang = (t / 6) * Math.PI * 2;
          const rNorm = (1 - ecc * ecc) / (1 + ecc * Math.cos(ang));
          return { ang, ecc, rNorm };
        },
      };
    }

    case 'pendulum_shm': {
      const L = gVal('length', 1.2);
      const ampDeg = gVal('ampDeg', 12);
      const g = gVal('g', 9.8);
      const m = gVal('mass', 1);
      const omega = Math.sqrt(g / L);
      const T = (2 * Math.PI) / omega;
      const ampRad = (ampDeg * Math.PI) / 180;
      const A = L * ampRad;
      const vMax = omega * A;
      const E = m * g * L * (1 - Math.cos(ampRad));

      const xPts = [], vPts = [], kePts = [], pePts = [];
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * T * 2;
        const x = A * Math.cos(omega * t);
        const v = -vMax * Math.sin(omega * t);
        const ke = 0.5 * m * v * v;
        const pe = Math.max(0, E - ke);
        xPts.push({ x: Number(t.toFixed(2)), y: Number(x.toFixed(3)) });
        vPts.push({ x: Number(t.toFixed(2)), y: Number(v.toFixed(2)) });
        kePts.push({ x: Number(t.toFixed(2)), y: Number(ke.toFixed(3)) });
        pePts.push({ x: Number(t.toFixed(2)), y: Number(pe.toFixed(3)) });
      }

      return {
        headlineMetric: { label: 'Time Period (T)', value: f2(T), unit: 's' },
        secondaryMetrics: [
          { label: 'Angular Freq (ω)', value: f2(omega), unit: 'rad/s' },
          { label: 'Max Speed (v_max)', value: f2(vMax), unit: 'm/s' },
          { label: 'Total Energy (E)', value: f3(E), unit: 'J' },
        ],
        steps: [
          { label: 'Angular Frequency', formula: 'ω = √(g / L)', substitution: `√(${g} / ${L})`, result: `${f2(omega)} rad/s` },
          { label: 'Time Period', formula: 'T = 2π √(L / g)', substitution: `2π / ${f2(omega)}`, result: `${f2(T)} s` },
          { label: 'SHM Kinematics & Energy', formula: 'v_max = Aω, E ≈ ½mgLθ₀²', substitution: `A=${f3(A)} m`, result: `v_max=${f2(vMax)} m/s` },
        ],
        graphs: [
          { id: 'shm_xv', title: 'x(t) & v(t)', xLabel: 't (s)', yLabel: 'Value', series: [{ id: 'x', label: 'Disp x (m)', unit: 'm', color: '#F97316', points: xPts }, { id: 'v', label: 'Vel v (m/s)', unit: 'm/s', color: '#06B6D4', points: vPts }] },
          { id: 'shm_e', title: 'KE(t) & PE(t)', xLabel: 't (s)', yLabel: 'J', series: [{ id: 'ke', label: 'KE', unit: 'J', color: '#10B981', points: kePts }, { id: 'pe', label: 'PE', unit: 'J', color: '#A855F7', points: pePts }] },
        ],
        durationSeconds: Math.max(2, T * 2),
        stateAtTime: (t) => ({ theta: ampRad * Math.cos(omega * t), L, ampRad }),
      };
    }

    case 'waves_standing': {
      const T = gVal('tension', 100);
      const muG = gVal('muLine', 4);
      const L = gVal('length', 2);
      const n = Math.round(gVal('harmonic', 3));
      const amp = gVal('amp', 12);
      const muKg = muG / 1000;
      const vWave = Math.sqrt(T / muKg);
      const lambda = (2 * L) / n;
      const freq = vWave / lambda;

      const envPos = [], envNeg = [];
      for (let i = 0; i <= 50; i++) {
        const x = (i / 50) * L;
        const yEnv = amp * Math.sin((n * Math.PI * x) / L);
        envPos.push({ x: Number(x.toFixed(2)), y: Number(yEnv.toFixed(2)) });
        envNeg.push({ x: Number(x.toFixed(2)), y: Number((-yEnv).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Resonant Freq (f_n)', value: f2(freq), unit: 'Hz' },
        secondaryMetrics: [
          { label: 'Wave Speed (v)', value: f2(vWave), unit: 'm/s' },
          { label: 'Wavelength (λ_n)', value: f2(lambda), unit: 'm' },
          { label: 'Nodes / Antinodes', value: `${n + 1} / ${n}`, unit: '' },
        ],
        steps: [
          { label: 'String Wave Speed', formula: 'v = √(T / μ)', substitution: `√(${T} / ${muKg.toFixed(4)})`, result: `${f2(vWave)} m/s` },
          { label: 'Harmonic Wavelength', formula: 'λ_n = 2L / n', substitution: `2×${L} / ${n}`, result: `${f2(lambda)} m` },
          { label: 'Standing Frequency', formula: 'f_n = v / λ_n', substitution: `${f2(vWave)} / ${f2(lambda)}`, result: `${f2(freq)} Hz` },
        ],
        graphs: [
          { id: 'env', title: 'Standing Wave Spatial Envelope', xLabel: 'x (m)', yLabel: 'y (mm)', series: [{ id: 'ep', label: '+2A sin(kx)', unit: 'mm', color: '#F97316', points: envPos }, { id: 'en', label: '-2A sin(kx)', unit: 'mm', color: '#06B6D4', points: envNeg }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ phase: Math.cos(t * 7), n, L, amp }),
      };
    }

    case 'doppler_sound': {
      const f0 = gVal('f0', 500);
      const vs = gVal('vs', 34);
      const vo = gVal('vo', 0);
      const c = gVal('vSound', 340);
      const denom = Math.max(5, c - vs);
      const fObs = f0 * ((c + vo) / denom);
      const lambdaFront = denom / f0;
      const lambdaBack = (c + vs) / f0;

      const fSweep = [];
      for (let vSrc = -60; vSrc <= 140; vSrc += 10) {
        fSweep.push({ x: vSrc, y: Number((f0 * ((c + vo) / Math.max(10, c - vSrc))).toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Observed Freq (f′)', value: f2(fObs), unit: 'Hz' },
        secondaryMetrics: [
          { label: 'Front Wavelength (λ′)', value: f3(lambdaFront), unit: 'm' },
          { label: 'Rear Wavelength', value: f3(lambdaBack), unit: 'm' },
          { label: 'Pitch Shift Δf', value: `${fObs >= f0 ? '+' : ''}${f2(fObs - f0)}`, unit: 'Hz' },
        ],
        steps: [
          { label: 'Doppler Shift Formula', formula: 'f′ = f₀ (c + v_o) / (c − v_s)', substitution: `${f0}×(${c}+${vo})/(${c}−${vs})`, result: `${f2(fObs)} Hz` },
          { label: 'Compressed Front λ′', formula: 'λ′ = (c − v_s) / f₀', substitution: `(${c}−${vs}) / ${f0}`, result: `${f3(lambdaFront)} m` },
        ],
        graphs: [
          { id: 'dop', title: 'Observed f′ vs Source Speed v_s', xLabel: 'v_s (m/s)', yLabel: 'f′ (Hz)', series: [{ id: 'f', label: 'Apparent f′', unit: 'Hz', color: '#F97316', points: fSweep }] },
        ],
        durationSeconds: 4,
        stateAtTime: (t) => ({ t, vs, vo, c, fObs, f0 }),
      };
    }

    case 'fluid_pressure_buoyancy': {
      const rhoF = gVal('rhoFluid', 1000);
      const rhoS = gVal('rhoObj', 750);
      const volL = gVal('volLitre', 10);
      const h = gVal('depth', 5);
      const g = 9.8;
      const volM3 = volL * 1e-3;
      const weight = rhoS * volM3 * g;
      const maxFb = rhoF * volM3 * g;
      const floats = rhoS <= rhoF;
      const subPct = floats ? (rhoS / rhoF) * 100 : 100;
      const activeFb = floats ? weight : maxFb;
      const gaugeKpa = (rhoF * g * h) / 1000;

      const pPts = [];
      for (let d = 0; d <= 20; d += 1) {
        pPts.push({ x: d, y: Number(((rhoF * g * d) / 1000).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Buoyant Force (F_B)', value: f2(activeFb), unit: 'N' },
        secondaryMetrics: [
          { label: 'Submerged %', value: f2(subPct), unit: '%' },
          { label: 'Gauge Pressure (ΔP)', value: f2(gaugeKpa), unit: 'kPa' },
          { label: 'Float Status', value: floats ? 'FLOATS' : 'SINKS', unit: '' },
        ],
        steps: [
          { label: 'Object Weight', formula: 'W = ρ_s V g', substitution: `${rhoS} × ${volM3} × 9.8`, result: `${f2(weight)} N` },
          { label: 'Buoyancy / Floatation', formula: floats ? 'f_sub = ρ_s / ρ_f' : 'F_B = ρ_f V g', substitution: `${rhoS} vs ${rhoF}`, result: `${f2(subPct)}% sub · F_B=${f2(activeFb)} N` },
          { label: 'Hydrostatic Pressure', formula: 'ΔP = ρ_f g h', substitution: `${rhoF} × 9.8 × ${h}`, result: `${f2(gaugeKpa)} kPa` },
        ],
        graphs: [
          { id: 'hydro', title: 'Pressure ΔP vs Depth h', xLabel: 'Depth (m)', yLabel: 'kPa', series: [{ id: 'p', label: 'Gauge ΔP', unit: 'kPa', color: '#06B6D4', points: pPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ subPct, floats, bob: floats ? Math.sin(t * 2.5) * 4 : Math.min(1, t / 2.5), h }),
      };
    }

    case 'bernoulli_torricelli': {
      const H = gVal('H', 6);
      const h = Math.min(H - 0.1, gVal('hHole', 2));
      const d1 = gVal('d1', 10);
      const d2 = gVal('d2', 4);
      const v1 = gVal('v1', 2);
      const g = 9.8;
      const v2 = v1 * Math.pow(d1 / d2, 2);
      const dPKpa = (0.5 * 1000 * (v2 * v2 - v1 * v1)) / 1000;
      const vJet = Math.sqrt(2 * g * Math.max(0.1, H - h));
      const Rjet = 2 * Math.sqrt(h * Math.max(0.1, H - h));

      const rCurve = [];
      for (let hh = 0.2; hh <= H - 0.1; hh += (H - 0.3) / 25) {
        rCurve.push({ x: Number(hh.toFixed(2)), y: Number((2 * Math.sqrt(hh * (H - hh))).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Efflux Range (R)', value: f2(Rjet), unit: 'm' },
        secondaryMetrics: [
          { label: 'Throat Speed (v₂)', value: f2(v2), unit: 'm/s' },
          { label: 'Venturi ΔP', value: f2(dPKpa), unit: 'kPa' },
          { label: 'Jet Speed (v_jet)', value: f2(vJet), unit: 'm/s' },
        ],
        steps: [
          { label: 'Continuity Speed', formula: 'v₂ = v₁ (d₁ / d₂)²', substitution: `${v1} × (${d1}/${d2})²`, result: `${f2(v2)} m/s` },
          { label: 'Bernoulli Venturi ΔP', formula: 'ΔP = ½ρ(v₂² − v₁²)', substitution: `500 × (${f2(v2)}² − ${v1}²)`, result: `${f2(dPKpa)} kPa` },
          { label: 'Torricelli Jet & Range', formula: 'v = √(2g(H−h)), R = 2√(h(H−h))', substitution: `h=${f2(h)}, H=${H}`, result: `v=${f2(vJet)} m/s · R=${f2(Rjet)} m` },
        ],
        graphs: [
          { id: 'torr', title: 'Jet Range R vs Orifice Height h', xLabel: 'h (m)', yLabel: 'Range R (m)', series: [{ id: 'r', label: 'Range R', unit: 'm', color: '#F97316', points: rCurve }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ t, H, h, vJet, Rjet, d1, d2, v2 }),
      };
    }

    case 'viscosity_capillary': {
      const rMm = gVal('radiusMm', 1.5);
      const eta = gVal('eta', 0.6);
      const gammaMn = gVal('surfaceT', 72);
      const dRho = gVal('rhoDrop', 2500);
      const r = rMm * 1e-3;
      const gamma = gammaMn * 1e-3;
      const g = 9.8;
      const vTerm = (2 * r * r * dRho * g) / (9 * eta);
      const capH_mm = ((2 * gamma) / (r * 1000 * g)) * 1000;
      const excessP = (2 * gamma) / r;

      const vPts = [];
      for (let i = 0; i <= 30; i++) {
        const t = i * 0.1;
        vPts.push({ x: Number(t.toFixed(2)), y: Number((vTerm * (1 - Math.exp(-t / 0.5))).toFixed(4)) });
      }

      return {
        headlineMetric: { label: 'Terminal Speed (v_T)', value: f3(vTerm), unit: 'm/s' },
        secondaryMetrics: [
          { label: 'Capillary Rise (h)', value: f2(capH_mm), unit: 'mm' },
          { label: 'Drop Excess ΔP', value: f2(excessP), unit: 'Pa' },
        ],
        steps: [
          { label: 'Stokes Terminal Velocity', formula: 'v_T = 2 r² Δρ g / (9η)', substitution: `2×(${rMm}e-3)²×${dRho}×9.8/(9×${eta})`, result: `${f3(vTerm)} m/s` },
          { label: 'Capillary Ascent', formula: 'h = 2γ / (r ρ_w g)', substitution: `2×${f3(gamma)} / (${r.toFixed(4)}×9800)`, result: `${f2(capH_mm)} mm` },
          { label: 'Laplace Drop Pressure', formula: 'ΔP = 2γ / r', substitution: `2×${f3(gamma)} / ${r.toFixed(4)}`, result: `${f2(excessP)} Pa` },
        ],
        graphs: [
          { id: 'stokes', title: 'Viscous Terminal Approach v(t)', xLabel: 't (s)', yLabel: 'v (m/s)', series: [{ id: 'vt', label: 'Speed v(t)', unit: 'm/s', color: '#06B6D4', points: vPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ dropFrac: Math.min(1, t / 3), capH_mm, vTerm }),
      };
    }

    case 'boat_fluid_drag': {
      const m = Math.max(1, gVal('mass', 200));
      const v0 = Math.max(0.5, gVal('v0', 10));
      const k = Math.max(0.5, gVal('dragK', 20));
      const vR = gVal('vRiver', 0);
      const width = Math.max(10, gVal('width', 100));

      const tau = m / k;
      const sMax = (m * v0) / k;
      const tCross = width / v0;
      const drift = vR * tCross;
      const vRes = Math.sqrt(v0 * v0 + vR * vR);
      const isRiverMode = vR > 0.05;
      const duration = isRiverMode ? Math.max(2.5, Math.min(10, tCross)) : Math.max(3, Math.min(12, 4 * tau));

      const vPts = [], xPts = [];
      for (let i = 0; i <= 36; i++) {
        const t = (i / 36) * duration;
        const vt = isRiverMode ? vRes : v0 * Math.exp((-k * t) / m);
        const xt = isRiverMode ? v0 * t : sMax * (1 - Math.exp((-k * t) / m));
        vPts.push({ x: Number(t.toFixed(2)), y: Number(vt.toFixed(2)) });
        xPts.push({ x: Number(t.toFixed(2)), y: Number(xt.toFixed(2)) });
      }

      return {
        headlineMetric: isRiverMode
          ? { label: 'Crossing Time (t)', value: f2(tCross), unit: 's' }
          : { label: 'Stopping Dist (s_max)', value: f2(sMax), unit: 'm' },
        secondaryMetrics: isRiverMode
          ? [
              { label: 'Downstream Drift', value: f2(drift), unit: 'm' },
              { label: 'Resultant Speed', value: f2(vRes), unit: 'm/s' },
              { label: 'Boat Heading Speed', value: f2(v0), unit: 'm/s' },
            ]
          : [
              { label: 'Time Constant (τ=m/k)', value: f2(tau), unit: 's' },
              { label: 'Initial Drag F₀', value: f2(k * v0), unit: 'N' },
              { label: 'Speed at t = τ', value: f2(v0 * Math.exp(-1)), unit: 'm/s' },
            ],
        steps: isRiverMode
          ? [
              { label: 'Shortest Crossing Time', formula: 't = d / v_boat', substitution: `${width} / ${v0}`, result: `${f2(tCross)} s` },
              { label: 'Downstream Drift', formula: 'x_drift = v_river × t', substitution: `${vR} × ${f2(tCross)}`, result: `${f2(drift)} m` },
              { label: 'Resultant Velocity', formula: 'v_net = √(v_boat² + v_river²)', substitution: `√(${v0}² + ${vR}²)`, result: `${f2(vRes)} m/s` },
            ]
          : [
              { label: 'Equation of Motion', formula: 'm (dv/dt) = −k v', substitution: `${m} (dv/dt) = −${k} v`, result: `τ = m/k = ${f2(tau)} s` },
              { label: 'Velocity Decay v(t)', formula: 'v(t) = v₀ e^(−kt/m)', substitution: `${v0} e^(−t/${f2(tau)})`, result: `v(τ) = ${f2(v0 * Math.exp(-1))} m/s` },
              { label: 'Total Stopping Distance', formula: 's_max = m v₀ / k', substitution: `${m} × ${v0} / ${k}`, result: `${f2(sMax)} m` },
            ],
        graphs: [
          {
            id: 'boat_vt',
            title: isRiverMode ? 'Crossing Progress y(t)' : 'Velocity v(t) & Distance x(t)',
            xLabel: 't (s)',
            yLabel: 'Value',
            series: [
              { id: 'v', label: isRiverMode ? 'Net Speed' : 'Speed v(t)', unit: 'm/s', color: '#06B6D4', points: vPts },
              { id: 'x', label: isRiverMode ? 'Across Bank y(t)' : 'Distance x(t)', unit: 'm', color: '#F97316', points: xPts },
            ],
          },
        ],
        durationSeconds: duration,
        stateAtTime: (t) => {
          const tc = Math.min(t, duration);
          const vNow = isRiverMode ? vRes : v0 * Math.exp((-k * tc) / m);
          const distNow = isRiverMode ? v0 * tc : sMax * (1 - Math.exp((-k * tc) / m));
          const progress = isRiverMode ? Math.min(1, tc / tCross) : Math.min(1, distNow / Math.max(0.01, sMax));
          const dragForce = k * vNow;
          return { progress, vNow, distNow, dragForce, vR, drift, isRiverMode, sMax, width };
        },
      };
    }

    case 'calorimetry_expansion': {
      const m1 = gVal('m1', 0.5);
      const t1 = gVal('t1', 95);
      const m2 = gVal('m2', 1.0);
      const t2 = gVal('t2', 25);
      const c1 = gVal('c1', 460);
      const alphaPpm = gVal('alpha', 18);
      const c2 = 4186;
      const tEq = (m1 * c1 * t1 + m2 * c2 * t2) / (m1 * c1 + m2 * c2);
      const qExchanged = m2 * c2 * (tEq - t2);
      const strainPermil = alphaPpm * 1e-6 * Math.abs(t1 - t2) * 1000;

      const tHotCurve = [], tWaterCurve = [];
      for (let i = 0; i <= 30; i++) {
        const s = i * 2;
        const k = 1 - Math.exp(-s / 15);
        tHotCurve.push({ x: s, y: Number((t1 - (t1 - tEq) * k).toFixed(2)) });
        tWaterCurve.push({ x: s, y: Number((t2 + (tEq - t2) * k).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Equilibrium Temp (T_eq)', value: f2(tEq), unit: '°C' },
        secondaryMetrics: [
          { label: 'Heat Transferred (Q)', value: f2(qExchanged / 1000), unit: 'kJ' },
          { label: 'Expansion (ΔL/L)', value: f3(strainPermil), unit: '‰' },
        ],
        steps: [
          { label: 'Calorimetry Balance', formula: 'T_eq = (m₁c₁T₁ + m₂c₂T₂)/(m₁c₁ + m₂c₂)', substitution: `c₂=4186 J/kg·K`, result: `${f2(tEq)} °C` },
          { label: 'Thermal Heat Q', formula: 'Q = m₂ c₂ (T_eq − T₂)', substitution: `${m2}×4186×(${f2(tEq)}−${t2})`, result: `${f2(qExchanged / 1000)} kJ` },
          { label: 'Linear Expansion', formula: 'ΔL/L = α ΔT', substitution: `${alphaPpm}×10⁻⁶ × ${Math.abs(t1 - t2)}`, result: `${f3(strainPermil)} ‰` },
        ],
        graphs: [
          { id: 'cal', title: 'Thermal Equilibrium T(t)', xLabel: 't (s)', yLabel: 'Temp (°C)', series: [{ id: 'th', label: 'Metal T₁', unit: '°C', color: '#EF4444', points: tHotCurve }, { id: 'tw', label: 'Water T₂', unit: '°C', color: '#06B6D4', points: tWaterCurve }] },
        ],
        durationSeconds: 4,
        stateAtTime: (t) => ({ mixFrac: 1 - Math.exp(-t / 1.2), tEq, t1, t2 }),
      };
    }

    case 'heat_transfer': {
      const k = gVal('kCond', 205);
      const tH = gVal('tHot', 600);
      const tC = gVal('tCold', 300);
      const L = gVal('length', 0.5);
      const areaCm2 = gVal('areaCm2', 10);
      const A = areaCm2 * 1e-4;
      const sigma = 5.67e-8;
      const Hcond = (k * A * (tH - tC)) / L;
      const Prad = sigma * A * (Math.pow(tH, 4) - Math.pow(tC, 4));
      const wienUm = 2898 / tH;

      const tProfile = [];
      for (let i = 0; i <= 20; i++) {
        const x = (i / 20) * L;
        tProfile.push({ x: Number(x.toFixed(2)), y: Number((tH - ((tH - tC) * x) / L).toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Conduction Rate (H)', value: f2(Hcond), unit: 'W' },
        secondaryMetrics: [
          { label: 'Radiation Net (P_rad)', value: f2(Prad), unit: 'W' },
          { label: 'Wien Peak (λ_m)', value: f2(wienUm), unit: 'μm' },
        ],
        steps: [
          { label: 'Fourier Conduction', formula: 'H = k A (T_H − T_C) / L', substitution: `${k} × ${A} × (${tH}−${tC}) / ${L}`, result: `${f2(Hcond)} W` },
          { label: 'Stefan–Boltzmann Radiation', formula: 'P_rad = σ A (T_H⁴ − T_C⁴)', substitution: `5.67e-8 × ${A} × (${tH}⁴ − ${tC}⁴)`, result: `${f2(Prad)} W` },
          { label: 'Wien Peak Wavelength', formula: 'λ_m = 2898 / T_H (μm)', substitution: `2898 / ${tH}`, result: `${f2(wienUm)} μm` },
        ],
        graphs: [
          { id: 'rod', title: 'Steady Rod Temperature Profile T(x)', xLabel: 'x (m)', yLabel: 'T (K)', series: [{ id: 'tx', label: 'Temp T(x)', unit: 'K', color: '#F97316', points: tProfile }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ pulse: (t * 0.5) % 1, tH, tC, Hcond }),
      };
    }

    case 'ktg_gas_laws': {
      const n = gVal('nMoles', 1);
      const T = gVal('tempK', 300);
      const V = gVal('volL', 24.6);
      const M = gVal('molarMass', 28);
      const R = 8.314;
      const Patm = (n * 0.08206 * T) / V;
      const vRms = Math.sqrt((3 * R * T) / (M / 1000));
      const vMp = Math.sqrt((2 * R * T) / (M / 1000));
      const keTransKj = (1.5 * n * R * T) / 1000;

      const pvPts = [], mbPts = [];
      for (let vL = 5; vL <= 50; vL += 2.5) {
        pvPts.push({ x: vL, y: Number(((n * 0.08206 * T) / vL).toFixed(2)) });
      }
      for (let spd = 50; spd <= Math.max(1200, vRms * 2.2); spd += 50) {
        const u = spd / vMp;
        const fNorm = u * u * Math.exp(-u * u) * 2.7;
        mbPts.push({ x: spd, y: Number(fNorm.toFixed(3)) });
      }

      return {
        headlineMetric: { label: 'RMS Speed (v_rms)', value: f2(vRms), unit: 'm/s' },
        secondaryMetrics: [
          { label: 'Gas Pressure (P)', value: f2(Patm), unit: 'atm' },
          { label: 'Most Probable v_mp', value: f2(vMp), unit: 'm/s' },
          { label: 'Translational KE', value: f2(keTransKj), unit: 'kJ' },
        ],
        steps: [
          { label: 'Ideal Gas Law', formula: 'P = n R T / V', substitution: `${n}×0.0821×${T}/${V}`, result: `${f2(Patm)} atm` },
          { label: 'RMS Molecular Speed', formula: 'v_rms = √(3 R T / M)', substitution: `√(3×8.314×${T}/(${M}e-3))`, result: `${f2(vRms)} m/s` },
          { label: 'Translational Energy', formula: 'K_trans = 3/2 n R T', substitution: `1.5×${n}×8.314×${T}`, result: `${f2(keTransKj)} kJ` },
        ],
        graphs: [
          { id: 'mb', title: 'Maxwell–Boltzmann Speed Dist.', xLabel: 'Speed (m/s)', yLabel: 'Rel. Prob', series: [{ id: 'mb', label: 'P(v)', unit: '', color: '#F97316', points: mbPts }] },
          { id: 'pv', title: 'Isotherm P vs V', xLabel: 'V (L)', yLabel: 'P (atm)', series: [{ id: 'pv', label: 'P(V)', unit: 'atm', color: '#06B6D4', points: pvPts }] },
        ],
        durationSeconds: 4,
        stateAtTime: (t) => ({ t, vRms, T, V, Patm }),
      };
    }

    case 'pv_thermodynamics_carnot': {
      const p1 = gVal('p1', 4);
      const v1 = gVal('v1', 2);
      const v2 = gVal('v2', 8);
      const gamma = gVal('gamma', 1.4);
      const tH = gVal('tHot', 600);
      const tC = Math.min(tH - 20, gVal('tCold', 300));
      const mode = Math.round(gVal('procMode', 1));
      const kJFactor = 0.101325;

      let p2 = p1;
      let wKj = 0;
      let dUKj = 0;
      if (mode === 1) {
        p2 = (p1 * v1) / v2;
        wKj = p1 * v1 * Math.log(v2 / v1) * kJFactor;
        dUKj = 0;
      } else if (mode === 2) {
        p2 = p1 * Math.pow(v1 / v2, gamma);
        wKj = ((p1 * v1 - p2 * v2) / (gamma - 1)) * kJFactor;
        dUKj = -wKj;
      } else if (mode === 3) {
        p2 = p1;
        wKj = p1 * (v2 - v1) * kJFactor;
        dUKj = wKj / (gamma - 1);
      } else {
        p2 = p1 * 1.5;
        wKj = 0;
        dUKj = (p2 - p1) * v1 * kJFactor / (gamma - 1);
      }
      const qKj = dUKj + wKj;
      const etaCarnot = (1 - tC / tH) * 100;

      const pvPts = [];
      for (let i = 0; i <= 30; i++) {
        const f = i / 30;
        const v = mode === 4 ? v1 : v1 + (v2 - v1) * f;
        let p = p1;
        if (mode === 1) p = (p1 * v1) / v;
        else if (mode === 2) p = p1 * Math.pow(v1 / v, gamma);
        else if (mode === 3) p = p1;
        else p = p1 + (p2 - p1) * f;
        pvPts.push({ x: Number(v.toFixed(2)), y: Number(p.toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Process Work (W)', value: f2(wKj), unit: 'kJ' },
        secondaryMetrics: [
          { label: 'Heat Flow (Q)', value: f2(qKj), unit: 'kJ' },
          { label: 'ΔU', value: f2(dUKj), unit: 'kJ' },
          { label: 'Carnot Eff (η)', value: f2(etaCarnot), unit: '%' },
        ],
        steps: [
          { label: 'Final State P₂', formula: mode === 1 ? 'P₁V₁ = P₂V₂' : mode === 2 ? 'P₁V₁^γ = P₂V₂^γ' : 'State Equation', substitution: `V₁=${v1}→V₂=${mode === 4 ? v1 : v2}`, result: `P₂ = ${f2(p2)} atm` },
          { label: 'First Law Balance', formula: 'Q = ΔU + W', substitution: `W = ${f2(wKj)} kJ, ΔU = ${f2(dUKj)} kJ`, result: `Q = ${f2(qKj)} kJ` },
          { label: 'Carnot Cycle Limit', formula: 'η = (1 − T_C / T_H) × 100%', substitution: `1 − ${tC}/${tH}`, result: `${f2(etaCarnot)}%` },
        ],
        graphs: [
          { id: 'pv_proc', title: 'P–V Diagram', xLabel: 'V (L)', yLabel: 'P (atm)', series: [{ id: 'pv', label: 'Path P(V)', unit: 'atm', color: '#F97316', points: pvPts }] },
        ],
        durationSeconds: 4,
        stateAtTime: (t) => ({ frac: (t % 4) / 4, p1, p2, v1, v2, mode }),
      };
    }

    case 'electrostatics_field': {
      const q1 = gVal('q1', 4);
      const q2 = gVal('q2', -2);
      const r = gVal('dist', 1.2);
      const k = 8.99e9;
      const forceMn = ((k * Math.abs(q1 * q2) * 1e-12) / (r * r)) * 1000;
      const half = r / 2;
      const EmidKnc = ((k * Math.abs(q1 - q2) * 1e-6) / (half * half)) / 1000;
      const VmidKv = ((k * (q1 + q2) * 1e-6) / half) / 1000;

      const vPts = [];
      for (let i = 1; i < 40; i++) {
        const frac = i / 40;
        const x1 = Math.max(0.12, frac * r);
        const x2 = Math.max(0.12, (1 - frac) * r);
        const vKv = ((k * 1e-6 * (q1 / x1 + q2 / x2)) / 1000);
        vPts.push({ x: Number(frac.toFixed(2)), y: Number(vKv.toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Coulomb Force |F|', value: f2(forceMn), unit: 'mN' },
        secondaryMetrics: [
          { label: 'Midpoint Field |E|', value: f2(EmidKnc), unit: 'kN/C' },
          { label: 'Midpoint Potential (V)', value: f2(VmidKv), unit: 'kV' },
          { label: 'Interaction', value: q1 * q2 < 0 ? 'ATTRACTIVE' : 'REPULSIVE', unit: '' },
        ],
        steps: [
          { label: 'Coulomb Force', formula: 'F = k |q₁ q₂| / r²', substitution: `8.99e9×|${q1}×${q2}|e-12 / ${r}²`, result: `${f2(forceMn)} mN` },
          { label: 'Midpoint Field', formula: 'E_mid = k (q₁ − q₂) / (r/2)²', substitution: `half = ${f2(half)} m`, result: `${f2(EmidKnc)} kN/C` },
          { label: 'Midpoint Potential', formula: 'V_mid = k (q₁ + q₂) / (r/2)', substitution: `q₁+q₂ = ${q1 + q2} μC`, result: `${f2(VmidKv)} kV` },
        ],
        graphs: [
          { id: 'pot', title: 'Potential Profile V(x/r)', xLabel: 'Position x/r', yLabel: 'V (kV)', series: [{ id: 'v', label: 'V(x)', unit: 'kV', color: '#A855F7', points: vPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ pulse: (t * 0.6) % 1, q1, q2, r }),
      };
    }

    case 'capacitor_rc': {
      const emf = gVal('emf', 12);
      const resK = gVal('resK', 20);
      const capUf = gVal('capUF', 200);
      const mode = Math.round(gVal('mode', 1));
      const tau = resK * capUf * 1e-3;
      const i0mA = emf / resK;
      const uMaxMj = 0.5 * capUf * 1e-3 * emf * emf;

      const vcPts = [], iPts = [];
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * (5 * tau);
        const vc = mode === 1 ? emf * (1 - Math.exp(-t / tau)) : emf * Math.exp(-t / tau);
        const cur = i0mA * Math.exp(-t / tau);
        vcPts.push({ x: Number(t.toFixed(2)), y: Number(vc.toFixed(2)) });
        iPts.push({ x: Number(t.toFixed(2)), y: Number(cur.toFixed(3)) });
      }

      return {
        headlineMetric: { label: 'Time Constant (τ)', value: f2(tau), unit: 's' },
        secondaryMetrics: [
          { label: 'Max Energy (U_max)', value: f2(uMaxMj), unit: 'mJ' },
          { label: 'Initial Peak I₀', value: f2(i0mA), unit: 'mA' },
          { label: 'V_c at t = τ', value: f2(mode === 1 ? 0.632 * emf : 0.368 * emf), unit: 'V' },
        ],
        steps: [
          { label: 'RC Time Constant', formula: 'τ = R × C', substitution: `${resK} kΩ × ${capUf} μF`, result: `${f2(tau)} s` },
          { label: mode === 1 ? 'Charging Voltage' : 'Discharging Voltage', formula: mode === 1 ? 'Vc(t) = ε(1 − e^{-t/τ})' : 'Vc(t) = ε e^{-t/τ}', substitution: `at t=τ`, result: `${f2(mode === 1 ? 0.632 * emf : 0.368 * emf)} V` },
          { label: 'Capacitor Energy', formula: 'U_max = ½ C ε²', substitution: `0.5 × ${capUf}μF × ${emf}²`, result: `${f2(uMaxMj)} mJ` },
        ],
        graphs: [
          { id: 'rc', title: 'Capacitor V_c(t) & Current I(t)', xLabel: 't (s)', yLabel: 'V / mA', series: [{ id: 'vc', label: 'Vc (V)', unit: 'V', color: '#F97316', points: vcPts }, { id: 'i', label: 'Current (mA)', unit: 'mA', color: '#06B6D4', points: iPts }] },
        ],
        durationSeconds: Math.max(2, tau * 4),
        stateAtTime: (t) => ({ vc: mode === 1 ? emf * (1 - Math.exp(-t / tau)) : emf * Math.exp(-t / tau), emf, tau, mode }),
      };
    }

    case 'dc_circuits_bridges': {
      const V = gVal('emf', 12);
      const r1 = gVal('r1', 10);
      const r2 = gVal('r2', 20);
      const r3 = gVal('r3', 15);
      const r4 = gVal('r4', 30);
      // Assume bridge top nodes A between R1 & R2 (top branch R1+R2), B between R3 & R4 (bottom branch R3+R4), galvanometer open check:
      const vA = V * (r2 / (r1 + r2));
      const vB = V * (r4 / (r3 + r4));
      const dV = vA - vB;
      const rTop = r1 + r2;
      const rBot = r3 + r4;
      const rEq = (rTop * rBot) / (rTop + rBot);
      const iTotalMa = (V / rEq) * 1000;
      const balanced = Math.abs(dV) < 0.05;

      const viPts = [];
      for (let v = 0; v <= 24; v += 2) {
        viPts.push({ x: v, y: Number(((v / rEq) * 1000).toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Bridge ΔV_AB', value: f2(dV), unit: 'V' },
        secondaryMetrics: [
          { label: 'Equiv Resistance (R_eq)', value: f2(rEq), unit: 'Ω' },
          { label: 'Total Current (I)', value: f2(iTotalMa), unit: 'mA' },
          { label: 'Bridge State', value: balanced ? 'BALANCED' : 'UNBALANCED', unit: '' },
        ],
        steps: [
          { label: 'Node A & B Potentials', formula: 'V_A = V·R₂/(R₁+R₂), V_B = V·R₄/(R₃+R₄)', substitution: `V_A=${f2(vA)} V, V_B=${f2(vB)} V`, result: `ΔV_AB = ${f2(dV)} V` },
          { label: 'Equivalent Resistance', formula: 'R_eq = (R₁+R₂) || (R₃+R₄)', substitution: `${rTop} || ${rBot}`, result: `${f2(rEq)} Ω` },
          { label: 'Main Supply Current', formula: 'I = V / R_eq', substitution: `${V} / ${f2(rEq)}`, result: `${f2(iTotalMa)} mA` },
        ],
        graphs: [
          { id: 'ohm', title: 'V–I Characteristic', xLabel: 'V (V)', yLabel: 'I (mA)', series: [{ id: 'vi', label: 'I(V)', unit: 'mA', color: '#10B981', points: viPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ flow: (t * (iTotalMa / 300)) % 1, balanced, dV, vA, vB }),
      };
    }

    case 'magnetism_force': {
      const I = gVal('current', 10);
      const B = gVal('bField', 0.5);
      const v = gVal('vel', 200);
      const deg = gVal('angle', 90);
      const rCm = gVal('distCm', 5);
      const rad = (deg * Math.PI) / 180;
      const rM = rCm / 100;
      const BwireUt = (0.2 * I) / rM;
      const FwirePerM = I * B * Math.sin(rad);
      const cycRadiusMm = (1.0 * v * Math.sin(rad)) / (B * 10); // illustrative 0.1 C/kg scaled

      const bPts = [];
      for (let cm = 1; cm <= 30; cm += 1) {
        bPts.push({ x: cm, y: Number(((0.2 * I) / (cm / 100)).toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Wire Force/m (F/L)', value: f2(FwirePerM), unit: 'N/m' },
        secondaryMetrics: [
          { label: 'Wire B-Field (B_w)', value: f2(BwireUt), unit: 'μT' },
          { label: 'Orbit Radius Scale', value: f2(cycRadiusMm), unit: 'mm' },
        ],
        steps: [
          { label: 'Biot–Savart Wire Field', formula: 'B = μ₀ I / (2π r)', substitution: `2×10⁻⁷ × ${I} / ${rM}`, result: `${f2(BwireUt)} μT` },
          { label: 'Laplace Wire Force', formula: 'F/L = I B sinθ', substitution: `${I} × ${B} × sin(${deg}°)`, result: `${f2(FwirePerM)} N/m` },
        ],
        graphs: [
          { id: 'bf', title: 'Wire Magnetic Field B(r)', xLabel: 'r (cm)', yLabel: 'B (μT)', series: [{ id: 'b', label: 'B(r)', unit: 'μT', color: '#06B6D4', points: bPts }] },
        ],
        durationSeconds: 4,
        stateAtTime: (t) => ({ theta: t * 3, BwireUt, FwirePerM, deg }),
      };
    }

    case 'emi_ac_transformer': {
      const v0 = gVal('vPeak', 220);
      const f = gVal('freq', 50);
      const L = gVal('indMh', 150) * 1e-3;
      const C = gVal('capUf', 50) * 1e-6;
      const R = gVal('res', 40);
      const ratio = gVal('turnsRatio', 2);
      const w = 2 * Math.PI * f;
      const xl = w * L;
      const xc = 1 / (w * C);
      const Z = Math.sqrt(R * R + Math.pow(xl - xc, 2));
      const fRes = 1 / (2 * Math.PI * Math.sqrt(L * C));
      const vRms = v0 / Math.SQRT2;
      const i0 = v0 / Z;
      const v2 = v0 * ratio;

      const zPts = [], vAc = [], iAc = [];
      for (let fq = 10; fq <= 160; fq += 5) {
        const ww = 2 * Math.PI * fq;
        const zz = Math.sqrt(R * R + Math.pow(ww * L - 1 / (ww * C), 2));
        zPts.push({ x: fq, y: Number((v0 / zz).toFixed(2)) });
      }
      const phi = Math.atan2(xl - xc, R);
      for (let i = 0; i <= 40; i++) {
        const ms = (i / 40) * 40;
        const ang = w * (ms / 1000);
        vAc.push({ x: Number(ms.toFixed(1)), y: Number((v0 * Math.sin(ang)).toFixed(1)) });
        iAc.push({ x: Number(ms.toFixed(1)), y: Number((i0 * 25 * Math.sin(ang - phi)).toFixed(1)) });
      }

      return {
        headlineMetric: { label: 'Impedance (Z)', value: f2(Z), unit: 'Ω' },
        secondaryMetrics: [
          { label: 'Inductive X_L', value: f2(xl), unit: 'Ω' },
          { label: 'Resonance (f_r)', value: f2(fRes), unit: 'Hz' },
          { label: 'V_rms', value: f2(vRms), unit: 'V' },
          { label: 'Secondary V₂', value: f2(v2), unit: 'V' },
        ],
        steps: [
          { label: 'Reactances & Z', formula: 'Z = √(R² + (X_L − X_C)²)', substitution: `X_L=${f2(xl)} Ω, X_C=${f2(xc)} Ω`, result: `Z = ${f2(Z)} Ω` },
          { label: 'Series Resonance', formula: 'f_r = 1 / (2π √LC)', substitution: `L=${f3(L)} H, C=${(C * 1e6).toFixed(0)} μF`, result: `${f2(fRes)} Hz` },
          { label: 'Transformer Secondary', formula: 'V₂ = V₀ (N₂ / N₁)', substitution: `${v0} × ${ratio}`, result: `${f2(v2)} V` },
        ],
        graphs: [
          { id: 'ac_wave', title: 'AC Source V(t) & Scaled I(t)', xLabel: 't (ms)', yLabel: 'Amp', series: [{ id: 'v', label: 'V(t) [V]', unit: 'V', color: '#F97316', points: vAc }, { id: 'i', label: '25×I(t)', unit: '', color: '#06B6D4', points: iAc }] },
          { id: 'res', title: 'Resonance Peak I₀ vs f', xLabel: 'f (Hz)', yLabel: 'I₀ (A)', series: [{ id: 'ir', label: 'I₀(f)', unit: 'A', color: '#10B981', points: zPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ waveShift: t * 3, v0, i0, Z, phi }),
      };
    }

    case 'refraction_prism_lens': {
      const n1 = gVal('n1', 1.5);
      const n2 = gVal('n2', 1.0);
      const inc = gVal('incDeg', 45);
      const f = gVal('focalCm', 15);
      const uMag = gVal('objDistCm', 25);
      const prismA = gVal('prismA', 60);

      const sinR = (n1 / n2) * Math.sin((inc * Math.PI) / 180);
      const isTir = sinR > 1;
      const refrDeg = isTir ? 90 : (Math.asin(sinR) * 180) / Math.PI;
      const critDeg = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : 0;

      // Lens calc: 1/v - 1/u = 1/f with u = -uMag
      const u = -uMag;
      const denom = u + f;
      const vLens = Math.abs(denom) < 0.01 ? 9999 : (u * f) / denom;
      const mag = vLens / u;

      // Prism deviation
      const r1 = (Math.asin(Math.sin((inc * Math.PI) / 180) / Math.max(1, n1)) * 180) / Math.PI;
      const r2 = prismA - r1;
      const sinE = n1 * Math.sin((r2 * Math.PI) / 180);
      const prismTir = Math.abs(sinE) > 1;
      const eDeg = prismTir ? 90 : (Math.asin(sinE) * 180) / Math.PI;
      const delta = inc + eDeg - prismA;

      const devPts = [];
      for (let iAng = 25; iAng <= 80; iAng += 3) {
        const rr1 = (Math.asin(Math.sin((iAng * Math.PI) / 180) / Math.max(1, n1)) * 180) / Math.PI;
        const rr2 = prismA - rr1;
        const se = n1 * Math.sin((rr2 * Math.PI) / 180);
        if (Math.abs(se) <= 1) {
          devPts.push({ x: iAng, y: Number((iAng + (Math.asin(se) * 180) / Math.PI - prismA).toFixed(1)) });
        }
      }

      return {
        headlineMetric: {
          label: topic.id.includes('prism') ? 'Prism Deviation (δ)' : topic.id.includes('lens') ? 'Image Distance (v)' : 'Critical / Refracted',
          value: topic.id.includes('prism') ? (prismTir ? 'TIR' : f2(delta)) : topic.id.includes('lens') ? f2(vLens) : isTir ? 'TIR' : f2(refrDeg),
          unit: topic.id.includes('lens') ? 'cm' : '°',
        },
        secondaryMetrics: [
          { label: 'Refracted Angle (r)', value: isTir ? 'TIR' : f2(refrDeg), unit: isTir ? '' : '°' },
          { label: 'Critical Angle (θ_c)', value: critDeg > 0 ? f2(critDeg) : 'None', unit: critDeg > 0 ? '°' : '' },
          { label: 'Image Distance (v)', value: Math.abs(vLens) > 999 ? '∞' : f2(vLens), unit: 'cm' },
          { label: 'Magnification (m)', value: f2(mag), unit: '×' },
        ],
        steps: [
          { label: 'Snell & TIR', formula: 'n₁ sin i = n₂ sin r', substitution: `${n1} sin(${inc}°) = ${n2} sin r`, result: isTir ? `TIR! (i > θ_c=${f2(critDeg)}°)` : `r = ${f2(refrDeg)}°` },
          { label: 'Thin Lens Image', formula: '1/v = 1/f + 1/u', substitution: `u=${u} cm, f=${f} cm`, result: `v = ${f2(vLens)} cm (m = ${f2(mag)}×)` },
          { label: 'Prism Deviation', formula: 'δ = i₁ + e − A', substitution: `A=${prismA}°, r₁=${f2(r1)}°`, result: prismTir ? 'Internal TIR at Face 2' : `δ = ${f2(delta)}°` },
        ],
        graphs: [
          { id: 'prism', title: 'Prism Deviation δ vs Incidence i₁', xLabel: 'i₁ (°)', yLabel: 'δ (°)', series: [{ id: 'd', label: 'Deviation δ', unit: '°', color: '#F97316', points: devPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ t, inc, refrDeg, isTir, f, uMag, vLens, mag, prismA, delta, n1, n2 }),
      };
    }

    case 'ydse_diffraction': {
      const lamNm = gVal('lambdaNm', 550);
      const slitMm = gVal('slitMm', 0.5);
      const D = gVal('screenM', 1.5);
      const betaMm = ((lamNm * 1e-6) * D) / slitMm * 1000;
      const centralWidthMm = 2 * betaMm;

      const ydsePts = [], diffPts = [];
      for (let yMm = -6; yMm <= 6; yMm += 0.2) {
        const arg = (Math.PI * yMm) / betaMm;
        ydsePts.push({ x: Number(yMm.toFixed(1)), y: Number((4 * Math.pow(Math.cos(arg), 2)).toFixed(2)) });
        const dArg = Math.abs(arg) < 0.001 ? 1 : Math.pow(Math.sin(arg) / arg, 2);
        diffPts.push({ x: Number(yMm.toFixed(1)), y: Number((4 * dArg).toFixed(2)) });
      }

      return {
        headlineMetric: { label: 'Fringe Width (β)', value: f2(betaMm), unit: 'mm' },
        secondaryMetrics: [
          { label: 'Central Max Width', value: f2(centralWidthMm), unit: 'mm' },
          { label: 'Screen Distance (D)', value: f2(D), unit: 'm' },
        ],
        steps: [
          { label: 'YDSE Fringe Width', formula: 'β = λ D / d', substitution: `${lamNm}nm × ${D}m / ${slitMm}mm`, result: `${f2(betaMm)} mm` },
          { label: 'Single-Slit Central Peak', formula: 'W_0 = 2 λ D / a', substitution: `2 × ${f2(betaMm)}`, result: `${f2(centralWidthMm)} mm` },
        ],
        graphs: [
          { id: 'int', title: 'Screen Intensity Profile I(y)', xLabel: 'y (mm)', yLabel: 'I / I₀', series: [{ id: 'ydse', label: 'YDSE Cos²', unit: 'I₀', color: '#F97316', points: ydsePts }, { id: 'diff', label: 'Diffraction Sinc²', unit: 'I₀', color: '#06B6D4', points: diffPts }] },
        ],
        durationSeconds: 3,
        stateAtTime: (t) => ({ phase: t * 2, lamNm, betaMm }),
      };
    }

    case 'photoelectric_bohr_nuclear': {
      const lamNm = gVal('lambdaNm', 300);
      const phi = gVal('phiEv', 2.3);
      const n2 = Math.round(gVal('nUpper', 4));
      const n1 = Math.min(n2 - 1, Math.round(gVal('nLower', 2)));
      const tHalf = gVal('halfLife', 4);
      const n0 = gVal('n0', 1000);

      const ePhoton = 1240 / lamNm;
      const vStop = Math.max(0, ePhoton - phi);
      const dEbohr = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
      const lamBohr = 1240 / Math.max(0.01, dEbohr);
      const decConst = Math.LN2 / tHalf;

      const decayPts = [], dPts = [];
      for (let i = 0; i <= 32; i++) {
        const t = (i / 32) * (tHalf * 4);
        const rem = n0 * Math.exp(-decConst * t);
        decayPts.push({ x: Number(t.toFixed(2)), y: Number(rem.toFixed(0)) });
        dPts.push({ x: Number(t.toFixed(2)), y: Number((n0 - rem).toFixed(0)) });
      }

      return {
        headlineMetric: {
          label: topic.id.includes('bohr') ? 'Bohr Transition λ' : topic.id.includes('radioactive') || topic.id.includes('nuclear') ? 'Decay Const (λ)' : 'Stopping V_s',
          value: topic.id.includes('bohr') ? f2(lamBohr) : topic.id.includes('radioactive') || topic.id.includes('nuclear') ? f3(decConst) : f2(vStop),
          unit: topic.id.includes('bohr') ? 'nm' : topic.id.includes('radioactive') || topic.id.includes('nuclear') ? 's⁻¹' : 'V',
        },
        secondaryMetrics: [
          { label: 'Photon Energy', value: f2(ePhoton), unit: 'eV' },
          { label: 'Stopping V_s', value: f2(vStop), unit: 'V' },
          { label: 'Bohr ΔE / λ', value: `${f2(dEbohr)}eV / ${f2(lamBohr)}nm`, unit: '' },
          { label: 'Decay λ', value: f3(decConst), unit: 's⁻¹' },
        ],
        steps: [
          { label: 'Photoelectric Equation', formula: 'e V_s = (1240/λ) − φ₀', substitution: `${f2(ePhoton)} − ${phi}`, result: `${f2(vStop)} V` },
          { label: 'Bohr Energy Jump', formula: 'ΔE = 13.6(1/n₁² − 1/n₂²)', substitution: `n=${n2} → n=${n1}`, result: `${f2(dEbohr)} eV (λ = ${f2(lamBohr)} nm)` },
          { label: 'Exponential Decay Law', formula: 'λ = ln(2)/T₁/₂, N(t) = N₀ e^{-λt}', substitution: `0.693 / ${tHalf}`, result: `λ = ${f3(decConst)} s⁻¹` },
        ],
        graphs: [
          { id: 'decay', title: 'Nuclear Decay N(t) & Daughter', xLabel: 't (s)', yLabel: 'Nuclei', series: [{ id: 'p', label: 'Parent N(t)', unit: '', color: '#F97316', points: decayPts }, { id: 'd', label: 'Daughter', unit: '', color: '#10B981', points: dPts }] },
        ],
        durationSeconds: Math.max(3, tHalf * 3),
        stateAtTime: (t) => ({ t, vStop, lamNm, lamBohr, remFrac: Math.exp(-decConst * t), n1, n2 }),
      };
    }
  }
}
