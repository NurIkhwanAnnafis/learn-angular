import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Reusable "dumb"/presentational component. Demonstrates:
 *  - `input()` signal inputs (Angular 17.1+) instead of @Input()
 *  - content projection via <ng-content> with a named slot
 *  - OnPush change detection, the recommended default for components
 *    that only rely on their inputs (and signals) to render.
 */
@Component({
  selector: 'app-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  readonly title = input<string>('');
}
