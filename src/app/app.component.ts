import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly navLinks: Array<{ path: string; label: string }> = [
    { path: '/home', label: 'Home (basics)' },
    { path: '/todo', label: 'Todo (signals)' },
    { path: '/users', label: 'Users (HTTP + resolver)' },
    { path: '/profile-form', label: 'Reactive form' },
    { path: '/counter-store', label: 'Signal store' },
    { path: '/search', label: 'Search (RxJS)' },
    { path: '/defer-demo', label: '@defer' },
    { path: '/auth/protected', label: 'Guarded page' },
  ];
}
