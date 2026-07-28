import { TestBed } from '@angular/core/testing';
import { TodoComponent } from './todo.component';

describe('TodoComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoComponent],
    }).compileComponents();
  });

  it('adds a todo and clears the input', () => {
    const fixture = TestBed.createComponent(TodoComponent);
    const component = fixture.componentInstance;

    component['newTodoText'] = 'Write docs';
    component.addTodo();

    const texts = component['filteredTodos']().map((t) => t.text);
    expect(texts).toContain('Write docs');
    expect(component['newTodoText']).toBe('');
  });

  it('computes remainingCount based on done state', () => {
    const fixture = TestBed.createComponent(TodoComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const before = component['remainingCount']();
    const firstTodo = component['filteredTodos']()[0];
    component.toggle(firstTodo);

    // firstTodo is a stale reference (toggle replaces it immutably), so
    // firstTodo.done still reflects the pre-toggle state here.
    expect(component['remainingCount']()).toBe(
      firstTodo.done ? before + 1 : before - 1
    );
  });

  it('filters to only active or done todos', () => {
    const fixture = TestBed.createComponent(TodoComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.setFilter('done');
    expect(component['filteredTodos']().every((t) => t.done)).toBe(true);

    component.setFilter('active');
    expect(component['filteredTodos']().every((t) => !t.done)).toBe(true);
  });
});
