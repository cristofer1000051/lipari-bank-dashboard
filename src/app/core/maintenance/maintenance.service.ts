import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MaintenanceService {
  readonly maintenanceMode = signal(false);
}
