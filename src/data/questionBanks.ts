import { Question, Subject, TestDefinition } from '../types';
import { CIRCLES_PYQS } from './circlesPyqs';
import { COMPLEX_NUMBERS_PYQS } from './complexNumbersPyqs';
import { ELLIPSE_PYQS } from './ellipsePyqs';
import { PARABOLA_PYQS } from './parabolaPyqs';
import { QUADRATIC_EQUATIONS_PYQS } from './quadraticEquationsPyqs';
import { SETS_PYQS } from './setsPyqs';
import { TRIGONOMETRIC_EQUATIONS_PYQS } from './trigonometricEquationsPyqs';
import { TRIGONOMETRIC_RATIOS_PYQS } from './trigonometricRatiosPyqs';
import { UNITS_DIMENSIONS_PYQS } from './unitsDimensionsPyqs';
import { MOTION_STRAIGHT_LINE_PYQS } from './motionStraightLinePyqs';
import { MOTION_PLANE_PYQS } from './motionPlanePyqs';
import { WORK_POWER_ENERGY_PYQS } from './workPowerEnergyPyqs';
import { CENTER_OF_MASS_PYQS } from './centerOfMassPyqs';
import { ROTATIONAL_MOTION_PYQS } from './rotationalMotionPyqs';
import { CIRCULAR_MOTION_PYQS } from './circularMotionPyqs';
import { LAWS_OF_MOTION_PYQS } from './lawsOfMotionPyqs';
import { GRAVITATION_PYQS } from './gravitationPyqs';
import { THERMAL_PROPERTIES_PYQS } from './thermalPropertiesPyqs';
import { KINETIC_THEORY_PYQS } from './kineticTheoryPyqs';
import { THERMODYNAMICS_PYQS } from './thermodynamicsPyqs';
import { CAPACITOR_PYQS } from './capacitorPyqs';
import { CURRENT_ELECTRICITY_PYQS } from './currentElectricityPyqs';
import { ALTERNATING_CURRENT_PYQS } from './alternatingCurrentPyqs';
import { ELECTROMAGNETIC_INDUCTION_PYQS } from './electromagneticInductionPyqs';
import { ELECTROMAGNETIC_WAVES_PYQS } from './electromagneticWavesPyqs';
import { VECTOR_ALGEBRA_PYQS } from './vectorAlgebraPyqs';
import { WAVE_OPTICS_PYQS } from './waveOpticsPyqs';
import { WAVES_PYQS } from './wavesPyqs';

// Official New NTA JEE Main Physics Syllabus (with Circular Motion & Center of Mass breakdown)
export const PHYSICS_CHAPTERS: string[] = [
  'Units and Dimensions',
  'Kinematics',
  'Laws of Motion',
  'Circular Motion',
  'Work, Energy and Power',
  'Center of Mass and Collision',
  'Rotational Motion',
  'Gravitation',
  'Properties of Solids and Liquids',
  'Thermodynamics',
  'Kinetic Theory of Gases',
  'Oscillations and Waves',
  'Electrostatics',
  'Current Electricity',
  'Magnetic Effects of Current and Magnetism',
  'Electromagnetic Induction and Alternating Currents',
  'Electromagnetic Waves',
  'Optics',
  'Dual Nature of Matter and Radiation',
  'Atoms and Nuclei',
  'Electronic Devices',
  'Experimental Skills',
];

// Official New NTA JEE Main Chemistry Syllabus (21 Units — Physical, Inorganic, Organic & Practical)
export const CHEMISTRY_CHAPTERS: string[] = [
  'Some Basic Concepts in Chemistry',
  'Atomic Structure',
  'Chemical Bonding and Molecular Structure',
  'Chemical Thermodynamics',
  'Solutions',
  'Equilibrium',
  'Redox Reactions and Electrochemistry',
  'Chemical Kinetics',
  'Classification of Elements and Periodicity in Properties',
  'p-Block Elements',
  'd- and f-Block Elements',
  'Coordination Compounds',
  'Purification and Characterisation of Organic Compounds',
  'Basic Principles of Organic Chemistry',
  'Hydrocarbons',
  'Haloalkanes and Haloarenes',
  'Alcohols, Phenols and Ethers',
  'Aldehydes, Ketones and Carboxylic Acids',
  'Organic Compounds Containing Nitrogen',
  'Biomolecules',
  'Principles Related to Practical Chemistry',
];

// Official New NTA JEE Main Mathematics Syllabus (14 Core Units + Split Trig Units)
export const MATHEMATICS_CHAPTERS: string[] = [
  'Sets, Relations and Functions',
  'Quadratic Equations',
  'Complex Numbers',
  'Matrices and Determinants',
  'Permutations and Combinations',
  'Binomial Theorem',
  'Sequences and Series',
  'Limits, Continuity and Differentiability',
  'Definite and Indefinite Integrals',
  'Differential Equations',
  'Straight Lines and Circles',
  'Parabola, Ellipse and Hyperbola',
  'Vectors and 3D Geometry',
  'Statistics',
  'Probability',
  'Trigonometric Ratios and Identities',
  'Trigonometric Equations',
];

export const HINDI_CHAPTERS: string[] = [
  'Aaroh: Kavya Khand (Atmaparichay & Patang)',
  'Aaroh: Gadya Khand (Bhaktin & Bazaar Darshan)',
  'Vitan: Silver Wedding & Jujh',
  'Abhivyakti aur Madhyam: Patrakarita',
];

export const ENGLISH_CHAPTERS: string[] = [
  'Flamingo: The Last Lesson & Lost Spring',
  'Flamingo: Deep Water & The Rattrap',
  'Flamingo Poetry: My Mother at Sixty-Six & Keeping Quiet',
  'Vistas: The Third Level & The Tiger King',
  'Advanced Writing Skills & Notices',
];

export const ALL_SUBJECTS: Subject[] = ['Physics', 'Chemistry', 'Mathematics', 'Hindi', 'English'];

export function getChaptersForSubject(subject: Subject): string[] {
  switch (subject) {
    case 'Physics':
      return PHYSICS_CHAPTERS;
    case 'Chemistry':
      return CHEMISTRY_CHAPTERS;
    case 'Mathematics':
      return MATHEMATICS_CHAPTERS;
    case 'Hindi':
      return HINDI_CHAPTERS;
    case 'English':
      return ENGLISH_CHAPTERS;
    default:
      return [];
  }
}

// Units & Dimensions (120), Kinematics (262: 115 1D + 103 2D + 44 Vector Algebra), Laws of Motion (165), Circular Motion (79), Work, Energy and Power (73), Center of Mass and Collision (142), Rotational Motion (286), Gravitation (218), Properties of Solids and Liquids (120 Thermal Properties), Thermodynamics (231), Kinetic Theory of Gases (167), Oscillations and Waves (178 Waves), Electrostatics (182 Capacitor), Current Electricity (406), Electromagnetic Induction & Alternating Currents (155 EMI + 204 AC), Electromagnetic Waves (186), Optics (203 Wave Optics), Sets (39), Quadratic Equations (128), Complex Numbers (161), Circles (117), Parabola (104), Ellipse (100), Trigonometric Ratios & Identities (63), & Trigonometric Equations (48) JEE Main PYQs
export const INITIAL_QUESTION_BANK: Question[] = [
  ...UNITS_DIMENSIONS_PYQS,
  ...MOTION_STRAIGHT_LINE_PYQS,
  ...MOTION_PLANE_PYQS,
  ...VECTOR_ALGEBRA_PYQS,
  ...LAWS_OF_MOTION_PYQS,
  ...CIRCULAR_MOTION_PYQS,
  ...WORK_POWER_ENERGY_PYQS,
  ...CENTER_OF_MASS_PYQS,
  ...ROTATIONAL_MOTION_PYQS,
  ...GRAVITATION_PYQS,
  ...THERMAL_PROPERTIES_PYQS,
  ...THERMODYNAMICS_PYQS,
  ...KINETIC_THEORY_PYQS,
  ...WAVES_PYQS,
  ...CAPACITOR_PYQS,
  ...CURRENT_ELECTRICITY_PYQS,
  ...ELECTROMAGNETIC_INDUCTION_PYQS,
  ...ALTERNATING_CURRENT_PYQS,
  ...ELECTROMAGNETIC_WAVES_PYQS,
  ...WAVE_OPTICS_PYQS,
  ...SETS_PYQS,
  ...QUADRATIC_EQUATIONS_PYQS,
  ...COMPLEX_NUMBERS_PYQS,
  ...CIRCLES_PYQS,
  ...PARABOLA_PYQS,
  ...ELLIPSE_PYQS,
  ...TRIGONOMETRIC_RATIOS_PYQS,
  ...TRIGONOMETRIC_EQUATIONS_PYQS,
];

// Curated Tests cleared per user request
export const DEFAULT_TESTS: TestDefinition[] = [];

