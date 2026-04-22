import { FormControl } from '@angular/forms';

export interface IntakeValue {
  name: string;
  age: number | null;
  chiefComplaint: string;
  triageLevel: 1 | 2 | 3 | 4 | 5;
}

export interface IntakeForm {
  name: FormControl<string>;
  age: FormControl<number | null>;
  chiefComplaint: FormControl<string>;
  triageLevel: FormControl<1 | 2 | 3 | 4 | 5>;
}
