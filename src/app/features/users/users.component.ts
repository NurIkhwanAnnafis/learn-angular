import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { CardComponent } from '../../shared/components/card/card.component';
import { User } from './user.model';
import { UsersService } from './users.service';

/**
 * INTERMEDIATE demo: data pre-loaded by usersResolver (see app.routes.ts)
 * arrives via route.snapshot/data — no loading spinner needed on entry.
 * The "Refresh" button then shows the manual loading/error pattern you'd
 * use for anything not covered by a resolver (e.g. user-triggered refetch).
 */
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly usersService = inject(UsersService);

  protected readonly users = signal<User[]>(this.route.snapshot.data['users'] ?? []);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  refresh(): void {
    this.loading.set(true);
    this.error.set(null);

    this.usersService
      .getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (users) => this.users.set(users),
        error: () => this.error.set('Failed to load users. Try again.'),
      });
  }
}
