import { Component, OnInit } from '@angular/core';
import { Order } from '../../../../core/models/domain.models';
import { OrderService } from '../../../../core/services/order.service';

@Component({
  selector: 'app-order-history',
  standalone: false,
  template: `
    <section class="page-header">
      <div>
        <h1>Order History</h1>
        <p>Track previous purchases and statuses.</p>
      </div>
    </section>
    <mat-card *ngFor="let order of orders" class="order-card">
      <mat-card-header>
        <mat-card-title>{{ order.orderNumber }}</mat-card-title>
        <mat-card-subtitle>{{ order.createdAt | date }} - {{ order.status }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>{{ order.items.length }} items</p>
        <strong>{{ order.total | currencyInr }}</strong>
      </mat-card-content>
    </mat-card>
    <div class="empty-state" *ngIf="!orders.length">No orders yet.</div>
  `,
  styles: [`.order-card { margin-bottom: 12px; } h1 { margin: 0; }`]
})
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];

  constructor(private readonly ordersApi: OrderService) {}

  ngOnInit(): void {
    this.ordersApi.getAll().subscribe((orders) => this.orders = orders);
  }
}
