import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { AccountMovementService } from './account-movement';
import { Movement } from '../models/movement.model';

describe('AccountMovementService', () => {
  let service: AccountMovementService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AccountMovementService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('chiede i movimenti del conto con una GET', () => {
    const response: Movement[] = [
      { id: 'MOV-001', accountId: 'ACC-001', date: '2026-04-15', description: 'Stipendio', amount: 2500, type: 'CREDIT', category: 'Lavoro' },
    ];
    let result: Movement[] = [];

    service.getMovements('ACC-001').subscribe(movements => (result = movements));

    const req = http.expectOne('/api/movements?accountId=ACC-001');
    expect(req.request.method).toBe('GET');
    req.flush(response);
    expect(result).toEqual(response);
  });

  it('chiede un singolo movimento per id', () => {
    service.getMovementById('MOV-002').subscribe();
    const req = http.expectOne('/api/movements/MOV-002');
    expect(req.request.method).toBe('GET');
    req.flush({});
  });
});
