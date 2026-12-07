import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth-service';
import { Button } from '../../../shared/ui/button/button';

@Component({
  imports: [ReactiveFormsModule, Button],
  selector: 'app-admin-login-page',
  styleUrl: './admin-login-page.scss',
  templateUrl: './admin-login-page.html',
})
export class AdminLoginPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected readonly loginFailed = signal(false);

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, password } = this.form.getRawValue();
    const success = await this.authService.signIn(email, password);

    if (success) {
      this.router.navigate(['/admin']);
    } else {
      this.loginFailed.set(true);
    }
  }
}
