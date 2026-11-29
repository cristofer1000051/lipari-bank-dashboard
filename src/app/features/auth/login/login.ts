import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, UserRole } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/notifications/notification.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notifications = inject(NotificationService);

  readonly returnUrl = input<string>();

  login(role: UserRole): void {
    const user = this.auth.login(role);
    this.notifications.success(`Benvenuto, ${user.firstName} ${user.lastName}`);
    const fallback = role === 'admin' ? '/admin' : '/dashboard';
    this.router.navigateByUrl(this.returnUrl() ?? fallback);
  }
}
