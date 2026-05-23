import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../../../core/services/cart.service';
import { OrderService } from '../../../../core/services/order.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  template: `
    <section class="page-header">
      <div>
        <h1>Checkout</h1>
        <p>Place an order from the current cart.</p>
      </div>
    </section>
    <div class="checkout">
      <mat-card>
        <mat-card-header><mat-card-title>Delivery Details</mat-card-title></mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" class="form-grid">
            <mat-form-field appearance="outline">
              <mat-label>Address</mat-label>
              <textarea matInput rows="4" formControlName="address"></textarea>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Phone</mat-label>
              <input matInput formControlName="phone">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Payment Method</mat-label>
              <mat-select formControlName="paymentMethod">
                <mat-option value="cod">Cash on delivery</mat-option>
                <mat-option value="card">Card</mat-option>
              </mat-select>
            </mat-form-field>
          </form>
        </mat-card-content>
        <mat-card-actions>
          <button mat-flat-button color="primary" (click)="placeOrder()" [disabled]="form.invalid || !cart.snapshot().length">
            Place Order
          </button>
        </mat-card-actions>
      </mat-card>

      <mat-card>
        <mat-card-header><mat-card-title>Summary</mat-card-title></mat-card-header>
        <mat-list>
          <mat-list-item *ngFor="let item of cart.items$ | async">
            <span matListItemTitle>{{ item.product.name }} x {{ item.quantity }}</span>
            <span matListItemLine>{{ item.product.price * item.quantity | currencyInr }}</span>
          </mat-list-item>
        </mat-list>
        <mat-divider></mat-divider>
        <div class="summary-total">Total <strong>{{ cart.total$ | async | currencyInr }}</strong></div>
      </mat-card>
    </div>
  `,
  styles: [`
    h1 { margin: 0; }
    .checkout { display: grid; grid-template-columns: 1fr 360px; gap: 20px; align-items: start; }
    .form-grid { display: grid; gap: 12px; margin-top: 16px; }
    .summary-total { display: flex; justify-content: space-between; padding: 18px; font-size: 18px; }
    @media (max-width: 860px) { .checkout { grid-template-columns: 1fr; } }
  `]
})
export class CheckoutComponent {
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    address: ['', Validators.required],
    phone: ['', Validators.required],
    paymentMethod: ['cod' as const, Validators.required]
  });

  constructor(
    readonly cart: CartService,
    private readonly orders: OrderService,
    private readonly toast: ToastService,
    private readonly router: Router
  ) {}

  placeOrder(): void {
    if (this.form.invalid) return;
    const payload = {
      ...this.form.getRawValue(),
      items: this.cart.snapshot().map((item) => ({ productId: item.product.id, quantity: item.quantity }))
    };
    this.orders.create(payload).subscribe(() => {
      this.cart.clear();
      this.toast.success('Order placed successfully');
      this.router.navigateByUrl('/orders/history');
    });
  }
}
