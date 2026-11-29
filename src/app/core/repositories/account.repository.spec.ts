import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { AccountRepository } from './account.repository';
import { PrivateAccountRepository } from './private-account.repository';
import { BusinessAccountRepository } from './business-account.repository';

describe('AccountRepository', () => {
  it('con PrivateAccountRepository restituisce solo conti PRIVATE', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: AccountRepository, useClass: PrivateAccountRepository }],
    });
    const accounts = await firstValueFrom(TestBed.inject(AccountRepository).findAll());
    expect(accounts.length).toBeGreaterThan(0);
    expect(accounts.every(a => a.type === 'PRIVATE')).toBe(true);
  });

  it('con BusinessAccountRepository restituisce solo conti BUSINESS', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: AccountRepository, useClass: BusinessAccountRepository }],
    });
    const accounts = await firstValueFrom(TestBed.inject(AccountRepository).findAll());
    expect(accounts.length).toBeGreaterThan(0);
    expect(accounts.every(a => a.type === 'BUSINESS')).toBe(true);
  });

  it('findById restituisce null per un conto di un altro tipo', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: AccountRepository, useClass: PrivateAccountRepository }],
    });
    const account = await firstValueFrom(TestBed.inject(AccountRepository).findById('ACC-002'));
    expect(account).toBeNull();
  });
});
