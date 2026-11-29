import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { NOTIFICATION_TOKEN } from './core/notifications/notification.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: NOTIFICATION_TOKEN, useValue: { position: 'top-right', duration: 3000, maxVisible: 3 } },
  ]
};
