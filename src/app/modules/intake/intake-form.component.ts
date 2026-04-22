import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { IntakeForm } from '@shared/models/patient.interface';
import { PatientsStore } from '@shared/store/patient.store';

@Component({
  selector: 'app-intake-form',
  templateUrl: './intake-form.component.html',
  styleUrls: ['./intake-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    MatCard,
    MatCardContent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntakeFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly patientStore = inject(PatientsStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly triageOptions = [
    { value: 1, label: 'Level 1 — Immediate' },
    { value: 2, label: 'Level 2 — Very Urgent' },
    { value: 3, label: 'Level 3 — Urgent' },
    { value: 4, label: 'Level 4 — Standard' },
    { value: 5, label: 'Level 5 — Non-Urgent' },
  ];

  isLoading = computed(() => this.patientStore.isLoading());

  readonly form = this.fb.group<IntakeForm>({
    name: this.fb.control('', {
      validators: [Validators.required, Validators.minLength(2)],
      nonNullable: true,
    }),
    age: this.fb.control<number | null>(null, {
      validators: [Validators.required, Validators.min(0), Validators.max(120)],
    }),
    chiefComplaint: this.fb.control('', {
      validators: [Validators.required, Validators.minLength(5)],
      nonNullable: true,
    }),
    triageLevel: this.fb.control(3, {
      validators: [Validators.required],
      nonNullable: true,
    }),
  });

  goBack() {
    this.router.navigate(['../'], { relativeTo: this.route });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.patientStore.addPatient(value);
    this.resetForm();
  }

  private resetForm() {
    this.form.reset({ triageLevel: 3 });
    this.form.markAsPristine();
    this.form.markAsUntouched();
    this.form.updateValueAndValidity();
    this.form.setErrors(null);
    Object.values(this.form.controls).forEach((c) => c.setErrors(null));
  }

  get name() {
    return this.form.controls.name;
  }
  get age() {
    return this.form.controls.age;
  }
  get chiefComplaint() {
    return this.form.controls.chiefComplaint;
  }
  get triageLevel() {
    return this.form.controls.triageLevel;
  }
}
