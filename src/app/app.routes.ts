import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { BranchSearch } from './features/admin/branch-search/branch-search';
import { CustomerSearch } from './features/admin/customer-search/customer-search';
import { AdminLayout } from './features/admin/admin-layout/admin-layout';
import { AccountDashboard } from './features/accounts/account-dashboard/account-dashboard';
import { AccountRepository } from './core/repositories/account.repository';
import { PrivateAccountRepository } from './core/repositories/private-account.repository';
import { BusinessAccountRepository } from './core/repositories/business-account.repository';
import { NOTIFICATION_TOKEN } from './core/notifications/notification.config';
import { NotificationService } from './core/notifications/notification.service';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  {
    path: 'private',
    providers: [{ provide: AccountRepository, useClass: PrivateAccountRepository }],
    children: [{ path: '', component: AccountDashboard, data: { title: 'Area Privati' } }],
  },
  {
    path: 'business',
    providers: [{ provide: AccountRepository, useClass: BusinessAccountRepository }],
    children: [{ path: '', component: AccountDashboard, data: { title: 'Area Business' } }],
  },
  {
    path: 'admin',
    component: AdminLayout,
    providers: [
      { provide: NOTIFICATION_TOKEN, useValue: { position: 'top-right', duration: 5000, maxVisible: 5 } },
      NotificationService,
    ],
    children: [
      { path: '', redirectTo: 'branches', pathMatch: 'full' },
      { path: 'branches', component: BranchSearch },
      { path: 'customers', component: CustomerSearch },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
