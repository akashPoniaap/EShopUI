import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth-module').then((m) => m.AuthModule)
  },
  {
    path: 'products',
    loadChildren: () => import('./features/products/product-module').then((m) => m.ProductModule)
  },
  {
    path: 'categories',
    loadChildren: () => import('./features/categories/category-module').then((m) => m.CategoryModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./features/cart/cart-module').then((m) => m.CartModule)
  },
  {
    path: 'orders',
    canActivate: [authGuard],
    loadChildren: () => import('./features/orders/order-module').then((m) => m.OrderModule)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadChildren: () => import('./features/admin/admin-module').then((m) => m.AdminModule)
  },
  { path: '**', redirectTo: 'products' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
