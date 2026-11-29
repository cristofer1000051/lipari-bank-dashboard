import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { NotificationService } from './core/notifications/notification.service';
import { AdminLayout } from './features/admin/admin-layout/admin-layout';
import { AccountDashboard } from './features/accounts/account-dashboard/account-dashboard';
import { AccountRepository } from './core/repositories/account.repository';
import { PrivateAccountRepository } from './core/repositories/private-account.repository';
import { BusinessAccountRepository } from './core/repositories/business-account.repository';

describe('app routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('fuori da /admin le notifiche durano 3 secondi', () => {
    expect(TestBed.inject(NotificationService).duration).toBe(3000);
  });

  it('dentro /admin le notifiche durano 5 secondi', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin', AdminLayout);
    const adminService = harness.routeDebugElement!.injector.get(NotificationService);
    expect(adminService.duration).toBe(5000);
  });

  it('/private usa PrivateAccountRepository', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/private', AccountDashboard);
    const repository = harness.routeDebugElement!.injector.get(AccountRepository);
    expect(repository).toBeInstanceOf(PrivateAccountRepository);
  });

  it('/business usa BusinessAccountRepository', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/business', AccountDashboard);
    const repository = harness.routeDebugElement!.injector.get(AccountRepository);
    expect(repository).toBeInstanceOf(BusinessAccountRepository);
  });
});
