import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared-module';
import { ProductRoutingModule } from './product-routing-module';
import { ProductListComponent } from './pages/product-list/product-list.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';

@NgModule({
  declarations: [ProductListComponent, ProductDetailComponent],
  imports: [SharedModule, ProductRoutingModule]
})
export class ProductModule {}
