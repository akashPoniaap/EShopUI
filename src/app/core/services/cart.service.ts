import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { CartItem, Product } from '../models/domain.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'eshop_cart';
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.readCart());
  readonly items$ = this.itemsSubject.asObservable();
  readonly count$ = this.items$.pipe(map((items) => items.reduce((sum, item) => sum + item.quantity, 0)));
  readonly total$ = this.items$.pipe(map((items) => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)));

  add(product: Product, quantity = 1): void {
    const items = [...this.itemsSubject.value];
    const existing = items.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ product, quantity });
    }
    this.commit(items);
  }

  update(productId: string, quantity: number): void {
    const items = this.itemsSubject.value
      .map((item) => item.product.id === productId ? { ...item, quantity } : item)
      .filter((item) => item.quantity > 0);
    this.commit(items);
  }

  remove(productId: string): void {
    this.commit(this.itemsSubject.value.filter((item) => item.product.id !== productId));
  }

  clear(): void {
    this.commit([]);
  }

  snapshot(): CartItem[] {
    return this.itemsSubject.value;
  }

  private commit(items: CartItem[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.itemsSubject.next(items);
  }

  private readCart(): CartItem[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) as CartItem[] : [];
  }
}
