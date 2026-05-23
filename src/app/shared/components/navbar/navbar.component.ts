import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  template: `
    <mat-toolbar color="primary" class="navbar">
      <a mat-button routerLink="/products" class="brand">EShop</a>
      <nav>
        <a mat-button routerLink="/products">Products</a>
        <a mat-button routerLink="/categories">Categories</a>
        <a mat-button routerLink="/orders/history" *ngIf="auth.currentUser$ | async">Orders</a>
        <a mat-button routerLink="/admin" *ngIf="auth.isAdmin()">Admin</a>
      </nav>
      <span class="spacer"></span>
      <a mat-icon-button routerLink="/cart" matBadgeColor="accent" [matBadge]="cart.count$ | async">
        <mat-icon>shopping_cart</mat-icon>
      </a>
      <ng-container *ngIf="auth.currentUser$ | async as user; else guest">
        <button mat-button [matMenuTriggerFor]="userMenu">{{ user.name }}</button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/orders/history">Order History</button>
          <button mat-menu-item (click)="auth.logout()">Logout</button>
        </mat-menu>
      </ng-container>
      <ng-template #guest>
        <a mat-button routerLink="/auth/login">Login</a>
      </ng-template>
    </mat-toolbar>
  `,
  styles: [`
    .navbar { position: sticky; top: 0; z-index: 10; gap: 8px; }
    .brand { font-size: 20px; font-weight: 700; }
    nav { display: flex; gap: 4px; }
    .spacer { flex: 1; }
    a { color: inherit; text-decoration: none; }
    @media (max-width: 720px) {
      nav a:nth-child(n+3) { display: none; }
      .brand { min-width: auto; }
    }
  `]
})
export class NavbarComponent {
  constructor(
    readonly auth: AuthService,
    readonly cart: CartService
  ) {}
}
