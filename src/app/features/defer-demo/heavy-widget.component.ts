import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Stands in for an expensive component (e.g. a chart library) that
 * you don't want in the initial bundle. Loaded only when @defer
 * in DeferDemoComponent decides to render it.
 */
@Component({
  selector: 'app-heavy-widget',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="heavy-widget">
      <p>💎 Heavy widget loaded! (imagine a chart/editor library here)</p>
    </div>
  `,
  styles: `
    .heavy-widget {
      padding: 1rem;
      border: 1px dashed #862e9c;
      border-radius: 6px;
      background: #f8f0fc;
    }
  `,
})
export class HeavyWidgetComponent {}
