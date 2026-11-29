import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';

import { authInterceptor } from './auth.interceptor';
import { timingInterceptor } from './timing.interceptor';
import { errorInterceptor } from './error.interceptor';
import { AuthService } from '../auth/auth.service';
import { NotificationService } from '../notifications/notification.service';

describe('pipeline degli interceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;

  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor, timingInterceptor, errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    vi.restoreAllMocks();
  });

  it('aggiunge il token Bearer', () => {
    http.get('/api/movements').subscribe();
    const req = controller.expectOne('/api/movements');
    expect(req.request.headers.get('Authorization')).toBe('Bearer mock-token');
    req.flush([]);
  });

  it('con 401 fa logout e porta al login', () => {
    const auth = TestBed.inject(AuthService);
    auth.login('customer');
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);

    http.get('/api/movements').subscribe({ error: () => undefined });
    controller.expectOne('/api/movements').flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(auth.isAuthenticated()).toBe(false);
    expect(navigate).toHaveBeenCalledWith(['/login'], expect.anything());
  });

  it('con 500 mostra una notifica di errore', () => {
    const notifications = TestBed.inject(NotificationService);
    const errorSpy = vi.spyOn(notifications, 'error');

    http.get('/api/movements').subscribe({ error: () => undefined });
    controller.expectOne('/api/movements').flush(null, { status: 500, statusText: 'Server Error' });

    expect(errorSpy).toHaveBeenCalled();
  });
});
