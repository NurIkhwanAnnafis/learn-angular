import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HeavyWidgetComponent } from './heavy-widget.component';

/**
 * ADVANCED demo: @defer (Angular 17+). Splits HeavyWidgetComponent
 * into its own lazy chunk, only fetched/rendered `on interaction`.
 * Also shows @placeholder / @loading / @error sub-blocks.
 */
@Component({
  selector: 'app-defer-demo',
  standalone: true,
  imports: [HeavyWidgetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './defer-demo.component.html',
})
export class DeferDemoComponent {
  protected readonly showTriggerHint = signal(true);
}
