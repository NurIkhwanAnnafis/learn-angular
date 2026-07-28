import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CounterStoreService } from './counter-store.service';

@Component({
  selector: 'app-counter-store',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './counter-store.component.html',
  styleUrl: './counter-store.component.scss',
})
export class CounterStoreComponent {
  protected readonly store = inject(CounterStoreService);
}
