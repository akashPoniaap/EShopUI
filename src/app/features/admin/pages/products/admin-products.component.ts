import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Product } from '../../../../core/models/domain.models';
import { AdminService } from '../../../../core/services/admin.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-admin-products',
  standalone: false,
  template: `
    <section class="page-header"><h1>Product Management</h1></section>
    <mat-card class="editor">
      <form [formGroup]="form" (ngSubmit)="save()" class="product-form">
        <mat-form-field appearance="outline"><mat-label>Name</mat-label><input matInput formControlName="name"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Slug</mat-label><input matInput formControlName="slug"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Price</mat-label><input matInput type="number" formControlName="price"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Stock</mat-label><input matInput type="number" formControlName="stock"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Category Id</mat-label><input matInput formControlName="categoryId"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Image URL</mat-label><input matInput formControlName="imageUrl"></mat-form-field>
        <mat-form-field appearance="outline" class="wide"><mat-label>Description</mat-label><textarea matInput formControlName="description"></textarea></mat-form-field>
        <div class="wide">
          <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">{{ editingId ? 'Update' : 'Create' }}</button>
          <button mat-button type="button" (click)="reset()">Clear</button>
        </div>
      </form>
    </mat-card>
    <mat-card *ngFor="let product of products" class="row-card">
      <span>{{ product.name }}</span>
      <strong>{{ product.price | currencyInr }}</strong>
      <button mat-button (click)="edit(product)">Edit</button>
      <button mat-button color="warn" (click)="remove(product.id)">Delete</button>
    </mat-card>
  `,
  styles: [`h1 { margin: 0; } .editor { padding: 16px; margin-bottom: 16px; } .product-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; } .wide { grid-column: 1 / -1; } .row-card { display: grid; grid-template-columns: 1fr auto auto auto; gap: 12px; align-items: center; padding: 12px 16px; margin-bottom: 10px; }`]
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  editingId = '';
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    slug: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, Validators.required],
    imageUrl: ['', Validators.required],
    stock: [0, Validators.required],
    categoryId: ['', Validators.required]
  });

  constructor(private readonly admin: AdminService, private readonly toast: ToastService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.admin.getProducts().subscribe((products) => this.products = products);
  }

  save(): void {
    const request = this.editingId
      ? this.admin.updateProduct(this.editingId, this.form.getRawValue())
      : this.admin.createProduct(this.form.getRawValue());
    request.subscribe(() => {
      this.toast.success('Product saved');
      this.reset();
      this.load();
    });
  }

  edit(product: Product): void {
    this.editingId = product.id;
    this.form.patchValue(product);
  }

  remove(id: string): void {
    this.admin.deleteProduct(id).subscribe(() => {
      this.toast.success('Product deleted');
      this.load();
    });
  }

  reset(): void {
    this.editingId = '';
    this.form.reset({ name: '', slug: '', description: '', price: 0, imageUrl: '', stock: 0, categoryId: '' });
  }
}
