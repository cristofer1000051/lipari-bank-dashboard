import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { NOTIFICATION_TOKEN } from './core/notifications/notification.config';
import { authInterceptor } from './core/http/auth.interceptor';
import { timingInterceptor } from './core/http/timing.interceptor';
import { errorInterceptor } from './core/http/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor, timingInterceptor, errorInterceptor])),
    { provide: NOTIFICATION_TOKEN, useValue: { position: 'top-right', duration: 3000, maxVisible: 3 } },
  ]
};
