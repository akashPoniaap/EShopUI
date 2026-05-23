import { Component, OnInit } from '@angular/core';
import { Product } from '../../../../core/models/domain.models';
import { AdminService } from '../../../../core/services/admin.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-inventory',
  standalone: false,
  template: `
    <section class="page-header"><h1>Inventory</h1></section>
    <mat-card *ngFor="let product of products" class="inventory-row">
      <span>{{ product.name }}</span>
      <mat-form-field appearance="outline">
        <mat-label>Stock</mat-label>
        <input matInput type="number" [(ngModel)]="product.stock">
      </mat-form-field>
      <button mat-flat-button color="primary" (click)="save(product)">Update Stock</button>
    </mat-card>
  `,
  styles: [`h1 { margin: 0; } .inventory-row { display: grid; grid-template-columns: 1fr 160px auto; gap: 16px; align-items: center; padding: 12px 16px; margin-bottom: 10px; } @media (max-width: 720px) { .inventory-row { grid-template-columns: 1fr; } }`]
})
export class InventoryComponent implements OnInit {
  products: Product[] = [];

  constructor(private readonly admin: AdminService, private readonly toast: ToastService) {}

  ngOnInit(): void {
    this.admin.getProducts().subscribe((products) => this.products = products);
  }

  save(product: Product): void {
    this.admin.updateStock(product.id, product.stock).subscribe(() => this.toast.success('Stock updated'));
  }
}
