export type StepKind = 'must_do' | 'bonus';

export interface RoutineStepDraft {
  stepId: string;
  title: string;
  iconKey: string;
  kind: StepKind;
  plannedMinutes: number;
  minMinutes: number;
  sortOrder: number;
}

export interface RoutineDraft {
  routineId: string;
  familyId: string;
  childId: string;
  name: string;
  targetTimeLocal: string;
  steps: RoutineStepDraft[];
}
