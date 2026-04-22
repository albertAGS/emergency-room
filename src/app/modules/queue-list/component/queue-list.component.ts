import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormField } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient, TriageLevel } from '@shared/models/patient.interface';
import { PatientsStore } from '@shared/store/patient.store';
import { WaitingPipe } from '../pipe/waiting.pipe';

@Component({
  selector: 'app-queue-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    WaitingPipe,
    MatFormField,
    MatSelect,
    MatOption,
  ],
  templateUrl: './queue-list.component.html',
  styleUrls: ['./queue-list.component.scss'],
})
export class QueueListComponent {
  private readonly store = inject(PatientsStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly sortedQueue = this.store.sortedQueue;

  readonly queueLength = computed(() => this.sortedQueue().length);
  readonly displayedColumns = [
    'position',
    'name',
    'waiting',
    'triage',
    'actions',
  ];

  readonly triageLevel: Record<number, string> = {
    1: 'Immediate',
    2: 'Very Urgent',
    3: 'Urgent',
    4: 'Standard',
    5: 'Non-urgent',
  };

  readonly TRIAGE_CLASS_MAP: Record<number, string> = {
    1: 'triage-immediate',
    2: 'triage-very-urgent',
    3: 'triage-urgent',
    4: 'triage-standard',
    5: 'triage-non-urgent',
  };

  addPatient() {
    this.router.navigate(['./new'], { relativeTo: this.route });
  }

  onTriageChange(row: Patient, newLevel: TriageLevel) {
    this.store.updateTriage(row.id, newLevel);
  }

  open(el: Patient) {
    this.store.dischargePatient(el.id);
  }
  remove(el: Patient) {
    this.store.dischargePatient(el.id);
  }
}
