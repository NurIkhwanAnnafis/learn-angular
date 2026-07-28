import { Injectable, computed, signal } from '@angular/core';

/**
 * Signals-as-state pattern: a service holding a private writable signal
 * and exposing a readonly derived view. This is the modern replacement
 * for "service with a BehaviorSubject" for simple synchronous state.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isLoggedIn = signal(false);
  private readonly _username = signal<string | null>(null);

  readonly isLoggedIn = this._isLoggedIn.asReadonly();
  readonly username = this._username.asReadonly();

  readonly greeting = computed(() =>
    this._isLoggedIn() ? `Signed in as ${this._username()}` : 'Not signed in'
  );

  login(username: string): void {
    this._username.set(username);
    this._isLoggedIn.set(true);
  }

  logout(): void {
    this._username.set(null);
    this._isLoggedIn.set(false);
  }
}
