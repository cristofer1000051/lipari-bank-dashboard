import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MaintenanceService } from './maintenance.service';

export const maintenanceGuard: CanActivateFn = () => {
  const maintenance = inject(MaintenanceService);
  const router = inject(Router);
  return maintenance.maintenanceMode() ? router.parseUrl('/maintenance') : true;
};
