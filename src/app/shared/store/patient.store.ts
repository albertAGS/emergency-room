import { computed, Injectable, signal, Signal } from '@angular/core';
import { Patient, TriageLevel } from '@shared/models/patient.interface';

@Injectable({ providedIn: 'root' })
export class PatientsStore {
  // core state signals
  private readonly $patients = signal<Patient[]>([]);
  private readonly $isLoading = signal(false);
  private readonly $selectedPatient = signal<Patient | undefined>(undefined);

  // usage for the table
  private readonly $currentPage = signal<number>(1);
  private readonly $sort = signal<string>('');

  // readonly exports
  readonly patients = this.$patients.asReadonly();
  readonly isLoading = this.$isLoading.asReadonly();
  readonly selectedPatient = this.$selectedPatient.asReadonly();

  readonly currentPage = this.$currentPage.asReadonly();
  readonly sort = this.$sort.asReadonly();

  // computed sorted queue
  readonly sortedQueue = computed<Patient[]>(() => {
    const list = [...this.$patients()];
    list.sort((a, b) => {
      if (a.triageLevel !== b.triageLevel) {
        return a.triageLevel - b.triageLevel;
      }
      return a.arrivalAt - b.arrivalAt;
    });
    return list;
  });

  get sortedQueueSignal(): Signal<Patient[]> {
    return this.sortedQueue;
  }

  // CRUD operations
  addPatient(patient: Omit<Patient, 'arrivalAt' | 'id'> & { id?: string }) {
    const newPatient: Patient = {
      id: patient.id ?? cryptoRandomId(),
      arrivalAt: Date.now(),
      name: patient.name,
      age: patient.age,
      chiefComplaint: patient.chiefComplaint,
      triageLevel: patient.triageLevel,
    };
    this.$patients.update((prev) => [...prev, newPatient]);
  }

  updateTriage(patientId: string, newLevel: TriageLevel) {
    this.$patients.update((prev) =>
      prev.map((p) =>
        p.id === patientId ? { ...p, triageLevel: newLevel } : p,
      ),
    );
  }

  admitPatient(patientId: string) {
    this.removePatient(patientId);
  }

  dischargePatient(patientId: string) {
    this.removePatient(patientId);
  }

  private removePatient(patientId: string) {
    this.$patients.update((prev) => prev.filter((p) => p.id !== patientId));
    if (this.$selectedPatient()?.id === patientId) {
      this.$selectedPatient.set(undefined);
    }
  }

  setIsLoading(v: boolean) {
    this.$isLoading.set(v);
  }

  // table usage
  setCurrentPage(page: number) {
    this.$currentPage.set(page);
  }
  setSort(sort: string) {
    this.$sort.set(sort);
  }

  reset() {
    this.$patients.set([]);
    this.$selectedPatient.set(undefined);
    this.$currentPage.set(1);
    this.$isLoading.set(false);
  }
}

function cryptoRandomId() {
  try {
    return crypto.getRandomValues(new Uint32Array(2)).join('-');
  } catch {
    return Math.random().toString(36).slice(2, 9);
  }
}
