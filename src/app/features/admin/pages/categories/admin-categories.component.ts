import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Category } from '../../../../core/models/domain.models';
import { AdminService } from '../../../../core/services/admin.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-admin-categories',
  standalone: false,
  template: `
    <section class="page-header"><h1>Category Management</h1></section>
    <mat-card class="editor">
      <form [formGroup]="form" (ngSubmit)="save()" class="toolbar-row">
        <mat-form-field appearance="outline"><mat-label>Name</mat-label><input matInput formControlName="name"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Slug</mat-label><input matInput formControlName="slug"></mat-form-field>
        <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">{{ editingId ? 'Update' : 'Create' }}</button>
        <button mat-button type="button" (click)="reset()">Clear</button>
      </form>
    </mat-card>
    <mat-list>
      <mat-list-item *ngFor="let category of categories">
        <span matListItemTitle>{{ category.name }}</span>
        <span matListItemLine>{{ category.slug }}</span>
        <button mat-button (click)="edit(category)">Edit</button>
        <button mat-button color="warn" (click)="remove(category.id)">Delete</button>
      </mat-list-item>
    </mat-list>
  `,
  styles: [`h1 { margin: 0; } .editor { padding: 16px; margin-bottom: 16px; }`]
})
export class AdminCategoriesComponent implements OnInit {
  categories: Category[] = [];
  editingId = '';
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    slug: ['', Validators.required]
  });

  constructor(private readonly admin: AdminService, private readonly toast: ToastService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.admin.getCategories().subscribe((categories) => this.categories = categories);
  }

  save(): void {
    const request = this.editingId
      ? this.admin.updateCategory(this.editingId, this.form.getRawValue())
      : this.admin.createCategory(this.form.getRawValue());
    request.subscribe(() => {
      this.toast.success('Category saved');
      this.reset();
      this.load();
    });
  }

  edit(category: Category): void {
    this.editingId = category.id;
    this.form.patchValue(category);
  }

  remove(id: string): void {
    this.admin.deleteCategory(id).subscribe(() => {
      this.toast.success('Category deleted');
      this.load();
    });
  }

  reset(): void {
    this.editingId = '';
    this.form.reset();
  }
}
