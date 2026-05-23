import { Component, OnInit } from '@angular/core';
import { User } from '../../../../core/models/domain.models';
import { AdminService } from '../../../../core/services/admin.service';

@Component({
  selector: 'app-users',
  standalone: false,
  template: `
    <section class="page-header"><h1>User Management</h1></section>
    <mat-card *ngFor="let user of users" class="user-row">
      <span>{{ user.name }}</span>
      <span>{{ user.email }}</span>
      <mat-chip>{{ user.role }}</mat-chip>
    </mat-card>
  `,
  styles: [`h1 { margin: 0; } .user-row { display: grid; grid-template-columns: 1fr 1fr auto; gap: 16px; align-items: center; padding: 14px 16px; margin-bottom: 10px; } @media (max-width: 720px) { .user-row { grid-template-columns: 1fr; } }`]
})
export class UsersComponent implements OnInit {
  users: User[] = [];

  constructor(private readonly admin: AdminService) {}

  ngOnInit(): void {
    this.admin.getUsers().subscribe((users) => this.users = users);
  }
}
