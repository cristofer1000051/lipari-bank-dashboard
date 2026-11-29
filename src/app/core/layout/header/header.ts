import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationBell } from '../../../shared/components/notification-bell/notification-bell';

@Component({
  selector: 'app-header',
  imports: [NotificationBell, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {}
