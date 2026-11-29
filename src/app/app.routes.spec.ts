import { TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { AuthService } from './core/auth/auth.service';
import { MaintenanceService } from './core/maintenance/maintenance.service';
import { NotificationService } from './core/notifications/notification.service';
import { AdminLayout } from './features/admin/admin-layout/admin-layout';
import { AccountDashboard } from './features/accounts/account-dashboard/account-dashboard';
import { AccountMovements } from './features/movements/account-movements/account-movements';
import { TransferForm } from './features/transfers/transfer-form/transfer-form';
import { AccountRepository } from './core/repositories/account.repository';
import { PrivateAccountRepository } from './core/repositories/private-account.repository';
import { BusinessAccountRepository } from './core/repositories/business-account.repository';

describe('app routes', () => {
  let auth: AuthService;

  beforeEach(() => {
    registerLocaleData(localeIt);
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    auth = TestBed.inject(AuthService);
  });

  it('senza login /dashboard porta a /login con returnUrl', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    expect(TestBed.inject(Router).url).toBe('/login?returnUrl=%2Fdashboard');
  });

  it('con la manutenzione attiva /dashboard porta a /maintenance', async () => {
    auth.login('customer');
    TestBed.inject(MaintenanceService).maintenanceMode.set(true);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    expect(TestBed.inject(Router).url).toBe('/maintenance');
  });

  it('un cliente non può entrare in /admin', async () => {
    auth.login('customer');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });

  it('fuori da /admin le notifiche durano 3 secondi', () => {
    expect(TestBed.inject(NotificationService).duration).toBe(3000);
  });

  it('dentro /admin le notifiche durano 5 secondi', async () => {
    auth.login('admin');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin', AdminLayout);
    const adminService = harness.routeDebugElement!.injector.get(NotificationService);
    expect(adminService.duration).toBe(5000);
  });

  it('/private usa PrivateAccountRepository', async () => {
    auth.login('customer');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/private', AccountDashboard);
    const repository = harness.routeDebugElement!.injector.get(AccountRepository);
    expect(repository).toBeInstanceOf(PrivateAccountRepository);
  });

  it('/business usa BusinessAccountRepository', async () => {
    auth.login('customer');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/business', AccountDashboard);
    const repository = harness.routeDebugElement!.injector.get(AccountRepository);
    expect(repository).toBeInstanceOf(BusinessAccountRepository);
  });

  it('/accounts/:id passa il parametro all input id', async () => {
    auth.login('customer');
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/accounts/ACC-002', AccountMovements);
    expect(component.id()).toBe('ACC-002');
  });

  it('chiede conferma prima di lasciare un bonifico non salvato', async () => {
    auth.login('customer');
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const harness = await RouterTestingHarness.create();
    const transfer = await harness.navigateByUrl('/transfer/new', TransferForm);
    vi.spyOn(transfer, 'hasUnsavedChanges').mockReturnValue(true);

    await harness.navigateByUrl('/dashboard');

    expect(confirmSpy).toHaveBeenCalled();
    expect(TestBed.inject(Router).url).toBe('/transfer/new');
    confirmSpy.mockRestore();
  });
});
