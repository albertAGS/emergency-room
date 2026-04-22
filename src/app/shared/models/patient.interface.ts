import { FormControl } from '@angular/forms';

export type TriageLevel = 1 | 2 | 3 | 4 | 5;
export interface IntakeForm {
  name: FormControl<string>;
  age: FormControl<number | null>;
  chiefComplaint: FormControl<string>;
  triageLevel: FormControl<TriageLevel>;
}

export interface Patient {
  id: string;
  name: string;
  age: number | null;
  chiefComplaint: string;
  triageLevel: TriageLevel;
  arrivalAt: number;
}
