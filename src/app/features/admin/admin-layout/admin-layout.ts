import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NotificationService } from '../../../core/notifications/notification.service';
import { MaintenanceService } from '../../../core/maintenance/maintenance.service';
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
  protected readonly maintenance = inject(MaintenanceService);

  ngOnInit(): void {
    this.notifications.warning(
      `Area amministrazione: le notifiche restano visibili ${this.notifications.duration / 1000} secondi`,
    );
  }

  toggleMaintenance(event: Event): void {
    const enabled = (event.target as HTMLInputElement).checked;
    this.maintenance.maintenanceMode.set(enabled);
    this.notifications.warning(enabled ? 'Manutenzione attivata' : 'Manutenzione disattivata');
  }
}
