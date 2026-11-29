import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationBell } from '../../../shared/components/notification-bell/notification-bell';
import { NotificationService } from '../../notifications/notification.service';

@Component({
  selector: 'app-header',
  imports: [NotificationBell, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  private readonly notifications = inject(NotificationService);

  protected readonly userName = 'Mario Rossi';

  ngOnInit(): void {
    this.notifications.success(`Benvenuto, ${this.userName}`);
  }
}
