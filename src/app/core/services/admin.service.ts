import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { Category, DashboardSummary, Order, Product, User } from '../models/domain.models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private readonly api: ApiService) {}

  getDashboard(): Observable<DashboardSummary> {
    return this.api.get<DashboardSummary>(API_ENDPOINTS.admin.dashboard);
  }

  getProducts(): Observable<Product[]> {
    return this.api.get<Product[]>(API_ENDPOINTS.admin.products);
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.api.post<Product>(API_ENDPOINTS.admin.products, product);
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    return this.api.put<Product>(`${API_ENDPOINTS.admin.products}/${id}`, product);
  }

  deleteProduct(id: string): Observable<void> {
    return this.api.delete<void>(`${API_ENDPOINTS.admin.products}/${id}`);
  }

  getCategories(): Observable<Category[]> {
    return this.api.get<Category[]>(API_ENDPOINTS.admin.categories);
  }

  createCategory(category: Partial<Category>): Observable<Category> {
    return this.api.post<Category>(API_ENDPOINTS.admin.categories, category);
  }

  updateCategory(id: string, category: Partial<Category>): Observable<Category> {
    return this.api.put<Category>(`${API_ENDPOINTS.admin.categories}/${id}`, category);
  }

  deleteCategory(id: string): Observable<void> {
    return this.api.delete<void>(`${API_ENDPOINTS.admin.categories}/${id}`);
  }

  updateStock(productId: string, stock: number): Observable<Product> {
    return this.api.patch<Product>(`${API_ENDPOINTS.admin.inventory}/${productId}`, { stock });
  }

  getOrders(): Observable<Order[]> {
    return this.api.get<Order[]>(API_ENDPOINTS.admin.orders);
  }

  updateOrderStatus(id: string, status: Order['status']): Observable<Order> {
    return this.api.patch<Order>(`${API_ENDPOINTS.admin.orders}/${id}/status`, { status });
  }

  getUsers(): Observable<User[]> {
    return this.api.get<User[]>(API_ENDPOINTS.admin.users);
  }
}
