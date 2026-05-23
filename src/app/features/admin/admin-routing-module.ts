import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminShellComponent } from './components/admin-shell/admin-shell.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AdminCategoriesComponent } from './pages/categories/admin-categories.component';
import { AdminProductsComponent } from './pages/products/admin-products.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { AdminOrdersComponent } from './pages/orders/admin-orders.component';
import { UsersComponent } from './pages/users/users.component';

const routes: Routes = [
  {
    path: '',
    component: AdminShellComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'categories', component: AdminCategoriesComponent },
      { path: 'products', component: AdminProductsComponent },
      { path: 'inventory', component: InventoryComponent },
      { path: 'orders', component: AdminOrdersComponent },
      { path: 'users', component: UsersComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
