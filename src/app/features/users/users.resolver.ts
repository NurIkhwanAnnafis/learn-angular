import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';
import { UsersService } from './users.service';
import { User } from './user.model';

/**
 * Functional resolver (Angular 14.2+, no more class-based Resolve<T>).
 * Fetches data BEFORE the route activates, so the component never
 * has to render a "loading" state for the initial load.
 */
export const usersResolver: ResolveFn<User[]> = () => {
  const usersService = inject(UsersService);
  return usersService.getUsers().pipe(catchError(() => of([])));
};
