import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { CheckoutPayload, Order } from '../models/domain.models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private readonly api: ApiService) {}

  getAll(): Observable<Order[]> {
    return this.api.get<Order[]>(API_ENDPOINTS.orders);
  }

  getById(id: string): Observable<Order> {
    return this.api.get<Order>(`${API_ENDPOINTS.orders}/${id}`);
  }

  create(payload: CheckoutPayload): Observable<Order> {
    return this.api.post<Order>(API_ENDPOINTS.orders, payload);
  }

  update(id: string, payload: Partial<Order>): Observable<Order> {
    return this.api.put<Order>(`${API_ENDPOINTS.orders}/${id}`, payload);
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(`${API_ENDPOINTS.orders}/${id}`);
  }
}
