import { Routes } from '@angular/router';
import { NOTIFICATION_TOKEN } from '../../core/notifications/notification.config';
import { NotificationService } from '../../core/notifications/notification.service';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-layout/admin-layout').then(m => m.AdminLayout),
    providers: [
      { provide: NOTIFICATION_TOKEN, useValue: { position: 'top-right', duration: 5000, maxVisible: 5 } },
      NotificationService,
    ],
    children: [
      { path: '', redirectTo: 'branches', pathMatch: 'full' },
      { path: 'branches', loadComponent: () => import('./branch-search/branch-search').then(m => m.BranchSearch) },
      { path: 'customers', loadComponent: () => import('./customer-search/customer-search').then(m => m.CustomerSearch) },
    ],
  },
];
