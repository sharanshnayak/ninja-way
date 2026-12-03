import { Subject } from '../types';

export interface ChapterRevisionAudio {
  id: string;
  subject: Subject;
  chapter: string;
  durationMinutes: number;
  tagline: string;
  keyFormulas: string[];
  commonPitfalls: string[];
  spokenScript: string;
}

export const CHAPTER_AUDIO_REVISIONS: ChapterRevisionAudio[] = [
  // ====================================================================
  // PHYSICS REVISION VOICES (20 CHAPTERS)
  // ====================================================================
  {
    id: 'rev_phy_units',
    subject: 'Physics',
    chapter: 'Units and Dimensions',
    durationMinutes: 3,
    tagline: 'Dimensional homogeneity, SI base units, and percentage error propagation.',
    keyFormulas: [
      '[μ₀] = [M L T⁻² A⁻²] · [ε₀] = [M⁻¹ L⁻³ T⁴ A²]',
      '1 / √(μ₀ ε₀) = c = 3 × 10⁸ m/s',
      'If Z = Aᵖ Bᵍ / Cʳ, then (ΔZ/Z) = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)',
      'Least Count = 1 MSD - 1 VSD (Vernier) = Pitch / No. of divisions (Screw Gauge)',
    ],
    commonPitfalls: [
      'Do not subtract errors when dividing variables; fractional percentage errors always add up to find maximum error.',
      'Check whether zero error is positive or negative before correcting the final screw gauge reading.',
    ],
    spokenScript:
      'Welcome to rapid revision for Units and Dimensions. Remember the principle of dimensional homogeneity: physical quantities can only be added or equated if they have identical dimensions. Important constants for JEE: Permeability μ₀ is M L T minus 2 A minus 2. Permittivity ε₀ is M minus 1 L minus 3 T 4 A squared. Crucially, 1 over root μ₀ ε₀ equals speed of light c. In error propagation, if Z equals A to the power p times B to the q divided by C to the r, the maximum percentage error is p times delta A over A plus q times delta B over B plus r times delta C over C. Errors always add up. For vernier calipers, Least count is Main Scale Division minus Vernier Scale Division. Keep this sharp in your mind.',
  },
  {
    id: 'rev_phy_kinematics',
    subject: 'Physics',
    chapter: 'Kinematics',
    durationMinutes: 4,
    tagline: '1D calculus relations, projectile trajectories, relative velocity, and river-swimmer problems.',
    keyFormulas: [
      'v = dx/dt, a = dv/dt = v (dv/dx)',
      'Hmax = u² sin²θ / 2g, Time of Flight T = 2u sinθ / g, Range R = u² sin(2θ) / g',
      'Trajectory Equation: y = x tanθ (1 - x/R)',
      'Relative Velocity: v_AB = v_A - v_B',
      'River shortest path: sinα = v_river / v_swimmer (when v_swimmer > v_river)',
    ],
    commonPitfalls: [
      'Do not use kinematic equations v = u + at when acceleration is variable; integrate with calculus instead.',
      'In projectile motion, horizontal velocity component u cosθ remains strictly constant throughout the flight.',
    ],
    spokenScript:
      'Shinobi, let us conquer Kinematics. When acceleration varies with time or position, never use standard constant-acceleration equations. Use differential calculus: v equals dx by dt, and acceleration equals v dv by dx. For a projectile launched at speed u and angle theta: Time of flight is 2 u sin theta over g. Maximum height is u squared sin squared theta over 2 g. Horizontal range is u squared sin 2 theta over g. The trajectory equation is y equals x tan theta times 1 minus x over Range. For two projectiles with same initial speed, angles theta and 90 minus theta yield the exact same horizontal range. In river-swimmer problems, to cross perpendicular with zero drift, the swimmer must head upstream at angle alpha where sin alpha equals river velocity over swimmer velocity. Maintain calm focus.',
  },
  {
    id: 'rev_phy_laws_of_motion',
    subject: 'Physics',
    chapter: 'Laws of Motion',
    durationMinutes: 4,
    tagline: 'Newton laws, free body diagrams, friction coefficients, and banked road dynamics.',
    keyFormulas: [
      'F_net = dp/dt = m(dv/dt) + v(dm/dt)',
      'f_s ≤ μ_s N, f_k = μ_k N',
      'Optimum banking speed: v₀ = √(R g tanθ)',
      'Maximum safe speed on rough banked road: v_max = √[R g (μ + tanθ) / (1 - μ tanθ)]',
    ],
    commonPitfalls: [
      'Static friction is self-adjusting; it does not automatically equal μ_s N unless motion is impending.',
      'In rocket propulsion or variable mass, include the thrust force v_rel times dm by dt.',
    ],
    spokenScript:
      'Laws of Motion require razor-sharp free body diagrams. Isolate each body and resolve forces along and perpendicular to the direction of acceleration. Newton second law states net external force equals rate of change of momentum. For variable mass systems like rockets, thrust force equals relative velocity times dm by dt. For friction, static friction is self-adjusting from zero up to its maximum limiting value μs times normal reaction N. Kinetic friction equals μk times N. On a circular banked curve without friction, optimum speed is root R g tan theta. With friction present, maximum safe speed before skidding outwards is square root of R g times μ plus tan theta divided by 1 minus μ tan theta. Execute with precision.',
  },
  {
    id: 'rev_phy_circular_motion',
    subject: 'Physics',
    chapter: 'Circular Motion',
    durationMinutes: 4,
    tagline: 'Centripetal vs tangential acceleration, conical pendulum, banking with friction, vertical loops.',
    keyFormulas: [
      'a_c = v²/r = ω²r, a_t = dv/dt = rα, a_net = √(a_c² + a_t²)',
      'Conical Pendulum: tanθ = v²/(rg), T = 2π √(L cosθ / g)',
      'Flat curve max speed: v_max = √(μ r g) · Coin on disc: ω_max = √(μ g / r)',
      'Vertical Circle (string): v_min,bottom = √(5gR), v_min,top = √(gR), T_bottom - T_top = 6mg',
    ],
    commonPitfalls: [
      'In non-uniform circular motion, net acceleration points neither purely along the tangent nor purely toward the center.',
      'A bead sliding off a smooth hemisphere of radius R loses contact at height h = 2R/3 above the center (cosθ = 2/3).',
    ],
    spokenScript:
      'Circular Motion rapid revision. Total acceleration in circular motion is the vector sum of centripetal acceleration v squared over r toward the center, and tangential acceleration dv by dt along the tangent. For a conical pendulum making angle theta with vertical, tan theta equals v squared over r g. On a flat unbanked road, maximum safe speed without skidding is root mu r g. On a banked road with friction, v max equals root r g times mu plus tan theta divided by 1 minus mu tan theta. In vertical circular motion with a string, minimum speed at bottom is root 5 g R and tension difference between bottom and top is always 6 m g.',
  },
  {
    id: 'rev_phy_work_energy',
    subject: 'Physics',
    chapter: 'Work, Energy and Power',
    durationMinutes: 3,
    tagline: 'Work-Energy Theorem, potential energy gradient, vertical circular motion thresholds.',
    keyFormulas: [
      'W_net = ΔK = K_f - K_i',
      'Conservative Force F = -dU/dr',
      'Vertical Circle (string of length R): v_bottom ≥ √(5gR), v_top ≥ √(gR)',
      'Tension at bottom: T_bottom = 6mg (minimum for full loop)',
      'Power P = F · v = dW/dt',
    ],
    commonPitfalls: [
      'Work done by normal reaction and static friction can be non-zero depending on the frame of reference.',
      'For a light rod instead of string in vertical circle, minimum speed at bottom is root 4gR because tension can be zero without slacking.',
    ],
    spokenScript:
      'Work, Energy and Power revision: The Work-Energy Theorem is universal: total work done by all forces—conservative, non-conservative, and external—equals change in kinetic energy. For conservative fields, force equals minus dU by dr. Stable equilibrium occurs at potential energy minimum where second derivative of U is positive. In a vertical circular loop of radius R tied to a light string: to complete the vertical loop without slacking, minimum speed at the lowest point is root 5 g R, and minimum speed at the apex is root g R. The difference in tension between the lowest and highest points is strictly 6 m g regardless of launch velocity. Power is dot product of force and instantaneous velocity.',
  },
  {
    id: 'rev_phy_center_of_mass',
    subject: 'Physics',
    chapter: 'Center of Mass and Collision',
    durationMinutes: 4,
    tagline: 'COM position, momentum conservation, impulse, 1D/2D elastic and inelastic collisions, restitution.',
    keyFormulas: [
      'r_cm = Σ(m_i r_i) / Σm_i = ∫ r dm / M',
      'F_ext = M a_cm (Zero external force ⇒ v_cm = constant)',
      'Coefficient of restitution: e = (v₂ - v₁) / (u₁ - u₂) along line of impact',
      'Kinetic energy loss in 1D collision: ΔK = ½ [m₁m₂ / (m₁ + m₂)] (u₁ - u₂)² (1 - e²)',
    ],
    commonPitfalls: [
      'Internal forces (explosions, springs, normal reaction during collisions) can change individual momenta and kinetic energy, but NEVER alter the motion of the center of mass.',
      'In oblique 2D collisions on smooth surfaces, velocity components perpendicular to the line of impact remain completely unchanged.',
    ],
    spokenScript:
      'Center of Mass and Collision revision. Center of mass position is mass-weighted average of position vectors. If net external force on a system is zero, momentum is strictly conserved and center of mass continues at constant velocity regardless of internal explosions or collisions. For 1D collisions, coefficient of restitution e equals relative velocity of separation divided by relative velocity of approach. For elastic collisions e equals 1 and both momentum and kinetic energy are conserved; when equal masses collide elastically head-on, they simply exchange velocities! For perfectly inelastic collision, bodies stick together, e equals 0, and kinetic energy loss is half reduced mass times relative velocity squared.',
  },
  {
    id: 'rev_phy_rotational',
    subject: 'Physics',
    chapter: 'Rotational Motion',
    durationMinutes: 4,
    tagline: 'Moment of inertia, parallel/perpendicular axis theorems, torque, pure rolling conditions.',
    keyFormulas: [
      'I_ring = MR², I_disc = ½MR², I_sphere = ⅖MR² (solid), ⅔MR² (hollow)',
      'Parallel Axis Theorem: I = I_cm + Md²',
      'Torque τ = r × F = I α = dL/dt',
      'Pure Rolling on flat ground: v_cm = R ω, a_cm = R α',
      'Acceleration down incline: a = (g sinθ) / (1 + I_cm / MR²)',
    ],
    commonPitfalls: [
      'Perpendicular Axis Theorem is valid ONLY for planar 2D laminar bodies, never for 3D spheres or cylinders.',
      'In pure rolling down an incline, static friction does zero net work because the point of contact is instantaneously at rest.',
    ],
    spokenScript:
      'Rotational dynamics is the pinnacle of JEE mechanics. Moment of inertia: Solid sphere is 2 over 5 M R squared; Hollow sphere is 2 over 3 M R squared; Disc is half M R squared; Solid cylinder is half M R squared. Parallel axis theorem states I equals I_cm plus M d squared. Perpendicular axis theorem applies exclusively to planar 2D laminas. Torque equals rate of change of angular momentum dL by dt. For pure rolling on flat surface: velocity of center of mass equals R omega, and point of contact has instantaneous zero velocity. Down an inclined plane of angle theta, acceleration of center of mass is g sin theta divided by 1 plus I_cm over M R squared. A solid sphere accelerates fastest, followed by a disc, and ring slowest.',
  },
  {
    id: 'rev_phy_gravitation',
    subject: 'Physics',
    chapter: 'Gravitation',
    durationMinutes: 4,
    tagline: 'Kepler laws, gravitational potential, orbital speed, escape velocity, and geo-stationary orbits.',
    keyFormulas: [
      'g(h) = g(1 - 2h/R) for h << R, g(d) = g(1 - d/R)',
      'V(r) = -GM/r (outside), -GM(3R² - r²)/(2R³) (inside solid sphere)',
      'Escape Velocity v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s',
      'Orbital Velocity v_o = √(GM/r), v_e = √2 · v_o',
      'Kepler 3rd Law: T² ∝ a³ · Angular momentum L = m r v = constant',
    ],
    commonPitfalls: [
      'Do not use g(h) = g(1 - 2h/R) when h is comparable to Earth radius; use g / (1 + h/R)² instead.',
      'Gravitational potential inside a uniform solid sphere is parabolic, reaching -1.5 GM/R at the exact center.',
    ],
    spokenScript:
      'Gravitation: Universal law gives force GMm over r squared. Acceleration due to gravity decreases both with altitude and depth. At height h small compared to R, g is g times 1 minus 2h over R. At depth d, g is g times 1 minus d over R. Gravitational potential inside a uniform solid sphere at the center is minus 1.5 GM over R. Escape speed from Earth surface is root 2 g R, which is 11.2 kilometers per second. For satellite orbiting at distance r, orbital velocity is root GM over r. Therefore, escape velocity equals root 2 times orbital velocity. Total energy of a bound satellite is negative: Kinetic energy is GMm over 2r, Potential energy is minus GMm over r, so total mechanical energy is minus GMm over 2r. Kepler third law: T squared is proportional to semi-major axis cubed.',
  },
  {
    id: 'rev_phy_fluids',
    subject: 'Physics',
    chapter: 'Properties of Solids and Liquids',
    durationMinutes: 3,
    tagline: 'Stress-strain relations, Archimedes principle, continuity, Bernoulli theorem, viscosity & Stokes law.',
    keyFormulas: [
      'Young Modulus Y = (F/A) / (ΔL/L) · Energy density u = ½ · stress · strain',
      'Continuity equation: A₁ v₁ = A₂ v₂',
      'Bernoulli Theorem: P + ½ ρ v² + ρ g h = constant',
      'Torricelli Efflux velocity: v = √(2gh)',
      'Stokes Law: F_viscous = 6 π η r v · Terminal Velocity v_t = 2 r² (ρ - σ) g / (9 η)',
      'Capillary rise: h = 2 T cosθ / (r ρ g)',
    ],
    commonPitfalls: [
      'Excess pressure inside a liquid drop is 2T/R, but inside a soap bubble (two surfaces) it is 4T/R.',
      'Bernoulli equation applies only to incompressible, non-viscous, streamline flow.',
    ],
    spokenScript:
      'Fluids and solids revision: Elastic potential energy per unit volume is half times stress times strain. In fluid dynamics, equation of continuity A1 v1 equals A2 v2 dictates conservation of mass. Bernoulli equation represents conservation of mechanical energy: pressure P plus half rho v squared plus rho g h equals constant. Speed of efflux through a hole at depth h is root 2 g h. Viscous force on a falling sphere of radius r is 6 pi eta r v. Terminal velocity is directly proportional to radius squared: 2 r squared times density difference rho minus sigma times g divided by 9 eta. Excess pressure inside a bubble with two surfaces is 4 T over R. Capillary rise is 2 T cos theta over r rho g.',
  },
  {
    id: 'rev_phy_thermodynamics',
    subject: 'Physics',
    chapter: 'Thermodynamics',
    durationMinutes: 4,
    tagline: 'First law, adiabatic processes, Carnot efficiency, molar heat capacities, and entropy.',
    keyFormulas: [
      'ΔQ = ΔU + W, where ΔU = n C_v ΔT',
      'W_isothermal = n R T ln(V₂/V₁)',
      'W_adiabatic = (P₁V₁ - P₂V₂) / (γ - 1) = n R (T₁ - T₂) / (γ - 1)',
      'C_p - C_v = R (Mayer relation), γ = C_p / C_v = 1 + 2/f',
      'Carnot Efficiency η = 1 - T_cold / T_hot = W / Q_in',
    ],
    commonPitfalls: [
      'Internal energy change ΔU depends ONLY on initial and final temperatures, never on the thermodynamic path.',
      'In adiabatic expansion, temperature always drops because work is done strictly at the expense of internal energy.',
    ],
    spokenScript:
      'Thermodynamics: First law is conservation of energy: heat supplied delta Q equals change in internal energy delta U plus work done by the gas W. Crucial: delta U equals n C_v delta T for any process! For monoatomic gas, degree of freedom f is 3, C_v is 3 over 2 R, and gamma is 5 over 3. For diatomic gas at room temperature, f is 5, C_v is 5 over 2 R, and gamma is 7 over 5. In adiabatic process, P V to the gamma is constant, T V to the gamma minus 1 is constant, and work done is n R delta T over 1 minus gamma. Carnot engine efficiency is 1 minus T_cold over T_hot. No engine operating between two given temperatures can be more efficient than a Carnot engine.',
  },
  {
    id: 'rev_phy_ktg',
    subject: 'Physics',
    chapter: 'Kinetic Theory of Gases',
    durationMinutes: 3,
    tagline: 'Ideal gas law, RMS, average, and most probable speeds, equipartition theorem, mean free path.',
    keyFormulas: [
      'P = ⅓ ρ v_rms² = ⅓ (M/V) v_rms²',
      'v_rms = √(3RT/M), v_avg = √(8RT/πM), v_mp = √(2RT/M)',
      'Ratio: v_mp : v_avg : v_rms = √2 : √(8/π) : √3 ≈ 1 : 1.128 : 1.224',
      'Average kinetic energy per molecule = (f/2) k_B T',
      'Mean free path λ = 1 / (√2 π n d²)',
    ],
    commonPitfalls: [
      'Mean free path is inversely proportional to pressure P at constant temperature, and inversely proportional to diameter squared.',
      'Most probable speed is lowest, while RMS speed is the highest of the three molecular speeds.',
    ],
    spokenScript:
      'Kinetic Theory of Gases: Gas pressure arises from elastic collisions of molecules against container walls, P equals 1 third rho v_rms squared. For speeds: Root mean square speed is root 3 R T over M. Average speed is root 8 R T over pi M. Most probable speed is root 2 R T over M. Their ratio is root 2 to root 8 over pi to root 3. Equipartition of energy states that each translational, rotational, or vibrational quadratic degree of freedom carries an average kinetic energy of half k_B T per molecule. Mean free path lambda is 1 over root 2 pi n d squared, where n is number density and d is molecular diameter.',
  },
  {
    id: 'rev_phy_waves',
    subject: 'Physics',
    chapter: 'Oscillations and Waves',
    durationMinutes: 4,
    tagline: 'Simple harmonic motion equations, energy oscillations, Doppler effect, and standing waves in pipes.',
    keyFormulas: [
      'a = -ω² x, x(t) = A sin(ωt + φ), v = ω √(A² - x²)',
      'Total SHM Energy E = ½ m ω² A² = constant',
      'Time period of simple pendulum: T = 2π √(L/g), Spring-mass: T = 2π √(m/k)',
      'Organ pipes: Closed pipe f_n = (2n-1) v / 4L (odd harmonics only)',
      'Open pipe: f_n = n v / 2L (all harmonics present)',
      'Doppler Effect: f_obs = f_src · (v ± v_obs) / (v ∓ v_src)',
    ],
    commonPitfalls: [
      'In SHM, kinetic energy oscillates between 0 and maximum twice per full cycle, so its frequency is 2f.',
      'A closed organ pipe produces only odd harmonics, meaning second harmonic does not exist.',
    ],
    spokenScript:
      'Oscillations and Waves: Standard SHM equation is acceleration equals minus omega squared x. Total energy of a particle in SHM is half m omega squared A squared, which remains constant. Kinetic energy is maximum at the mean position and zero at extremes; potential energy is maximum at extremes. The frequency of energy oscillation is twice the frequency of displacement! For standing waves in organ pipes: open pipes have fundamental frequency v over 2L and support all harmonics. Closed pipes have fundamental v over 4L and support only odd harmonics. Doppler effect formula for sound: observed frequency equals source frequency times speed of sound plus or minus observer speed divided by speed of sound minus or plus source speed. Upper signs apply for approaching motion.',
  },
  {
    id: 'rev_phy_electrostatics',
    subject: 'Physics',
    chapter: 'Electrostatics',
    durationMinutes: 4,
    tagline: 'Coulomb law, Gauss law, electric dipole, conductor electrostatics, and capacitance.',
    keyFormulas: [
      'Gauss Law: ∮ E · dA = q_enclosed / ε₀',
      'Electric field of dipole on axial line: E_axial = 2kp/r³, equatorial: E_eq = kp/r³',
      'Field outside charged conducting sphere: E = σ / ε₀ (surface), inside = 0',
      'Capacitance C = ε₀ A / d · With dielectric slab: C = ε₀ A / (d - t + t/K)',
      'Energy stored in capacitor: U = ½ C V² = Q² / 2C = ½ Q V',
    ],
    commonPitfalls: [
      'When dielectric is inserted with battery connected, V remains constant and Q increases. If battery is disconnected, Q remains constant and V decreases.',
      'Electric field inside a static conductor in equilibrium is always zero.',
    ],
    spokenScript:
      'Electrostatics: Electric field due to a point charge is k Q over r squared. For an electric dipole of moment p equals q times 2a: axial field is 2 k p over r cubed, equatorial field is k p over r cubed. Gauss law states total electric flux through closed surface equals enclosed charge over epsilon zero. For a parallel plate capacitor, capacitance is epsilon zero A over d. When dielectric of thickness t and constant K is placed, capacitance becomes epsilon zero A over d minus t plus t over K. Energy stored is half C V squared. Remember the battery rule: if battery remains connected during dielectric insertion, potential V is fixed; if battery is disconnected, charge Q is preserved and potential drops by factor K.',
  },
  {
    id: 'rev_phy_current',
    subject: 'Physics',
    chapter: 'Current Electricity',
    durationMinutes: 4,
    tagline: 'Drift velocity, Ohm law, Kirchhoff rules, Wheatstone bridge, and potentiometer.',
    keyFormulas: [
      'I = n e A v_d · v_d = e E τ / m',
      'Resistivity ρ = m / (n e² τ) · R = ρ L / A',
      'Temperature dependence: R_T = R₀ (1 + α ΔT)',
      'Kirchhoff Junction Rule (Charge conservation) & Loop Rule (Energy conservation)',
      'Balanced Wheatstone Bridge: P / Q = R / S',
      'Potentiometer comparison: E₁ / E₂ = l₁ / l₂ · Internal resistance r = R (l₁/l₂ - 1)',
    ],
    commonPitfalls: [
      'Drift velocity is very small (millimeters per second), but electrical signal propagates at near the speed of light.',
      'In meter bridge, end errors arise due to resistance of copper strips at wire endpoints.',
    ],
    spokenScript:
      'Current Electricity: Current I equals n e A v_d, where v_d is drift velocity given by e E tau over m. Resistivity depends solely on material and temperature, rho equals m over n e squared tau. Kirchhoff first law represents conservation of charge; second law represents conservation of energy around closed loops. In balanced Wheatstone bridge, no current flows through galvanometer when P over Q equals R over S. In potentiometer wire of length L and potential gradient k equals V over L, internal resistance of a cell is r equals R times l1 over l2 minus 1. Potentiometer draws zero current at balance point, making it infinitely superior to a voltmeter for precise EMF measurements.',
  },
  {
    id: 'rev_phy_magnetism',
    subject: 'Physics',
    chapter: 'Magnetic Effects of Current and Magnetism',
    durationMinutes: 4,
    tagline: 'Biot-Savart law, Ampere circuital law, Lorentz force, helical motion, magnetic dipole moment.',
    keyFormulas: [
      'Lorentz Force: F = q(E + v × B) · Magnetic force only: F = q(v × B)',
      'Circular orbit: r = mv / qB · Pitch of helix = v_parallel · T = 2π m v_parallel / qB',
      'Field at center of circular coil: B = μ₀ N I / 2R · On axis: B = μ₀ N I R² / 2(R² + x²)^(3/2)',
      'Infinite straight wire: B = μ₀ I / 2πr',
      'Force between parallel currents: F/L = μ₀ I₁ I₂ / 2πd (attract if parallel)',
    ],
    commonPitfalls: [
      'Magnetic force does zero work on a charged particle because F is always perpendicular to velocity v; it changes direction, never speed.',
      'Parallel currents in the same direction attract each other, unlike like electrostatic charges which repel.',
    ],
    spokenScript:
      'Magnetism: Magnetic Lorentz force is q times v cross B. Because magnetic force is perpendicular to velocity at every instant, work done by static magnetic field is strictly zero, meaning kinetic energy and speed never change. If velocity is perpendicular to B, path is a circle of radius r equals m v over q B, and time period is 2 pi m over q B, completely independent of velocity. If velocity has a parallel component, path is a helix. Magnetic field at the center of circular coil of N turns is μ₀ N I over 2R. Force between two parallel wires separated by d is μ₀ I1 I2 over 2 pi d per unit length: currents in identical direction attract; opposing currents repel.',
  },
  {
    id: 'rev_phy_emi_ac',
    subject: 'Physics',
    chapter: 'Electromagnetic Induction and Alternating Currents',
    durationMinutes: 4,
    tagline: 'Faraday laws, Lenz law, self and mutual inductance, LCR resonance, quality factor.',
    keyFormulas: [
      'Induced EMF e = -dΦ/dt = -d(B · A)/dt · Motional EMF e = B v L',
      'Self-inductance L: e = -L (di/dt) · Energy in inductor U = ½ L I²',
      'Series LCR Impedance Z = √[R² + (X_L - X_C)²], where X_L = ωL, X_C = 1/ωC',
      'Resonant frequency: ω₀ = 1 / √(LC), f₀ = 1 / 2π√(LC)',
      'Power in AC: P_avg = V_rms I_rms cosφ · Power factor cosφ = R / Z',
      'Quality factor Q = ω₀ L / R = (1/R) √(L/C)',
    ],
    commonPitfalls: [
      'Lenz law is a direct consequence of conservation of energy; induced current always opposes the flux change causing it.',
      'At resonance, impedance Z is purely resistive and minimum (Z = R), so current amplitude reaches its maximum.',
    ],
    spokenScript:
      'EMI and Alternating Currents: Faraday law gives induced EMF e equals minus d phi by dt. Lenz law reflects conservation of energy. Motional EMF for conductor of length L moving perpendicular to field B with speed v is B v L. In alternating currents, inductive reactance X_L equals omega L; capacitive reactance X_C equals 1 over omega C. In series LCR circuit, impedance Z is square root of R squared plus X_L minus X_C squared. At resonance, X_L equals X_C, impedance is minimal at Z equals R, current is maximal, and power factor cos phi is unity. Resonant frequency is 1 over root L C. Quality factor Q is 1 over R times root L over C.',
  },
  {
    id: 'rev_phy_em_waves',
    subject: 'Physics',
    chapter: 'Electromagnetic Waves',
    durationMinutes: 3,
    tagline: 'Displacement current, Maxwell equations, speed of light relation, Poynting vector, radiation pressure.',
    keyFormulas: [
      'Displacement current: I_d = ε₀ (dΦ_E / dt)',
      'c = 1 / √(μ₀ ε₀) = E₀ / B₀',
      'Poynting Vector S = (1/μ₀) (E × B)',
      'Average Energy Density: u_avg = ½ ε₀ E₀² = B₀² / 2μ₀',
      'Radiation Pressure: P = I/c (complete absorption), P = 2I/c (complete reflection)',
    ],
    commonPitfalls: [
      'Electric and magnetic field vectors oscillate in phase with each other and are perpendicular to the wave propagation direction.',
      'Total average energy is divided equally: half in the electric field and half in the magnetic field.',
    ],
    spokenScript:
      'Electromagnetic Waves: Maxwell completed Ampere law by introducing displacement current I_d equals epsilon zero d phi_E by dt. EM waves are transverse waves where E and B oscillate in phase, perpendicular to each other and perpendicular to the direction of propagation. Wave speed c equals E zero over B zero equals 1 over root μ₀ ε₀. Total energy density is divided equally between electric and magnetic fields: average energy density is half epsilon zero E zero squared. Radiation pressure on a perfectly absorbing surface is intensity I over c; on a perfectly reflecting surface, it is 2 I over c. Memorize EM spectrum order: Radio, Micro, Infrared, Visible, UV, X-rays, Gamma rays.',
  },
  {
    id: 'rev_phy_optics',
    subject: 'Physics',
    chapter: 'Optics',
    durationMinutes: 4,
    tagline: 'Snell law, lens maker formula, prism deviation, Young double slit experiment, and diffraction.',
    keyFormulas: [
      'Lens Maker Formula: 1/f = (μ - 1) [1/R₁ - 1/R₂]',
      'Prism formula: μ = sin[(A + δ_min)/2] / sin(A/2)',
      'YDSE fringe width: β = λ D / d',
      'Path difference in YDSE: Δx = d sinθ ≈ y d / D',
      'Single slit diffraction minima: a sinθ = n λ · Central maximum width = 2 λ D / a',
    ],
    commonPitfalls: [
      'When submerging a glass lens of index 1.5 in water of index 1.33, its focal length increases by roughly four times.',
      'In YDSE, introducing a thin transparent sheet of thickness t shifts the entire fringe pattern by (μ - 1) t D / d without altering fringe width.',
    ],
    spokenScript:
      'Ray and Wave Optics: Lens maker formula is 1 over f equals mu minus 1 times 1 over R1 minus 1 over R2. Prism minimum deviation gives refractive index mu equals sin of A plus delta minimum over 2 divided by sin of A over 2. In wave optics, Young double slit experiment produces bright fringes at path difference n lambda and dark fringes at 2n minus 1 lambda over 2. Fringe width beta equals lambda capital D over small d. In single-slit Fraunhofer diffraction of width a, minima occur at a sin theta equals n lambda, and central maximum width is 2 lambda D over a, twice as wide as secondary maxima.',
  },
  {
    id: 'rev_phy_dual_nature',
    subject: 'Physics',
    chapter: 'Dual Nature of Matter and Radiation',
    durationMinutes: 3,
    tagline: 'Photoelectric effect, Einstein equation, stopping potential, and de Broglie matter waves.',
    keyFormulas: [
      'Photon energy E = h ν = hc / λ ≈ 1240 eV·nm / λ(nm)',
      'Einstein Photoelectric Equation: K_max = h ν - Φ₀ = e V_s',
      'de Broglie wavelength: λ = h / p = h / √(2mE) = h / √(2mqV)',
      'For electron accelerated through V volts: λ = 12.27 / √V Å',
    ],
    commonPitfalls: [
      'Photoelectric current depends solely on intensity of light, while maximum kinetic energy K_max depends strictly on frequency, independent of intensity.',
      'There is zero measurable time lag between incidence of radiation and emission of photoelectrons.',
    ],
    spokenScript:
      'Dual Nature of Matter: Photon energy is h nu equals hc over lambda. Einstein photoelectric equation is maximum kinetic energy K_max equals h nu minus work function phi zero, which equals e times stopping potential V_s. Key photoelectric laws: stopping potential increases linearly with frequency; saturation current is directly proportional to incident intensity. De Broglie wavelength of a particle is h over momentum p, which is h over square root of 2 m E. For an electron accelerated through potential difference V volts, de Broglie wavelength is 12.27 over root V Angstroms. For alpha particles, use charge 2e and mass 4m.',
  },
  {
    id: 'rev_phy_atoms_nuclei',
    subject: 'Physics',
    chapter: 'Atoms and Nuclei',
    durationMinutes: 4,
    tagline: 'Bohr hydrogen model, Rydberg formula, nuclear density, mass defect, binding energy, radioactivity.',
    keyFormulas: [
      'Radius: r_n = 0.529 · n² / Z Å · Velocity: v_n = 2.18 × 10⁶ · Z / n m/s',
      'Energy: E_n = -13.6 · Z² / n² eV',
      'Rydberg formula: 1/λ = R_H Z² [1/n₁² - 1/n₂²]',
      'Nuclear Radius: R = R₀ A^(1/3) (where R₀ ≈ 1.2 fm)',
      'Radioactive decay law: N(t) = N₀ e^(-λt) · Half-life t_1/2 = ln 2 / λ = 0.693 / λ',
      'Mean life τ = 1 / λ = 1.44 · t_1/2',
    ],
    commonPitfalls: [
      'Nuclear density is independent of mass number A; it is constant across all nuclei at approximately 2.3 × 10¹⁷ kg/m³.',
      'Lyman series lies in UV region, Balmer series in visible region, and Paschen/Brackett/Pfund lie in infrared region.',
    ],
    spokenScript:
      'Atoms and Nuclei: In Bohr hydrogen model, energy levels are E_n equals minus 13.6 times Z squared over n squared electron volts. Spectral series: Lyman series ends at n equals 1 in ultraviolet; Balmer series ends at n equals 2 in visible light; Paschen series ends at n equals 3 in infrared. In nuclear physics, nuclear radius R equals R zero times A to the power 1 third, which implies nuclear density is completely independent of mass number A and constant for all elements! Radioactive decay follows N equals N zero e to the minus lambda t. Half life is 0.693 over lambda. Activity A equals lambda times N. Mass defect delta m converts to binding energy via E equals delta m times c squared.',
  },
  {
    id: 'rev_phy_semiconductors',
    subject: 'Physics',
    chapter: 'Electronic Devices',
    durationMinutes: 3,
    tagline: 'Energy bands, intrinsic vs extrinsic semiconductors, p-n junction diode, Zener breakdown, logic gates.',
    keyFormulas: [
      'Mass action law: n_e · n_h = n_i²',
      'Total current in semiconductor: I = I_e + I_h = e A (n_e v_e + n_h v_h)',
      'Conductivity σ = e (n_e μ_e + n_h μ_h)',
      'Dynamic resistance of diode: r_d = ΔV / ΔI',
      'Boolean identities: De Morgan Laws: (A + B)′ = A′ · B′, (A · B)′ = A′ + B′',
    ],
    commonPitfalls: [
      'Zener diode operates exclusively in reverse breakdown mode as a constant voltage regulator.',
      'N-type semiconductor has majority electrons and P-type has majority holes, but both materials remain electrically neutral overall.',
    ],
    spokenScript:
      'Semiconductor Electronics: In intrinsic semiconductors, electron density n_e equals hole density n_h. In extrinsic semiconductors, doping with trivalent atoms yields p-type with majority holes; pentavalent atoms yield n-type with majority electrons. Mass action law n_e times n_h equals n_i squared holds universally in thermal equilibrium. A forward-biased p-n junction has narrow depletion layer and low resistance. In reverse bias, depletion layer widens. Zener diode is heavily doped and operates under reverse breakdown to provide stable regulated voltage. Universal logic gates are NAND and NOR. De Morgan laws: complement of A plus B equals A bar dot B bar.',
  },
  {
    id: 'rev_phy_experiments',
    subject: 'Physics',
    chapter: 'Experimental Skills',
    durationMinutes: 3,
    tagline: 'Vernier calipers, screw gauge, meter bridge, resonance tube, and focal length determination.',
    keyFormulas: [
      'Vernier Least Count = 1 MSD - 1 VSD',
      'Screw Gauge Least Count = Pitch / Total Circular Scale Divisions',
      'Resonance tube end correction: e = 0.3 d = (l₂ - 3l₁) / 2',
      'Speed of sound in resonance tube: v = 2 f (l₂ - l₁)',
    ],
    commonPitfalls: [
      'End correction must be applied to the open end of the resonance tube: effective length is l plus 0.3 d.',
      'Always check zero error before taking measurements: measured reading minus zero error gives true value.',
    ],
    spokenScript:
      'Experimental Physics: For vernier calipers, if 10 VSD equals 9 MSD, least count is 0.1 MSD. For screw gauge, least count is pitch divided by circular scale divisions. Zero error is subtracted algebraically from measured reading. In resonance tube experiment with tuning fork of frequency f, first resonance occurs at l1 plus e equals lambda over 4; second resonance occurs at l2 plus e equals 3 lambda over 4. Subtracting equations eliminates end correction e, yielding speed of sound v equals 2 f times l2 minus l1. End correction e equals l2 minus 3 l1 over 2, or approximately 0.3 times tube diameter.',
  },

  // ====================================================================
  // CHEMISTRY REVISION VOICES (14 CHAPTERS)
  // ====================================================================
  {
    id: 'rev_chem_atomic',
    subject: 'Chemistry',
    chapter: 'Atomic Structure',
    durationMinutes: 4,
    tagline: 'Quantum numbers, de Broglie, Heisenberg uncertainty, Aufbau, Hund, Pauli, and radial nodes.',
    keyFormulas: [
      'Heisenberg Uncertainty: Δx · Δp ≥ h / (4π)',
      'Total nodes = n - 1 · Radial nodes = n - l - 1 · Angular nodes = l',
      'Orbital angular momentum: L = √[l(l + 1)] · h / 2π',
      'Magnetic spin moment: μ_s = √[n(n + 2)] B.M. (where n = unpaired electrons)',
    ],
    commonPitfalls: [
      'Chromium ([Ar] 3d⁵ 4s¹) and Copper ([Ar] 3d¹⁰ 4s¹) have anomalous configurations due to half-filled and fully-filled exchange energy stability.',
      'Radial nodes are calculated as n - l - 1; do not confuse them with total nodes n - 1.',
    ],
    spokenScript:
      'Atomic Structure revision: Four quantum numbers describe an electron: principal n determines energy and shell size; azimuthal l defines orbital shape from 0 to n minus 1; magnetic m_l defines spatial orientation from minus l to plus l; spin m_s is plus or minus half. Orbital angular momentum is root l times l plus 1 times h over 2 pi. Total nodes equal n minus 1, composed of l angular nodes and n minus l minus 1 radial nodes. Pauli Exclusion Principle forbids two electrons in an atom from having identical sets of four quantum numbers. Hund rule requires maximum spin multiplicity before pairing. Spin-only magnetic moment is square root of n times n plus 2 Bohr Magnetons, where n is number of unpaired electrons.',
  },
  {
    id: 'rev_chem_bonding',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding and Molecular Structure',
    durationMinutes: 4,
    tagline: 'VSEPR geometry, hybridization, Molecular Orbital Theory (MOT), bond order, and dipole moments.',
    keyFormulas: [
      'Bond Order = ½ (N_b - N_a)',
      'For ≤ 14 electrons: σ1s, σ*1s, σ2s, σ*2s, (π2p_x = π2p_y), σ2p_z',
      'For > 14 electrons: σ1s, σ*1s, σ2s, σ*2s, σ2p_z, (π2p_x = π2p_y), (π*2p_x = π*2p_y), σ*2p_z',
      'Dipole moment: μ = q × d (expressed in Debye)',
    ],
    commonPitfalls: [
      'O₂ has bond order 2 and is PARAMAGNETIC due to 2 unpaired electrons in degenerate π*2p orbitals.',
      'XeF₄ has 4 bonding pairs and 2 lone pairs on xenon, giving square planar geometry (sp³d² hybridization).',
    ],
    spokenScript:
      'Chemical Bonding: Hybridization steric number equals number of sigma bonds plus lone pairs. VSEPR repulsion order: lone pair-lone pair exceeds lone pair-bond pair, which exceeds bond pair-bond pair. In Molecular Orbital Theory, remember the crossover rule: for 14 electrons or fewer like N2, pi 2p orbitals are lower in energy than sigma 2p_z. For more than 14 electrons like O2, sigma 2p_z is lower than pi 2p. O2 has bond order 2 and is paramagnetic with two unpaired electrons in antibonding pi star orbitals. O2 plus has bond order 2.5; O2 minus superoxide has bond order 1.5; O2 2 minus peroxide has bond order 1. Higher bond order means shorter bond length and higher bond dissociation energy.',
  },
  {
    id: 'rev_chem_thermo',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics',
    durationMinutes: 4,
    tagline: 'First and second laws, enthalpy of formation, Hess law, Gibbs free energy, and spontaneity.',
    keyFormulas: [
      'ΔH = ΔU + Δn_g R T',
      'ΔG = ΔH - T ΔS · Spontaneous when ΔG < 0',
      'Standard free energy: ΔG° = -R T ln K_eq = -2.303 R T log₁₀ K_eq',
      'Kirchhoff equation: ΔH(T₂) - ΔH(T₁) = ΔC_p (T₂ - T₁)',
    ],
    commonPitfalls: [
      'Δn_g includes ONLY stoichiometric coefficients of gaseous products minus gaseous reactants.',
      'Enthalpy of formation of elements in their standard reference states (e.g., O₂ gas, C graphite, Br₂ liquid) is defined as zero.',
    ],
    spokenScript:
      'Chemical Thermodynamics: Enthalpy change delta H relates to internal energy via delta H equals delta U plus delta n_g R T, where delta n_g is moles of gaseous products minus gaseous reactants. Hess Law states total enthalpy change is independent of intermediate steps. Second Law introduces entropy S as a measure of dispersal of energy: delta S universe equals delta S system plus delta S surroundings, which must be positive for any spontaneous irreversible process. Gibbs free energy delta G equals delta H minus T delta S dictates spontaneity at constant temperature and pressure: if delta G is negative, reaction is spontaneous. At equilibrium, delta G zero equals minus 2.303 R T log K_eq.',
  },
  {
    id: 'rev_chem_equilibrium',
    subject: 'Chemistry',
    chapter: 'Equilibrium',
    durationMinutes: 4,
    tagline: 'Chemical equilibrium K_p vs K_c, Le Chatelier principle, pH calculations, buffer solutions, and solubility product.',
    keyFormulas: [
      'K_p = K_c (RT)^(Δn_g)',
      'pH = -log₁₀ [H⁺] · pH + pOH = 14 (at 25°C)',
      'Henderson-Hasselbalch (Acidic Buffer): pH = pK_a + log₁₀([Conjugate Base] / [Acid])',
      'Solubility product: A_x B_y ⇌ x A^(y+) + y B^(x-), K_sp = x^x · y^y · S^(x+y)',
    ],
    commonPitfalls: [
      'Adding inert gas at constant volume has ZERO effect on chemical equilibrium.',
      'Adding inert gas at constant pressure shifts equilibrium toward the side with greater number of gaseous moles.',
    ],
    spokenScript:
      'Equilibrium: Relation between K_p and K_c is K_p equals K_c times R T to the power delta n_g. Le Chatelier principle states that if a constraint is applied to a system at equilibrium, the equilibrium shifts to counteract that change. Exothermic reactions are disfavored by temperature increase. In ionic equilibrium, acidic buffer pH equals pKa plus log of salt over acid. Basic buffer pOH equals pKb plus log of salt over base. For salt hydrolysis: salt of weak acid and strong base has pH equals 7 plus half pKa plus half log c. Solubility product K_sp determines precipitation: if ionic product Q_sp exceeds K_sp, precipitation occurs.',
  },
  {
    id: 'rev_chem_solutions',
    subject: 'Chemistry',
    chapter: 'Solutions',
    durationMinutes: 4,
    tagline: 'Raoult law, Henry law, colligative properties, van ’t Hoff factor, and azeotropes.',
    keyFormulas: [
      'Raoult Law: P_total = P_A° X_A + P_B° X_B',
      'Relative lowering of vapor pressure: (P° - P) / P° = i · X_solute',
      'Elevation in boiling point: ΔT_b = i · K_b · m',
      'Depression in freezing point: ΔT_f = i · K_f · m',
      'Osmotic pressure: π = i · C R T',
      'van ’t Hoff factor: i = 1 + (n - 1)α (dissociation), i = 1 + (1/n - 1)β (association)',
    ],
    commonPitfalls: [
      'Do not forget van ’t Hoff factor i for ionic electrolytes (e.g. i ≈ 3 for CaCl₂, i ≈ 2 for NaCl).',
      'Positive deviation from Raoult law forms minimum boiling azeotrope; negative deviation forms maximum boiling azeotrope.',
    ],
    spokenScript:
      'Solutions: Colligative properties depend exclusively on the number of solute particles, not their chemical identity. Four key colligative properties: relative lowering of vapor pressure, boiling point elevation delta T_b equals i K_b molality, freezing point depression delta T_f equals i K_f molality, and osmotic pressure pi equals i C R T. The van ’t Hoff factor i accounts for dissociation or association: for dissociation, i equals 1 plus n minus 1 times alpha; for association into n-mers like acetic acid in benzene, i equals 1 plus 1 over n minus 1 times beta. Solutions showing positive deviation have weaker A-B interactions, endothermic mixing, and form minimum boiling azeotropes.',
  },
  {
    id: 'rev_chem_electrochemistry',
    subject: 'Chemistry',
    chapter: 'Redox Reactions and Electrochemistry',
    durationMinutes: 4,
    tagline: 'Nernst equation, electrochemical series, Faraday laws of electrolysis, Kohlrausch law.',
    keyFormulas: [
      'Nernst Equation: E_cell = E°_cell - (0.0591 / n) log₁₀ Q (at 298 K)',
      'ΔG° = -n F E°_cell = -2.303 R T log₁₀ K',
      'Molar Conductivity: Λ_m = 1000 κ / M',
      'Kohlrausch Law: Λ°_m(A_x B_y) = x λ°_+ + y λ°_-',
      'Faraday 1st Law: m = Z I t = (M / n F) I t',
    ],
    commonPitfalls: [
      'E° is an intensive property and does NOT change when multiplying a chemical reaction by a stoichiometric integer, but ΔG° is extensive and multiplies accordingly.',
      'In concentration cells, E°_cell is strictly 0.00 V.',
    ],
    spokenScript:
      'Electrochemistry: In galvanic cells, oxidation occurs at anode (negative terminal) and reduction at cathode (positive terminal). Standard EMF E zero cell equals E cathode minus E anode using standard reduction potentials. Nernst equation at 298 Kelvin: E cell equals E zero cell minus 0.0591 over n times log Q. Gibbs free energy change delta G zero equals minus n F E zero cell. For electrolytic conductance, molar conductivity increases with dilution. Kohlrausch Law states that at infinite dilution, each ion makes a definite independent contribution to total molar conductivity. Faraday first law: mass deposited equals M times I times t divided by n times 96500 coulombs.',
  },
  {
    id: 'rev_chem_kinetics',
    subject: 'Chemistry',
    chapter: 'Chemical Kinetics',
    durationMinutes: 4,
    tagline: 'Order vs molecularity, zero and first order rate laws, Arrhenius equation, activation energy.',
    keyFormulas: [
      'Zero Order: [A] = [A]₀ - k t · t_1/2 = [A]₀ / 2k',
      'First Order: k = (2.303 / t) log₁₀([A]₀ / [A]) · t_1/2 = 0.693 / k',
      'Arrhenius Equation: k = A e^(-E_a / R T) · ln(k₂/k₁) = (E_a / R) (1/T₁ - 1/T₂)',
      'Half-life proportionality: t_1/2 ∝ 1 / [A]₀^(n - 1)',
    ],
    commonPitfalls: [
      'First order half-life is completely independent of initial reactant concentration [A]₀.',
      'Order of reaction can be fractional, zero, or negative and must be determined experimentally; molecularity must be a positive integer.',
    ],
    spokenScript:
      'Chemical Kinetics: Rate law expresses reaction rate as function of reactant concentrations raised to powers representing order of reaction. Zero order rate constant has units mol per liter per second; its half life is initial concentration over 2k. First order rate constant has units second inverse; its half life is 0.693 over k, completely independent of initial concentration! For general nth order, half life is proportional to 1 over initial concentration to the power n minus 1. Arrhenius equation k equals A e to the minus E_a over R T describes temperature dependence: log k2 over k1 equals E_a over 2.303 R times T2 minus T1 over T1 T2. Catalysts lower activation energy without shifting equilibrium.',
  },
  {
    id: 'rev_chem_coordination',
    subject: 'Chemistry',
    chapter: 'Coordination Compounds',
    durationMinutes: 4,
    tagline: 'Werner theory, IUPAC nomenclature, isomerism, Crystal Field Theory (CFT), spectrochemical series.',
    keyFormulas: [
      'Crystal Field Splitting: Δ_t = (4/9) Δ_o',
      'High Spin vs Low Spin: If Δ_o > P (strong field ligand, pairing occurs)',
      'Spin-only magnetic moment: μ_s = √[n(n + 2)] B.M.',
      'Spectrochemical Series: I⁻ < Br⁻ < S²⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO',
    ],
    commonPitfalls: [
      'Carbonyl (CO) and Cyanide (CN⁻) are very strong field ligands and invariably cause electron pairing in 3d metals.',
      'Square planar complexes of formula [M a₂ b₂] show cis-trans geometrical isomerism, but tetrahedral complexes do not show geometrical isomerism.',
    ],
    spokenScript:
      'Coordination Chemistry: In Werner theory, primary valence is ionizable oxidation state; secondary valence is non-ionizable coordination number. In Crystal Field Theory, octahedral crystal field splits d-orbitals into lower energy t2g triplet and higher energy eg doublet by delta octahedral. If delta octahedral exceeds pairing energy P, strong field ligands like CN minus and CO force electrons to pair up, forming low-spin inner orbital complexes. If delta octahedral is less than P, weak field ligands like halides form high-spin outer orbital complexes. Tetrahedral splitting delta t is 4 ninths of delta octahedral and is always high spin. Spin-only magnetic moment is root n times n plus 2 Bohr Magnetons.',
  },
  {
    id: 'rev_chem_goc',
    subject: 'Chemistry',
    chapter: 'Basic Principles of Organic Chemistry',
    durationMinutes: 4,
    tagline: 'Inductive, resonance, hyperconjugation, aromaticity (Hückel 4n+2 rule), carbocation stability, acidity.',
    keyFormulas: [
      'Carbocation Stability: 3° > 2° > 1° > methyl (stabilized by +I, hyperconjugation, resonance)',
      'Carbanion Stability: 1° > 2° > 3° (stabilized by -I, -M)',
      'Aromaticity Criteria: Cyclic, planar, fully conjugated, (4n + 2) π electrons',
      'Acidity order: Carboxylic acids > Phenols > Water > Alcohols > Terminal Alkynes',
    ],
    commonPitfalls: [
      'Anti-aromatic compounds have 4n π electrons in cyclic planar conjugated systems and are exceptionally unstable.',
      'In substituted phenols, electron-withdrawing nitro groups (-M, -I) at ortho and para positions dramatically increase acidity.',
    ],
    spokenScript:
      'General Organic Chemistry is the soul of organic reactions. Four key electronic effects: Inductive effect is permanent polarization through sigma bonds. Mesomeric or resonance effect involves delocalization of pi electrons and dominates over inductive effect, except in halogens where minus I dominates over plus M for reactivity! Hyperconjugation is sigma-pi conjugation involving alpha C-H bonds, explaining carbocation and alkene stability. Hückel Rule: for aromaticity, a system must be cyclic, planar, fully conjugated with 4n plus 2 pi electrons. Carbocation stability follows 3 degree greater than 2 degree greater than 1 degree. Acidity increases with stabilization of conjugate base: carboxylic acids exceed phenols, which exceed alcohols.',
  },
  {
    id: 'rev_chem_hydrocarbons',
    subject: 'Chemistry',
    chapter: 'Hydrocarbons',
    durationMinutes: 4,
    tagline: 'Wurtz reaction, Markovnikov vs anti-Markovnikov addition, ozonolysis, electrophilic aromatic substitution.',
    keyFormulas: [
      'Wurtz Reaction: 2 R-X + 2 Na (dry ether) → R-R + 2 NaX',
      'Markovnikov Addition: H⁺ adds to form more stable carbocation',
      'Anti-Markovnikov (Kharasch effect): HBr + Peroxide (free radical mechanism)',
      'Ozonolysis: Cleaves C=C double bond into carbonyl compounds (R₂C=O and RCHO)',
      'Electrophilic Aromatic Substitution: Benzene + E⁺ → Arenium ion intermediate',
    ],
    commonPitfalls: [
      'Anti-Markovnikov addition with peroxide occurs ONLY with HBr, never with HCl or HI because of thermodynamic bond enthalpy constraints.',
      'Reductive ozonolysis uses Zn/H₂O to prevent oxidation of aldehydes into carboxylic acids.',
    ],
    spokenScript:
      'Hydrocarbons: Preparation of alkanes via Wurtz reaction couples alkyl halides in dry ether. In alkenes, electrophilic addition of HX follows Markovnikov rule: electrophile H plus attacks to generate the more stable carbocation intermediate. Crucial: Anti-Markovnikov peroxide effect operates exclusively for HBr via free radicals, never for HCl or HI! Ozonolysis with zinc and water cleaves double bonds cleanly into aldehydes and ketones, revealing the original position of unsaturation. For benzene, electrophilic aromatic substitution proceeds via arenium ion intermediate. Activating groups like OH, OCH3, NH2 are ortho-para directors; deactivating groups like NO2, COOH are meta directors.',
  },
  {
    id: 'rev_chem_haloalkanes',
    subject: 'Chemistry',
    chapter: 'Haloalkanes and Haloarenes',
    durationMinutes: 4,
    tagline: 'SN1 vs SN2 mechanisms, stereochemistry, E1 vs E2 elimination, Saytzeff rule, nucleophilic aromatic substitution.',
    keyFormulas: [
      'SN2: Bimolecular, single-step, inversion of configuration (Walden inversion), Rate = k[R-X][Nu⁻]',
      'SN1: Unimolecular, two-step via carbocation, racemization, Rate = k[R-X]',
      'Saytzeff Rule: Most substituted alkene is the major elimination product',
      'Reactivity order for SN2: Methyl > 1° > 2° > 3° · For SN1: 3° > 2° > 1°',
    ],
    commonPitfalls: [
      'Aryl halides and vinyl halides do NOT undergo standard SN1 or SN2 reactions due to partial double bond character from resonance.',
      'Bulky strong bases like potassium tert-butoxide give Hoffman elimination (less substituted alkene) instead of Saytzeff product.',
    ],
    spokenScript:
      'Haloalkanes and Haloarenes: Master the dichotomy between SN1 and SN2. SN2 is single-step concerted attack from the backside, causing complete Walden inversion of stereochemical configuration; favored by primary halides, strong nucleophiles, and polar aprotic solvents like DMSO or acetone. SN1 proceeds through a planar carbocation intermediate in two steps, leading to partial racemization; favored by tertiary halides, weak nucleophiles, and polar protic solvents like water or ethanol. In elimination, dehydrohalogenation by alcoholic KOH follows Saytzeff rule yielding the more substituted, stable alkene. Haloarenes are unreactive toward nucleophilic substitution unless activated by strong electron-withdrawing nitro groups at ortho and para positions.',
  },
  {
    id: 'rev_chem_alcohols_ethers',
    subject: 'Chemistry',
    chapter: 'Alcohols, Phenols and Ethers',
    durationMinutes: 4,
    tagline: 'Lucas test, Reimer-Tiemann reaction, Kolbe reaction, Williamson ether synthesis, HI cleavage.',
    keyFormulas: [
      'Lucas Test: ZnCl₂ + conc. HCl (3° reacts immediately, 2° in 5 min, 1° requires heating)',
      'Reimer-Tiemann Reaction: Phenol + CHCl₃ + aq. NaOH → Salicylaldehyde',
      'Kolbe Reaction: Phenol + NaOH + CO₂ (high P, T) → Salicylic Acid',
      'Williamson Ether Synthesis: R-X + R′-O⁻ Na⁺ → R-O-R′ (SN2, R-X must be 1°)',
      'HI cleavage of ether: With 3° alkyl group, reaction goes via SN1 to give 3° iodide',
    ],
    commonPitfalls: [
      'In Williamson synthesis, if tertiary alkyl halide is used with alkoxide, elimination occurs exclusively giving alkene instead of ether.',
      'Phenol reacts with neutral FeCl₃ to give a distinct violet complex, serving as a specific identification test.',
    ],
    spokenScript:
      'Alcohols, Phenols and Ethers: Distinguish alcohols using Lucas reagent: tertiary alcohols produce immediate turbidity; secondary alcohols produce turbidity in 5 minutes; primary alcohols do not react at room temperature. Phenol undergoes electrophilic substitution readily: with bromine water, it gives white precipitate of 2,4,6-tribromophenol. Reimer-Tiemann reaction converts phenol into salicylaldehyde using chloroform and sodium hydroxide via dichlorocarbene intermediate. Kolbe reaction uses carbon dioxide to yield salicylic acid. In Williamson ether synthesis, primary alkyl halide reacts with alkoxide via SN2. For ether cleavage by excess HI, smaller alkyl group forms iodide unless one group is tertiary, which forms tertiary iodide via SN1.',
  },
  {
    id: 'rev_chem_aldehydes_acids',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones and Carboxylic Acids',
    durationMinutes: 4,
    tagline: 'Nucleophilic addition, Aldol condensation, Cannizzaro reaction, Tollens/Fehling tests, HVZ reaction.',
    keyFormulas: [
      'Nucleophilic Addition: Nu⁻ attacks planar carbonyl carbon sp² → sp³ tetrahedral intermediate',
      'Aldol Condensation: Carbonyl with α-hydrogen + dil. NaOH → β-hydroxy aldehyde → α,β-unsaturated carbonyl',
      'Cannizzaro Reaction: Carbonyl WITHOUT α-hydrogen + conc. NaOH → Alcohol + Carboxylate salt (redox)',
      'Tollens Test: Aldehyde + [Ag(NH₃)₂]⁺ → Silver mirror (Ag deposit)',
      'Hell-Volhard-Zelinsky (HVZ): R-CH₂-COOH + X₂ / red P → α-halo carboxylic acid',
    ],
    commonPitfalls: [
      'Ketones do not give positive Tollens or Fehling test, except alpha-hydroxy ketones.',
      'Cannizzaro reaction requires absence of alpha-hydrogens (e.g. formaldehyde, benzaldehyde).',
    ],
    spokenScript:
      'Aldehydes, Ketones and Carboxylic Acids: Carbonyl group undergoes nucleophilic addition. Aldehydes are more reactive than ketones due to steric and electronic inductive factors. Tollens reagent ammoniacal silver nitrate oxidizes aldehydes to produce shiny silver mirror; Fehling solution produces red precipitate of Cu2O. Aldol condensation occurs in compounds possessing alpha-hydrogens in dilute alkali, yielding alpha,beta-unsaturated carbonyls upon heating. Cannizzaro reaction is disproportionation of aldehydes lacking alpha-hydrogens in concentrated alkali, producing one molecule of alcohol and one of carboxylate salt. Carboxylic acids are acidic due to resonance stabilization of carboxylate ion. HVZ reaction brominates the alpha carbon.',
  },
  {
    id: 'rev_chem_biomolecules',
    subject: 'Chemistry',
    chapter: 'Biomolecules',
    durationMinutes: 3,
    tagline: 'Carbohydrates (glucose D/L, mutarotation), amino acids (zwitterion, isoelectric point), DNA vs RNA.',
    keyFormulas: [
      'Specific rotation of α-D-glucose (+112°) and β-D-glucose (+19°) equilibrate to +52.7° (Mutarotation)',
      'Amino acid zwitterion: ⁺H₃N-CH(R)-COO⁻',
      'Isoelectric point pI = (pK_a1 + pK_a2) / 2',
      'DNA base pairing: Adenine = Thymine (2 H-bonds), Guanine ≡ Cytosine (3 H-bonds)',
    ],
    commonPitfalls: [
      'Sucrose is a non-reducing sugar because both anomeric carbons of glucose and fructose are involved in glycosidic bond.',
      'In DNA, base uracil is absent; thymine is present. In RNA, thymine is replaced by uracil.',
    ],
    spokenScript:
      'Biomolecules revision: Carbohydrates: Glucose is an aldohexose. D and L designations refer to configuration of lowest chiral center relative to glyceraldehyde. Cyclic hemiacetal forms alpha and beta anomers at C1, giving mutarotation. Sucrose is non-reducing sugar because glycosidic linkage joins C1 of alpha glucose and C2 of beta fructose; upon hydrolysis it undergoes inversion of optical rotation. Proteins are polymers of L-alpha-amino acids joined by peptide bonds. In aqueous solution, amino acids exist as dipolar zwitterions. Nucleic acids: nucleotides consist of nitrogenous base, pentose sugar, and phosphate group. DNA double helix has adenine pairing with thymine via 2 hydrogen bonds, and guanine pairing with cytosine via 3 hydrogen bonds.',
  },

  // ====================================================================
  // MATHEMATICS REVISION VOICES (14 CHAPTERS)
  // ====================================================================
  {
    id: 'rev_math_sets_relations',
    subject: 'Mathematics',
    chapter: 'Sets, Relations and Functions',
    durationMinutes: 4,
    tagline: 'Equivalence relations, injective/surjective/bijective functions, domain, range, and composition.',
    keyFormulas: [
      'Equivalence Relation: Reflexive, Symmetric, and Transitive',
      'Injective (one-to-one): f(x₁) = f(x₂) ⟹ x₁ = x₂',
      'Surjective (onto): Range(f) = Codomain(f)',
      'Bijective = Injective + Surjective ⟹ f⁻¹ exists',
      'Number of relations from A to B: 2^(|A| × |B|)',
    ],
    commonPitfalls: [
      'For a function to be invertible, it MUST be strictly bijective.',
      'Check domain restrictions: denominator ≠ 0, expression under square root ≥ 0, argument of logarithm > 0.',
    ],
    spokenScript:
      'Sets, Relations and Functions: An equivalence relation must satisfy three axioms: reflexive, symmetric, and transitive. For functions: a function is one-to-one or injective if distinct inputs yield distinct outputs; horizontal line test must intersect graph at most once. A function is onto or surjective if its range equals its codomain. A function has an inverse if and only if it is bijective. For composition g of f to exist, range of f must be subset of domain of g. When calculating domains: expressions under square root must be non-negative, denominators non-zero, base of logarithm positive and not equal to one, and argument strictly positive.',
  },
  {
    id: 'rev_math_quadratics',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations',
    durationMinutes: 4,
    tagline: 'Discriminant, sum/product of roots, location of roots, common roots condition, and range of rational functions.',
    keyFormulas: [
      'Roots: x = [-b ± √(b² - 4ac)] / 2a',
      'Sum α + β = -b/a · Product α β = c/a',
      'Condition for both roots > k: D ≥ 0, -b/2a > k, a · f(k) > 0',
      'Condition for roots on either side of k: a · f(k) < 0',
      'One common root between two quadratics: (a₁b₂ - a₂b₁)(b₁c₂ - b₂c₁) = (c₁a₂ - c₂a₁)²'
    ],
    commonPitfalls: [
      'When determining location of roots, you must satisfy ALL three simultaneous conditions: discriminant D, vertex abscissa -b/2a, and sign of a · f(k).',
      'If coefficient of x² is a parameter, check case a = 0 separately.',
    ],
    spokenScript:
      'Quadratic Equations: For ax squared plus bx plus c equals zero, discriminant D equals b squared minus 4ac determines nature of roots: D greater than zero gives distinct real roots, D equals zero gives coincident roots, D less than zero gives complex conjugate roots. Vieta formulas: sum of roots is minus b over a, product of roots is c over a. Location of roots is high-yield for JEE Advanced: for both roots greater than number k, you must simultaneously ensure D is greater than or equal to zero, vertex minus b over 2a is greater than k, and a times f of k is positive. For roots on opposite sides of k, the single sufficient condition is a times f of k is negative.',
  },
  {
    id: 'rev_math_complex',
    subject: 'Mathematics',
    chapter: 'Complex Numbers',
    durationMinutes: 4,
    tagline: 'Argand plane, Euler formula, cube roots of unity, De Moivre theorem, and geometric loci.',
    keyFormulas: [
      'Euler Formula: z = r e^(iθ) = r (cosθ + i sinθ)',
      'Cube roots of unity: 1, ω, ω² · 1 + ω + ω² = 0, ω³ = 1',
      'Triangle Inequality: ||z₁| - |z₂|| ≤ |z₁ ± z₂| ≤ |z₁| + |z₂|',
      'Circle equation: |z - z₀| = r · Perpendicular bisector: |z - z₁| = |z - z₂|',
      'Apollonius circle: |z - z₁| / |z - z₂| = k (k ≠ 1)',
    ],
    commonPitfalls: [
      'Argument of complex number must be evaluated in principal value interval (-π, π].',
      'Cube roots of unity: ω = (-1 + i√3)/2 and ω² = (-1 - i√3)/2.',
    ],
    spokenScript:
      'Complex Numbers: Polar form is z equals r e to the i theta. For cube roots of unity: 1 plus omega plus omega squared equals zero, and omega cubed equals 1. Important geometric loci in the Argand plane: modulus z minus z zero equals r represents a circle centered at z zero with radius r. Modulus z minus z1 equals modulus z minus z2 represents the perpendicular bisector of segment joining z1 and z2. If ratio of modulus z minus z1 over modulus z minus z2 equals constant k not equal to 1, the locus is an Apollonius circle. De Moivre theorem: cos theta plus i sin theta to the power n equals cos n theta plus i sin n theta.',
  },
  {
    id: 'rev_math_sequences',
    subject: 'Mathematics',
    chapter: 'Sequences and Series',
    durationMinutes: 4,
    tagline: 'AP, GP, HP, AGP, sum of infinite GP, sum of squares and cubes, and AM-GM-HM inequality.',
    keyFormulas: [
      'AP sum: S_n = (n/2) [2a + (n-1)d] · GP sum: S_n = a(rⁿ - 1)/(r - 1)',
      'Infinite GP (|r| < 1): S_∞ = a / (1 - r)',
      'Special sums: Σ n = n(n+1)/2, Σ n² = n(n+1)(2n+1)/6, Σ n³ = [n(n+1)/2]²',
      'Inequality: AM ≥ GM ≥ HM (for positive real numbers)',
    ],
    commonPitfalls: [
      'AM-GM inequality can be applied ONLY to strictly positive real numbers, and equality holds if and only if all terms are identical.',
      'In AGP, multiply the series by common ratio r and subtract shifted by one position.',
    ],
    spokenScript:
      'Sequences and Series: In arithmetic progression, nth term is a plus n minus 1 times d; sum is n over 2 times 2a plus n minus 1 d. In geometric progression, sum of infinite terms is a over 1 minus r, valid strictly when modulus of r is less than 1. Special sums: sum of first n natural numbers is n times n plus 1 over 2; sum of squares is n times n plus 1 times 2n plus 1 over 6; sum of cubes is square of sum of first n integers. Universal inequality for positive real numbers: Arithmetic Mean is greater than or equal to Geometric Mean, which is greater than or equal to Harmonic Mean. Use AM-GM to find minimum values of expressions.',
  },
  {
    id: 'rev_math_pnc',
    subject: 'Mathematics',
    chapter: 'Permutations and Combinations',
    durationMinutes: 4,
    tagline: 'Fundamental counting principle, nPr, nCr, circular permutations, derangements, and multinomial theorem.',
    keyFormulas: [
      'nPr = n! / (n - r)! · nCr = n! / [r! (n - r)!]',
      'Circular permutations: (n - 1)! for distinct objects, (n - 1)! / 2 for necklaces',
      'Derangements formula: D_n = n! [1 - 1/1! + 1/2! - 1/3! + ... + (-1)ⁿ/n!]',
      'Division of identical items among r people: ⁿ⁺ʳ⁻¹Cᵣ₋₁',
    ],
    commonPitfalls: [
      'Distinguish identical vs distinct objects: distributing n identical items into r boxes uses n plus r minus 1 C r minus 1.',
      'In circular arrangements where clockwise and counter-clockwise views are indistinguishable (like necklaces), divide by 2.',
    ],
    spokenScript:
      'Permutations and Combinations: Permutation is arrangement where order matters; combination is selection where order does not matter. Number of ways to arrange n distinct objects around a circular table is n minus 1 factorial. If orientation does not matter as in a garland, it is n minus 1 factorial over 2. Derangement formula gives number of ways to arrange n items such that none occupies its original assigned position: D_n equals n factorial times 1 minus 1 over 1 factorial plus 1 over 2 factorial minus 1 over 3 factorial up to minus 1 to n over n factorial. Distributing n identical coins among r persons is n plus r minus 1 C r minus 1.',
  },
  {
    id: 'rev_math_binomial',
    subject: 'Mathematics',
    chapter: 'Binomial Theorem',
    durationMinutes: 3,
    tagline: 'General term, middle term, properties of binomial coefficients, and binomial theorem for any index.',
    keyFormulas: [
      'General term in (x + y)ⁿ: T_(r+1) = nCr · x^(n - r) · yʳ',
      'Sum of coefficients: C₀ + C₁ + C₂ + ... + C_n = 2ⁿ',
      'Alternating sum: C₀ - C₁ + C₂ - ... = 0',
      'Derivative identity: C₁ + 2C₂ + 3C₃ + ... + n C_n = n · 2^(n - 1)',
      'Integral identity: C₀ + C₁/2 + C₂/3 + ... + C_n/(n+1) = (2^(n+1) - 1) / (n + 1)',
    ],
    commonPitfalls: [
      'The (r+1)th term has power of y as r and power of x as n - r.',
      'For finding term independent of x, set net exponent of x to zero.',
    ],
    spokenScript:
      'Binomial Theorem: Expansion of x plus y to the power n has n plus 1 terms. General term T r plus 1 is n C r times x to the n minus r times y to the r. Middle term: if n is even, single middle term is at index n over 2 plus 1; if n is odd, two middle terms occur at n plus 1 over 2 and n plus 3 over 2. Sum of all binomial coefficients is 2 to the power n. Sum of even coefficients equals sum of odd coefficients equals 2 to the power n minus 1. Series with coefficients multiplied by indices like C1 plus 2 C2 plus 3 C3 equals n times 2 to the power n minus 1, obtained by differentiating 1 plus x to the n.',
  },
  {
    id: 'rev_math_matrices',
    subject: 'Mathematics',
    chapter: 'Matrices and Determinants',
    durationMinutes: 4,
    tagline: 'Matrix multiplication, inverse formula, properties of determinants, Cramer rule, system of linear equations.',
    keyFormulas: [
      'A · adj(A) = adj(A) · A = |A| · I',
      '|adj(A)| = |A|^(n - 1) · |adj(adj(A))| = |A|^((n - 1)²)',
      'Inverse: A⁻¹ = adj(A) / |A| (exists if |A| ≠ 0)',
      'Cramer Rule: x = Δ_x / Δ, y = Δ_y / Δ, z = Δ_z / Δ',
      'Unique solution: Δ ≠ 0 · Infinite solutions: Δ = Δ_x = Δ_y = Δ_z = 0',
    ],
    commonPitfalls: [
      'Matrix multiplication is associative but NOT commutative in general (A B ≠ B A).',
      '|k A| = kⁿ |A| for an n × n matrix.',
    ],
    spokenScript:
      'Matrices and Determinants: For an n by n matrix A, determinant of k times A is k to the power n times determinant of A. Fundamental adjoint property: A times adjoint A equals determinant A times identity matrix I. Determinant of adjoint A is determinant A to the power n minus 1. In Cramer rule for 3 linear equations: if delta is non-zero, the system has a unique solution. If delta equals zero and at least one of delta x, delta y, delta z is non-zero, the system is inconsistent with zero solutions. If delta and all sub-determinants are zero, the system usually has infinitely many solutions.',
  },
  {
    id: 'rev_math_calculus_diff',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity and Differentiability',
    durationMinutes: 4,
    tagline: 'Standard limits, L’Hôpital rule, differentiability, Mean Value Theorems, monotonicity and maxima-minima.',
    keyFormulas: [
      'lim (x→0) sin(x)/x = 1, lim (x→0) (eˣ - 1)/x = 1, lim (x→0) ln(1 + x)/x = 1',
      '1^∞ limit: lim (f(x))^g(x) = e^[lim (f(x) - 1) · g(x)]',
      'Rolle Theorem: f(a) = f(b) ⟹ f′(c) = 0 for some c ∈ (a, b)',
      'LMVT: f′(c) = [f(b) - f(a)] / (b - a)',
      'First derivative test: f′(x) > 0 (strictly increasing), f′(x) < 0 (strictly decreasing)',
    ],
    commonPitfalls: [
      'Differentiability implies continuity, but continuity does NOT imply differentiability (e.g., f(x) = |x| at x = 0).',
      'L’Hôpital rule applies ONLY to indeterminate forms 0/0 or ∞/∞.',
    ],
    spokenScript:
      'Calculus: Limits, Continuity and Derivatives: Standard limits: limit as x approaches zero of sin x over x is 1, and 1 minus cos x over x squared is half. For 1 to the power infinity indeterminate form, limit of f of x to the g of x equals e to the power limit of f of x minus 1 times g of x. Remember: differentiability implies continuity, but continuity does not guarantee differentiability. Sharp corners like absolute value of x have no derivative. Lagrange Mean Value Theorem guarantees a point c in open interval a to b where instantaneous slope f prime of c equals average secant slope f of b minus f of a over b minus a. Maxima and minima: critical points occur where f prime is zero or undefined.',
  },
  {
    id: 'rev_math_integrals',
    subject: 'Mathematics',
    chapter: 'Definite and Indefinite Integrals',
    durationMinutes: 4,
    tagline: 'Integration by parts, partial fractions, King property of definite integrals, Leibniz integral rule.',
    keyFormulas: [
      'Integration by parts: ∫ u v dx = u ∫ v dx - ∫ [u′ (∫ v dx)] dx',
      'King Property: ∫[a to b] f(x) dx = ∫[a to b] f(a + b - x) dx',
      '∫[0 to 2a] f(x) dx = 2 ∫[0 to a] f(x) dx if f(2a - x) = f(x), else 0 if f(2a - x) = -f(x)',
      'Leibniz Rule: d/dx ∫[u(x) to v(x)] f(t) dt = f(v(x)) · v′(x) - f(u(x)) · u′(x)',
    ],
    commonPitfalls: [
      'Always remember the King property: adding original integral I to transformed integral I often eliminates complex denominators instantly.',
      'Do not forget the derivative of the integration limits when applying Leibniz differentiation rule.',
    ],
    spokenScript:
      'Integral Calculus: Integration by parts uses ILATE priority order: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential. For definite integrals, the King Property is the most powerful tool in JEE: integral from a to b of f of x dx equals integral from a to b of f of a plus b minus x dx. Adding the original integral to the transformed integral frequently cancels out complicated numerators. Leibniz rule differentiates under the integral sign: derivative with respect to x of integral from u of x to v of x of f of t dt equals f of v of x times v prime of x minus f of u of x times u prime of x.',
  },
  {
    id: 'rev_math_diff_equations',
    subject: 'Mathematics',
    chapter: 'Differential Equations',
    durationMinutes: 3,
    tagline: 'Order and degree, variable separable, homogeneous equations, and linear differential equations with IF.',
    keyFormulas: [
      'Linear DE: dy/dx + P(x) y = Q(x)',
      'Integrating Factor: I.F. = e^(∫ P(x) dx)',
      'General Solution: y · (I.F.) = ∫ [Q(x) · (I.F.)] dx + C',
      'Homogeneous DE: dy/dx = f(y/x) ⟹ substitute y = v x',
    ],
    commonPitfalls: [
      'Degree of differential equation is defined ONLY when the equation is a polynomial in its derivatives.',
      'Check whether the equation is linear in y (dy/dx + Py = Q) or linear in x (dx/dy + Px = Q).',
    ],
    spokenScript:
      'Differential Equations: Order is highest derivative present; degree is power of highest derivative after clearing fractional and radical powers. Variable separable form separates x on one side and y on the other. Homogeneous equations where degree of x and y in numerator and denominator are identical are solved by substituting y equals v times x. For first order linear differential equation dy by dx plus P of x times y equals Q of x, integrating factor is e to the integral P dx. The complete solution is y times integrating factor equals integral of Q times integrating factor dx plus C.',
  },
  {
    id: 'rev_math_straight_lines',
    subject: 'Mathematics',
    chapter: 'Straight Lines and Circles',
    durationMinutes: 4,
    tagline: 'Perpendicular distance, angle between lines, pair of lines, circle equations, tangents and chord of contact.',
    keyFormulas: [
      'Distance from (x₁, y₁) to ax + by + c = 0: d = |a x₁ + b y₁ + c| / √(a² + b²)',
      'Distance between parallel lines: d = |c₁ - c₂| / √(a² + b²)',
      'Circle equation: x² + y² + 2gx + 2fy + c = 0, Center = (-g, -f), Radius = √(g² + f² - c)',
      'Condition of tangency: y = m x + c is tangent to x² + y² = r² if c² = r²(1 + m²)',
      'Chord of Contact: T = 0 ⟹ x x₁ + y y₁ + g(x + x₁) + f(y + y₁) + c = 0',
    ],
    commonPitfalls: [
      'Line is tangent to circle if and only if perpendicular distance from center to line equals radius r.',
      'Equation of chord of contact from external point (x₁, y₁) is T = 0, while chord with given midpoint is T = S₁.',
    ],
    spokenScript:
      'Coordinate Geometry: Straight Lines and Circles: Distance from point x1 y1 to line a x plus b y plus c equals zero is modulus a x1 plus b y1 plus c divided by root a squared plus b squared. General circle x squared plus y squared plus 2gx plus 2fy plus c equals zero has center minus g minus f and radius root g squared plus f squared minus c. Line y equals m x plus c touches circle x squared plus y squared equals r squared if c squared equals r squared times 1 plus m squared. Chord of contact drawn from external point is T equals zero. Chord with given midpoint is T equals S1.',
  },
  {
    id: 'rev_math_conics',
    subject: 'Mathematics',
    chapter: 'Parabola, Ellipse and Hyperbola',
    durationMinutes: 4,
    tagline: 'Standard forms, eccentricity, focal distance, tangent in slope and parametric forms, director circle.',
    keyFormulas: [
      'Parabola y² = 4ax: Focus (a, 0), Directrix x = -a, Tangent y = mx + a/m, Parametric (at², 2at)',
      'Ellipse x²/a² + y²/b² = 1: b² = a²(1 - e²), e < 1, Tangent y = mx ± √(a²m² + b²)',
      'Hyperbola x²/a² - y²/b² = 1: b² = a²(e² - 1), e > 1, Asymptotes y = ±(b/a)x',
      'Rectangular hyperbola: e = √2, Asymptotes are perpendicular',
      'Director circle: x² + y² = a² + b² (ellipse), x² + y² = a² - b² (hyperbola)',
    ],
    commonPitfalls: [
      'Parabola tangent in slope form is y = mx + a/m, but for x² = 4ay it is y = mx - am².',
      'Director circle is the locus of intersection of mutually perpendicular tangents.',
    ],
    spokenScript:
      'Conic Sections: For standard parabola y squared equals 4ax: focus is at a comma zero, directrix is x equals minus a, and tangent in slope form is y equals mx plus a over m. Parametric coordinates are a t squared comma 2at. For ellipse x squared over a squared plus y squared over b squared equals 1 with eccentricity e less than 1: b squared equals a squared times 1 minus e squared. Tangent in slope form is y equals mx plus or minus root a squared m squared plus b squared. For hyperbola with e greater than 1: b squared equals a squared times e squared minus 1. Rectangular hyperbola has eccentricity root 2 and perpendicular asymptotes. Director circle is locus of perpendicular tangents.',
  },
  {
    id: 'rev_math_vectors_3d',
    subject: 'Mathematics',
    chapter: 'Vectors and 3D Geometry',
    durationMinutes: 4,
    tagline: 'Dot product, cross product, scalar triple product, line equations, shortest distance between skew lines.',
    keyFormulas: [
      'Scalar Triple Product: [a b c] = a · (b × c) = volume of parallelepiped',
      'Vector Triple Product: a × (b × c) = (a · c) b - (a · b) c (BAC-CAB rule)',
      'Line in 3D: r = a + λ b',
      'Shortest distance between skew lines: d = |(a₂ - a₁) · (b₁ × b₂)| / |b₁ × b₂|',
      'Coplanar lines condition: (a₂ - a₁) · (b₁ × b₂) = 0',
    ],
    commonPitfalls: [
      'Two lines in 3D that do not intersect and are not parallel are skew lines; their distance is given by the projection formula.',
      'Scalar triple product [a b c] = 0 if and only if vectors a, b, and c are coplanar.',
    ],
    spokenScript:
      'Vectors and 3D Geometry: Dot product gives projections and tests perpendicularity: a dot b equals zero. Cross product a cross b gives vector perpendicular to both, and modulus is area of parallelogram. Vector triple product follows BAC-CAB identity: a cross b cross c equals a dot c times b minus a dot b times c. Scalar triple product bracket a b c represents volume of parallelepiped; if it equals zero, the three vectors are coplanar. In 3D geometry, equation of line through point a along direction b is r equals a plus lambda b. Shortest distance between two skew lines is modulus of a2 minus a1 dot b1 cross b2 divided by magnitude of b1 cross b2.',
  },
  {
    id: 'rev_math_probability',
    subject: 'Mathematics',
    chapter: 'Probability',
    durationMinutes: 4,
    tagline: 'Conditional probability, Bayes theorem, independent events, binomial distribution, expectation & variance.',
    keyFormulas: [
      'Conditional Probability: P(A | B) = P(A ∩ B) / P(B)',
      'Independent Events: P(A ∩ B) = P(A) · P(B)',
      'Bayes Theorem: P(E_i | A) = P(E_i) P(A | E_i) / Σ [P(E_j) P(A | E_j)]',
      'Binomial Distribution: P(X = r) = nCr · pʳ · q^(n - r)',
      'Mean μ = n p · Variance σ² = n p q (Variance < Mean)',
    ],
    commonPitfalls: [
      'Independent events are NOT mutually exclusive: for mutually exclusive events, P(A ∩ B) = 0.',
      'In Bayes theorem, ensure the sum of prior probabilities P(E_i) equals 1.',
    ],
    spokenScript:
      'Probability: Conditional probability of A given B is P of A intersection B divided by P of B. Two events are independent if and only if P of A intersection B equals P of A times P of B. Bayes Theorem calculates posterior probability given an observed evidence: P of hypothesis E_i given A equals prior P of E_i times likelihood P of A given E_i divided by total probability summation. In binomial distribution with n trials and success probability p: mean is n times p, and variance is n times p times q. Crucially, variance of binomial distribution is always strictly less than its mean.',
  },

  // ====================================================================
  // HINDI REVISION VOICES (4 CHAPTERS)
  // ====================================================================
  {
    id: 'rev_hin_aaroh_kavya',
    subject: 'Hindi',
    chapter: 'Aaroh: Kavya Khand (Atmaparichay & Patang)',
    durationMinutes: 3,
    tagline: 'Harivansh Rai Bachchan ki Atmaparichay aur Alok Dhanwa ki Patang ka bhao-arth.',
    keyFormulas: [
      'Atmaparichay: Jag aur nij ke sambandh ka dwandva (sneha-sura aur bhav-sagar)',
      'Patang: Bal-manovigyan, ullaas, aur sharad ritu ki prakriti chitran',
      'Mukhya ras: Shringar evam Vatsalya ras',
      'Alankar: Rupak, Anupras, evam Manavikaran alankar',
    ],
    commonPitfalls: [
      'Kavi sansar ko tyagna nahi chahta, balki sansar ke beech rahkar prem ka sandesh deta hai.',
      'Patang kavita me bacho ki nishchhalata aur sahas ko chhoto ke madhyam se darshaya gaya hai.',
    ],
    spokenScript:
      'Namaste priya vidyarthiyon. Aaroh Kavya Khand me Harivansh Rai Bachchan dwara rachit Atmaparichay me kavi apne aur sansar ke madhya dwandvatmak sambandh ko ujaagar karte hain. Ve sneha-sura ka paan karke mast rahte hain aur dukh-sukh dono me sam-bhav banaye rakhte hain. Wahin Alok Dhanwa ki Patang kavita me bacho ke man ke ullaas aur adamy sahas ka sundar varnan hai. Sharad ritu ke aagman ke saath bache patang ki dor pakadkar chhato ki munder par be-khauf daudte hain. Pariksha me bhav-paksh aur kala-paksh dono par dhyan dein.',
  },
  {
    id: 'rev_hin_aaroh_gadya',
    subject: 'Hindi',
    chapter: 'Aaroh: Gadya Khand (Bhaktin & Bazaar Darshan)',
    durationMinutes: 3,
    tagline: 'Mahadevi Verma ka sansmaran Bhaktin aur Jainendra Kumar ka Bazaar Darshan.',
    keyFormulas: [
      'Bhaktin: Mahadevi Verma ka rekhachitra, stri-sangharsh aur nishtha',
      'Bazaar Darshan: Upbhoktavadi sanskriti, ' + 'purchase power',
      'Mukhya sandesh: Man ko bandh nahi rakhna, parantu aavashyakta-anusar kharidari karna',
    ],
    commonPitfalls: [
      'Bhaktin ko keval sevika na samjhein; wah Mahadevi Verma ke astitva ka avibhaja hissa ban gayi thi.',
      'Bazaar darshan me Jainendra ji bazaar ke aakarshan ko mayajal batate hain jo avashyakta ko tishna banata hai.',
    ],
    spokenScript:
      'Aaroh Gadya Khand ka revision: Mahadevi Verma dwara likhit Bhaktin ek sangharshsheel gramin mahila ka rekhachitra hai, jiska vastavik naam Lachmin yani Lakshmi tha. Usne parivarik shoshan ke bawjood kabhi haar nahi maani aur Mahadevi ji ki samarpit sevika bani. Jainendra Kumar ka Bazaar Darshan upbhoktavadi pravritti par teekha vyangya hai. Wah batate hain ki bazaar ka jaadu aankh ki raah kaam karta hai. Bhagat ji ka udaharan dekar weh samjhate hain ki santusht man hi bazaar ke aakarshan se nishprabhavit rah sakta hai.',
  },
  {
    id: 'rev_hin_vitan',
    subject: 'Hindi',
    chapter: 'Vitan: Silver Wedding & Jujh',
    durationMinutes: 3,
    tagline: 'Manohar Shyam Joshi ki Silver Wedding aur Anand Yadav ki aatmakatha Jujh.',
    keyFormulas: [
      'Silver Wedding: Yashodhar Babu ki paramparavadita aur nayi peedhi ka aadhunikta sangharsh (Somehow improper)',
      'Jujh: Gramin kishor ki shiksha paane ke liye sangharsh aur kavyatmak ruchi',
      'Prateek: Kishanda ka margdarshan, Marathi shikshak Soundalgekar ka sneh',
    ],
    commonPitfalls: [
      'Yashodhar Babu naye jamane se poori tarah nafrat nahi karte, balki ve sanskritik mulyon ke patan se vyathit hain.',
      'Jujh me lekhak ke pitaji ke aalaspurn swabhao aur shiksha virodh ko samjhein.',
    ],
    spokenScript:
      'Vitan revision: Silver Wedding kahani me Yashodhar Pant do peedhiyon ke beech ke antaral ko darshate hain. Weh Kishanda ke aadarshon par chalte hain aur aadhunik pashchatya dikhawe ko somehow improper mante hain. Wahin Anand Yadav ki aatmakatha Jujh ek kishor ke padhai ke liye sangharsh ki gatha hai. Pitaji ke kisan banaye rakhne ke dabav ke bawjood, Gaon ke Mukhiya Dattaji Rao aur Marathi shikshak Soundalgekar ki sahayata se weh pathshala jaana shuru karta hai aur kavi banta hai.',
  },
  {
    id: 'rev_hin_patrakarita',
    subject: 'Hindi',
    chapter: 'Abhivyakti aur Madhyam: Patrakarita',
    durationMinutes: 3,
    tagline: 'Samachar lekhan ke 6 kakaar, ulta pyramid shaili, aur vishesh lekhan.',
    keyFormulas: [
      'Ulta Pyramid Shaili: Mukhda (Intro), Nikay (Body), Samapan (Conclusion)',
      'Samachar ke 6 Kakaar: Kya, Kaun, Kahan, Kab, Kyun, Kaise',
      'Media lekhan roop: Feature, Sampadkiya, Column, aur Vishesh report',
    ],
    commonPitfalls: [
      'Samachar me sabse mahatvapoorna tathya sabse pehle (Intro me) aata hai, ant me nahi.',
      'Feature me lekhak ke niji vicharon ki chhoot hoti hai, parantu samachar nishpaksh hona chahiye.',
    ],
    spokenScript:
      'Abhivyakti aur Madhyam me Patrakarita ke mukhya sutra: Samachar lekhan ki sabse lokpriya shaili Ulta Pyramid shaili hai, jisme sabse mahatvapoorna tathya sabse upar Intro ya Mukhda me likha jata hai, phir mahatva ke ghat-te kram me Body aur Samapan hota hai. Samachar ke 6 kakaar hain: Kya, Kaun, Kahan, Kab, Kyun aur Kaise. Pahle chaar kakaar mukhda me aate hain, jabki Kyun aur Kaise vishleshanatmak roop se body me samjhaaye jaate hain. Feature manoranjak aur aatmanishtha hota hai.',
  },

  // ====================================================================
  // ENGLISH REVISION VOICES (5 CHAPTERS)
  // ====================================================================
  {
    id: 'rev_eng_last_lesson',
    subject: 'English',
    chapter: 'Flamingo: The Last Lesson & Lost Spring',
    durationMinutes: 3,
    tagline: 'Linguistic chauvinism in Alsace-Lorraine and perpetuation of poverty in Seemapuri/Firozabad.',
    keyFormulas: [
      'The Last Lesson (Alphonse Daudet): M. Hamel, Franz, Prussian order enforcing German',
      'Theme: Linguistic pride, importance of mother tongue ("key to their prison")',
      'Lost Spring (Anees Jung): Saheb-e-Alam (ragpicker in Seemapuri), Mukesh (bangle maker in Firozabad)',
      'Core critique: Child labor, lost childhood, systemic vicious circles of sahukars and police',
    ],
    commonPitfalls: [
      'Saheb name means "Lord of the Universe", ironical to his reality as a barefoot ragpicker.',
      'Mukesh dares to dream differently by aspiring to be a motor mechanic instead of continuing ancestral bangle making.',
    ],
    spokenScript:
      'Class 12 English Prose revision: In The Last Lesson by Alphonse Daudet, following the Prussian victory, an order from Berlin bans teaching French in schools of Alsace and Lorraine. M. Hamel delivers an emotional final lesson, asserting that holding onto one native language is like having the key to one prison. In Lost Spring, Anees Jung exposes the grinding poverty that robs children of their spring. Saheb-e-Alam scours garbage dumps in Seemapuri for survival, while Mukesh in Firozabad suffocates in glass furnace bangle-making cells. The vicious nexus of middlemen, policemen, and bureaucrats traps them perpetually.',
  },
  {
    id: 'rev_eng_deep_water',
    subject: 'English',
    chapter: 'Flamingo: Deep Water & The Rattrap',
    durationMinutes: 3,
    tagline: 'William Douglas conquest of fear and Selma Lagerlöf allegory of human kindness.',
    keyFormulas: [
      'Deep Water (William Douglas): Hydrophobia origin (California beach & YMCA pool misadventure)',
      'Resolution: "All we have to fear is fear itself" (Roosevelt quote)',
      'The Rattrap (Selma Lagerlöf): Peddler selling wire traps, 30 kronor theft from old crofter',
      'Transformation: Edla Willmansson unconditional compassion redemptively restores his dignity',
    ],
    commonPitfalls: [
      'The peddler signs his letter as "Captain von Stahle" because Edla treated him like a real captain, elevating him above his petty thievery.',
      'Douglas conquered his phobia not through sudden courage, but through systematic, disciplined training under an instructor.',
    ],
    spokenScript:
      'English revision: Deep Water by William Douglas is an autobiographical account of overcoming deep-rooted childhood hydrophobia. After almost drowning at the YMCA pool, he engages a swimming instructor and systematically conquers his fear piece by piece, proving Roosevelt dictum that all we have to fear is fear itself. In The Rattrap, Selma Lagerlöf uses the metaphor of a rattrap with cheese bait to depict worldly temptations. The peddler steals thirty kronor from a generous crofter, but the unconditional compassion and respect shown by Edla Willmansson awakens his dormant goodness, leading to his moral redemption.',
  },
  {
    id: 'rev_eng_poetry',
    subject: 'English',
    chapter: 'Flamingo Poetry: My Mother at Sixty-Six & Keeping Quiet',
    durationMinutes: 3,
    tagline: 'Kamala Das poignant fear of aging and Pablo Neruda quiet introspective universal truce.',
    keyFormulas: [
      'My Mother at Sixty-Six (Kamala Das): Drive to Cochin airport, mother "ashen like a corpse"',
      'Poetic devices: Simile ("late winter moon"), Personification ("trees sprinting")',
      'Keeping Quiet (Pablo Neruda): Count to twelve, universal silence and stillness',
      'Theme: Introspection, mutual understanding, pause from destructive warfare',
    ],
    commonPitfalls: [
      'Neruda explicitly clarifies that quietness is NOT total inactivity or death; life is what it is about.',
      'Kamala Das parting words "See you soon, Amma" represent a brave front hiding deep childhood separation anxiety.',
    ],
    spokenScript:
      'Flamingo Poetry: Kamala Das My Mother at Sixty-Six captures the tender, aching vulnerability of watching an aging parent. Noticing her mother sleeping with open mouth and pale visage like a corpse, the poet looks out at young sprinting trees to distract herself. At the airport, she compares her mother to a late winter moon, masking her acute childhood fear with a brave parting smile: See you soon, Amma. In Keeping Quiet, Pablo Neruda calls for an exotic moment of universal stillness—counting to twelve without speech or engine noise. He clarifies that this stillness is not total inactivity or death, but a conscious pause for self-introspection and brotherhood.',
  },
  {
    id: 'rev_eng_vistas',
    subject: 'English',
    chapter: 'Vistas: The Third Level & The Tiger King',
    durationMinutes: 3,
    tagline: 'Jack Finney psychological time travel and Kalki satirical critique of autocratic pride.',
    keyFormulas: [
      'The Third Level (Jack Finney): Grand Central Station, 1894 Galesburg, psychological escapism',
      'Psychiatrist Sam Weiner diagnoses it as "waking-dream wish fulfillment"',
      'The Tiger King (Kalki): Jilani Jung Jung Bahadur, Maharaja of Pratibandapuram',
      'Irony: Predicted to die by a tiger, killed by a tiny sliver of an unfinished wooden toy tiger',
    ],
    commonPitfalls: [
      'The 100th tiger was not killed by the Maharaja bullet; it merely fainted and was later shot by the hunters.',
      'Charley hobby of philately was seen as an escape, culminating in Sam letter sent from 1894.',
    ],
    spokenScript:
      'Vistas revision: Jack Finney The Third Level explores psychological escapism from modern anxieties. Charley believes he discovered a third level at Grand Central Station transporting him to peaceful Galesburg, Illinois in 1894. His psychiatrist friend Sam calls it a waking-dream wish fulfillment, yet later mysteriously relocates to 1894 himself. In The Tiger King, Kalki employs dark satire to critique autocratic arrogance. The Maharaja vows to slaughter one hundred tigers to disprove an astrologer prophecy. In crowning irony, after hunting ninety-nine real tigers, he succumbs to a septic infection caused by a tiny wooden sliver from an unfinished toy tiger.',
  },
  {
    id: 'rev_eng_writing',
    subject: 'English',
    chapter: 'Advanced Writing Skills & Notices',
    durationMinutes: 3,
    tagline: 'Notices, formal/informal invitations, letters to editor, and analytical reports.',
    keyFormulas: [
      'Notice Format: Box, Organization Name, NOTICE, Date, Catchy Heading, Body, Signatory',
      'Letter to Editor structure: Sender Address, Date, Receiver, Subject, Salutation, 3 Paras, Complementary Close',
      'Invitation Format: Formal Card (single sentence, 3rd person) vs Formal Letter',
      'Word limits: Notice ≤ 50 words · Letter 120-150 words',
    ],
    commonPitfalls: [
      'Always draw a neat box around a Notice; forgetting the box costs marks.',
      'Formal invitations must be written in the third person (no "I" or "You").',
    ],
    spokenScript:
      'Writing Skills: For Notice writing, always encase the entire notice within a box. Keep it under 50 words. Centered at the top: Name of Issuing Institution, followed by NOTICE in block letters, date on the left, an informative heading, the 5 Ws in the body, and the issuer name and designation at the bottom left. For Letter to the Editor: open with "Through the columns of your esteemed daily, I wish to draw the attention of the concerned authorities...", develop root causes and practical solutions in the body, and close with "Yours sincerely". Formal invitations are drafted in the third person without signatures.',
  },
];

// Helper to retrieve audio revision for any subject and chapter
export function getChapterAudioRevision(subject: Subject, chapter: string): ChapterRevisionAudio | null {
  const match = CHAPTER_AUDIO_REVISIONS.find(
    (r) => r.subject === subject && r.chapter.toLowerCase() === chapter.toLowerCase()
  );
  if (match) return match;

  // Fallback match by partial chapter name
  const partial = CHAPTER_AUDIO_REVISIONS.find(
    (r) => r.subject === subject && (r.chapter.includes(chapter) || chapter.includes(r.chapter))
  );
  if (partial) return partial;

  // Generic dynamic fallback for any chapter
  return {
    id: `rev_dyn_${subject.toLowerCase()}_${chapter.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
    subject,
    chapter,
    durationMinutes: 3,
    tagline: `High-yield conceptual revision and core problem-solving formula breakdown for ${chapter}.`,
    keyFormulas: [
      `Review core definitions and standard units for ${chapter}`,
      `Derive key equations and identify limiting conditions`,
      `Practice past JEE Main & Advanced numerical problem types`,
    ],
    commonPitfalls: [
      `Carefully check sign conventions and boundary conditions in ${chapter}.`,
      `Avoid premature numerical approximations before final algebraic simplification.`,
    ],
    spokenScript: `Shinobi, welcome to rapid audio revision for ${chapter} in ${subject}. Focus on foundational principles: master the governing equations, verify your dimensional consistency, and practice standard exam patterns. Pay rigorous attention to sign conventions and boundary limits. Stay calm, review the key formulas, and conquer your tests with shinobi discipline.`,
  };
}
