import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrderHistoryComponent } from './pages/order-history/order-history.component';

const routes: Routes = [
  { path: 'checkout', component: CheckoutComponent },
  { path: 'history', component: OrderHistoryComponent },
  { path: '', redirectTo: 'history', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule {}
