import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { CurrencyInrPipe } from './pipes/currency-inr.pipe';
import { MaterialModule } from './material-module';

@NgModule({
  declarations: [NavbarComponent, LoadingSpinnerComponent, CurrencyInrPipe],
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, MaterialModule],
  exports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    NavbarComponent,
    LoadingSpinnerComponent,
    CurrencyInrPipe
  ]
})
export class SharedModule {}
