import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth-service';
import { Button } from '../../../shared/ui/button/button';

@Component({
  imports: [Button],
  selector: 'app-admin-dashboard-page',
  styleUrl: './admin-dashboard-page.scss',
  templateUrl: './admin-dashboard-page.html',
})
export class AdminDashboardPage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected async signOut(): Promise<void> {
    await this.authService.signOut();
    this.router.navigate(['/admin/login']);
  }
}
