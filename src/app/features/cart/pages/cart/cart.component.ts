import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CartItem } from '../../../../core/models/domain.models';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  template: `
    <section class="page-header">
      <div>
        <h1>Cart</h1>
        <p>Review items before checkout.</p>
      </div>
      <a mat-flat-button color="primary" routerLink="/orders/checkout" [disabled]="!(items$ | async)?.length">Checkout</a>
    </section>

    <ng-container *ngIf="items$ | async as items">
      <div class="cart-list" *ngIf="items.length; else empty">
        <mat-card *ngFor="let item of items" class="cart-item">
          <img [src]="item.product.imageUrl" [alt]="item.product.name">
          <div>
            <h3>{{ item.product.name }}</h3>
            <p>{{ item.product.price | currencyInr }}</p>
          </div>
          <div class="quantity">
            <button mat-icon-button (click)="cart.update(item.product.id, item.quantity - 1)"><mat-icon>remove</mat-icon></button>
            <span>{{ item.quantity }}</span>
            <button mat-icon-button (click)="cart.update(item.product.id, item.quantity + 1)"><mat-icon>add</mat-icon></button>
          </div>
          <strong>{{ item.product.price * item.quantity | currencyInr }}</strong>
          <button mat-icon-button color="warn" (click)="cart.remove(item.product.id)"><mat-icon>delete</mat-icon></button>
        </mat-card>
        <mat-card class="total">
          <span>Total</span>
          <strong>{{ total$ | async | currencyInr }}</strong>
        </mat-card>
      </div>
    </ng-container>
    <ng-template #empty><div class="empty-state">Your cart is empty.</div></ng-template>
  `,
  styles: [`
    h1 { margin: 0; }
    .cart-list { display: grid; gap: 12px; }
    .cart-item { display: grid; grid-template-columns: 88px 1fr auto auto auto; gap: 16px; align-items: center; padding: 12px; }
    img { width: 88px; height: 72px; object-fit: cover; border-radius: 6px; }
    .quantity { display: flex; align-items: center; gap: 6px; }
    .total { display: flex; justify-content: space-between; padding: 20px; font-size: 20px; }
    @media (max-width: 720px) { .cart-item { grid-template-columns: 72px 1fr; } .cart-item strong, .cart-item button, .quantity { justify-self: start; } }
  `]
})
export class CartComponent {
  readonly cart = inject(CartService);
  readonly items$: Observable<CartItem[]> = this.cart.items$;
  readonly total$ = this.cart.total$;
}
