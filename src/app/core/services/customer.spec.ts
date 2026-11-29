import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { CustomerService } from './customer';

describe('CustomerService', () => {
  let service: CustomerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('trova Mario Rossi per cognome', async () => {
    const customers = await firstValueFrom(service.search('rossi'));
    expect(customers.map(c => c.id)).toEqual(['USR-001']);
  });
});
