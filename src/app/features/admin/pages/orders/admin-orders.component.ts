import { Component, OnInit } from '@angular/core';
import { Order } from '../../../../core/models/domain.models';
import { AdminService } from '../../../../core/services/admin.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-admin-orders',
  standalone: false,
  template: `
    <section class="page-header"><h1>Order Management</h1></section>
    <mat-card *ngFor="let order of orders" class="order-row">
      <div>
        <strong>{{ order.orderNumber }}</strong>
        <p>{{ order.total | currencyInr }} - {{ order.createdAt | date }}</p>
      </div>
      <mat-form-field appearance="outline">
        <mat-label>Status</mat-label>
        <mat-select [(ngModel)]="order.status">
          <mat-option *ngFor="let status of statuses" [value]="status">{{ status }}</mat-option>
        </mat-select>
      </mat-form-field>
      <button mat-flat-button color="primary" (click)="save(order)">Save</button>
    </mat-card>
  `,
  styles: [`h1 { margin: 0; } .order-row { display: grid; grid-template-columns: 1fr 220px auto; gap: 16px; align-items: center; padding: 14px 16px; margin-bottom: 10px; } p { margin: 4px 0 0; color: #5f6368; } @media (max-width: 720px) { .order-row { grid-template-columns: 1fr; } }`]
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  readonly statuses: Order['status'][] = ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];

  constructor(private readonly admin: AdminService, private readonly toast: ToastService) {}

  ngOnInit(): void {
    this.admin.getOrders().subscribe((orders) => this.orders = orders);
  }

  save(order: Order): void {
    this.admin.updateOrderStatus(order.id, order.status).subscribe(() => this.toast.success('Order status updated'));
  }
}
