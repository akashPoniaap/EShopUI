import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageEvent } from '@angular/material/paginator';
import { Category, Product } from '../../../../core/models/domain.models';
import { CartService } from '../../../../core/services/cart.service';
import { CategoryService } from '../../../../core/services/category.service';
import { ProductService } from '../../../../core/services/product.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-product-list',
  standalone: false,
  template: `
    <section class="page-header">
      <div>
        <h1>Products</h1>
        <p>Browse products, filter by category, and add items to your cart.</p>
      </div>
    </section>

    <div class="toolbar-row">
      <mat-form-field appearance="outline">
        <mat-label>Search products</mat-label>
        <input matInput [(ngModel)]="search" (keyup.enter)="loadProducts()">
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>Category</mat-label>
        <mat-select [(ngModel)]="categoryId" (selectionChange)="loadProducts()">
          <mat-option value="">All categories</mat-option>
          <mat-option *ngFor="let category of categories" [value]="category.id">{{ category.name }}</mat-option>
        </mat-select>
      </mat-form-field>
      <button mat-flat-button color="primary" (click)="loadProducts()">Search</button>
    </div>

    <div class="product-grid" *ngIf="products.length; else empty">
      <mat-card *ngFor="let product of products" class="product-card">
        <img mat-card-image [src]="product.imageUrl" [alt]="product.name">
        <mat-card-header>
          <mat-card-title>{{ product.name }}</mat-card-title>
          <mat-card-subtitle>{{ product.categoryName }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>{{ product.description }}</p>
          <strong>{{ product.price | currencyInr }}</strong>
        </mat-card-content>
        <mat-card-actions>
          <a mat-button [routerLink]="['/products', product.id]">Details</a>
          <button mat-flat-button color="primary" (click)="addToCart(product)" [disabled]="product.stock < 1">
            Add to Cart
          </button>
        </mat-card-actions>
      </mat-card>
    </div>

    <mat-paginator [length]="total" [pageSize]="pageSize" [pageIndex]="page - 1" [pageSizeOptions]="[8, 12, 24]"
      (page)="pageChanged($event)">
    </mat-paginator>

    <ng-template #empty><div class="empty-state">No products found.</div></ng-template>
  `,
  styles: [`
    h1 { margin: 0; font-size: 32px; }
    p { color: #5f6368; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
    .product-card { overflow: hidden; }
    .product-card img { height: 190px; object-fit: cover; background: #eef1f5; }
    mat-card-content p { min-height: 48px; }
    mat-card-actions { display: flex; justify-content: space-between; padding: 8px 16px 16px; }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  total = 0;
  page = 1;
  pageSize = 8;
  search = '';
  categoryId = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productsApi: ProductService,
    private readonly categoriesApi: CategoryService,
    private readonly cart: CartService,
    private readonly toast: ToastService
  ) {}

  ngOnInit(): void {
    this.categoryId = this.route.snapshot.queryParamMap.get('categoryId') ?? '';
    this.categoriesApi.getAll().subscribe((categories) => this.categories = categories);
    this.loadProducts();
  }

  loadProducts(): void {
    this.productsApi.getAll({
      search: this.search,
      categoryId: this.categoryId,
      page: this.page,
      pageSize: this.pageSize
    }).subscribe((response) => {
      this.products = response.items;
      this.total = response.total;
      this.page = response.page;
      this.pageSize = response.pageSize;
    });
  }

  pageChanged(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadProducts();
  }

  addToCart(product: Product): void {
    this.cart.add(product);
    this.toast.success(`${product.name} added to cart`);
  }
}
