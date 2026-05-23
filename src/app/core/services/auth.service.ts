import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { ApiService } from './api.service';
import { AuthResponse, User } from '../models/domain.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'eshop_token';
  private readonly userKey = 'eshop_user';
  private readonly currentUserSubject = new BehaviorSubject<User | null>(this.readUser());
  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(private readonly api: ApiService) {}

  login(credentials: { username: string; password: string }): Observable<AuthResponse> {
    return this.api.post<AuthResponse>(API_ENDPOINTS.auth.login, credentials).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  register(payload: { name: string; email: string; password: string }): Observable<AuthResponse> {
    return this.api.post<AuthResponse>(API_ENDPOINTS.auth.register, payload).pipe(
      tap((response) => this.persistSession(response))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return Boolean(this.getToken());
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'admin';
  }

  private persistSession(response: AuthResponse): void {
    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.userKey, JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  private readUser(): User | null {
    const raw = localStorage.getItem(this.userKey);
    return raw ? JSON.parse(raw) as User : null;
  }
}
