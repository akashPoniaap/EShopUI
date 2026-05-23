import { Component } from '@angular/core';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-loading-spinner',
  standalone: false,
  template: `
    <div class="loading-backdrop" *ngIf="loading.loading$ | async">
      <mat-spinner diameter="44"></mat-spinner>
    </div>
  `,
  styles: [`
    .loading-backdrop {
      position: fixed;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgba(255, 255, 255, 0.56);
      z-index: 1000;
      pointer-events: none;
    }
  `]
})
export class LoadingSpinnerComponent {
  constructor(readonly loading: LoadingService) {}
}
