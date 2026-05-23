import { Component, OnInit } from '@angular/core';
import { DashboardSummary } from '../../../../core/models/domain.models';
import { AdminService } from '../../../../core/services/admin.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  template: `
    <section class="page-header"><h1>Admin Dashboard</h1></section>
    <div class="summary-grid" *ngIf="summary">
      <mat-card><span>Orders</span><strong>{{ summary.orders }}</strong></mat-card>
      <mat-card><span>Revenue</span><strong>{{ summary.revenue | currencyInr }}</strong></mat-card>
      <mat-card><span>Products</span><strong>{{ summary.products }}</strong></mat-card>
      <mat-card><span>Users</span><strong>{{ summary.users }}</strong></mat-card>
    </div>
  `,
  styles: [`.summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; } mat-card { padding: 20px; } strong { display: block; margin-top: 8px; font-size: 28px; } h1 { margin: 0; }`]
})
export class DashboardComponent implements OnInit {
  summary?: DashboardSummary;

  constructor(private readonly admin: AdminService) {}

  ngOnInit(): void {
    this.admin.getDashboard().subscribe((summary) => this.summary = summary);
  }
}
