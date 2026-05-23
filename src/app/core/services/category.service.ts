import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { Category } from '../models/domain.models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private readonly api: ApiService) {}

  getAll(): Observable<Category[]> {
    return this.api.get<Category[]>(API_ENDPOINTS.categories);
  }

  getById(id: string): Observable<Category> {
    return this.api.get<Category>(`${API_ENDPOINTS.categories}/${id}`);
  }

  create(category: Partial<Category>): Observable<Category> {
    return this.api.post<Category>(API_ENDPOINTS.categories, category);
  }

  update(id: string, category: Partial<Category>): Observable<Category> {
    return this.api.put<Category>(`${API_ENDPOINTS.categories}/${id}`, category);
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(`${API_ENDPOINTS.categories}/${id}`);
  }
}
