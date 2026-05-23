import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-register',
  standalone: false,
  template: `
    <mat-card class="auth-card">
      <mat-card-header><mat-card-title>Create Account</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="submit()" class="form-grid">
          <mat-form-field appearance="outline">
            <mat-label>Name</mat-label>
            <input matInput formControlName="name">
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" formControlName="email">
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput type="password" formControlName="password">
          </mat-form-field>
          <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">Register</button>
          <a mat-button routerLink="/auth/login">Already have an account</a>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`.auth-card { max-width: 460px; margin: 48px auto; } .form-grid { display: grid; gap: 12px; }`]
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly toast: ToastService
  ) {}

  submit(): void {
    if (this.form.invalid) return;
    this.auth.register(this.form.getRawValue()).subscribe(() => {
      this.toast.success('Account created');
      this.router.navigateByUrl('/products');
    });
  }
}
