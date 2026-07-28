import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  map,
  switchMap,
  startWith,
} from 'rxjs';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.model';

/**
 * EXPERT-leaning demo: a classic "type-ahead search" RxJS pipeline,
 * bridged into a signal with toSignal() so the template stays
 * signal-only (no `| async` pipe needed).
 *
 *  valueChanges → debounceTime (wait for typing to pause)
 *              → distinctUntilChanged (skip no-op re-emits)
 *              → switchMap (cancel the previous in-flight request)
 */
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
})
export class SearchComponent {
  private readonly usersService = inject(UsersService);

  protected readonly query = new FormControl('', { nonNullable: true });

  protected readonly results = toSignal(
    this.query.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term) => this.filterUsers(term))
    ),
    { initialValue: [] as User[] }
  );

  private filterUsers(term: string) {
    const needle = term.trim().toLowerCase();
    // simulate server-side filtering, done client-side for the demo
    return this.usersService.getUsers().pipe(
      map((users) =>
        needle ? users.filter((u) => u.name.toLowerCase().includes(needle)) : users
      )
    );
  }
}
