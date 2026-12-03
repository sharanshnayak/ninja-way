export interface AtomNode3D {
  id: string;
  element: string;
  color: string;
  radius: number;
  position: [number, number, number];
}

export interface Bond3D {
  from: number;
  to: number;
  order: 1 | 2 | 3;
}

export interface LonePair3D {
  atomIndex: number;
  direction: [number, number, number];
}

export interface Molecule3DDef {
  id: string;
  formula: string;
  name: string;
  hybridization: string;
  stericNumber: number;
  bondingPairs: number;
  lonePairsCount: number;
  electronGeometry: string;
  molecularShape: string;
  bondAngles: string;
  polarity: 'Polar' | 'Non-Polar';
  dipoleMoment: string;
  lewisSummary: string;
  jeeNotes: string;
  atoms: AtomNode3D[];
  bonds: Bond3D[];
  lonePairs: LonePair3D[];
  dipoleVector?: [number, number, number];
}

const CPK_COLORS: Record<string, { color: string; radius: number }> = {
  H: { color: '#F8FAFC', radius: 0.28 },
  C: { color: '#475569', radius: 0.44 },
  N: { color: '#3B82F6', radius: 0.42 },
  O: { color: '#EF4444', radius: 0.41 },
  F: { color: '#22C55E', radius: 0.36 },
  Cl: { color: '#16A34A', radius: 0.48 },
  Br: { color: '#B45309', radius: 0.52 },
  I: { color: '#9333EA', radius: 0.56 },
  B: { color: '#F472B6', radius: 0.44 },
  Be: { color: '#14B8A6', radius: 0.43 },
  P: { color: '#F97316', radius: 0.5 },
  S: { color: '#EAB308', radius: 0.5 },
  Xe: { color: '#06B6D4', radius: 0.56 },
};

function atom(id: string, element: string, position: [number, number, number]): AtomNode3D {
  const cpk = CPK_COLORS[element] || { color: '#94A3B8', radius: 0.42 };
  return { id, element, color: cpk.color, radius: cpk.radius, position };
}

export const MOLECULES_3D: Molecule3DDef[] = [
  {
    id: 'h2o',
    formula: 'H₂O',
    name: 'Water',
    hybridization: 'sp³',
    stericNumber: 4,
    bondingPairs: 2,
    lonePairsCount: 2,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Bent / V-Shaped',
    bondAngles: '104.5°',
    polarity: 'Polar',
    dipoleMoment: '1.85 D (net toward O)',
    lewisSummary: 'H—O—H with 2 lone pairs on Oxygen',
    jeeNotes: 'Lone pair–lone pair repulsion compresses H–O–H angle from 109.5° down to 104.5°.',
    atoms: [
      atom('O1', 'O', [0, 0.2, 0]),
      atom('H1', 'H', [-1.05, -0.62, 0]),
      atom('H2', 'H', [1.05, -0.62, 0]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
    ],
    lonePairs: [
      { atomIndex: 0, direction: [0, 0.85, 0.72] },
      { atomIndex: 0, direction: [0, 0.85, -0.72] },
    ],
    dipoleVector: [0, 1.3, 0],
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    name: 'Ammonia',
    hybridization: 'sp³',
    stericNumber: 4,
    bondingPairs: 3,
    lonePairsCount: 1,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Trigonal Pyramidal',
    bondAngles: '107.0°',
    polarity: 'Polar',
    dipoleMoment: '1.47 D (orbital dipole reinforces N–H)',
    lewisSummary: 'Central N bonded to 3 H atoms + 1 lone pair',
    jeeNotes: 'Compare with NF₃ (0.24 D): in NH₃ N–H bond dipoles point toward N, reinforcing the lone pair dipole.',
    atoms: [
      atom('N1', 'N', [0, 0.3, 0]),
      atom('H1', 'H', [1.12, -0.35, 0]),
      atom('H2', 'H', [-0.56, -0.35, 0.97]),
      atom('H3', 'H', [-0.56, -0.35, -0.97]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
    ],
    lonePairs: [{ atomIndex: 0, direction: [0, 1, 0] }],
    dipoleVector: [0, 1.4, 0],
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    name: 'Methane',
    hybridization: 'sp³',
    stericNumber: 4,
    bondingPairs: 4,
    lonePairsCount: 0,
    electronGeometry: 'Tetrahedral',
    molecularShape: 'Tetrahedral',
    bondAngles: '109.5°',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D (symmetric cancellation)',
    lewisSummary: 'Central C singly bonded to 4 H atoms (8 valence e⁻)',
    jeeNotes: 'Ideal tetrahedral angle cos⁻¹(-1/3) = 109°28′ with zero dipole moment due to Td symmetry.',
    atoms: [
      atom('C1', 'C', [0, 0, 0]),
      atom('H1', 'H', [0, 1.25, 0]),
      atom('H2', 'H', [1.18, -0.42, 0]),
      atom('H3', 'H', [-0.59, -0.42, 1.02]),
      atom('H4', 'H', [-0.59, -0.42, -1.02]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
    ],
    lonePairs: [],
  },
  {
    id: 'co2',
    formula: 'CO₂',
    name: 'Carbon Dioxide',
    hybridization: 'sp',
    stericNumber: 2,
    bondingPairs: 2,
    lonePairsCount: 0,
    electronGeometry: 'Linear',
    molecularShape: 'Linear',
    bondAngles: '180°',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D (opposing C=O dipoles cancel)',
    lewisSummary: 'O=C=O with 2 lone pairs on each Oxygen',
    jeeNotes: 'Each C=O bond has 1 σ + 1 π bond (2pπ–2pπ); equal opposing bond dipoles yield μ = 0.',
    atoms: [
      atom('C1', 'C', [0, 0, 0]),
      atom('O1', 'O', [-1.45, 0, 0]),
      atom('O2', 'O', [1.45, 0, 0]),
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 2 },
    ],
    lonePairs: [
      { atomIndex: 1, direction: [-0.7, 0.7, 0] },
      { atomIndex: 1, direction: [-0.7, -0.7, 0] },
      { atomIndex: 2, direction: [0.7, 0.7, 0] },
      { atomIndex: 2, direction: [0.7, -0.7, 0] },
    ],
  },
  {
    id: 'bf3',
    formula: 'BF₃',
    name: 'Boron Trifluoride',
    hybridization: 'sp²',
    stericNumber: 3,
    bondingPairs: 3,
    lonePairsCount: 0,
    electronGeometry: 'Trigonal Planar',
    molecularShape: 'Trigonal Planar',
    bondAngles: '120°',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D',
    lewisSummary: 'Incomplete octet around B (6 e⁻) + pπ–pπ back-bonding from F',
    jeeNotes: 'Strongest Lewis acid check in JEE: BF₃ has significant B←F pπ–pπ back-bonding giving partial double bond character.',
    atoms: [
      atom('B1', 'B', [0, 0, 0]),
      atom('F1', 'F', [1.4, 0, 0]),
      atom('F2', 'F', [-0.7, 1.21, 0]),
      atom('F3', 'F', [-0.7, -1.21, 0]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
    ],
    lonePairs: [],
  },
  {
    id: 'pcl5',
    formula: 'PCl₅',
    name: 'Phosphorus Pentachloride',
    hybridization: 'sp³d',
    stericNumber: 5,
    bondingPairs: 5,
    lonePairsCount: 0,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularShape: 'Trigonal Bipyramidal',
    bondAngles: '90° (axial–eq), 120° (eq–eq)',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D (gas phase)',
    lewisSummary: 'Expanded octet (10 e⁻) on P; 3 equatorial + 2 axial bonds',
    jeeNotes: 'Axial P–Cl bonds (219 pm) are longer and weaker than equatorial P–Cl bonds (204 pm) due to greater 90° bp–bp repulsions.',
    atoms: [
      atom('P1', 'P', [0, 0, 0]),
      atom('Cl_ax1', 'Cl', [0, 1.58, 0]),
      atom('Cl_ax2', 'Cl', [0, -1.58, 0]),
      atom('Cl_eq1', 'Cl', [1.38, 0, 0]),
      atom('Cl_eq2', 'Cl', [-0.69, 0, 1.2]),
      atom('Cl_eq3', 'Cl', [-0.69, 0, -1.2]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
      { from: 0, to: 5, order: 1 },
    ],
    lonePairs: [],
  },
  {
    id: 'sf6',
    formula: 'SF₆',
    name: 'Sulfur Hexafluoride',
    hybridization: 'sp³d²',
    stericNumber: 6,
    bondingPairs: 6,
    lonePairsCount: 0,
    electronGeometry: 'Octahedral',
    molecularShape: 'Octahedral',
    bondAngles: '90° and 180°',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D',
    lewisSummary: 'Central S bonded symmetrically to 6 F atoms (12 valence e⁻)',
    jeeNotes: 'Kinetically inert toward hydrolysis (unlike SF₄) due to steric crowding of 6 F atoms blocking H₂O attack.',
    atoms: [
      atom('S1', 'S', [0, 0, 0]),
      atom('F1', 'F', [1.45, 0, 0]),
      atom('F2', 'F', [-1.45, 0, 0]),
      atom('F3', 'F', [0, 1.45, 0]),
      atom('F4', 'F', [0, -1.45, 0]),
      atom('F5', 'F', [0, 0, 1.45]),
      atom('F6', 'F', [0, 0, -1.45]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
      { from: 0, to: 5, order: 1 },
      { from: 0, to: 6, order: 1 },
    ],
    lonePairs: [],
  },
  {
    id: 'xef4',
    formula: 'XeF₄',
    name: 'Xenon Tetrafluoride',
    hybridization: 'sp³d²',
    stericNumber: 6,
    bondingPairs: 4,
    lonePairsCount: 2,
    electronGeometry: 'Octahedral',
    molecularShape: 'Square Planar',
    bondAngles: '90°',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D (trans lone pairs & symmetric F)',
    lewisSummary: 'Central Xe with 4 F atoms in plane and 2 trans lone pairs',
    jeeNotes: 'Classic JEE noble-gas geometry: 2 lone pairs occupy trans positions at 180° to minimize lp–lp repulsion.',
    atoms: [
      atom('Xe1', 'Xe', [0, 0, 0]),
      atom('F1', 'F', [1.15, 0, 1.15]),
      atom('F2', 'F', [-1.15, 0, 1.15]),
      atom('F3', 'F', [-1.15, 0, -1.15]),
      atom('F4', 'F', [1.15, 0, -1.15]),
    ],
    bonds: [
      { from: 0, to: 1, order: 1 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 0, to: 4, order: 1 },
    ],
    lonePairs: [
      { atomIndex: 0, direction: [0, 1, 0] },
      { atomIndex: 0, direction: [0, -1, 0] },
    ],
  },
  {
    id: 'so2',
    formula: 'SO₂',
    name: 'Sulfur Dioxide',
    hybridization: 'sp²',
    stericNumber: 3,
    bondingPairs: 2,
    lonePairsCount: 1,
    electronGeometry: 'Trigonal Planar',
    molecularShape: 'Bent / Angular',
    bondAngles: '119°',
    polarity: 'Polar',
    dipoleMoment: '1.63 D',
    lewisSummary: 'Resonance hybrid with 1 pπ–pπ and 1 pπ–dπ bond + 1 lone pair',
    jeeNotes: 'Both S–O bonds are equivalent (143 pm) by resonance; includes one pπ–pπ and one pπ–dπ bond.',
    atoms: [
      atom('S1', 'S', [0, 0.25, 0]),
      atom('O1', 'O', [-1.22, -0.5, 0]),
      atom('O2', 'O', [1.22, -0.5, 0]),
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 2 },
    ],
    lonePairs: [{ atomIndex: 0, direction: [0, 1, 0] }],
    dipoleVector: [0, 1.2, 0],
  },
  {
    id: 'c2h4',
    formula: 'C₂H₄',
    name: 'Ethene',
    hybridization: 'sp² (each C)',
    stericNumber: 3,
    bondingPairs: 3,
    lonePairsCount: 0,
    electronGeometry: 'Trigonal Planar',
    molecularShape: 'Planar (all 6 atoms coplanar)',
    bondAngles: '121.3° (H-C=C), 117.4° (H-C-H)',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D',
    lewisSummary: 'H₂C=CH₂ (5 σ bonds + 1 π bond)',
    jeeNotes: 'Restricted rotation around C=C double bond produces geometrical (cis–trans) isomerism in substituted alkenes.',
    atoms: [
      atom('C1', 'C', [-0.68, 0, 0]),
      atom('C2', 'C', [0.68, 0, 0]),
      atom('H1', 'H', [-1.28, 0.96, 0]),
      atom('H2', 'H', [-1.28, -0.96, 0]),
      atom('H3', 'H', [1.28, 0.96, 0]),
      atom('H4', 'H', [1.28, -0.96, 0]),
    ],
    bonds: [
      { from: 0, to: 1, order: 2 },
      { from: 0, to: 2, order: 1 },
      { from: 0, to: 3, order: 1 },
      { from: 1, to: 4, order: 1 },
      { from: 1, to: 5, order: 1 },
    ],
    lonePairs: [],
  },
  {
    id: 'c2h2',
    formula: 'C₂H₂',
    name: 'Ethyne (Acetylene)',
    hybridization: 'sp (each C)',
    stericNumber: 2,
    bondingPairs: 2,
    lonePairsCount: 0,
    electronGeometry: 'Linear',
    molecularShape: 'Linear',
    bondAngles: '180°',
    polarity: 'Non-Polar',
    dipoleMoment: '0 D',
    lewisSummary: 'H—C≡C—H (3 σ bonds + 2 orthogonal π bonds)',
    jeeNotes: '50% s-character makes sp carbon electronegative (~3.25), making terminal alkyne C–H acidic enough to react with Na / ammoniacal AgNO₃.',
    atoms: [
      atom('C1', 'C', [-0.6, 0, 0]),
      atom('C2', 'C', [0.6, 0, 0]),
      atom('H1', 'H', [-1.62, 0, 0]),
      atom('H2', 'H', [1.62, 0, 0]),
    ],
    bonds: [
      { from: 0, to: 1, order: 3 },
      { from: 0, to: 2, order: 1 },
      { from: 1, to: 3, order: 1 },
    ],
    lonePairs: [],
  },
];
