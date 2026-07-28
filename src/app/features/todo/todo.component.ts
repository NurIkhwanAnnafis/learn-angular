import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../../shared/directives/highlight.directive';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

/**
 * BASIC → INTERMEDIATE demo:
 *  - local component state modeled with signal()
 *  - derived state with computed() (auto-recomputes, memoized)
 *  - two-way binding with [(ngModel)] (needs FormsModule)
 *  - a custom pipe (truncate) and a custom directive (appHighlight)
 */
@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, TruncatePipe, HighlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.scss',
})
export class TodoComponent {
  protected newTodoText = '';
  protected filter = signal<'all' | 'active' | 'done'>('all');

  private readonly todos = signal<Todo[]>([
    { id: 1, text: 'Learn signals and computed()', done: true },
    { id: 2, text: 'Build a reactive form with validators', done: false },
    { id: 3, text: 'Understand the signal-based store pattern', done: false },
  ]);

  protected readonly filteredTodos = computed(() => {
    const f = this.filter();
    const list = this.todos();
    if (f === 'active') return list.filter((t) => !t.done);
    if (f === 'done') return list.filter((t) => t.done);
    return list;
  });

  protected readonly remainingCount = computed(
    () => this.todos().filter((t) => !t.done).length
  );

  addTodo(): void {
    const text = this.newTodoText.trim();
    if (!text) return;

    this.todos.update((list) => [
      ...list,
      { id: Date.now(), text, done: false },
    ]);
    this.newTodoText = '';
  }

  toggle(todo: Todo): void {
    this.todos.update((list) =>
      list.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t))
    );
  }

  remove(todo: Todo): void {
    this.todos.update((list) => list.filter((t) => t.id !== todo.id));
  }

  setFilter(f: 'all' | 'active' | 'done'): void {
    this.filter.set(f);
  }
}
