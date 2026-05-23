import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { PaginatedResponse, Product } from '../models/domain.models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private readonly api: ApiService) {}

  getAll(params?: { search?: string; categoryId?: string; page?: number; pageSize?: number }): Observable<PaginatedResponse<Product>> {
    return this.api.get<PaginatedResponse<Product>>(API_ENDPOINTS.products, params);
  }

  getById(id: string): Observable<Product> {
    return this.api.get<Product>(`${API_ENDPOINTS.products}/${id}`);
  }

  create(product: Partial<Product>): Observable<Product> {
    return this.api.post<Product>(API_ENDPOINTS.products, product);
  }

  update(id: string, product: Partial<Product>): Observable<Product> {
    return this.api.put<Product>(`${API_ENDPOINTS.products}/${id}`, product);
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(`${API_ENDPOINTS.products}/${id}`);
  }
}
