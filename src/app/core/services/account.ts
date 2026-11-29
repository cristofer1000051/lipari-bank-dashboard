import { Injectable } from '@angular/core';
import { Account } from '../models/account.model';

// Mock: al G9 lo sostituiamo con HttpClient verso JSON Server
const MOCK_ACCOUNTS: Account[] = [
  {
    id: 'ACC-001',
    name: 'Conto Principale',
    type: 'PRIVATE',
    balance: 12450,
    lastUpdate: '2026-05-07T10:30:00',
    iban: 'IT68D0300203280000400162854',
  },
  {
    id: 'ACC-002',
    name: 'Conto Business',
    type: 'BUSINESS',
    balance: 87320.5,
    lastUpdate: '2026-05-07T09:15:00',
    iban: 'IT60X0542811101000000123456',
  },
];

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  getAccount(id: string): Account | undefined {
    return MOCK_ACCOUNTS.find(account => account.id === id);
  }
}
