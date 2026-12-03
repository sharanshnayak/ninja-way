export type LabSectionMode = 'physics' | 'chemistry' | 'question-lab' | 'custom-lab';

export type LabAvailabilityStatus =
  | 'LAB AVAILABLE'
  | 'CONCEPT VISUALIZATION'
  | 'NOT SUITABLE FOR LAB';

export type ChemistryExperimentMode =
  | 'reaction'
  | 'indicator'
  | 'titration'
  | 'electrochemistry'
  | 'equilibrium'
  | 'molecule_vsepr'
  | 'atomic_periodic'
  | 'kinetics';

export type PhysicsSyllabusGroup =
  | 'Mechanics'
  | 'Oscillations and Waves'
  | 'Fluids'
  | 'Thermal Physics'
  | 'Electricity and Magnetism'
  | 'Optics and Modern Physics'
  | 'Apparatus Practicals (P01–P19)';

export type PhysicsEngineModelId =
  | 'inclined_plane'
  | 'free_fall_vertical'
  | 'projectile_motion'
  | 'circular_banking'
  | 'newtons_laws_friction'
  | 'pulley_atwood_blocks'
  | 'wedge_block'
  | 'work_energy_spring'
  | 'collisions_com'
  | 'rotational_rolling'
  | 'gravitation_kepler'
  | 'pendulum_shm'
  | 'waves_standing'
  | 'doppler_sound'
  | 'fluid_pressure_buoyancy'
  | 'bernoulli_torricelli'
  | 'viscosity_capillary'
  | 'boat_fluid_drag'
  | 'calorimetry_expansion'
  | 'heat_transfer'
  | 'ktg_gas_laws'
  | 'pv_thermodynamics_carnot'
  | 'electrostatics_field'
  | 'capacitor_rc'
  | 'dc_circuits_bridges'
  | 'magnetism_force'
  | 'emi_ac_transformer'
  | 'refraction_prism_lens'
  | 'ydse_diffraction'
  | 'photoelectric_bohr_nuclear';

export interface SimulationParameterDef {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface PhysicsTopicDef {
  id: string;
  title: string;
  group: PhysicsSyllabusGroup;
  modelId: PhysicsEngineModelId;
  jeeLevel: 'JEE Main' | 'JEE Advanced' | 'Main & Adv';
  summary: string;
  parameters: SimulationParameterDef[];
  presetParams?: Record<string, number>;
  theorySteps: string[];
  whyItHappensSimple: string;
  whyItHappensAdvanced: string;
  challengeQuestion: {
    prompt: string;
    targetMetricLabel: string;
    unit: string;
    hint: string;
  };
}

export interface GraphPoint {
  x: number;
  y: number;
}

export interface GraphSeries {
  id: string;
  label: string;
  unit: string;
  color: string;
  points: GraphPoint[];
}

export interface GraphTabData {
  id: string;
  title: string;
  xLabel: string;
  yLabel: string;
  series: GraphSeries[];
}

export interface PhysicsCalculationStep {
  label: string;
  formula: string;
  substitution: string;
  result: string;
}

export interface PhysicsSimulationOutput {
  headlineMetric: { label: string; value: string; unit: string };
  secondaryMetrics: { label: string; value: string; unit: string }[];
  steps: PhysicsCalculationStep[];
  graphs: GraphTabData[];
  stateAtTime: (t: number) => Record<string, number | string | boolean>;
  durationSeconds: number;
}

export interface CustomExperimentVariable {
  name: string;
  symbol: string;
  unit: string;
  min: number;
  max: number;
  defaultValue: number;
}

export interface CustomLabExperiment {
  id: string;
  name: string;
  discipline: 'Physics' | 'Chemistry';
  description: string;
  variables: CustomExperimentVariable[];
  initialConditions: string;
  formulaExpression: string;
  outputLabel: string;
  outputUnit: string;
  equipment: string[];
  animationBehavior: 'linear-motion' | 'oscillation' | 'projectile' | 'circuit-flow' | 'reaction-vessel';
  assumptions?: string[];
  createdAt: string;
}

export interface ChemistryQuestionParams {
  reagentAId?: string;
  reagentBId?: string;
  volA?: number;
  molA?: number;
  volB?: number;
  molB?: number;
  tempC?: number;
  withIndicator?: boolean;
  indicatorType?: 'phenolphthalein' | 'methyl_orange' | 'litmus';
  moleculeId?: string;
  elementSymbol?: string;
  anodeSpecies?: string;
  cathodeSpecies?: string;
  concAnode?: number;
  concCathode?: number;
  eqSystemId?: 'haber' | 'no2_n2o4' | 'pcl5' | 'fe_scn';
  eqStress?: 'none' | 'temp_up' | 'temp_down' | 'pressure_up' | 'add_reactant';
}

export interface ParsedQuestionLabRecord {
  id: string;
  sourceQuestionId?: string | number;
  questionText: string;
  subject: 'Physics' | 'Chemistry';
  chapter: string;
  topic?: string;
  concept: string;
  labStatus: LabAvailabilityStatus;
  eligibilityReason?: string;
  confidence?: 'high' | 'medium' | 'low';
  extractedValues: { label: string; symbol: string; value: string; unit: string }[];
  unknownQuantities?: string[];
  formulas?: string[];
  scientificLaws?: string[];
  chemicalSubstances?: string[];
  reactionConditions?: string[];
  diagramContext?: string;
  missingOrAmbiguous?: string[];
  simulationTemplateId?: string;
  physicsTopicId?: string;
  physicsParams?: Record<string, number>;
  chemistryReactionId?: string;
  chemistryMode?: ChemistryExperimentMode;
  chemistryParams?: ChemistryQuestionParams;
  balancedEquation?: string;
  stepByStepMath: string[];
  whyItHappens: string;
  finalResultSummary: string;
  errorStage?: 'parsing' | 'diagram' | 'simulation' | 'calculation';
  createdAt: string;
  isFavorite?: boolean;
  wasModified?: boolean;
}
