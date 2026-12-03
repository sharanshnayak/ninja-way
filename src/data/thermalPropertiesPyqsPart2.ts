import { RawThermalQuestion } from './thermalPropertiesPyqsPart1';

const TOPIC_THERM = 'Thermal Expansion, Calorimetry & Heat Transfer';

export const RAW_THERMAL_PYQS_PART2: RawThermalQuestion[] = [
  {
    num: 61,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '4th September Morning Slot',
    question:
      'The specific heat of water = 4200 J kg⁻¹ K⁻¹ and the latent heat of ice = 3.4 × 10⁵ J kg⁻¹. 100 grams of ice at 0°C is placed in 200 g of water at 25°C. The amount of ice that will melt as the temperature of water reaches 0°C is close to (in grams) :',
    options: ['63.8', '61.7', '69.3', '64.6'],
    key: 'B',
    solution:
      'Heat available from 200 g water cooling from 25°C to 0°C = 0.2 × 4200 × 25 = 21000 J. Mass of ice melted = 21000 / (3.4 × 10⁵) kg ≈ 0.06176 kg ≈ 61.7 g.',
  },
  {
    num: 62,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '3rd September Evening Slot',
    question:
      "A calorimeter of water equivalent 20 g contains 180 g of water at 25°C. 'm' grams of steam at 100°C is mixed in it till the temperature of the mixture is 31°C. The value of 'm' is close to :\n(Latent heat of water = 540 cal g⁻¹, specific heat of water = 1 cal g⁻¹ °C⁻¹)",
    options: ['2.6', '2', '4', '3.2'],
    key: 'B',
    solution:
      'Heat lost by steam = m[540 + 1 × (100 − 31)] = 609m cal. Heat gained by calorimeter + water = (20 + 180) × 1 × (31 − 25) = 1200 cal. m = 1200/609 ≈ 1.97 g ≈ 2 g.',
  },
  {
    num: 63,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '2nd September Evening Slot',
    question:
      'When the temperature of a metal wire is increased from 0°C to 10°C, its length increases by 0.02%. The percentage change in its mass density will be closest to :',
    options: ['0.008', '0.06', '0.8', '2.3'],
    key: 'B',
    solution:
      'Δρ/ρ = −ΔV/V = −3(ΔL/L) = −3 × 0.02% = −0.06%. Magnitude of percentage change is 0.06.',
  },
  {
    num: 64,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '12th April Evening Slot',
    question:
      'One kg of water, at 20°C, heated in an electric kettle whose heating element has a mean (temperature averaged) resistance of 20 Ω. The rms voltage in the mains is 200 V. Ignoring heat loss from the kettle, time taken for water to evaporate fully, is close to : [Specific heat of water = 4200 J/(kg °C), Latent heat of water = 2260 kJ/kg]',
    options: ['10 minutes', '22 minutes', '3 minutes', '16 minutes'],
    key: 'B',
    solution:
      'Power P = V²/R = 200²/20 = 2000 W. Total heat needed = 1×4200×(100 − 20) + 1×2260000 = 336000 + 2260000 = 2596000 J. Time t = 2596000 / 2000 = 1298 s ≈ 21.6 min ≈ 22 minutes.',
  },
  {
    num: 65,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '12th April Morning Slot',
    question:
      'When M₁ gram of ice at −10°C (specific heat = 0.5 cal g⁻¹ °C⁻¹) is added to M₂ gram of water at 50°C, finally no ice is left and the water is at 0°C. The value of latent heat of ice, in cal g⁻¹ is :',
    options: [
      '50M₂/M₁ − 5',
      '50M₂/M₁',
      '5M₂/M₁ − 5',
      '5M₁/M₂ − 50',
    ],
    key: 'A',
    solution:
      'Heat absorbed by ice = M₁(0.5 × 10 + L) = M₁(5 + L). Heat released by water = M₂ × 1 × 50 = 50M₂. Thus 5 + L = 50M₂/M₁ ⇒ L = 50M₂/M₁ − 5.',
  },
  {
    num: 66,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '9th April Evening Slot',
    question:
      'A massless spring (k = 800 N/m), attached with a mass (500 g) is completely immersed in 1 kg of water. The spring is stretched by 2 cm and released so that it starts vibrating. What would be the order of magnitude of the change in the temperature of water when the vibrations stop completely ? (Assume that the water container and spring receive negligible heat and specific heat of mass = 400 J/kg K, specific heat of water = 4184 J/kg K)',
    options: ['10⁻³ K', '10⁻¹ K', '10⁻⁵ K', '10⁻⁴ K'],
    key: 'C',
    solution:
      'Spring energy E = (1/2)kx² = 0.5 × 800 × (0.02)² = 0.16 J. Heat capacity C_total = 0.5×400 + 1×4184 = 4384 J/K. ΔT = 0.16 / 4384 ≈ 3.65 × 10⁻⁵ K, order 10⁻⁵ K.',
  },
  {
    num: 67,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '9th April Evening Slot',
    question:
      "Two materials having coefficients of thermal conductivity '3K' and 'K' and thickness 'd' and '3d', respectively, are joined to form a slab as shown in the figure. The temperatures of the outer surfaces are 'θ₂' and 'θ₁' respectively, (θ₂ > θ₁). The temperature at the interface is :-",
    options: [
      'θ₁/10 + 9θ₂/10',
      '(θ₂ + θ₁)/2',
      'θ₁/6 + 5θ₂/6',
      'θ₁/3 + 2θ₂/3',
    ],
    key: 'A',
    solution:
      'At steady state, (3K)(θ₂ − T)/d = K(T − θ₁)/(3d) ⇒ 9(θ₂ − T) = T − θ₁ ⇒ 10T = θ₁ + 9θ₂ ⇒ T = θ₁/10 + 9θ₂/10.',
  },
  {
    num: 68,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '8th April Morning Slot',
    question:
      'Two identical beakers A and B contain equal volumes of two different liquids at 60°C each and left to cool down. Liquid in A has density of 8 × 10² kg/m³ and specific heat of 2000 J kg⁻¹ K⁻¹ while liquid in B has density of 10³ kg m⁻³ and specific heat of 4000 J kg⁻¹ K⁻¹. Which of the following best describes their temperature versus time graph schematically? (assume the emissivity of both the beakers to be the same)',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'B',
    solution:
      'Rate of cooling |dT/dt| ∝ 1/(m c) = 1/(ρ V c). For A: ρ_A c_A = 800 × 2000 = 1.6 × 10⁶; for B: ρ_B c_B = 1000 × 4000 = 4 × 10⁶. Since ρ_A c_A < ρ_B c_B, liquid A cools faster than B, so curve A lies below curve B as shown in (B).',
  },
  {
    num: 69,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '8th April Morning Slot',
    question:
      'A thermally insulated vessel contains 150 g of water at 0°C. Then the air from the vessel is pumped out adiabatically. A fraction of water turns into ice and the rest evaporates at 0°C itself. The mass of evaporated water will be closest to : (Latent heat of vaporization of water = 2.10 × 10⁶ J kg⁻¹ and Latent heat of Fusion of water = 3.36 × 10⁵ J kg⁻¹)',
    options: ['35 g', '130 g', '20 g', '150 g'],
    key: 'C',
    solution:
      'Since the vessel is insulated, heat required to evaporate mass m is supplied by freezing mass (150 − m): m L_v = (150 − m) L_f ⇒ m(21.0) = (150 − m)(3.36) ⇒ 24.36 m = 504 ⇒ m ≈ 20.69 g ≈ 20 g.',
  },
  {
    num: 70,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '12th January Morning Slot',
    question:
      'A cylinder of radius R is surrounded by a cylindrical shell of inner radius R and outer radius 2R. The thermal conductivity of the material of the inner cylinder is K₁ and that of the outer cylinder is K₂. Assuming no loss of heat, the effective thermal conductivity of the system for heat flowing along the length of the cylinder is :',
    options: [
      'K₁ + K₂',
      '(K₁ + 3K₂)/4',
      '(K₁ + K₂)/2',
      '(2K₁ + 3K₂)/5',
    ],
    key: 'B',
    solution:
      'Parallel combination along the length: A₁ = πR², A₂ = π(2R)² − πR² = 3πR², total area A = 4πR². K_eff = (K₁A₁ + K₂A₂)/(A₁ + A₂) = (K₁ + 3K₂)/4.',
  },
  {
    num: 71,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '11th January Evening Slot',
    question:
      'Two rods A and B of identical dimensions are at temperature 30°C. If A is heated upto 180°C and B upto T°C, then the new lengths are the same. If the ratio of the coefficients of linear expansion of A and B is 4 : 3, then the value of T is',
    options: ['200°C', '270°C', '230°C', '250°C'],
    key: 'C',
    solution:
      'ΔL_A = ΔL_B ⇒ α_A(180 − 30) = α_B(T − 30) ⇒ T − 30 = (α_A/α_B)(150) = (4/3) × 150 = 200 ⇒ T = 230°C.',
  },
  {
    num: 72,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '11th January Evening Slot',
    question:
      'When 100 g of a liquid A at 100°C is added to 50 g of a liquid B at temperature 75°C, the temperature of the mixture becomes 90°C. The temperature of the mixture, if 100 g of liquid A at 100°C is added to 50 g of liquid B at 50°C, will be :',
    options: ['60°C', '70°C', '85°C', '80°C'],
    key: 'D',
    solution:
      'First mixing: 100 s_A(100 − 90) = 50 s_B(90 − 75) ⇒ 1000 s_A = 750 s_B ⇒ s_B = (4/3) s_A. Second mixing: 100 s_A(100 − T) = 50 (4/3) s_A (T − 50) ⇒ 3(100 − T) = 2(T − 50) ⇒ 5T = 400 ⇒ T = 80°C.',
  },
  {
    num: 73,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '11th January Evening Slot',
    question:
      'A thermometer graduated according to a linear scale reads a value x₀ when in contact with boiling water, and x₀/3 when in contact with ice. What is the temperature of an object in °C, if this thermometer in the contact with the object reads x₀/2 ?',
    options: ['60', '35', '25', '40'],
    key: 'C',
    solution:
      'T = 100 × (x₀/2 − x₀/3)/(x₀ − x₀/3) = 100 × (1/6)/(2/3) = 25°C.',
  },
  {
    num: 74,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '11th January Evening Slot',
    question:
      'A metal ball of mass 0.1 kg is heated upto 500°C and dropped into a vessel of heat capacity 800 J K⁻¹ and containing 0.5 kg water. The initial temperature of water and vessel is 30°C. What is the approximate percentage increment in the temperature of the water? [Specific Heat Capacities of water and metal are, respectively, 4200 J kg⁻¹ K⁻¹ and 400 J kg⁻¹ K⁻¹]',
    options: ['20%', '25%', '15%', '30%'],
    key: 'A',
    solution:
      '0.1 × 400 × (500 − T) = (800 + 0.5 × 4200)(T − 30) ⇒ 40(500 − T) = 2900(T − 30) ⇒ 20000 − 40T = 2900T − 87000 ⇒ 2940 T = 107000 ⇒ T ≈ 36.39°C. Percentage increment = ((36.39 − 30)/30) × 100% ≈ 21.3% ≈ 20%.',
  },
  {
    num: 75,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '11th January Morning Slot',
    question:
      'Ice at −20°C is added to 50 g of water at 40°C. When the temperature of the mixture reaches 0°C, it is found that 20 g of ice is still unmelted. The amount of ice added to the water was close to\n(Specific heat of water = 4.2 J/g/°C, Specific heat of Ice = 2.1 J/g/°C, Heat of fusion of water at 0°C = 334 J/g)',
    options: ['100 g', '60 g', '50 g', '40 g'],
    key: 'D',
    solution:
      'Let total ice added be m g; melted ice = (m − 20) g. Heat lost by water = 50 × 4.2 × 40 = 8400 J. Heat gained by ice = m(2.1 × 20) + (m − 20) × 334 = 42m + 334m − 6680 = 376m − 6680. Equating: 376m = 15080 ⇒ m ≈ 40.1 g ≈ 40 g.',
  },
  {
    num: 76,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '10th January Evening Slot',
    question:
      'An unknown metal of mass 192 g heated to a temperature of 100°C was immersed into a brass calorimeter of mass 128 g containing 240 g of water at a temperature of 8.4°C. Calculate the specific heat of the unknown metal if water temperature stabilizes at 21.5°C. (Specific heat of brass is 394 J kg⁻¹ K⁻¹)',
    options: [
      '458 J kg⁻¹ K⁻¹',
      '1232 J kg⁻¹ K⁻¹',
      '654 J kg⁻¹ K⁻¹',
      '916 J kg⁻¹ K⁻¹',
    ],
    key: 'D',
    solution:
      '0.192 × c × (100 − 21.5) = (0.128 × 394 + 0.240 × 4186)(21.5 − 8.4) = (50.43 + 1004.64) × 13.1 ≈ 13821. c = 13821 / (0.192 × 78.5) ≈ 916 J kg⁻¹ K⁻¹.',
  },
  {
    num: 77,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '10th January Morning Slot',
    question:
      'A heat source at T = 10³ K is connected to another heat reservoir at T = 10² K by a copper slab which is 1 m thick. Given that the thermal conductivity of copper is 0.1 W K⁻¹ m⁻¹, the energy flux through it in the steady state is -',
    options: ['200 W m⁻²', '65 W m⁻²', '120 W m⁻²', '90 W m⁻²'],
    key: 'D',
    solution:
      'Energy flux q = (1/A)(dQ/dt) = K ΔT / L = 0.1 × (1000 − 100) / 1 = 90 W m⁻².',
  },
  {
    num: 78,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2019',
    shift: '9th January Morning Slot',
    question:
      'Temperature difference of 120°C is maintained between ends of a uniform rod AB of length 2L. Another bent rod PQ, of same cross-section as AB and length 3L/2, is connected across AB (see figure). In steady state, temperature difference between P and Q will be close to :',
    options: ['45°C', '75°C', '60°C', '35°C'],
    key: 'A',
    solution:
      'Between P and Q (distance L along AB), straight segment has thermal resistance R and bent branch PQ (length 3L/2) has resistance 3R/2. Equivalent parallel resistance R_PQ = (R × 1.5R)/(2.5R) = 0.6R. Remaining series resistance of AB is R. Total resistance = 1.6R. Thus ΔT_PQ = 120 × (0.6R / 1.6R) = 45°C.',
  },
  {
    num: 79,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2017',
    shift: '8th April Morning Slot',
    question:
      'In an experiment, a sphere of aluminium of mass 0.20 kg is heated upto 150°C. Immediately, it is put into water of volume 150 cc at 27°C kept in a calorimeter of water equivalent to 0.025 kg. Final temperature of the system is 40°C. The specific heat of aluminium is : (take 4.2 Joule = 1 calorie)',
    options: [
      '378 J/kg − °C',
      '315 J/kg − °C',
      '476 J/kg − °C',
      '434 J/kg − °C',
    ],
    key: 'D',
    solution:
      '0.20 × c × (150 − 40) = (0.150 + 0.025) × 4200 × (40 − 27) ⇒ 22 c = 0.175 × 4200 × 13 = 9555 ⇒ c = 9555/22 ≈ 434.3 J/(kg·°C).',
  },
  {
    num: 80,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2017',
    shift: 'Offline',
    question:
      'A copper ball of mass 100 gm is at a temperature T. It is dropped in a copper calorimeter of mass 100 gm, filled with 170 gm of water at room temperature. Subsequently, the temperature of the system is found to be 75°C. T is given by: (Given : room temperature = 30°C, specific heat of copper = 0.1 cal/gm°C)',
    options: ['825°C', '800°C', '885°C', '1250°C'],
    key: 'C',
    solution:
      '100 × 0.1 × (T − 75) = (100 × 0.1 + 170 × 1)(75 − 30) ⇒ 10(T − 75) = 180 × 45 = 8100 ⇒ T − 75 = 810 ⇒ T = 885°C.',
  },
  {
    num: 81,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2016',
    shift: '9th April Morning Slot',
    question:
      '200 g water is heated from 40°C to 60°C. Ignoring the slight expansion of water, the change in its internal energy is close to (Given specific heat of water = 4184 J/kg/K) :',
    options: ['8.4 kJ', '4.2 kJ', '16.7 kJ', '167.4 kJ'],
    key: 'C',
    solution:
      'Since expansion is negligible, W ≈ 0 ⇒ ΔU ≈ Q = m c ΔT = 0.2 × 4184 × 20 = 16736 J ≈ 16.7 kJ.',
  },
  {
    num: 82,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2016',
    shift: '9th April Morning Slot',
    question:
      'A simple pendulum made of a bob of mass m and a metallic wire of negligible mass has time period 2 s at T = 0°C. If the temperature of the wire is increased and the corresponding change in its time period is plotted against its temperature, the resulting graph is a line of slope S. If the coefficient of linear expansion of metal is α then the value of S is :',
    options: ['α', 'α/2', '2α', '1/α'],
    key: 'A',
    solution:
      'ΔT_period / T₀ = (1/2) α Δθ ⇒ ΔT_period = (T₀/2) α θ = (2/2) α θ = α θ. Thus slope S = α.',
  },
  {
    num: 83,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2016',
    shift: 'Offline',
    question:
      'A pendulum clock loses 12 s a day if the temperature is 40°C and gains 4 s a day if the temperature is 20°C. The temperature at which the clock will show correct time, and the co-efficient of linear expansion (α) of the metal of the pendulum shaft are respectively :',
    options: [
      '30°C; α = 1.85 × 10⁻³ /°C',
      '55°C; α = 1.85 × 10⁻² /°C',
      '25°C; α = 1.85 × 10⁻⁵ /°C',
      '60°C; α = 1.85 × 10⁻⁴ /°C',
    ],
    key: 'C',
    solution:
      '(1/2)α(40 − T)×86400 = 12 and (1/2)α(T − 20)×86400 = 4. Dividing: (40 − T)/(T − 20) = 3 ⇒ 40 − T = 3T − 60 ⇒ T = 25°C. Then α = 2×4 / (5×86400) = 1.85 × 10⁻⁵ /°C.',
  },
  {
    num: 84,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2015',
    shift: '11th April Morning Slot',
    question:
      'An experiment takes 10 minutes to raise the temperature of water in a container from 0°C to 100°C and another 55 minutes to convert it totally into steam by a heater supplying heat at a uniform rate. Neglecting the specific heat of the container and taking specific heat of water to be 1 cal/g °C, the heat of vapourization according to this experiment will come out to be :',
    options: ['530 cal/g', '540 cal/g', '550 cal/g', '560 cal/g'],
    key: 'C',
    solution:
      'P × 10 = m × 1 × 100 and P × 55 = m L ⇒ L = 55/10 × 100 = 550 cal/g.',
  },
  {
    num: 85,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2014',
    shift: '19th April Morning Slot',
    question:
      'A black coloured solid sphere of radius R and mass M is inside a cavity with vacuum inside. The walls of the cavity are maintained at a temperature T₀. The initial temperature of the sphere is 3T₀. If the specific heat of the material of the sphere varies as αT³ per unit mass with the temperature T of the sphere, where α is a constant, then the time taken for the sphere to cool down to temperature 2T₀ will be (σ is Stefan Boltzmann constant)',
    options: [
      '(Mα/(4πR²σ)) ln(3/2)',
      '(Mα/(4πR²σ)) ln(16/3)',
      '(Mα/(16πR²σ)) ln(16/3)',
      '(Mα/(16πR²σ)) ln(3/2)',
    ],
    key: 'C',
    solution:
      '−M(αT³) dT/dt = 4πR²σ(T⁴ − T₀⁴) ⇒ dt = −(Mα/(4πR²σ)) [T³/(T⁴ − T₀⁴)] dT. Integrating from 3T₀ to 2T₀: t = (Mα/(16πR²σ)) ln((81−1)/(16−1)) = (Mα/(16πR²σ)) ln(80/15) = (Mα/(16πR²σ)) ln(16/3).',
  },
  {
    num: 86,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2014',
    shift: '9th April Morning Slot',
    question:
      'Water of volume 2 L in a closed container is heated with a coil of 1 kW. While water is heated, the container loses energy at a rate of 160 J/s. In how much time will the temperature of water rise from 27°C to 77°C ? (Specific heat of water is 4.2 kJ/kg K and that of the container is negligible).',
    options: ['8 min 20 s', '6 min 2 s', '7 min', '14 min'],
    key: 'A',
    solution:
      'Net heating power = 1000 − 160 = 840 W. Heat needed = 2 × 4200 × (77 − 27) = 420000 J. Time t = 420000 / 840 = 500 s = 8 min 20 s.',
  },
  {
    num: 87,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2014',
    shift: 'Offline',
    question:
      'Three rods of Copper, Brass and Steel are welded together to form a Y shaped structure. Area of cross-section of each rod = 4 cm². End of copper rod is maintained at 100°C whereas ends of brass and steel are kept at 0°C. Lengths of the copper, brass and steel rods are 46, 13 and 12 cms respectively. The rods are thermally insulated from surroundings excepts at ends. Thermal conductivities of copper, brass and steel are 0.92, 0.26 and 0.12 CGS units respectively. Rate of heat flow through copper rod is:',
    options: ['1.2 cal/s', '2.4 cal/s', '4.8 cal/s', '6.0 cal/s'],
    key: 'C',
    solution:
      'Conductances (K A / L): G_Cu = 0.92×4/46 = 0.08, G_B = 0.26×4/13 = 0.08, G_S = 0.12×4/12 = 0.04. Junction T satisfies 0.08(100 − T) = (0.08 + 0.04)T ⇒ 8 = 0.20 T ⇒ T = 40°C. Heat flow through copper = 0.08 × (100 − 40) = 4.8 cal/s.',
  },
  {
    num: 88,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2013',
    shift: '23th April Morning Slot',
    question:
      'The ratio of the coefficient of volume expansion of a glass container to that of a viscous liquid kept inside the container is 1 : 4. What fraction of the inner volume of the container should the liquid occupy so that the volume of the remaining vacant space will be same at all temperatures?',
    options: ['2 : 5', '1 : 4', '1 : 64', '1 : 8'],
    key: 'B',
    solution:
      'For vacant space to remain constant, ΔV_liquid = ΔV_container ⇒ V_L γ_L = V_C γ_C ⇒ V_L / V_C = γ_C / γ_L = 1/4.',
  },
  {
    num: 89,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2013',
    shift: '23th April Morning Slot',
    question:
      '500 g of water and 100 g of ice at 0°C are in a calorimeter whose water equivalent is 40 g. 10 g of steam at 100°C is added to it. Then water in the calorimeter is : (Latent heat of ice = 80 cal/g, Latent heat of steam = 540 cal/g)',
    options: ['580 g', '590 g', '600 g', '610 g'],
    key: 'B',
    solution:
      'Heat released when 10 g steam condenses and cools to 0°C = 10×540 + 10×100 = 6400 cal. Mass of ice melted = 6400 / 80 = 80 g (< 100 g). Total liquid water = 500 + 80 + 10 = 590 g.',
  },
  {
    num: 90,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2013',
    shift: '9th April Morning Slot',
    question:
      'On a linear temperature scale Y, water freezes at −160°Y and boils at −50°Y. On this Y scale, a temperature of 340 K would be read as : (water freezes at 273 K and boils at 373 K)',
    options: ['−73.7°Y', '−233.7°Y', '−86.3°Y', '−106.3°Y'],
    key: 'C',
    solution:
      '(Y − (−160))/(−50 − (−160)) = (340 − 273)/(373 − 273) ⇒ (Y + 160)/110 = 67/100 ⇒ Y = 73.7 − 160 = −86.3°Y.',
  },
  {
    num: 91,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2012',
    shift: '19th May',
    question:
      'A large cylindrical rod of length L is made by joining two identical rods of copper and steel of length (L/2) each. The rods are completely insulated from the surroundings. If the free end of copper rod is maintained at 100°C and that of steel at 0°C then the temperature of junction is (Thermal conductivity of copper is 9 times that of steel)',
    options: ['90°C', '50°C', '10°C', '67°C'],
    key: 'A',
    solution:
      '9K(100 − T) = K(T − 0) ⇒ 900 − 9T = T ⇒ 10T = 900 ⇒ T = 90°C.',
  },
  {
    num: 92,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2012',
    shift: '7th May',
    question:
      'The heat radiated per unit area in 1 hour by a furnace whose temperature is 3000 K is (σ = 5.7 × 10⁻⁸ W m⁻² K⁻⁴)',
    options: ['1.7 × 10¹⁰ J', '1.1 × 10¹² J', '2.8 × 10⁸ J', '4.6 × 10⁶ J'],
    key: 'A',
    solution:
      'E/A = σ T⁴ t = 5.7 × 10⁻⁸ × (3000)⁴ × 3600 = 5.7 × 10⁻⁸ × 8.1 × 10¹³ × 3600 ≈ 1.66 × 10¹⁰ J ≈ 1.7 × 10¹⁰ J.',
  },
  {
    num: 93,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2011',
    shift: 'Offline',
    question:
      '100 g of water is heated from 30°C to 50°C. Ignoring the slight expansion of the water, the change in its internal energy is (specific heat of water is 4184 J/kg/K):',
    options: ['8.4 kJ', '84 kJ', '2.1 kJ', '4.2 kJ'],
    key: 'A',
    solution:
      'ΔU ≈ Q = 0.1 × 4184 × (50 − 30) = 8368 J ≈ 8.4 kJ.',
  },
  {
    num: 94,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2009',
    shift: 'Offline',
    question:
      'A long metallic bar is carrying heat from one of its ends to the other end under steady-state. The variation of temperature θ along the length x of the bar from its hot end is best described by which of the following figures?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'A',
    solution:
      'Under steady-state 1D conduction with uniform cross-section, dθ/dx = −H/(KA) = constant, so θ decreases linearly with x from the hot end, shown in Graph (A).',
  },
  {
    num: 95,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2007',
    shift: 'Offline',
    question:
      'One end of a thermally insulated rod is kept at a temperature T₁ and the other at T₂. The rod is composed of two sections of length L₁ and L₂ and thermal conductivities K₁ and K₂ respectively. The temperature at the interface of the two section is',
    options: [
      '(K₁L₁T₁ + K₂L₂T₂) / (K₁L₁ + K₂L₂)',
      '(K₂L₂T₁ + K₁L₁T₂) / (K₁L₁ + K₂L₂)',
      '(K₂L₁T₁ + K₁L₂T₂) / (K₂L₁ + K₁L₂)',
      '(K₁L₂T₁ + K₂L₁T₂) / (K₁L₂ + K₂L₁)',
    ],
    key: 'D',
    solution:
      'K₁(T₁ − T)/L₁ = K₂(T − T₂)/L₂ ⇒ K₁L₂T₁ − K₁L₂T = K₂L₁T − K₂L₁T₂ ⇒ T = (K₁L₂T₁ + K₂L₁T₂)/(K₁L₂ + K₂L₁).',
  },
  {
    num: 96,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2006',
    shift: 'Offline',
    question:
      "Assuming the Sun to be a spherical body of radius R at a temperature of T K, evaluate the total radiant power incident on Earth at a distance r from the Sun\nWhere r₀ is the radius of the Earth and σ is Stefan's constant.",
    options: [
      '4πr₀²R²σ (T⁴/r²)',
      'πr₀²R²σ (T⁴/r²)',
      'r₀²R²σ (T⁴/(4πr²))',
      'R²σ (T⁴/r²)',
    ],
    key: 'B',
    solution:
      'Total power emitted by Sun P_sun = 4πR²σT⁴. Intensity at distance r is I = P_sun/(4πr²) = R²σT⁴/r². Intercepted cross-sectional area of Earth = πr₀². Incident power = πr₀² R² σ T⁴ / r².',
  },
  {
    num: 97,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2005',
    shift: 'Offline',
    question:
      'The figure shows a system of two concentric spheres of radii r₁ and r₂ are kept at temperatures T₁ and T₂, respectively. The radial rate of flow of heat in a substance between the two concentric spheres is proportional to',
    options: [
      'ln(r₂/r₁)',
      '(r₂ − r₁)/(r₁r₂)',
      '(r₂ − r₁)',
      'r₁r₂ / (r₂ − r₁)',
    ],
    key: 'D',
    solution:
      'Radial thermal resistance between spheres is R_th = (r₂ − r₁)/(4πKr₁r₂). Hence dQ/dt = ΔT/R_th ∝ r₁r₂ / (r₂ − r₁).',
  },
  {
    num: 98,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2004',
    shift: 'Offline',
    question:
      'If the temperature of the sun were to increase from T to 2T and its radius from R to 2R, then the ratio of the radiant energy received on earth to what it was previously will be',
    options: ['32', '16', '4', '64'],
    key: 'D',
    solution:
      'Radiant power P ∝ R² T⁴. Ratio P′/P = (2)² × (2)⁴ = 4 × 16 = 64.',
  },
  {
    num: 99,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2004',
    shift: 'Offline',
    question:
      'The temperature of the two outer surfaces of a composite slab, consisting of two materials having coefficients of thermal conductivity K and 2K and thickness x and 4x, respectively, are T₂ and T₁ (T₂ > T₁). The rate of heat transfer through the slab, in a steady state is (A(T₂ − T₁)K / x) f, with f equal to',
    options: ['2/3', '1/2', '1', '1/3'],
    key: 'D',
    solution:
      'Equivalent thermal resistance R_eq = x/(KA) + 4x/(2KA) = 3x/(KA). Heat rate = (T₂ − T₁)/R_eq = (A(T₂ − T₁)K/x)(1/3), so f = 1/3.',
  },
  {
    num: 100,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2004',
    shift: 'Offline',
    question:
      'Time taken by a 836 W heater to heat one litre of water from 10°C to 40°C is',
    options: ['150 s', '100 s', '50 s', '200 s'],
    key: 'A',
    solution:
      'Q = 1 × 4180 × (40 − 10) = 125400 J. Time t = 125400 / 836 = 150 s.',
  },
  {
    num: 101,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2003',
    shift: 'Offline',
    question:
      'The earth radiates in the infra-red region of the spectrum. The spectrum is correctly given by',
    options: [
      'Rayleigh Jeans law',
      "Planck's law of radiation",
      "Stefan's law of radiation",
      "Wien's law",
    ],
    key: 'D',
    solution:
      'Using Wien’s displacement law (λ_m T = b ≈ 2.898 × 10⁻³ m·K), for Earth at T ≈ 300 K, peak wavelength λ_m ≈ 10 μm lies in the infra-red region (or Planck/Wien spectral distribution). Official JEE Main key is (D) Wien’s law.',
  },
  {
    num: 102,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2002',
    shift: 'Offline',
    question: 'Heat given to a body which raises its temperature by 1°C is',
    options: [
      'water equivalent',
      'thermal capacity',
      'specific heat',
      'temperature gradient',
    ],
    key: 'B',
    solution:
      'By definition, thermal capacity (heat capacity) is the amount of heat required to raise the temperature of the entire body by 1°C (or 1 K).',
  },
  {
    num: 103,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2002',
    shift: 'Offline',
    question: 'Which of the following is more close to a black body?',
    options: [
      'black board paint',
      'green leaves',
      'black holes',
      'red roses',
    ],
    key: 'A',
    solution:
      'Among the given options, black board paint absorbs almost 96% of incident radiation and acts closest to a practical black body in laboratory optics (lampblack/black board paint, official AIEEE key A).',
  },
  {
    num: 104,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2002',
    shift: 'Offline',
    question:
      'Two spheres of the same material have radii 1 m and 4 m and temperatures 4000 K and 2000 K respectively. The ratio of the energy radiated per second by the first sphere to that by the second is',
    options: ['1 : 1', '16 : 1', '4 : 1', '1 : 9'],
    key: 'A',
    solution:
      'P₁/P₂ = (r₁/r₂)² (T₁/T₂)⁴ = (1/4)² × (4000/2000)⁴ = (1/16) × 16 = 1 : 1.',
  },
  // Out of syllabus section (kept for practice per PDF Q105-Q120)
  {
    num: 105,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '29th January Morning Shift',
    isOutOfSyllabus: true,
    question:
      'A body cools from 60°C to 40°C in 6 minutes. If, temperature of surroundings is 10°C. Then, after the next 6 minutes, its temperature will be ________ °C.',
    key: '28',
    solution:
      'By Newton’s law of cooling (average form): (60 − 40)/6 = K(50 − 10) ⇒ 20/6 = 40K ⇒ K = 1/12. Next 6 min: (40 − T)/6 = K((40 + T)/2 − 10) ⇒ 2(40 − T) = (20 + T)/2 ⇒ 160 − 4T = 20 + T ⇒ 5T = 140 ⇒ T = 28°C.',
  },
  {
    num: 106,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '25th June Morning Shift',
    isOutOfSyllabus: true,
    question:
      'A steam engine intakes 50 g of steam at 100°C per minute and cools it down to 20°C. If latent heat of vaporization of steam is 540 cal g⁻¹, then the heat rejected by the steam engine per minute is ________ × 10³ cal.\n(Given : specific heat capacity of water : 1 cal g⁻¹ °C⁻¹)',
    key: '31',
    solution:
      'Heat rejected per minute = m[L_v + c(100 − 20)] = 50[540 + 80] = 50 × 620 = 31000 cal = 31 × 10³ cal.',
  },
  {
    num: 107,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '24th June Evening Shift',
    isOutOfSyllabus: true,
    question:
      "In an experiment to verify Newton's law of cooling, a graph is plotted between the temperature difference (ΔT) of the water and surroundings and time as shown in figure. The initial temperature of water is taken as 80°C. The value of t₂ as mentioned in the graph will be ________.",
    key: '16',
    solution:
      'Using ΔT(t) = ΔT₀ e^(−kt): at t = 6 min, 40 = 60 e^(−6k) ⇒ e^(−6k) = 2/3. At t = t₂, 20 = 60 e^(−k t₂) ⇒ e^(−k t₂) = 1/3 = (2/3)^(t₂/6) ⇒ t₂ = 6 × ln(3)/ln(1.5) ≈ 16.26 min ≈ 16 min.',
  },
  {
    num: 108,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '22th July Evening Shift',
    isOutOfSyllabus: true,
    question:
      'In 5 minutes, a body cools from 75°C to 65°C at room temperature of 25°C. The temperature of body at the end of next 5 minutes is ______ °C.',
    key: '57',
    solution:
      'Average cooling rate: (75 − 65)/5 = K(70 − 25) ⇒ 2 = 45K. Next 5 min: (65 − T)/5 = K((65 + T)/2 − 25) = (2/45)((15 + T)/2) ⇒ 9(65 − T) = 15 + T ⇒ 585 − 9T = 15 + T ⇒ 10T = 570 ⇒ T = 57°C.',
  },
  {
    num: 109,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '12th April Morning Shift',
    isOutOfSyllabus: true,
    question:
      'A body cools from 80°C to 60°C in 5 minutes. The temperature of the surrounding is 20°C. The time it takes to cool from 60°C to 40°C is :',
    options: ['500 s', '25/3 s', '450 s', '420 s'],
    key: 'A',
    solution:
      '(80 − 60)/5 = K(70 − 20) ⇒ 4 = 50K ⇒ K = 2/25 min⁻¹. For 60°C to 40°C: (60 − 40)/t = (2/25)(50 − 20) = 60/25 ⇒ t = 20 × 25 / 60 = 25/3 min = 500 s.',
  },
  {
    num: 110,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '6th April Evening Shift',
    isOutOfSyllabus: true,
    question:
      'A body cools in 7 minutes from 60°C to 40°C. The temperature of the surrounding is 10°C. The temperature of the body after the next 7 minutes will be:',
    options: ['34°C', '28°C', '32°C', '30°C'],
    key: 'B',
    solution:
      '(60 − 40)/7 = K(50 − 10) ⇒ 20/7 = 40K ⇒ 7K = 1/2. Next 7 min: 40 − T = 7K((40 + T)/2 − 10) = (1/4)(20 + T) ⇒ 160 − 4T = 20 + T ⇒ 5T = 140 ⇒ T = 28°C.',
  },
  {
    num: 111,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '25th January Morning Shift',
    isOutOfSyllabus: true,
    question:
      'A bowl filled with very hot soup cools from 98°C to 86°C in 2 minutes when the room temperature is 22°C. How long it will take to cool from 75°C to 69°C?',
    options: ['2 minutes', '0.5 minute', '1.4 minutes', '1 minute'],
    key: 'C',
    solution:
      '(98 − 86)/2 = K(92 − 22) ⇒ 6 = 70K ⇒ K = 6/70. Next: (75 − 69)/t = (6/70)(72 − 22) ⇒ 6/t = (6/70)×50 ⇒ t = 70/50 = 1.4 minutes.',
  },
  {
    num: 112,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '27th July Morning Shift',
    isOutOfSyllabus: true,
    question:
      'A body takes 4 min. to cool from 61°C to 59°C. If the temperature of the surroundings is 30°C, the time taken by the body to cool from 51°C to 49°C is :',
    options: ['4 min.', '3 min.', '8 min.', '6 min.'],
    key: 'D',
    solution:
      '(61 − 59)/4 = K(60 − 30) ⇒ 1/2 = 30K. For 51°C to 49°C: (51 − 49)/t = K(50 − 30) = 20K = 1/3 ⇒ t = 2 × 3 = 6 min.',
  },
  {
    num: 113,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '3rd September Evening Slot',
    isOutOfSyllabus: true,
    question:
      "A metallic sphere cools from 50°C to 40°C in 300 s. If atmospheric temperature around is 20°C, then the sphere's temperature after the next 5 minutes will be close to :",
    options: ['35°C', '31°C', '33°C', '28°C'],
    key: 'C',
    solution:
      '(50 − 40)/5 = K(45 − 20) ⇒ 2 = 25K ⇒ 5K = 2/5. Next 5 min: 40 − T = (2/5)((40 + T)/2 − 20) = (2/5)(T/2) = T/5 ⇒ 6T/5 = 40 ⇒ T = 200/6 = 33.3°C ≈ 33°C.',
  },
  {
    num: 114,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2018',
    shift: '15th April Evening Slot',
    isOutOfSyllabus: true,
    question:
      'A body takes 10 minutes to cool from 60°C to 50°C. The temperature of surroundings is constant at 25°C. Then, the temperature of the body after next 10 minutes will be approximately :',
    options: ['47°C', '41°C', '45°C', '43°C'],
    key: 'D',
    solution:
      '(60 − 50)/10 = K(55 − 25) ⇒ 1 = 30K. Next 10 min: (50 − T)/10 = (1/30)((50 + T)/2 − 25) = (1/30)(T/2) ⇒ 6(50 − T) = T ⇒ 7T = 300 ⇒ T ≈ 42.86°C ≈ 43°C.',
  },
  {
    num: 115,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2014',
    shift: '12th April Morning Slot',
    isOutOfSyllabus: true,
    question:
      'Hot water cools from 60°C to 50°C in the first 10 minutes and 42°C in the next 10 minutes. The temperature of the surroundings is :',
    options: ['25°C', '10°C', '15°C', '20°C'],
    key: 'B',
    solution:
      '10/10 = K(55 − T₀) and 8/10 = K(46 − T₀). Dividing: 10/8 = (55 − T₀)/(46 − T₀) ⇒ 5(46 − T₀) = 4(55 − T₀) ⇒ 230 − 5T₀ = 220 − 4T₀ ⇒ T₀ = 10°C.',
  },
  {
    num: 116,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2014',
    shift: '11th April Morning Slot',
    isOutOfSyllabus: true,
    question:
      "A hot body, obeying Newton's law of cooling is cooling down from its peak value 80°C to an ambient temperature of 30°C. It takes 5 minutes in cooling down from 80°C to 40°C. How much time will it take to cool down from 62°C to 32°C ? (Given ln 2 = 0.693, ln 5 = 1.609)",
    options: ['3.75 minutes', '8.6 minutes', '9.6 minutes', '6.5 minutes'],
    key: 'B',
    solution:
      'kt₁ = ln((80 − 30)/(40 − 30)) = ln 5. Second interval: kt₂ = ln((62 − 30)/(32 − 30)) = ln(32/2) = ln 16 = 4 ln 2. So t₂ = 5 × (4 × 0.693) / 1.609 ≈ 8.61 minutes.',
  },
  {
    num: 117,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2013',
    shift: '25th April Morning Slot',
    isOutOfSyllabus: true,
    question:
      'A mass of 50 g of water in a closed vessel, with surroundings at a constant temperature takes 2 minutes to cool from 30°C to 25°C. A mass of 100 g of another liquid in an identical vessel with identical surroundings takes the same time to cool from 30°C to 25°C. The specific heat of the liquid is : (The water equivalent of the vessel is 30 g.)',
    options: ['2.0 kcal/kg', '7 kcal/kg', '3 kcal/kg', '0.5 kcal/kg'],
    key: 'D',
    solution:
      'Since cooling time and temperatures are identical, total heat capacities are equal: (m_w + W)s_w = m_L s_L + W s_w ⇒ (50 + 30) × 1 = 100 × s_L + 30 × 1 ⇒ 100 s_L = 50 ⇒ s_L = 0.5 cal/(g·°C) = 0.5 kcal/(kg·°C).',
  },
  {
    num: 118,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2013',
    shift: 'Offline',
    isOutOfSyllabus: true,
    question:
      'If a piece of metal is heated to temperature θ and then allowed to cool in a room which is at temperature θ₀, the graph between the temperature T of the metal and time t will be closest to',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'C',
    solution:
      'By Newton’s law of cooling, T(t) = θ₀ + (θ − θ₀)e^(−kt), which decays exponentially from T = θ towards the horizontal asymptote T = θ₀, shown in Graph (C).',
  },
  {
    num: 119,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2012',
    shift: 'Offline',
    isOutOfSyllabus: true,
    question:
      "A liquid in a beaker has temperature θ(t) at time t and θ₀ is temperature of surroundings, then according to Newton's law of cooling the correct graph between logₑ(θ − θ₀) and t is :",
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'A',
    solution:
      'θ − θ₀ = C e^(−kt) ⇒ logₑ(θ − θ₀) = logₑ C − kt, which is a straight line with a negative slope −k, shown in Graph (A).',
  },
  {
    num: 120,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2003',
    shift: 'Offline',
    isOutOfSyllabus: true,
    question:
      "According to Newton's law of cooling, the rate of cooling of a body is proportional to (Δθ)ⁿ, where Δθ is the difference of the temperature of the body and the surrounding, and n is equal to :",
    options: ['two', 'three', 'four', 'one'],
    key: 'D',
    solution:
      'Newton’s law of cooling states that −dθ/dt ∝ (θ − θ₀)¹ = (Δθ)¹, so n = 1 (one).',
  },
];
