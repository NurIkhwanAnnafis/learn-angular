import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../../core/tokens/app-config.token';
import { User } from './user.model';

/**
 * INTERMEDIATE demo: a thin service wrapping HttpClient.
 * Components never call HttpClient directly — they depend on this
 * service, which is easy to mock in tests.
 */
@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.config.apiBaseUrl}/users`);
  }
}
