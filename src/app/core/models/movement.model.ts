export type MovementType = 'CREDIT' | 'DEBIT';
export type MovementCategory = 'Casa' | 'Lavoro' | 'Spese';

// Stessa forma dei movimenti in db.json: amount è negativo per i DEBIT
export interface Movement {
  id: string;
  accountId: string;
  date: string; // data ISO, es. '2026-04-15'
  description: string;
  amount: number;
  type: MovementType;
  category: MovementCategory;
  note?: string;
}
