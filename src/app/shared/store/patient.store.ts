import { computed, effect, Injectable, signal, Signal } from '@angular/core';
import { Patient, TriageLevel } from '@shared/models/patient.interface';

@Injectable({ providedIn: 'root' })
export class PatientsStore {
  private readonly STORAGE_KEY = 'patients-store-v1';

  private readonly $patients = signal<Patient[]>(this.loadFromStorage());
  private readonly $isLoading = signal(false);
  private readonly $selectedPatient = signal<Patient | undefined>(undefined);

  private readonly $currentPage = signal<number>(1);
  private readonly $sort = signal<string>('');

  readonly patients = this.$patients.asReadonly();
  readonly isLoading = this.$isLoading.asReadonly();
  readonly selectedPatient = this.$selectedPatient.asReadonly();

  readonly currentPage = this.$currentPage.asReadonly();
  readonly sort = this.$sort.asReadonly();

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

  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.$patients()));
    });
  }

  get sortedQueueSignal(): Signal<Patient[]> {
    return this.sortedQueue;
  }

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
    this.saveToStorage([]);
  }

  private loadFromStorage(): Patient[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  private saveToStorage(patients: Patient[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(patients));
  }
}

function cryptoRandomId() {
  try {
    return crypto.getRandomValues(new Uint32Array(2)).join('-');
  } catch {
    return Math.random().toString(36).slice(2, 9);
  }
}
