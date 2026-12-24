export type Discipline = 'chemistry' | 'astronomy';

export interface IchoControl {
  control_id: string;
  type: string;
  target: string;
  range?: string;
  options?: string[];
  linked_outputs: string[];
}

export interface IchoConcept {
  id: string;
  modality: string;
  title: string;
  statement: string;
  key_invariants: string[];
  degenerate_boundary_limits: string[];
  draggable_visual_controls: IchoControl[];
  icho_problem_use_cases: string[];
  common_pitfalls: string[];
}

export interface IchoSection {
  id: string;
  title: string;
  olympiad_focus: string;
  concepts: IchoConcept[];
}

export interface IchoDataset {
  schema_version: string;
  target_level: string;
  canvas_spec: {
    id: string;
    layout: string;
    shared_state_bindings: string[];
    cross_spectra_reconciliation_panel: {
      enabled: boolean;
      checks: string[];
    };
  };
  sections: IchoSection[];
}

export interface IaoConcept {
  id: string;
  name: string;
  statement: string;
  key_invariants: string[];
  degenerate_boundary_limits: string[];
  draggable_visual_controls: string[];
  iao_problem_use_cases: string[];
  common_pitfalls: string[];
}

export interface IaoSection {
  id: string;
  title: string;
  scope_note: string;
  concepts: IaoConcept[];
}

export interface IaoFixture {
  id: string;
  description: string;
}

export interface IaoDataset {
  schema_version: string;
  target_level: string;
  canvas_spec: {
    name: string;
    shared_axes: {
      primary: string;
      secondary: string;
      energy_overlay: string;
    };
    global_state_schema: Record<string, unknown>;
    layers: string[];
  };
  sections: IaoSection[];
  validation_fixtures: IaoFixture[];
}

export interface VariableDefinition {
  symbol: string;
  meaning: string;
}

export interface PhysicsDerivationStep {
  title: string;
  equation?: string;
  explanation: string;
}

export interface OlympiadProblem {
  id: string;
  difficulty: 'Warm-up' | 'Standard' | 'Gold Medal';
  prompt: string;
  hint: string;
  solutionSteps: string[];
  answer: string;
}

export interface ConceptGuide {
  displayEquation: string;
  equationCaption: string;
  variables: VariableDefinition[];
  plainSummary: string;
  deepWalkthrough: {
    heading: string;
    body: string;
  }[];
  takeaway: string;
  physicsDerivation?: PhysicsDerivationStep[];
  olympiadProblems?: OlympiadProblem[];
}

export interface UnifiedConcept {
  id: string;
  discipline: Discipline;
  index: number;
  totalInDiscipline: number;
  sectionId: string;
  sectionTitle: string;
  sectionFocus: string;
  modality: string;
  title: string;
  statement: string;
  keyInvariants: string[];
  boundaryLimits: string[];
  useCases: string[];
  commonPitfalls: string[];
  controlsHint: string[];
  isBridge?: boolean;
}

export interface SpectraLibrary {
  chemistry: {
    raw: IchoDataset;
    sections: IchoSection[];
    concepts: UnifiedConcept[];
  };
  astronomy: {
    raw: IaoDataset;
    sections: IaoSection[];
    concepts: UnifiedConcept[];
  };
}

export type ActiveRoute =
  | { view: 'hero' }
  | { view: 'guide' }
  | { view: 'elements' }
  | { view: 'concept'; discipline: Discipline; conceptId: string };
