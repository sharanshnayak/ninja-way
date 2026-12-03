export type ThermalAnswerLetter = 'A' | 'B' | 'C' | 'D';

export interface RawThermalQuestion {
  num: number;
  type: 'mcq' | 'numerical';
  topic: string;
  question: string;
  options?: [string, string, string, string];
  key: string;
  year: string;
  shift: string;
  solution: string;
  isOutOfSyllabus?: boolean;
}

const TOPIC_THERM = 'Thermal Expansion, Calorimetry & Heat Transfer';

export const RAW_THERMAL_PYQS_PART1: RawThermalQuestion[] = [
  {
    num: 1,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '5th April Evening Shift',
    question:
      'The heat extracted out of x gram of water initially at 50°C to cool it down to 0°C is sufficient to evaporate (1000 − x) gram of water also initially at 50°C. The value of x (closest integer) is ____.\n(Take latent heat of water 2256 kJ/kg, specific heat capacity of water 4200 J/kg·K)',
    key: '922',
    solution:
      'Heat extracted from x g of water cooling from 50°C to 0°C = x × 4.2 × 50 = 210x J. Heat needed to heat (1000 − x) g water from 50°C to 100°C and vaporize = (1000 − x)(4.2 × 50 + 2256) = (1000 − x)(2466) J. Equating: 210x = 2466000 − 2466x ⇒ 2676x = 2466000 ⇒ x ≈ 921.52 ≈ 922.',
  },
  {
    num: 2,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '7th April Evening Shift',
    question:
      'Two cylindrical rods A and B made of different materials, are joined in a straight line. The ratios of lengths, radii and thermal conductivities of these rods are: L_A / L_B = 1/2, r_A / r_B = 2 and K_A / K_B = 1/2. The free ends of rods A and B are maintained at 400 K, 200 K, respectively. The temperature of rods interface is ________ K, when equilibrium is established.',
    key: '360',
    solution:
      'Thermal resistance R = L / (K π r²). Ratio R_A / R_B = (L_A/L_B)(K_B/K_A)(r_B/r_A)² = (1/2)(2)(1/4) = 1/4. At steady state, (400 − T)/R_A = (T − 200)/R_B ⇒ 4(400 − T) = T − 200 ⇒ 5T = 1800 ⇒ T = 360 K.',
  },
  {
    num: 3,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '7th April Morning Shift',
    question:
      'A wire of length 10 cm and diameter 0.5 mm is used in a bulb. The temperature of the wire is 1727°C and power radiated by the wire is 94.2 W. Its emissivity is x/8 where x = ______.\n(Given σ = 6.0 × 10⁻⁸ W m⁻² K⁻⁴, π = 3.14 and assume that the emissivity of wire material is same at all wavelength.)',
    key: '5',
    solution:
      'T = 1727 + 273 = 2000 K. Surface area A = π d L = 3.14 × (0.5 × 10⁻³) × 0.1 = 1.57 × 10⁻⁴ m². Power P = e σ A T⁴ ⇒ 94.2 = e × 6.0 × 10⁻⁸ × 1.57 × 10⁻⁴ × (2000)⁴ = e × 150.72 ⇒ e = 94.2 / 150.72 = 0.625 = 5/8, so x = 5.',
  },
  {
    num: 4,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '22nd January Morning Shift',
    question:
      'Three conductors of same length having thermal conductivity k₁, k₂ and k₃ are connected as shown in figure.\nArea of cross sections of 1st and 2nd conductor are same and for 3rd conductor it is double of the 1st conductor. The temperatures are given in the figure. In steady state condition, the value of θ is ______ °C. (Given : k₁ = 60 J s⁻¹ m⁻¹ K⁻¹, k₂ = 120 J s⁻¹ m⁻¹ K⁻¹, k₃ = 135 J s⁻¹ m⁻¹ K⁻¹)',
    key: '40',
    solution:
      'Heat flow from 100°C to θ°C through parallel conductors 1 and 2 equals heat flow through conductor 3: (k₁A/L + k₂A/L)(100 − θ) = (k₃·2A/L)(θ − 0). (60 + 120)(100 − θ) = 270θ ⇒ 18000 − 180θ = 270θ ⇒ 450θ = 18000 ⇒ θ = 40°C.',
  },
  {
    num: 5,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '13th April Evening Shift',
    question:
      'Two plates A and B have thermal conductivities 84 W m⁻¹ K⁻¹ and 126 W m⁻¹ K⁻¹ respectively. They have same surface area and same thickness. They are placed in contact along their surfaces. If the temperatures of the outer surfaces of A and B are kept at 100°C and 0°C respectively, then the temperature of the surface of contact in steady state is ________ °C.',
    key: '40',
    solution:
      'At steady state with equal area and thickness: K_A(100 − T) = K_B(T − 0) ⇒ 84(100 − T) = 126T ⇒ 2(100 − T) = 3T ⇒ 5T = 200 ⇒ T = 40°C.',
  },
  {
    num: 6,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '31st January Evening Shift',
    question:
      'A water heater of power 2000 W is used to heat water. The specific heat capacity of water is 4200 J kg⁻¹ K⁻¹. The efficiency of heater is 70%. Time required to heat 2 kg of water from 10°C to 60°C is ________ s.\n(Assume that the specific heat capacity of water remains constant over the temperature range of the water).',
    key: '300',
    solution:
      'Useful power = 0.70 × 2000 = 1400 W. Heat required Q = m c ΔT = 2 × 4200 × (60 − 10) = 420000 J. Time t = Q / P_useful = 420000 / 1400 = 300 s.',
  },
  {
    num: 7,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '30th January Evening Shift',
    question:
      'A faulty thermometer reads 5°C in melting ice and 95°C in steam. The correct temperature on absolute scale will be ________ K when the faulty thermometer reads 41°C.',
    key: '313',
    solution:
      'For a linear scale: (41 − 5)/(95 − 5) = (C − 0)/(100 − 0) ⇒ 36/90 = C/100 ⇒ C = 40°C. In Kelvin, T = 273 + 40 = 313 K.',
  },
  {
    num: 8,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '24th January Morning Shift',
    question:
      'A hole is drilled in a metal sheet. At 27°C, the diameter of hole is 5 cm. When the sheet is heated to 177°C, the change in the diameter of hole is d × 10⁻³ cm. The value of d will be ________ if coefficient of linear expansion of the metal is 1.6 × 10⁻⁵ /°C.',
    key: '12',
    solution:
      'ΔD = D α ΔT = 5 × (1.6 × 10⁻⁵) × (177 − 27) = 5 × 1.6 × 10⁻⁵ × 150 = 1200 × 10⁻⁵ = 12 × 10⁻³ cm ⇒ d = 12.',
  },
  {
    num: 9,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '25th July Evening Shift',
    question:
      'A block of ice of mass 120 g at temperature 0°C is put in 300 g of water at 25°C. The x g of ice melts as the temperature of the water reaches 0°C. The value of x is ________.\n[Use specific heat capacity of water = 4200 J kg⁻¹ K⁻¹, Latent heat of ice = 3.5 × 10⁵ J kg⁻¹]',
    key: '90',
    solution:
      'Heat released by 300 g water cooling from 25°C to 0°C = 0.3 × 4200 × 25 = 31500 J. Mass of ice melted x = 31500 / (3.5 × 10⁵) kg = 0.09 kg = 90 g.',
  },
  {
    num: 10,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '25th July Morning Shift',
    question:
      'A unit scale is to be prepared whose length does not change with temperature and remains 20 cm, using a bimetallic strip made of brass and iron each of different length. The length of both components would change in such a way that difference between their lengths remains constant. If length of brass is 40 cm, then length of iron will be ________ cm. (α_iron = 1.2 × 10⁻⁵ K⁻¹ and α_brass = 1.8 × 10⁻⁵ K⁻¹).',
    key: '60',
    solution:
      'For L_iron − L_brass to stay constant at all temperatures, ΔL_iron = ΔL_brass ⇒ L_iron α_iron = L_brass α_brass ⇒ L_iron = 40 × (1.8 × 10⁻⁵)/(1.2 × 10⁻⁵) = 60 cm.',
  },
  {
    num: 11,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '29th June Morning Shift',
    question:
      'As per the given figure, two plates A and B of thermal conductivity K and 2 K are joined together to form a compound plate. The thickness of plates are 4.0 cm and 2.5 cm respectively and the area of cross-section is 120 cm² for each plate. The equivalent thermal conductivity of the compound plate is (1 + 5/α) K, then the value of α will be ________.',
    key: '21',
    solution:
      'In series, L_eq/K_eq = L₁/K₁ + L₂/K₂ ⇒ 6.5/K_eq = 4/K + 2.5/(2K) = 5.25/K. Thus K_eq = (6.5 / 5.25)K = (26/21)K = (1 + 5/21)K ⇒ α = 21.',
  },
  {
    num: 12,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '26th June Evening Shift',
    question:
      'A geyser heats water flowing at a rate of 2.0 kg per minute from 30°C to 70°C. If geyser operates on a gas burner, the rate of combustion of fuel will be ________ g min⁻¹.\n[Heat of combustion = 8 × 10³ J g⁻¹, Specific heat of water = 4.2 J g⁻¹ °C⁻¹]',
    key: '42',
    solution:
      'Heat required per minute = (2000 g/min) × 4.2 J/(g·°C) × (70 − 30)°C = 336000 J/min. Fuel rate = 336000 / 8000 = 42 g/min.',
  },
  {
    num: 13,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '27th August Morning Shift',
    question:
      'A rod CD of thermal resistance 10.0 K W⁻¹ is joined at the middle of an identical rod AB as shown in figure. The end A, B and D are maintained at 200°C, 100°C and 125°C respectively. The heat current in CD is P watt. The value of P is ________.',
    key: '2',
    solution:
      'Since C is the midpoint of identical rod AB, R_AC = R_CB = R_CD/2 = 5 K/W. Junction equation at C: (200 − T_C)/5 + (100 − T_C)/5 + (125 − T_C)/10 = 0 ⇒ 400 − 2T_C + 200 − 2T_C + 125 − T_C = 0 ⇒ 5T_C = 725 ⇒ T_C = 145°C. Heat current in CD = (145 − 125)/10 = 2 W.',
  },
  {
    num: 14,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '3rd September Morning Slot',
    question:
      'A bakelite beaker has volume capacity of 500 cc at 30°C. When it is partially filled with V_m volume (at 30°C) of mercury, it is found that the unfilled volume of the beaker remains constant as temperature is varied. If γ_(beaker) = 6 × 10⁻⁶ °C⁻¹ and γ_(mercury) = 1.5 × 10⁻⁴ °C⁻¹, where γ is the coefficient of volume expansion, then V_m (in cc) is close to ____.',
    key: '20',
    solution:
      'For constant unfilled volume, ΔV_beaker = ΔV_mercury ⇒ V_b γ_b = V_m γ_m ⇒ V_m = 500 × (6 × 10⁻⁶) / (1.5 × 10⁻⁴) = 20 cc.',
  },
  {
    num: 15,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '8th January Evening Slot',
    question:
      'Three containers C₁, C₂ and C₃ have water at different temperatures. The table below shows the final temperature T when different amounts of water (given in litres) are taken from each containers and mixed (assume no loss of heat during the process):\n• C₁: 1l, C₂: 2l, C₃: – ⇒ T = 60°C\n• C₁: –, C₂: 1l, C₃: 2l ⇒ T = 30°C\n• C₁: 2l, C₂: –, C₃: 1l ⇒ T = 60°C\n• C₁: 1l, C₂: 1l, C₃: 1l ⇒ T = θ\nThe value of θ (in °C to the nearest integer) is ________.',
    key: '50',
    solution:
      'By calorimetry: T₁ + 2T₂ = 180, T₂ + 2T₃ = 90, 2T₁ + T₃ = 180. Adding all three: 3(T₁ + T₂ + T₃) = 450 ⇒ θ = (T₁ + T₂ + T₃)/3 = 450/9 = 50°C.',
  },
  {
    num: 16,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '7th January Evening Slot',
    question:
      'M grams of steam at 100°C is mixed with 200 g of ice at its melting point in a thermally insulated container. If it produced liquid water at 40°C [heat of vaporization of water is 540 cal/g and heat of fusion of ice is 80 cal/g] the value of M is ____',
    key: '40',
    solution:
      'Heat lost by steam = M[540 + 1 × (100 − 40)] = 600M cal. Heat gained by ice = 200[80 + 1 × (40 − 0)] = 24000 cal. Equating: 600M = 24000 ⇒ M = 40 g.',
  },
  {
    num: 17,
    type: 'numerical',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '7th January Morning Slot',
    question:
      'A non-isotropic solid metal cube has coefficients of linear expansion as :\n5 × 10⁻⁵ /°C along the x-axis and 5 × 10⁻⁶ /°C along the y and the z-axis. If the coefficient of volume expansion of the solid is C × 10⁻⁶ /°C then the value of C is',
    key: '60',
    solution:
      'γ = α_x + α_y + α_z = (50 + 5 + 5) × 10⁻⁶ = 60 × 10⁻⁶ /°C ⇒ C = 60.',
  },
  {
    num: 18,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '4th April Evening Shift',
    question:
      'The temperature of a metal strip having coefficient of linear expansion α is increased from T₁ to T₂ resulting in increase of its length by ΔL₁. The temperature is further increased from T₂ to T₃ such that the increase in its length is ΔL₂.\nGiven T₃ + T₁ = 2T₂ and T₂ − T₁ = ΔT, the value of ΔL₂ is ____.',
    options: [
      'ΔL₁ [1 + 2α²(ΔT)²]',
      'ΔL₁ [1 + α²(ΔT)²]',
      'ΔL₁[1 + 2αΔT]',
      'ΔL₁[1 + αΔT]',
    ],
    key: 'D',
    solution:
      'Since T₃ + T₁ = 2T₂, T₃ − T₂ = T₂ − T₁ = ΔT. ΔL₁ = L₁ α ΔT. At T₂, length L₂ = L₁(1 + α ΔT). Then ΔL₂ = L₂ α ΔT = L₁(1 + α ΔT) α ΔT = ΔL₁[1 + α ΔT].',
  },
  {
    num: 19,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '28th January Morning Shift',
    question:
      'Which of the following best represents the temperature versus heat supplied graph for water, in the range of −20°C to 120°C?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'C',
    solution:
      'Ice starts at −20°C (below the T = 0°C axis), rises linearly to 0°C, melts isothermally at 0°C (horizontal plateau), rises linearly as liquid water to 100°C, boils isothermally at 100°C (horizontal plateau), and then steam warms up above 100°C. Graph (C) correctly shows all phases starting below 0°C with plateaus at 0°C and 100°C.',
  },
  {
    num: 20,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '28th January Morning Shift',
    question:
      '10 kg of ice at −10°C is added to 100 kg of water to lower its temperature from 25°C. Consider no heat exchange to surroundings. The decrement to the temperature of water is ____ °C.\n(specific heat of ice = 2100 J/kg·°C, specific heat of water = 4200 J/kg·°C, latent heat of fusion of ice = 3.36 × 10⁵ J/kg)',
    options: ['15', '10', '6.67', '11.6'],
    key: 'B',
    solution:
      'Heat absorbed by 10 kg ice reaching 0°C water = 10×2100×10 + 10×3.36×10⁵ = 2.1×10⁵ + 3.36×10⁶ = 3.57×10⁶ J. With final temperature T: 3.57×10⁶ + 10×4200×T = 100×4200×(25 − T) ⇒ 462000 T = 10.5×10⁶ − 3.57×10⁶ = 6.93×10⁶ ⇒ T = 15°C. Decrement = 25 − 15 = 10°C.',
  },
  {
    num: 21,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '22nd January Morning Shift',
    question:
      'Rods x and y of equal dimensions but of different materials are joined as shown in figure. Temperatures of end points A and F are maintained at 100°C and 40°C respectively. Given the thermal conductivity of rod x is three times of that of rod y, the temperature at junction points B and E are (close to):',
    options: [
      '60°C and 45°C respectively',
      '80°C and 70°C respectively',
      '89°C and 73°C respectively',
      '80°C and 60°C respectively',
    ],
    key: 'C',
    solution:
      'Let R_x = R, then R_y = 3R. Between B and E, BCE has resistance 3R + 3R = 6R in parallel with BDE having resistance R + R = 2R, giving R_BE = 1.5R. Total R_AF = R + 1.5R + 3R = 5.5R. Heat current H = (100 − 40)/(5.5R) = 60/(5.5R). T_B = 100 − H·R = 100 − 10.9 = 89.1°C ≈ 89°C; T_E = 40 + H·(3R) = 40 + 32.7 = 72.7°C ≈ 73°C.',
  },
  {
    num: 22,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '21st January Morning Shift',
    question:
      'An aluminium and steel rods having same lengths and cross-sections are joined to make total length of 120 cm at 30°C. The coefficient of linear expansion of aluminium and steel are 24 × 10⁻⁶ /°C and 1.2 × 10⁻⁵ /°C, respectively. The length of this composite rod when its temperature is raised to 100°C, is ____ cm.',
    options: ['120.20', '120.06', '120.15', '120.03'],
    key: 'C',
    solution:
      'Each rod has length 60 cm, ΔT = 70°C. ΔL = 60 × (24 × 10⁻⁶ + 12 × 10⁻⁶) × 70 = 60 × 36 × 10⁻⁶ × 70 = 0.1512 cm. Final length ≈ 120.15 cm.',
  },
  {
    num: 23,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2026',
    shift: '21st January Morning Shift',
    question:
      'A gas based geyser heats water flowing at the rate of 5.0 litres per minute from 27°C to 87°C. The rate of consumption of the gas is ____ g/s.\n(Take heat of combustion of gas = 5.0 × 10⁴ J/g, specific heat capacity of water = 4200 J/kg·°C)',
    options: ['4.2', '2.1', '0.21', '0.42'],
    key: 'D',
    solution:
      'Mass flow rate = 5 kg/60 s = 1/12 kg/s. Heat needed per second = (1/12) × 4200 × (87 − 27) = 350 × 60 = 21000 J/s. Gas consumption rate = 21000 / (5.0 × 10⁴) = 0.42 g/s.',
  },
  {
    num: 24,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '8th April Evening Shift',
    question:
      'Water falls from a height of 200 m into a pool. Calculate the rise in temperature of the water assuming no heat dissipation from the water in the pool.\n(Take g = 10 m/s², specific heat of water = 4200 J/(kg K))',
    options: ['0.36 K', '0.23 K', '0.48 K', '0.14 K'],
    key: 'C',
    solution:
      'm g h = m c ΔT ⇒ ΔT = g h / c = (10 × 200) / 4200 ≈ 0.476 K ≈ 0.48 K.',
  },
  {
    num: 25,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '4th April Evening Shift',
    question:
      'Consider a rectangular sheet of solid material of length l = 9 cm and width d = 4 cm. The coefficient of linear expansion is α = 3.1 × 10⁻⁵ K⁻¹ at room temperature and one atmospheric pressure. The mass of sheet m = 0.1 kg and the specific heat capacity C_v = 900 J kg⁻¹ K⁻¹. If the amount of heat supplied to the material is 8.1 × 10² J then change in area of the rectangular sheet is :',
    options: [
      '2.0 × 10⁻⁶ m²',
      '6.0 × 10⁻⁷ m²',
      '3.0 × 10⁻⁷ m²',
      '4.0 × 10⁻⁷ m²',
    ],
    key: 'A',
    solution:
      'ΔT = Q / (m C) = 810 / (0.1 × 900) = 9 K. Area A = 9 × 4 cm² = 36 × 10⁻⁴ m². ΔA = 2 α A ΔT = 2 × 3.1 × 10⁻⁵ × 36 × 10⁻⁴ × 9 ≈ 2.0 × 10⁻⁶ m².',
  },
  {
    num: 26,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '2nd April Evening Shift',
    question:
      'Match List - I with List - II.\nList - I:\n(A) Heat capacity of body\n(B) Specific heat capacity of body\n(C) Latent heat\n(D) Thermal conductivity\n\nList - II:\n(I) J kg⁻¹\n(II) J K⁻¹\n(III) J kg⁻¹ K⁻¹\n(IV) J m⁻¹ K⁻¹ s⁻¹\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
    ],
    key: 'D',
    solution:
      'Heat capacity = Q/ΔT (J K⁻¹ → II); Specific heat = Q/(mΔT) (J kg⁻¹ K⁻¹ → III); Latent heat = Q/m (J kg⁻¹ → I); Thermal conductivity = (Q/t)/(A ΔT/L) (W m⁻¹ K⁻¹ = J m⁻¹ K⁻¹ s⁻¹ → IV).',
  },
  {
    num: 27,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '29th January Evening Shift',
    question:
      'The difference of temperature in a material can convert heat energy into electrical energy. To harvest the heat energy, the material should have',
    options: [
      'low thermal conductivity and high electrical conductivity',
      'low thermal conductivity and low electrical conductivity',
      'high thermal conductivity and high electrical conductivity',
      'high thermal conductivity and low electrical conductivity',
    ],
    key: 'A',
    solution:
      'A good thermoelectric material requires low thermal conductivity (to maintain the temperature gradient) and high electrical conductivity (to allow charge carriers to flow with minimal Joule loss).',
  },
  {
    num: 28,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '29th January Evening Shift',
    question:
      'A cup of coffee cools from 90°C to 80°C in t minutes when the room temperature is 20°C. The time taken by the similar cup of coffee to cool from 80°C to 60°C at the same room temperature is:',
    options: ['(13/5) t', '(10/13) t', '(5/13) t', '(13/10) t'],
    key: 'A',
    solution:
      'By Newton’s law of cooling (average form): (90 − 80)/t = k(85 − 20) ⇒ 10/t = 65k. Next interval: (80 − 60)/t′ = k(70 − 20) ⇒ 20/t′ = 50k. Dividing: (20/t′)/(10/t) = 50/65 ⇒ 2t/t′ = 10/13 ⇒ t′ = (13/5)t.',
  },
  {
    num: 29,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '24th January Evening Shift',
    question:
      'The temperature of a body in air falls from 40°C to 24°C in 4 minutes. The temperature of the air is 16°C. The temperature of the body in the next 4 minutes will be :',
    options: ['28/3 °C', '56/3 °C', '42/3 °C', '14/3 °C'],
    key: 'B',
    solution:
      'By exact Newton cooling: (T − 16)/(40 − 16) = e^(−kt). After 4 min, (24 − 16)/24 = 1/3 = e^(−4k). After next 4 min, (T₂ − 16)/(24 − 16) = 1/3 ⇒ T₂ = 16 + 8/3 = 56/3 °C.',
  },
  {
    num: 30,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '24th January Evening Shift',
    question:
      'Which of the following figure represents the relation between Celsius and Fahrenheit temperatures?',
    options: ['Graph (A)', 'Graph (B)', 'Graph (C)', 'Graph (D)'],
    key: 'D',
    solution:
      'C = (5/9)(F − 32) = (5/9)F − 160/9. This is a straight line with positive slope (5/9), negative C-intercept (−17.8°C), and positive F-intercept (+32°F), shown in (D).',
  },
  {
    num: 31,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '23rd January Morning Shift',
    question:
      'A gun fires a lead bullet of temperature 300 K into a wooden block. The bullet having melting temperature of 600 K penetrates into the block and melts down. If the total heat required for the process is 625 J, then the mass of the bullet is _______ grams. (Latent heat of fusion of lead = 2.5 × 10⁴ J kg⁻¹ and specific heat capacity of lead = 125 J kg⁻¹ K⁻¹)',
    options: ['20', '15', '5', '10'],
    key: 'D',
    solution:
      'Q = m(c ΔT + L) ⇒ 625 = m(125 × 300 + 2.5 × 10⁴) = m(37500 + 25000) = 62500 m ⇒ m = 0.01 kg = 10 g.',
  },
  {
    num: 32,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '22nd January Morning Shift',
    question:
      'Two spherical bodies of same materials having radii 0.2 m and 0.8 m are placed in same atmosphere. The temperature of the smaller body is 800 K and temperature of the bigger body is 400 K. If the energy radiated from the smaller body is E, the energy radiated from the bigger body is (assume, effect of the surrounding temperature to be negligible),',
    options: ['64 E', '16 E', 'E', '256 E'],
    key: 'C',
    solution:
      'Radiated power P = e σ (4πr²) T⁴. Ratio P₂/P₁ = (r₂/r₁)² (T₂/T₁)⁴ = (0.8/0.2)² (400/800)⁴ = 16 × (1/16) = 1. Thus P₂ = E.',
  },
  {
    num: 33,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2025',
    shift: '22nd January Morning Shift',
    question:
      'An amount of ice of mass 10⁻³ kg and temperature −10°C is transformed to vapour of temperature 110°C by applying heat. The total amount of work required for this conversion is, (Take, specific heat of ice = 2100 J kg⁻¹ K⁻¹, specific heat of water = 4180 J kg⁻¹ K⁻¹, specific heat of steam = 1920 J kg⁻¹ K⁻¹, Latent heat of ice = 3.35 × 10⁵ J kg⁻¹ and Latent heat of steam = 2.25 × 10⁶ J kg⁻¹)',
    options: ['3022 J', '3043 J', '3003 J', '3024 J'],
    key: 'B',
    solution:
      'Q = 10⁻³ [2100×10 + 3.35×10⁵ + 4180×100 + 2.25×10⁶ + 1920×10] = 21 + 335 + 418 + 2250 + 19.2 = 3043.2 J ≈ 3043 J.',
  },
  {
    num: 34,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2024',
    shift: '4th April Morning Shift',
    question:
      'The resistances of the platinum wire of a platinum resistance thermometer at the ice point and steam point are 8 Ω and 10 Ω respectively. After inserting in a hot bath of temperature 400°C, the resistance of platinum wire is :',
    options: ['10 Ω', '16 Ω', '8 Ω', '2 Ω'],
    key: 'B',
    solution:
      't = 100 × (R_t − R₀)/(R₁₀₀ − R₀) ⇒ 400 = 100 × (R_t − 8)/(10 − 8) ⇒ R_t − 8 = 8 ⇒ R_t = 16 Ω.',
  },
  {
    num: 35,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2024',
    shift: '4th April Morning Shift',
    question:
      'On Celsius scale the temperature of body increases by 40°C. The increase in temperature on Fahrenheit scale is :',
    options: ['75°F', '70°F', '72°F', '68°F'],
    key: 'C',
    solution:
      'ΔF = (9/5) ΔC = (9/5) × 40 = 72°F.',
  },
  {
    num: 36,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2024',
    shift: '30th January Evening Shift',
    question:
      'A block of ice at −10°C is slowly heated and converted to steam at 100°C. Which of the following curves represent the phenomenon qualitatively:',
    options: ['Curve (A)', 'Curve (B)', 'Curve (C)', 'Curve (D)'],
    key: 'A',
    solution:
      'Ice warms from −10°C to 0°C, melts at constant 0°C, water warms from 0°C to 100°C (smaller slope than ice since c_water > c_ice), and boils to steam at 100°C (longer plateau since L_v > L_f), terminating at 100°C as shown in (A).',
  },
  {
    num: 37,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '11th April Morning Shift',
    question:
      "On a temperature scale 'X', the boiling point of water is 65°X and the freezing point is −15°X. Assume that the X scale is linear. The equivalent temperature corresponding to −95°X on the Fahrenheit scale would be:",
    options: ['−148°F', '−48°F', '−63°F', '−112°F'],
    key: 'A',
    solution:
      '(X − (−15))/(65 − (−15)) = (F − 32)/180 ⇒ (−95 + 15)/80 = (F − 32)/180 ⇒ −1 = (F − 32)/180 ⇒ F = −148°F.',
  },
  {
    num: 38,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '29th January Evening Shift',
    question:
      'Heat energy of 184 kJ is given to ice of mass 600 g at −12°C. Specific heat of ice is 2222.3 J kg⁻¹ °C⁻¹ and latent heat of ice is 336 kJ kg⁻¹\nA. Final temperature of system will be 0°C.\nB. Final temperature of the system will be greater than 0°C.\nC. The final system will have a mixture of ice and water in the ratio of 5 : 1.\nD. The final system will have a mixture of ice and water in the ratio of 1 : 5.\nE. The final system will have water only.\nChoose the correct answer from the options given below :',
    options: [
      'A and E only',
      'B and D only',
      'A and C only',
      'A and D only',
    ],
    key: 'D',
    solution:
      'Heat to bring 0.6 kg ice from −12°C to 0°C = 0.6 × 2222.3 × 12 ≈ 16 kJ. Remaining heat = 184 − 16 = 168 kJ. Mass of ice melted = 168 / 336 = 0.5 kg = 500 g. Ice left = 100 g, water formed = 500 g at 0°C. Ratio ice : water = 1 : 5. Thus A and D are correct.',
  },
  {
    num: 39,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2023',
    shift: '25th January Evening Shift',
    question:
      'The graph between two temperature scales P and Q is shown in the figure. Between upper fixed point and lower fixed point there are 150 equal divisions of scale P and 100 divisions on scale Q. The relationship for conversion between the two scales is given by :-',
    options: [
      't_P / 100 = (t_Q − 180) / 150',
      't_P / 180 = (t_Q − 40) / 100',
      't_Q / 150 = (t_P − 180) / 100',
      't_Q / 100 = (t_P − 30) / 150',
    ],
    key: 'D',
    solution:
      'From the graph, UFP on P is 180 and Δt_P = 150°, so LFP on P is 180 − 150 = 30. When Δt_Q = 100° from t_Q = 0, LFP on Q is 0. Hence (t_Q − 0)/100 = (t_P − 30)/150.',
  },
  {
    num: 40,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '27th July Morning Shift',
    question:
      'If K₁ and K₂ are the thermal conductivities, L₁ and L₂ are the lengths and A₁ and A₂ are the cross sectional areas of steel and copper rods respectively such that K₂/K₁ = 9, A₁/A₂ = 2, L₁/L₂ = 2. Then, for the arrangement as shown in the figure, the value of temperature T of the steel - copper junction in the steady state will be:',
    options: ['18°C', '14°C', '45°C', '150°C'],
    key: 'C',
    solution:
      'R₁/R₂ = (L₁/L₂)(K₂/K₁)(A₂/A₁) = 2 × 9 × (1/2) = 9. Heat current equality: (450 − T)/9 = (T − 0)/1 ⇒ 450 − T = 9T ⇒ 10T = 450 ⇒ T = 45°C.',
  },
  {
    num: 41,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '27th July Morning Shift',
    question:
      'Read the following statements :\nA. When small temperature difference between a liquid and its surrounding is doubled, the rate of loss of heat of the liquid becomes twice.\nB. Two bodies P and Q having equal surface areas are maintained at temperature 10°C and 20°C. The thermal radiation emitted in a given time by P and Q are in the ratio 1 : 1.15.\nC. A Carnot Engine working between 100 K and 400 K has an efficiency of 75%.\nD. When small temperature difference between a liquid and its surrounding is quadrupled, the rate of loss of heat of the liquid becomes twice.\nChoose the correct answer from the options given below :',
    options: [
      'A, B, C only',
      'A, B only',
      'A, C only',
      'B, C, D only',
    ],
    key: 'A',
    solution:
      'A is true by Newton’s law of cooling (D is false). B: (283/293)⁴ ≈ 0.87 = 1/1.15, true. C: η = 1 − 100/400 = 75%, true. Hence A, B, C only.',
  },
  {
    num: 42,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '26th July Evening Shift',
    question:
      'An ice cube of dimensions 60 cm × 50 cm × 20 cm is placed in an insulation box of wall thickness 1 cm. The box keeping the ice cube at 0°C of temperature is brought to a room of temperature 40°C. The rate of melting of ice is approximately :\n(Latent heat of fusion of ice is 3.4 × 10⁵ J kg⁻¹ and thermal conducting of insulation wall is 0.05 W m⁻¹ °C⁻¹)',
    options: [
      '61 × 10⁻³ kg s⁻¹',
      '61 × 10⁻⁵ kg s⁻¹',
      '208 kg s⁻¹',
      '30 × 10⁻⁵ kg s⁻¹',
    ],
    key: 'B',
    solution:
      'Total surface area A = 2(0.6×0.5 + 0.5×0.2 + 0.6×0.2) = 1.04 m². Heat flow rate dQ/dt = K A ΔT / d = 0.05 × 1.04 × 40 / 0.01 = 208 W. Melting rate dm/dt = 208 / (3.4 × 10⁵) ≈ 61.2 × 10⁻⁵ kg s⁻¹.',
  },
  {
    num: 43,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '30th June Morning Shift',
    question:
      'The pressure of the gas in a constant volume gas thermometer is 100 cm of mercury when placed in melting ice at 1 atm. When the bulb is placed in a liquid, the pressure becomes 180 cm of mercury. Temperature of the liquid is :\n(Given 0°C = 273 K)',
    options: ['300 K', '400 K', '600 K', '491 K'],
    key: 'D',
    solution:
      'At constant volume, T₂ = T₁(P₂/P₁) = 273 × (180/100) = 491.4 K ≈ 491 K.',
  },
  {
    num: 44,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '29th June Evening Shift',
    question:
      'At what temperature a gold ring of diameter 6.230 cm be heated so that it can be fitted on a wooden bangle of diameter 6.241 cm ? Both the diameters have been measured at room temperature (27°C).\n(Given : coefficient of linear thermal expansion of gold α_L = 1.4 × 10⁻⁵ K⁻¹)',
    options: ['125.7°C', '91.7°C', '425.7°C', '152.7°C'],
    key: 'D',
    solution:
      'ΔD = D α ΔT ⇒ 6.241 − 6.230 = 6.230 × 1.4 × 10⁻⁵ × (T − 27) ⇒ T − 27 = 0.011 / (8.722 × 10⁻⁵) ≈ 126.1°C ⇒ T ≈ 153°C (closest option 152.7°C).',
  },
  {
    num: 45,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '27th June Evening Shift',
    question:
      'A lead bullet penetrates into a solid object and melts. Assuming that 40% of its kinetic energy is used to heat it, the initial speed of bullet is :\n(Given : initial temperature of the bullet = 127°C, Melting point of the bullet = 327°C, Latent heat of fusion of lead = 2.5 × 10⁴ J kg⁻¹, Specific heat capacity of lead = 125 J/kg K)',
    options: ['125 ms⁻¹', '500 ms⁻¹', '250 ms⁻¹', '600 ms⁻¹'],
    key: 'B',
    solution:
      '0.4 × (1/2) m v² = m(c ΔT + L) ⇒ 0.2 v² = 125 × (327 − 127) + 25000 = 25000 + 25000 = 50000 ⇒ v² = 250000 ⇒ v = 500 m/s.',
  },
  {
    num: 46,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '25th June Evening Shift',
    question:
      'A solid metallic cube having total surface area 24 m² is uniformly heated. If its temperature is increased by 10°C, calculate the increase in volume of the cube. (Given α = 5.0 × 10⁻⁴ °C⁻¹).',
    options: [
      '2.4 × 10⁶ cm³',
      '1.2 × 10⁵ cm³',
      '6.0 × 10⁴ cm³',
      '4.8 × 10⁵ cm³',
    ],
    key: 'B',
    solution:
      '6a² = 24 ⇒ a = 2 m, so V = a³ = 8 m³ = 8 × 10⁶ cm³. ΔV = 3 α V ΔT = 3 × 5.0 × 10⁻⁴ × 8 × 10⁶ × 10 = 1.2 × 10⁵ cm³.',
  },
  {
    num: 47,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '25th June Evening Shift',
    question:
      'A copper block of mass 5.0 kg is heated to a temperature of 500°C and is placed on a large ice block. What is the maximum amount of ice that can melt? [Specific heat of copper : 0.39 J g⁻¹ °C⁻¹ and latent heat of fusion of water : 335 J g⁻¹]',
    options: ['1.5 kg', '5.8 kg', '2.9 kg', '3.8 kg'],
    key: 'C',
    solution:
      'm_ice L = m_cu c ΔT ⇒ m_ice = (5000 × 0.39 × 500) / 335 = 975000 / 335 ≈ 2910 g ≈ 2.9 kg.',
  },
  {
    num: 48,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '24th June Evening Shift',
    question:
      'A 100 g of iron nail is hit by a 1.5 kg hammer striking at a velocity of 60 ms⁻¹. What will be the rise in the temperature of the nail if one fourth of energy of the hammer goes into heating the nail?\n[Specific heat capacity of iron = 0.42 J g⁻¹ °C⁻¹]',
    options: ['675°C', '1600°C', '16.07°C', '6.75°C'],
    key: 'C',
    solution:
      'Heat Q = (1/4) × (1/2) × 1.5 × 60² = 675 J. ΔT = Q / (m c) = 675 / (100 × 0.42) = 16.07°C.',
  },
  {
    num: 49,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2022',
    shift: '24th June Morning Shift',
    question:
      'Two metallic blocks M₁ and M₂ of same area of cross-section are connected to each other (as shown in figure). If the thermal conductivity of M₂ is K then the thermal conductivity of M₁ will be :\n[Assume steady state heat conduction]',
    options: ['10 K', '8 K', '12.5 K', '2 K'],
    key: 'B',
    solution:
      'Steady state heat flow: K₁(100 − 80)/16 = K(80 − 0)/8 ⇒ 20 K₁ / 16 = 10 K ⇒ K₁ = 8 K.',
  },
  {
    num: 50,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '31st August Evening Shift',
    question:
      'Two thin metallic spherical shells of radii r₁ and r₂ (r₁ < r₂) are placed with their centres coinciding. A material of thermal conductivity K is filled in the space between the shells. The inner shell is maintained at temperature θ₁ and the outer shell at temperature θ₂ (θ₁ < θ₂). The rate at which heat flows radially through the material is :-',
    options: [
      '4πKr₁r₂(θ₂ − θ₁) / (r₂ − r₁)',
      'πr₁r₂(θ₂ − θ₁) / (r₂ − r₁)',
      'K(θ₂ − θ₁) / (r₂ − r₁)',
      'K(θ₂ − θ₁)(r₂ − r₁) / (4πr₁r₂)',
    ],
    key: 'A',
    solution:
      'Thermal resistance of a spherical shell is R_th = ∫ dr / (4πr²K) = (r₂ − r₁)/(4π K r₁ r₂). Heat flow rate H = (θ₂ − θ₁)/R_th = 4π K r₁ r₂ (θ₂ − θ₁) / (r₂ − r₁).',
  },
  {
    num: 51,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '27th August Evening Shift',
    question:
      'The height of Victoria falls is 63 m. What is the difference in temperature of water at the top and at the bottom of fall?\n[Given 1 cal = 4.2 J and specific heat of water = 1 cal g⁻¹ °C⁻¹]',
    options: ['0.147°C', '14.76°C', '1.476°C', '0.014°C'],
    key: 'A',
    solution:
      'ΔT = g h / c = (9.8 × 63) / 4200 = 0.147°C.',
  },
  {
    num: 52,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '26th August Evening Shift',
    question:
      'The temperature of equal masses of three different liquids x, y and z are 10°C, 20°C and 30°C respectively. The temperature of mixture when x is mixed with y is 16°C and that when y is mixed with z is 26°C. The temperature of mixture when x and z are mixed will be :',
    options: ['28.32°C', '25.62°C', '23.84°C', '20.28°C'],
    key: 'C',
    solution:
      'x and y: c_x(16 − 10) = c_y(20 − 16) ⇒ 6 c_x = 4 c_y ⇒ c_y = 1.5 c_x. y and z: c_y(26 − 20) = c_z(30 − 26) ⇒ 6 c_y = 4 c_z ⇒ c_z = 1.5 c_y = 2.25 c_x. Mixing x and z: c_x(T − 10) = 2.25 c_x(30 − T) ⇒ 3.25 T = 77.5 ⇒ T ≈ 23.84°C.',
  },
  {
    num: 53,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '25th July Morning Shift',
    question:
      'Two different metal bodies A and B of equal mass are heated at a uniform rate under similar conditions. The variation of temperature of the bodies is graphically represented as shown in the figure. The ratio of specific heat capacities is :',
    options: ['8/3', '3/8', '3/4', '4/3'],
    key: 'B',
    solution:
      'Power P = m c (ΔT/Δt), so c ∝ Δt/ΔT. From the graph, slope_A = 120/3 = 40 °C/s and slope_B = 90/6 = 15 °C/s. Therefore c_A / c_B = slope_B / slope_A = 15/40 = 3/8.',
  },
  {
    num: 54,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '17th March Morning Shift',
    question:
      'Two identical metal wires of thermal conductivities K₁ and K₂ respectively are connected in series. The effective thermal conductivity of the combination is :',
    options: [
      '2K₁K₂ / (K₁ + K₂)',
      '(K₁ + K₂) / (K₁K₂)',
      '(K₁ + K₂) / (2K₁K₂)',
      'K₁K₂ / (K₁ + K₂)',
    ],
    key: 'A',
    solution:
      'For identical wires in series: 2L / K_eq = L/K₁ + L/K₂ ⇒ K_eq = 2K₁K₂ / (K₁ + K₂).',
  },
  {
    num: 55,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '16th March Evening Shift',
    question:
      'A bimetallic strip consists of metals A and B. It is mounted rigidly as shown. The metal A has higher coefficient of expansion compared to that of metal B. When the bimetallic strip is placed in a cold bath, it will :',
    options: [
      'Neither bend nor shrink',
      'Bend towards the left',
      'Not bend but shrink',
      'Bend towards the right',
    ],
    key: 'B',
    solution:
      'In a cold bath, temperature decreases. Since α_A > α_B, metal A shrinks more than metal B, causing the strip to bend towards the left (the side of metal A).',
  },
  {
    num: 56,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '26th February Morning Shift',
    question:
      'The temperature θ at the junction of two insulating sheets, having thermal resistances R₁ and R₂ as well as top and bottom temperatures θ₁ and θ₂ (as shown in figure) is given by :',
    options: [
      '(θ₁R₂ + θ₂R₁) / (R₁ + R₂)',
      '(θ₁R₁ + θ₂R₂) / (R₁ + R₂)',
      '(θ₁R₂ − θ₂R₁) / (R₂ − R₁)',
      '(θ₂R₂ − θ₁R₁) / (R₂ − R₁)',
    ],
    key: 'A',
    solution:
      'At steady state, (θ₂ − θ)/R₂ = (θ − θ₁)/R₁ ⇒ R₁θ₂ − R₁θ = R₂θ − R₂θ₁ ⇒ θ = (θ₁R₂ + θ₂R₁)/(R₁ + R₂).',
  },
  {
    num: 57,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2021',
    shift: '24th February Morning Shift',
    question:
      "Each side of a box made of metal sheet in cubic shape is 'a' at room temperature 'T', the coefficient of linear expansion of the metal sheet is 'α'. The metal sheet is heated uniformly, by a small temperature ΔT, so that its new temperature is T + ΔT. Calculate the increase in the volume of the metal box.",
    options: ['3a³αΔT', '4πa³αΔT', '(4/3)πa³αΔT', '4a³αΔT'],
    key: 'A',
    solution:
      'ΔV = V γ ΔT = a³ (3α) ΔT = 3a³ α ΔT.',
  },
  {
    num: 58,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '6th September Evening Slot',
    question:
      'Three rods of identical cross-section and lengths are made of three different materials of thermal conductivity K₁, K₂ and K₃, respectively. They are joined together at their ends to make a long rod (see figure). One end of the long rod is maintained at 100°C and the other at 0°C (see figure). If the joints of the rod are at 70°C and 20°C in steady state and there is no loss of energy from the surface of the rod, the correct relationship between K₁, K₂ and K₃ is :',
    options: [
      'K₁ : K₃ = 2 : 3, K₂ : K₃ = 2 : 5',
      'K₁ < K₂ < K₃',
      'K₁ : K₂ = 5 : 2, K₁ : K₃ = 3 : 5',
      'K₁ > K₂ > K₃',
    ],
    key: 'A',
    solution:
      'In steady state, H = K₁(100 − 70) = K₂(70 − 20) = K₃(20 − 0) ⇒ 30 K₁ = 50 K₂ = 20 K₃. Thus K₁ : K₃ = 2 : 3 and K₂ : K₃ = 2 : 5.',
  },
  {
    num: 59,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '5th September Evening Slot',
    question:
      'Two different wires having lengths L₁ and L₂, and respective temperature coefficient of linear expansion α₁ and α₂, are joined end-to-end. Then the effective temperature coefficient of linear expansion is :',
    options: [
      '2√(α₁α₂)',
      '4 (α₁α₂/(α₁ + α₂)) (L₂L₁/(L₂ + L₁)²)',
      '(α₁ + α₂)/2',
      '(α₁L₁ + α₂L₂) / (L₁ + L₂)',
    ],
    key: 'D',
    solution:
      'ΔL = ΔL₁ + ΔL₂ ⇒ (L₁ + L₂) α_eff ΔT = (α₁ L₁ + α₂ L₂) ΔT ⇒ α_eff = (α₁ L₁ + α₂ L₂)/(L₁ + L₂).',
  },
  {
    num: 60,
    type: 'mcq',
    topic: TOPIC_THERM,
    year: '2020',
    shift: '5th September Morning Slot',
    question:
      'A bullet of mass 5 g, travelling with a speed of 210 m/s, strikes a fixed wooden target. One half of its kinetic energy is converted into heat in the bullet while the other half is converted into heat in the wood. The rise of temperature of the bullet if the specific heat of its material is 0.030 cal/(g − °C) (1 cal = 4.2 × 10⁷ ergs) close to :',
    options: ['87.5°C', '83.3°C', '38.4°C', '119.2°C'],
    key: 'A',
    solution:
      'Heat absorbed by bullet = (1/2)(1/2 m v²) = m v² / 4 = m c ΔT ⇒ ΔT = v² / (4c). Here c = 0.03 × 4.2 × 10³ = 126 J/(kg·°C). ΔT = 210² / (4 × 126) = 44100 / 504 = 87.5°C.',
  },
];
