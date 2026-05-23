import { environment } from '../../../environments/environment';

export const API_BASE_URL = environment.apiBaseUrl;

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    me: '/auth/me'
  },
  products: '/products',
  categories: '/categories',
  cart: '/cart',
  orders: '/orders',
  admin: {
    dashboard: '/admin/dashboard',
    products: '/admin/products',
    categories: '/admin/categories',
    inventory: '/admin/inventory',
    orders: '/admin/orders',
    users: '/admin/users'
  }
} as const;
