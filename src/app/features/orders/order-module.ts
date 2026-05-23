import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared-module';
import { OrderRoutingModule } from './order-routing-module';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrderHistoryComponent } from './pages/order-history/order-history.component';

@NgModule({
  declarations: [CheckoutComponent, OrderHistoryComponent],
  imports: [SharedModule, OrderRoutingModule]
})
export class OrderModule {}
