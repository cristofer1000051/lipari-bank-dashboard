import { TestBed } from '@angular/core/testing';

import { NotificationService } from './notification.service';
import { NOTIFICATION_TOKEN } from './notification.config';

describe('NotificationService', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('rimuove la notifica dopo la durata configurata', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: NOTIFICATION_TOKEN, useValue: { position: 'top-right', duration: 3000, maxVisible: 3 } },
      ],
    });
    const service = TestBed.inject(NotificationService);

    service.success('Bonifico eseguito');
    expect(service.visible().length).toBe(1);

    vi.advanceTimersByTime(2999);
    expect(service.visible().length).toBe(1);

    vi.advanceTimersByTime(1);
    expect(service.visible().length).toBe(0);
  });

  it('mostra al massimo maxVisible notifiche', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: NOTIFICATION_TOKEN, useValue: { position: 'top-right', duration: 3000, maxVisible: 2 } },
      ],
    });
    const service = TestBed.inject(NotificationService);

    service.success('uno');
    service.warning('due');
    service.error('tre');

    expect(service.visible().map(n => n.message)).toEqual(['due', 'tre']);
  });
});
