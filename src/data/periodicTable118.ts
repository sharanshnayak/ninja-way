export type ElementCategory =
  | 'Alkali Metal'
  | 'Alkaline Earth'
  | 'Transition Metal'
  | 'Post-Transition'
  | 'Metalloid'
  | 'Reactive Nonmetal'
  | 'Halogen'
  | 'Noble Gas'
  | 'Lanthanide'
  | 'Actinide';

export interface PeriodicElement {
  z: number;
  symbol: string;
  name: string;
  atomicMass: number;
  group: number; // 1-18 (Lanthanides/Actinides placed at col 3-17 visually on row 9/10, IUPAC group=3)
  gridCol: number; // 1-18 visual table column
  gridRow: number; // 1-7 main, 9 lanthanides, 10 actinides
  period: number;
  block: 's' | 'p' | 'd' | 'f';
  category: ElementCategory;
  state: 'Solid' | 'Liquid' | 'Gas';
  shells: number[];
  electronConfig: string;
  valency: string;
  oxidationStates: string;
  electronegativity?: number;
  isotopes: number[]; // Common mass numbers A for Neutron count (A - Z)
  jeeNote: string;
}

// Tuple: [z, symbol, name, mass, group, gridCol, gridRow, period, block, category, state, en, valency, oxStates, isotopes]
type RawEl = [
  number,
  string,
  string,
  number,
  number,
  number,
  number,
  number,
  's' | 'p' | 'd' | 'f',
  ElementCategory,
  'Solid' | 'Liquid' | 'Gas',
  number | null,
  string,
  string,
  number[]
];

const RAW_ELEMENTS: RawEl[] = [
  [1, 'H', 'Hydrogen', 1.008, 1, 1, 1, 1, 's', 'Reactive Nonmetal', 'Gas', 2.2, '1', '-1, +1', [1, 2, 3]],
  [2, 'He', 'Helium', 4.0026, 18, 18, 1, 1, 's', 'Noble Gas', 'Gas', null, '0', '0', [4, 3]],
  [3, 'Li', 'Lithium', 6.94, 1, 1, 2, 2, 's', 'Alkali Metal', 'Solid', 0.98, '1', '+1', [7, 6]],
  [4, 'Be', 'Beryllium', 9.0122, 2, 2, 2, 2, 's', 'Alkaline Earth', 'Solid', 1.57, '2', '+2', [9]],
  [5, 'B', 'Boron', 10.81, 13, 13, 2, 2, 'p', 'Metalloid', 'Solid', 2.04, '3', '+3', [11, 10]],
  [6, 'C', 'Carbon', 12.011, 14, 14, 2, 2, 'p', 'Reactive Nonmetal', 'Solid', 2.55, '4', '-4 to +4', [12, 13, 14]],
  [7, 'N', 'Nitrogen', 14.007, 15, 15, 2, 2, 'p', 'Reactive Nonmetal', 'Gas', 3.04, '3', '-3 to +5', [14, 15]],
  [8, 'O', 'Oxygen', 15.999, 16, 16, 2, 2, 'p', 'Reactive Nonmetal', 'Gas', 3.44, '2', '-2, -1, +2', [16, 17, 18]],
  [9, 'F', 'Fluorine', 18.998, 17, 17, 2, 2, 'p', 'Halogen', 'Gas', 3.98, '1', '-1', [19]],
  [10, 'Ne', 'Neon', 20.18, 18, 18, 2, 2, 'p', 'Noble Gas', 'Gas', null, '0', '0', [20, 21, 22]],
  [11, 'Na', 'Sodium', 22.99, 1, 1, 3, 3, 's', 'Alkali Metal', 'Solid', 0.93, '1', '+1', [23]],
  [12, 'Mg', 'Magnesium', 24.305, 2, 2, 3, 3, 's', 'Alkaline Earth', 'Solid', 1.31, '2', '+2', [24, 25, 26]],
  [13, 'Al', 'Aluminium', 26.982, 13, 13, 3, 3, 'p', 'Post-Transition', 'Solid', 1.61, '3', '+3', [27]],
  [14, 'Si', 'Silicon', 28.085, 14, 14, 3, 3, 'p', 'Metalloid', 'Solid', 1.9, '4', '-4, +4', [28, 29, 30]],
  [15, 'P', 'Phosphorus', 30.974, 15, 15, 3, 3, 'p', 'Reactive Nonmetal', 'Solid', 2.19, '3, 5', '-3, +3, +5', [31]],
  [16, 'S', 'Sulfur', 32.06, 16, 16, 3, 3, 'p', 'Reactive Nonmetal', 'Solid', 2.58, '2, 4, 6', '-2, +4, +6', [32, 33, 34]],
  [17, 'Cl', 'Chlorine', 35.45, 17, 17, 3, 3, 'p', 'Halogen', 'Gas', 3.16, '1, 3, 5, 7', '-1, +1, +3, +5, +7', [35, 37]],
  [18, 'Ar', 'Argon', 39.948, 18, 18, 3, 3, 'p', 'Noble Gas', 'Gas', null, '0', '0', [40, 36, 38]],
  [19, 'K', 'Potassium', 39.098, 1, 1, 4, 4, 's', 'Alkali Metal', 'Solid', 0.82, '1', '+1', [39, 41, 40]],
  [20, 'Ca', 'Calcium', 40.078, 2, 2, 4, 4, 's', 'Alkaline Earth', 'Solid', 1.0, '2', '+2', [40, 42, 44]],
  [21, 'Sc', 'Scandium', 44.956, 3, 3, 4, 4, 'd', 'Transition Metal', 'Solid', 1.36, '3', '+3', [45]],
  [22, 'Ti', 'Titanium', 47.867, 4, 4, 4, 4, 'd', 'Transition Metal', 'Solid', 1.54, '4', '+2, +3, +4', [48, 46, 47]],
  [23, 'V', 'Vanadium', 50.942, 5, 5, 4, 4, 'd', 'Transition Metal', 'Solid', 1.63, '5', '+2, +3, +4, +5', [51]],
  [24, 'Cr', 'Chromium', 51.996, 6, 6, 4, 4, 'd', 'Transition Metal', 'Solid', 1.66, '3, 6', '+2, +3, +6', [52, 53, 50]],
  [25, 'Mn', 'Manganese', 54.938, 7, 7, 4, 4, 'd', 'Transition Metal', 'Solid', 1.55, '2, 4, 7', '+2, +4, +6, +7', [55]],
  [26, 'Fe', 'Iron', 55.845, 8, 8, 4, 4, 'd', 'Transition Metal', 'Solid', 1.83, '2, 3', '+2, +3', [56, 54, 57]],
  [27, 'Co', 'Cobalt', 58.933, 9, 9, 4, 4, 'd', 'Transition Metal', 'Solid', 1.88, '2, 3', '+2, +3', [59]],
  [28, 'Ni', 'Nickel', 58.693, 10, 10, 4, 4, 'd', 'Transition Metal', 'Solid', 1.91, '2', '+2', [58, 60]],
  [29, 'Cu', 'Copper', 63.546, 11, 11, 4, 4, 'd', 'Transition Metal', 'Solid', 1.9, '1, 2', '+1, +2', [63, 65]],
  [30, 'Zn', 'Zinc', 65.38, 12, 12, 4, 4, 'd', 'Transition Metal', 'Solid', 1.65, '2', '+2', [64, 66, 68]],
  [31, 'Ga', 'Gallium', 69.723, 13, 13, 4, 4, 'p', 'Post-Transition', 'Solid', 1.81, '3', '+3', [69, 71]],
  [32, 'Ge', 'Germanium', 72.63, 14, 14, 4, 4, 'p', 'Metalloid', 'Solid', 2.01, '4', '+2, +4', [74, 72, 70]],
  [33, 'As', 'Arsenic', 74.922, 15, 15, 4, 4, 'p', 'Metalloid', 'Solid', 2.18, '3, 5', '-3, +3, +5', [75]],
  [34, 'Se', 'Selenium', 78.971, 16, 16, 4, 4, 'p', 'Reactive Nonmetal', 'Solid', 2.55, '2, 4, 6', '-2, +4, +6', [80, 78]],
  [35, 'Br', 'Bromine', 79.904, 17, 17, 4, 4, 'p', 'Halogen', 'Liquid', 2.96, '1, 5', '-1, +1, +5', [79, 81]],
  [36, 'Kr', 'Krypton', 83.798, 18, 18, 4, 4, 'p', 'Noble Gas', 'Gas', 3.0, '0, 2', '0, +2', [84, 86]],
  [37, 'Rb', 'Rubidium', 85.468, 1, 1, 5, 5, 's', 'Alkali Metal', 'Solid', 0.82, '1', '+1', [85, 87]],
  [38, 'Sr', 'Strontium', 87.62, 2, 2, 5, 5, 's', 'Alkaline Earth', 'Solid', 0.95, '2', '+2', [88, 86]],
  [39, 'Y', 'Yttrium', 88.906, 3, 3, 5, 5, 'd', 'Transition Metal', 'Solid', 1.22, '3', '+3', [89]],
  [40, 'Zr', 'Zirconium', 91.224, 4, 4, 5, 5, 'd', 'Transition Metal', 'Solid', 1.33, '4', '+4', [90, 92, 94]],
  [41, 'Nb', 'Niobium', 92.906, 5, 5, 5, 5, 'd', 'Transition Metal', 'Solid', 1.6, '5', '+5', [93]],
  [42, 'Mo', 'Molybdenum', 95.95, 6, 6, 5, 5, 'd', 'Transition Metal', 'Solid', 2.16, '6', '+4, +6', [98, 96]],
  [43, 'Tc', 'Technetium', 98, 7, 7, 5, 5, 'd', 'Transition Metal', 'Solid', 1.9, '7', '+4, +7', [98, 99]],
  [44, 'Ru', 'Ruthenium', 101.07, 8, 8, 5, 5, 'd', 'Transition Metal', 'Solid', 2.2, '3, 4, 8', '+3, +4, +8', [102, 101]],
  [45, 'Rh', 'Rhodium', 102.91, 9, 9, 5, 5, 'd', 'Transition Metal', 'Solid', 2.28, '3', '+3', [103]],
  [46, 'Pd', 'Palladium', 106.42, 10, 10, 5, 5, 'd', 'Transition Metal', 'Solid', 2.2, '2, 4', '0, +2, +4', [106, 108]],
  [47, 'Ag', 'Silver', 107.87, 11, 11, 5, 5, 'd', 'Transition Metal', 'Solid', 1.93, '1', '+1', [107, 109]],
  [48, 'Cd', 'Cadmium', 112.41, 12, 12, 5, 5, 'd', 'Transition Metal', 'Solid', 1.69, '2', '+2', [114, 112]],
  [49, 'In', 'Indium', 114.82, 13, 13, 5, 5, 'p', 'Post-Transition', 'Solid', 1.78, '3', '+1, +3', [115, 113]],
  [50, 'Sn', 'Tin', 118.71, 14, 14, 5, 5, 'p', 'Post-Transition', 'Solid', 1.96, '2, 4', '+2, +4', [120, 118]],
  [51, 'Sb', 'Antimony', 121.76, 15, 15, 5, 5, 'p', 'Metalloid', 'Solid', 2.05, '3, 5', '-3, +3, +5', [121, 123]],
  [52, 'Te', 'Tellurium', 127.6, 16, 16, 5, 5, 'p', 'Metalloid', 'Solid', 2.1, '2, 4, 6', '-2, +4, +6', [130, 128]],
  [53, 'I', 'Iodine', 126.9, 17, 17, 5, 5, 'p', 'Halogen', 'Solid', 2.66, '1, 5, 7', '-1, +1, +5, +7', [127]],
  [54, 'Xe', 'Xenon', 131.29, 18, 18, 5, 5, 'p', 'Noble Gas', 'Gas', 2.6, '0, 2, 4, 6', '0, +2, +4, +6, +8', [132, 129, 131]],
  [55, 'Cs', 'Cesium', 132.91, 1, 1, 6, 6, 's', 'Alkali Metal', 'Solid', 0.79, '1', '+1', [133]],
  [56, 'Ba', 'Barium', 137.33, 2, 2, 6, 6, 's', 'Alkaline Earth', 'Solid', 0.89, '2', '+2', [138, 137]],
  [57, 'La', 'Lanthanum', 138.91, 3, 4, 9, 6, 'f', 'Lanthanide', 'Solid', 1.1, '3', '+3', [139]],
  [58, 'Ce', 'Cerium', 140.12, 3, 5, 9, 6, 'f', 'Lanthanide', 'Solid', 1.12, '3, 4', '+3, +4', [140, 142]],
  [59, 'Pr', 'Praseodymium', 140.91, 3, 6, 9, 6, 'f', 'Lanthanide', 'Solid', 1.13, '3', '+3', [141]],
  [60, 'Nd', 'Neodymium', 144.24, 3, 7, 9, 6, 'f', 'Lanthanide', 'Solid', 1.14, '3', '+3', [142, 144]],
  [61, 'Pm', 'Promethium', 145, 3, 8, 9, 6, 'f', 'Lanthanide', 'Solid', 1.13, '3', '+3', [145]],
  [62, 'Sm', 'Samarium', 150.36, 3, 9, 9, 6, 'f', 'Lanthanide', 'Solid', 1.17, '3', '+2, +3', [152, 154]],
  [63, 'Eu', 'Europium', 151.96, 3, 10, 9, 6, 'f', 'Lanthanide', 'Solid', 1.2, '2, 3', '+2, +3', [153, 151]],
  [64, 'Gd', 'Gadolinium', 157.25, 3, 11, 9, 6, 'f', 'Lanthanide', 'Solid', 1.2, '3', '+3', [158, 156]],
  [65, 'Tb', 'Terbium', 158.93, 3, 12, 9, 6, 'f', 'Lanthanide', 'Solid', 1.2, '3', '+3, +4', [159]],
  [66, 'Dy', 'Dysprosium', 162.5, 3, 13, 9, 6, 'f', 'Lanthanide', 'Solid', 1.22, '3', '+3', [164, 162]],
  [67, 'Ho', 'Holmium', 164.93, 3, 14, 9, 6, 'f', 'Lanthanide', 'Solid', 1.23, '3', '+3', [165]],
  [68, 'Er', 'Erbium', 167.26, 3, 15, 9, 6, 'f', 'Lanthanide', 'Solid', 1.24, '3', '+3', [166, 168]],
  [69, 'Tm', 'Thulium', 168.93, 3, 16, 9, 6, 'f', 'Lanthanide', 'Solid', 1.25, '3', '+3', [169]],
  [70, 'Yb', 'Ytterbium', 173.05, 3, 17, 9, 6, 'f', 'Lanthanide', 'Solid', 1.1, '2, 3', '+2, +3', [174, 172]],
  [71, 'Lu', 'Lutetium', 174.97, 3, 18, 9, 6, 'd', 'Lanthanide', 'Solid', 1.27, '3', '+3', [175]],
  [72, 'Hf', 'Hafnium', 178.49, 4, 4, 6, 6, 'd', 'Transition Metal', 'Solid', 1.3, '4', '+4', [180, 178]],
  [73, 'Ta', 'Tantalum', 180.95, 5, 5, 6, 6, 'd', 'Transition Metal', 'Solid', 1.5, '5', '+5', [181]],
  [74, 'W', 'Tungsten', 183.84, 6, 6, 6, 6, 'd', 'Transition Metal', 'Solid', 2.36, '6', '+4, +6', [184, 186]],
  [75, 'Re', 'Rhenium', 186.21, 7, 7, 6, 6, 'd', 'Transition Metal', 'Solid', 1.9, '7', '+4, +7', [187, 185]],
  [76, 'Os', 'Osmium', 190.23, 8, 8, 6, 6, 'd', 'Transition Metal', 'Solid', 2.2, '4, 8', '+4, +8', [192, 190]],
  [77, 'Ir', 'Iridium', 192.22, 9, 9, 6, 6, 'd', 'Transition Metal', 'Solid', 2.2, '3, 4', '+3, +4', [193, 191]],
  [78, 'Pt', 'Platinum', 195.08, 10, 10, 6, 6, 'd', 'Transition Metal', 'Solid', 2.28, '2, 4', '+2, +4', [195, 194]],
  [79, 'Au', 'Gold', 196.97, 11, 11, 6, 6, 'd', 'Transition Metal', 'Solid', 2.54, '1, 3', '+1, +3', [197]],
  [80, 'Hg', 'Mercury', 200.59, 12, 12, 6, 6, 'd', 'Transition Metal', 'Liquid', 2.0, '1, 2', '+1, +2', [202, 200]],
  [81, 'Tl', 'Thallium', 204.38, 13, 13, 6, 6, 'p', 'Post-Transition', 'Solid', 1.62, '1, 3', '+1, +3', [205, 203]],
  [82, 'Pb', 'Lead', 207.2, 14, 14, 6, 6, 'p', 'Post-Transition', 'Solid', 2.33, '2, 4', '+2, +4', [208, 206, 207]],
  [83, 'Bi', 'Bismuth', 208.98, 15, 15, 6, 6, 'p', 'Post-Transition', 'Solid', 2.02, '3', '+3, +5', [209]],
  [84, 'Po', 'Polonium', 209, 16, 16, 6, 6, 'p', 'Post-Transition', 'Solid', 2.0, '2, 4', '+2, +4', [209, 210]],
  [85, 'At', 'Astatine', 210, 17, 17, 6, 6, 'p', 'Metalloid', 'Solid', 2.2, '1', '-1, +1', [210]],
  [86, 'Rn', 'Radon', 222, 18, 18, 6, 6, 'p', 'Noble Gas', 'Gas', 2.2, '0', '0, +2', [222]],
  [87, 'Fr', 'Francium', 223, 1, 1, 7, 7, 's', 'Alkali Metal', 'Solid', 0.7, '1', '+1', [223]],
  [88, 'Ra', 'Radium', 226, 2, 2, 7, 7, 's', 'Alkaline Earth', 'Solid', 0.9, '2', '+2', [226]],
  [89, 'Ac', 'Actinium', 227, 3, 4, 10, 7, 'f', 'Actinide', 'Solid', 1.1, '3', '+3', [227]],
  [90, 'Th', 'Thorium', 232.04, 3, 5, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '4', '+4', [232]],
  [91, 'Pa', 'Protactinium', 231.04, 3, 6, 10, 7, 'f', 'Actinide', 'Solid', 1.5, '5', '+4, +5', [231]],
  [92, 'U', 'Uranium', 238.03, 3, 7, 10, 7, 'f', 'Actinide', 'Solid', 1.38, '4, 6', '+3, +4, +5, +6', [238, 235]],
  [93, 'Np', 'Neptunium', 237, 3, 8, 10, 7, 'f', 'Actinide', 'Solid', 1.36, '5', '+3 to +7', [237]],
  [94, 'Pu', 'Plutonium', 244, 3, 9, 10, 7, 'f', 'Actinide', 'Solid', 1.28, '4', '+3 to +6', [244, 239]],
  [95, 'Am', 'Americium', 243, 3, 10, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+3, +4', [243]],
  [96, 'Cm', 'Curium', 247, 3, 11, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+3', [247]],
  [97, 'Bk', 'Berkelium', 247, 3, 12, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+3, +4', [247]],
  [98, 'Cf', 'Californium', 251, 3, 13, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+3', [251]],
  [99, 'Es', 'Einsteinium', 252, 3, 14, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+3', [252]],
  [100, 'Fm', 'Fermium', 257, 3, 15, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+3', [257]],
  [101, 'Md', 'Mendelevium', 258, 3, 16, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '3', '+2, +3', [258]],
  [102, 'No', 'Nobelium', 259, 3, 17, 10, 7, 'f', 'Actinide', 'Solid', 1.3, '2, 3', '+2, +3', [259]],
  [103, 'Lr', 'Lawrencium', 266, 3, 18, 10, 7, 'd', 'Actinide', 'Solid', 1.3, '3', '+3', [266]],
  [104, 'Rf', 'Rutherfordium', 267, 4, 4, 7, 7, 'd', 'Transition Metal', 'Solid', null, '4', '+4', [267]],
  [105, 'Db', 'Dubnium', 268, 5, 5, 7, 7, 'd', 'Transition Metal', 'Solid', null, '5', '+5', [268]],
  [106, 'Sg', 'Seaborgium', 269, 6, 6, 7, 7, 'd', 'Transition Metal', 'Solid', null, '6', '+6', [269]],
  [107, 'Bh', 'Bohrium', 270, 7, 7, 7, 7, 'd', 'Transition Metal', 'Solid', null, '7', '+7', [270]],
  [108, 'Hs', 'Hassium', 277, 8, 8, 7, 7, 'd', 'Transition Metal', 'Solid', null, '8', '+8', [277]],
  [109, 'Mt', 'Meitnerium', 278, 9, 9, 7, 7, 'd', 'Transition Metal', 'Solid', null, '—', '—', [278]],
  [110, 'Ds', 'Darmstadtium', 281, 10, 10, 7, 7, 'd', 'Transition Metal', 'Solid', null, '—', '—', [281]],
  [111, 'Rg', 'Roentgenium', 282, 11, 11, 7, 7, 'd', 'Transition Metal', 'Solid', null, '—', '—', [282]],
  [112, 'Cn', 'Copernicium', 285, 12, 12, 7, 7, 'd', 'Transition Metal', 'Liquid', null, '2', '+2', [285]],
  [113, 'Nh', 'Nihonium', 286, 13, 13, 7, 7, 'p', 'Post-Transition', 'Solid', null, '1, 3', '+1, +3', [286]],
  [114, 'Fl', 'Flerovium', 289, 14, 14, 7, 7, 'p', 'Post-Transition', 'Solid', null, '2', '+2', [289]],
  [115, 'Mc', 'Moscovium', 290, 15, 15, 7, 7, 'p', 'Post-Transition', 'Solid', null, '1, 3', '+1, +3', [290]],
  [116, 'Lv', 'Livermorium', 293, 16, 16, 7, 7, 'p', 'Post-Transition', 'Solid', null, '2', '+2', [293]],
  [117, 'Ts', 'Tennessine', 294, 17, 17, 7, 7, 'p', 'Halogen', 'Solid', null, '1', '-1, +1', [294]],
  [118, 'Og', 'Oganesson', 294, 18, 18, 7, 7, 'p', 'Noble Gas', 'Solid', null, '0', '0, +2', [294]],
];

const SUBSHELL_ORDER: [number, string, number][] = [
  [1, 's', 2],
  [2, 's', 2], [2, 'p', 6],
  [3, 's', 2], [3, 'p', 6],
  [4, 's', 2], [3, 'd', 10], [4, 'p', 6],
  [5, 's', 2], [4, 'd', 10], [5, 'p', 6],
  [6, 's', 2], [4, 'f', 14], [5, 'd', 10], [6, 'p', 6],
  [7, 's', 2], [5, 'f', 14], [6, 'd', 10], [7, 'p', 6],
];

const CONFIG_OVERRIDES: Record<number, Record<string, number>> = {
  24: { '3d': 5, '4s': 1 },
  29: { '3d': 10, '4s': 1 },
  41: { '4d': 4, '5s': 1 },
  42: { '4d': 5, '5s': 1 },
  44: { '4d': 7, '5s': 1 },
  45: { '4d': 8, '5s': 1 },
  46: { '4d': 10, '5s': 0 },
  47: { '4d': 10, '5s': 1 },
  57: { '4f': 0, '5d': 1, '6s': 2 },
  58: { '4f': 1, '5d': 1, '6s': 2 },
  64: { '4f': 7, '5d': 1, '6s': 2 },
  78: { '4f': 14, '5d': 9, '6s': 1 },
  79: { '4f': 14, '5d': 10, '6s': 1 },
  89: { '5f': 0, '6d': 1, '7s': 2 },
  90: { '5f': 0, '6d': 2, '7s': 2 },
  91: { '5f': 2, '6d': 1, '7s': 2 },
  92: { '5f': 3, '6d': 1, '7s': 2 },
  93: { '5f': 4, '6d': 1, '7s': 2 },
  96: { '5f': 7, '6d': 1, '7s': 2 },
  103: { '5f': 14, '6d': 0, '7s': 2, '7p': 1 },
};

function computeElectronData(z: number): { electronConfig: string; shells: number[] } {
  const counts: Record<string, number> = {};
  let remaining = z;

  for (const [n, l, cap] of SUBSHELL_ORDER) {
    if (remaining <= 0) break;
    const put = Math.min(remaining, cap);
    counts[`${n}${l}`] = put;
    remaining -= put;
  }

  const ov = CONFIG_OVERRIDES[z];
  if (ov) {
    for (const [sub, val] of Object.entries(ov)) {
      counts[sub] = val;
    }
  }

  const shellTotals: number[] = [];
  const subParts: string[] = [];
  const supMap: Record<string, string> = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  };
  const toSup = (n: number) => String(n).split('').map((c) => supMap[c] || c).join('');

  for (const [n, l] of SUBSHELL_ORDER) {
    const key = `${n}${l}`;
    const c = counts[key] || 0;
    if (c > 0) {
      subParts.push(`${n}${l}${toSup(c)}`);
      shellTotals[n - 1] = (shellTotals[n - 1] || 0) + c;
    }
  }

  // Condense long configurations using noble gas core where helpful
  let configStr = subParts.join(' ');
  if (z > 86) {
    const afterRn = subParts.filter((s) =>
      /^(7s|5f|6d|7p)/.test(s)
    );
    configStr = `[Rn] ${afterRn.join(' ')}`;
  } else if (z > 54) {
    const afterXe = subParts.filter((s) =>
      /^(6s|4f|5d|6p)/.test(s)
    );
    configStr = `[Xe] ${afterXe.join(' ')}`;
  } else if (z > 36) {
    const afterKr = subParts.filter((s) =>
      /^(5s|4d|5p)/.test(s)
    );
    configStr = `[Kr] ${afterKr.join(' ')}`;
  } else if (z > 18) {
    const afterAr = subParts.filter((s) =>
      /^(4s|3d|4p)/.test(s)
    );
    configStr = `[Ar] ${afterAr.join(' ')}`;
  } else if (z > 10) {
    const afterNe = subParts.filter((s) =>
      /^(3s|3p)/.test(s)
    );
    configStr = `[Ne] ${afterNe.join(' ')}`;
  }

  return {
    electronConfig: configStr,
    shells: shellTotals.filter((x) => x > 0),
  };
}

const JEE_ELEMENT_NOTES: Record<number, string> = {
  1: 'Resembles both Alkali metals (1s¹) & Halogens (1 e⁻ short of He); shows isotopes ¹H, ²H (D), ³H (T).',
  2: 'Highest ionization enthalpy in the entire periodic table; monatomic inert gas.',
  3: 'Strongest reducing agent in aqueous solution (most negative E° due to extreme hydration enthalpy of Li⁺).',
  4: 'Amphoteric oxide/hydroxide (BeO, Be(OH)₂); diagonal relationship with Aluminium (Al).',
  5: 'Electron-deficient hydrides (B₂H₆ banana bonds); forms Lewis acidic halides (BF₃).',
  6: 'Maximal catenation + pπ–pπ multiple bonding; sp³, sp², sp allotropes (diamond, graphite, fullerene).',
  7: 'N≡N bond enthalpy 941 kJ/mol renders N₂ inert; shows anomalous negative ΔHeg and no d-orbitals.',
  8: 'O₂ is paramagnetic with 2 unpaired electrons in π*2p orbitals (MOT).',
  9: 'Most electronegative element (3.98); ΔHeg less negative than Cl due to compact 2p repulsion.',
  11: 'Golden-yellow flame test (589 nm); stored under kerosene.',
  13: 'Amphoteric oxide Al₂O₃ dissolves in both HCl and NaOH; passivated by conc. HNO₃.',
  17: 'Most negative electron gain enthalpy (ΔHeg = -349 kJ/mol) in the periodic table.',
  24: 'Anomalous Aufbau config [Ar] 3d⁵ 4s¹ due to half-filled d-subshell exchange energy; Cr₂O₇²⁻ orange ↔ CrO₄²⁻ yellow.',
  25: 'Maximum oxidation states in 3d series (+2 to +7); MnO₄⁻ shows intense LMCT purple color.',
  26: 'Exhibits +2 and +3 easily; Fe³⁺ gives blood-red [Fe(SCN)]²⁺ and Prussian blue with K₄[Fe(CN)₆].',
  29: 'Anomalous [Ar] 3d¹⁰ 4s¹ config; Cu²⁺ is blue d⁹ while Cu⁺ d¹⁰ is colorless & disproportionates in water.',
  30: 'Fully filled d¹⁰ in Zn and Zn²⁺ → NOT a typical transition element (diamagnetic, colorless salts).',
  46: 'Unique ground-state [Kr] 4d¹⁰ 5s⁰ configuration.',
  54: 'Forms true compounds with F and O (XeF₂, XeF₄, XeF₆, XeOF₄, XeO₃) due to accessible ionization energy.',
};

export const PERIODIC_ELEMENTS_118: PeriodicElement[] = RAW_ELEMENTS.map((r) => {
  const [z, symbol, name, atomicMass, group, gridCol, gridRow, period, block, category, state, en, valency, oxStates, isotopes] = r;
  const { electronConfig, shells } = computeElectronData(z);
  return {
    z,
    symbol,
    name,
    atomicMass,
    group,
    gridCol,
    gridRow,
    period,
    block,
    category,
    state,
    shells,
    electronConfig,
    valency,
    oxidationStates: oxStates,
    electronegativity: en ?? undefined,
    isotopes,
    jeeNote:
      JEE_ELEMENT_NOTES[z] ||
      `${category} in Period ${period}, Group ${group} (${block}-block). Primary oxidation states: ${oxStates}.`,
  };
});
