import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';
import { maintenanceGuard } from './core/maintenance/maintenance.guard';
import { unsavedChangesGuard } from './core/forms/unsaved-changes.guard';
import { AccountRepository } from './core/repositories/account.repository';
import { PrivateAccountRepository } from './core/repositories/private-account.repository';
import { BusinessAccountRepository } from './core/repositories/business-account.repository';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.Login) },
  {
    path: 'maintenance',
    loadComponent: () => import('./features/maintenance/maintenance-page').then(m => m.MaintenancePage),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard, maintenanceGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard-page/dashboard-page').then(m => m.DashboardPage),
  },
  {
    path: 'accounts/:id',
    canActivate: [authGuard, maintenanceGuard],
    loadComponent: () =>
      import('./features/movements/account-movements/account-movements').then(m => m.AccountMovements),
  },
  {
    path: 'profile',
    canActivate: [authGuard, maintenanceGuard],
    loadComponent: () => import('./features/profile/user-profile').then(m => m.UserProfile),
  },
  {
    path: 'private',
    canActivate: [authGuard],
    providers: [{ provide: AccountRepository, useClass: PrivateAccountRepository }],
    loadComponent: () =>
      import('./features/accounts/account-dashboard/account-dashboard').then(m => m.AccountDashboard),
    data: { title: 'Area Privati' },
  },
  {
    path: 'business',
    canActivate: [authGuard],
    providers: [{ provide: AccountRepository, useClass: BusinessAccountRepository }],
    loadComponent: () =>
      import('./features/accounts/account-dashboard/account-dashboard').then(m => m.AccountDashboard),
    data: { title: 'Area Business' },
  },
  {
    path: 'transfer/new',
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () => import('./features/transfers/transfer-form/transfer-form').then(m => m.TransferForm),
  },
  {
    path: 'transfer/multiple',
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () =>
      import('./features/transfers/multi-transfer-form/multi-transfer-form').then(m => m.MultiTransferForm),
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard('admin')],
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found-page').then(m => m.NotFoundPage),
  },
];
