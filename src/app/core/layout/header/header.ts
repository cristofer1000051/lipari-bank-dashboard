import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationBell } from '../../../shared/components/notification-bell/notification-bell';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [NotificationBell, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly user = this.auth.currentUser;
  protected readonly isAdmin = computed(() => this.user()?.role === 'admin');

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
