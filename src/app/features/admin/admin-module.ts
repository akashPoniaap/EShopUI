import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared-module';
import { AdminRoutingModule } from './admin-routing-module';
import { AdminShellComponent } from './components/admin-shell/admin-shell.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AdminCategoriesComponent } from './pages/categories/admin-categories.component';
import { AdminProductsComponent } from './pages/products/admin-products.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { AdminOrdersComponent } from './pages/orders/admin-orders.component';
import { UsersComponent } from './pages/users/users.component';

@NgModule({
  declarations: [
    AdminShellComponent,
    DashboardComponent,
    AdminCategoriesComponent,
    AdminProductsComponent,
    InventoryComponent,
    AdminOrdersComponent,
    UsersComponent
  ],
  imports: [SharedModule, AdminRoutingModule]
})
export class AdminModule {}
