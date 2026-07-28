import { Injectable, computed, effect, signal } from '@angular/core';

const STORAGE_KEY = 'learn-angular.counter';

/**
 * ADVANCED pattern: a hand-rolled "signal store".
 * This is the same shape NgRx SignalStore / component-store libraries
 * formalize: private writable signals, public readonly views, and
 * methods that are the *only* way to mutate state.
 *
 *  - signal()   → source of truth
 *  - computed() → derived, memoized values
 *  - effect()   → side effects that react to signal changes
 *                 (here: persisting to localStorage)
 */
@Injectable({ providedIn: 'root' })
export class CounterStoreService {
  private readonly _count = signal(this.readInitialValue());

  readonly count = this._count.asReadonly();
  readonly isPositive = computed(() => this._count() > 0);
  readonly doubled = computed(() => this._count() * 2);

  constructor() {
    effect(() => {
      localStorage.setItem(STORAGE_KEY, String(this._count()));
    });
  }

  increment(step = 1): void {
    this._count.update((c) => c + step);
  }

  decrement(step = 1): void {
    this._count.update((c) => c - step);
  }

  reset(): void {
    this._count.set(0);
  }

  private readInitialValue(): number {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    return stored ? Number(stored) : 0;
  }
}
