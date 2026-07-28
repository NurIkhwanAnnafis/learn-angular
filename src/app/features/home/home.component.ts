import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface Topic {
  name: string;
  level: 'basic' | 'intermediate' | 'advanced' | 'expert';
  done: boolean;
}

/**
 * BASIC level demo:
 *  - string interpolation {{ }}
 *  - property binding [prop]
 *  - event binding (event)
 *  - class/style bindings
 *  - the new built-in control flow: @if / @for (Angular 17+),
 *    which replaces *ngIf / *ngFor and needs no CommonModule import.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly pageTitle = signal('Welcome to Learn Angular');
  protected readonly isHighlighted = signal(false);

  protected readonly topics = signal<Topic[]>([
    { name: 'Interpolation & bindings', level: 'basic', done: true },
    { name: 'Signals & two-way binding', level: 'basic', done: false },
    { name: 'HTTP + resolvers', level: 'intermediate', done: false },
    { name: 'Reactive forms', level: 'intermediate', done: false },
    { name: 'Signal store pattern', level: 'advanced', done: false },
    { name: 'RxJS operators (switchMap, debounceTime)', level: 'advanced', done: false },
    { name: '@defer + lazy routes', level: 'advanced', done: false },
    { name: 'Functional guards/interceptors, DI tokens', level: 'expert', done: false },
  ]);

  toggleHighlight(): void {
    this.isHighlighted.update((v) => !v);
  }

  toggleDone(topic: Topic): void {
    this.topics.update((list) =>
      list.map((t) => (t === topic ? { ...t, done: !t.done } : t))
    );
  }
}
