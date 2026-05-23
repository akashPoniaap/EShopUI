import { Component, OnInit } from '@angular/core';
import { Category } from '../../../../core/models/domain.models';
import { CategoryService } from '../../../../core/services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: false,
  template: `
    <section class="page-header">
      <div>
        <h1>Categories</h1>
        <p>Jump into product collections by category.</p>
      </div>
    </section>
    <div class="grid categories">
      <mat-card *ngFor="let category of categories">
        <mat-card-header><mat-card-title>{{ category.name }}</mat-card-title></mat-card-header>
        <mat-card-content><p>{{ category.description || 'Explore products in this category.' }}</p></mat-card-content>
        <mat-card-actions>
          <a mat-button [routerLink]="['/products']" [queryParams]="{ categoryId: category.id }">View Products</a>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`.categories { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); } h1 { margin: 0; } p { color: #5f6368; }`]
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];

  constructor(private readonly categoriesApi: CategoryService) {}

  ngOnInit(): void {
    this.categoriesApi.getAll().subscribe((categories) => this.categories = categories);
  }
}
