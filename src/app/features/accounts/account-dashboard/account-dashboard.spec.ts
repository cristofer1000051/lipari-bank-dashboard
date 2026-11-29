import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { AccountDashboard } from './account-dashboard';
import { AccountRepository } from '../../../core/repositories/account.repository';
import { Account } from '../../../core/models/account.model';

const ACCOUNTS: Account[] = [
  { id: 'X-1', name: 'Conto Test', type: 'PRIVATE', balance: 100, iban: 'IT00TEST', lastUpdate: '2026-05-07T10:30:00' },
];

describe('AccountDashboard', () => {
  let fixture: ComponentFixture<AccountDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountDashboard],
      providers: [
        provideRouter([]),
        { provide: AccountRepository, useValue: { findAll: () => of(ACCOUNTS), findById: () => of(null) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountDashboard);
    await fixture.whenStable();
  });

  it('mostra i conti forniti dal repository iniettato', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Conto Test');
  });
});
