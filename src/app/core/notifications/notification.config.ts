import { InjectionToken } from '@angular/core';

export interface NotificationConfig {
  position: 'top-right' | 'bottom-right';
  duration: number;
  maxVisible: number;
}

export const DEFAULT_NOTIFICATION_CONFIG: NotificationConfig = {
  position: 'top-right',
  duration: 3000,
  maxVisible: 3,
};

export const NOTIFICATION_TOKEN = new InjectionToken<NotificationConfig>('NOTIFICATION_CONFIG', {
  providedIn: 'root',
  factory: () => DEFAULT_NOTIFICATION_CONFIG,
});
