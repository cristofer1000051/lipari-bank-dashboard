import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NotificationService } from '../../../core/notifications/notification.service';
import { NotificationToasts } from '../../../shared/components/notification-toasts/notification-toasts';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NotificationToasts],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLayout implements OnInit {
  private readonly notifications = inject(NotificationService);

  ngOnInit(): void {
    this.notifications.warning(
      `Area amministrazione: le notifiche restano visibili ${this.notifications.duration / 1000} secondi`,
    );
  }
}
