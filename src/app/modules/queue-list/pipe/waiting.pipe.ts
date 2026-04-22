import {
  ChangeDetectorRef,
  NgZone,
  OnDestroy,
  Pipe,
  PipeTransform,
  inject,
} from '@angular/core';

@Pipe({ name: 'waiting', pure: false })
export class WaitingPipe implements PipeTransform, OnDestroy {
  private cd = inject(ChangeDetectorRef);
  private ngZone = inject(NgZone);
  private timer = 0;

  transform(value: number | string | Date | null | undefined): Date | null {
    if (!value) return null;
    const arrival =
      typeof value === 'number' ? new Date(value) : new Date(value);
    const diffMs = Math.max(0, Date.now() - arrival.getTime());

    if (this.timer === 0) {
      this.ngZone.runOutsideAngular(() => {
        this.timer = setInterval(() => {
          this.ngZone.run(() => this.cd.markForCheck());
        }, 1000);
      });
    }

    return new Date(diffMs);
  }

  ngOnDestroy(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = 0;
    }
  }
}
