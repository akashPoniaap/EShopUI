import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-shell',
  standalone: false,
  template: `
    <mat-sidenav-container class="admin-layout">
      <mat-sidenav mode="side" opened>
        <mat-nav-list>
          <a mat-list-item routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
          <a mat-list-item routerLink="/admin/categories" routerLinkActive="active">Categories</a>
          <a mat-list-item routerLink="/admin/products" routerLinkActive="active">Products</a>
          <a mat-list-item routerLink="/admin/inventory" routerLinkActive="active">Inventory</a>
          <a mat-list-item routerLink="/admin/orders" routerLinkActive="active">Orders</a>
          <a mat-list-item routerLink="/admin/users" routerLinkActive="active">Users</a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <div class="admin-content"><router-outlet></router-outlet></div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .admin-layout { min-height: calc(100vh - 112px); background: transparent; }
    mat-sidenav { width: 220px; border-radius: 8px; border: 1px solid #e5e7eb; }
    .admin-content { padding: 0 0 0 20px; }
    .active { background: #e8f0fe; }
    @media (max-width: 800px) {
      mat-sidenav { display: none; }
      .admin-content { padding: 0; }
    }
  `]
})
export class AdminShellComponent {}
