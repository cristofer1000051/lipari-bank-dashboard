import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/notifications/notification.service';

@Component({
  selector: 'app-notification-toasts',
  templateUrl: './notification-toasts.html',
  styleUrl: './notification-toasts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationToasts {
  protected readonly notifications = inject(NotificationService);
}
