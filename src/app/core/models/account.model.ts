export type AccountType = 'PRIVATE' | 'BUSINESS';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  iban: string;
  lastUpdate: string; // data ISO, es. '2026-05-07T10:30:00'
}
