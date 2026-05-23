import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../../../core/models/domain.models';
import { CartService } from '../../../../core/services/cart.service';
import { ProductService } from '../../../../core/services/product.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  template: `
    <section class="detail" *ngIf="product">
      <img [src]="product.imageUrl" [alt]="product.name">
      <div>
        <mat-chip>{{ product.categoryName }}</mat-chip>
        <h1>{{ product.name }}</h1>
        <p>{{ product.description }}</p>
        <h2>{{ product.price | currencyInr }}</h2>
        <p>Stock: {{ product.stock }}</p>
        <button mat-flat-button color="primary" (click)="addToCart()" [disabled]="product.stock < 1">Add to Cart</button>
      </div>
    </section>
  `,
  styles: [`
    .detail { display: grid; grid-template-columns: minmax(280px, 520px) 1fr; gap: 32px; align-items: start; }
    img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 8px; background: #eef1f5; }
    h1 { margin: 16px 0 8px; font-size: 36px; }
    h2 { margin: 24px 0; }
    p { color: #5f6368; line-height: 1.6; }
    @media (max-width: 800px) { .detail { grid-template-columns: 1fr; } }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly products: ProductService,
    private readonly cart: CartService,
    private readonly toast: ToastService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.products.getById(id).subscribe((product) => this.product = product);
  }

  addToCart(): void {
    if (!this.product) return;
    this.cart.add(this.product);
    this.toast.success(`${this.product.name} added to cart`);
  }
}
