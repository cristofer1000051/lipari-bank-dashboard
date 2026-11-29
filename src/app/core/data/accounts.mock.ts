import { Account } from '../models/account.model';

export const MOCK_ACCOUNTS: Account[] = [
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
  {
    id: 'ACC-003',
    name: 'Conto Risparmio',
    type: 'PRIVATE',
    balance: 5300,
    lastUpdate: '2026-05-06T18:00:00',
    iban: 'IT02L1234512345123456789012',
  },
  {
    id: 'ACC-004',
    name: 'Conto Studio Tecnico',
    type: 'BUSINESS',
    balance: 23150.75,
    lastUpdate: '2026-05-06T17:45:00',
    iban: 'IT40S0542811101000000654321',
  },
];
