import { Movement } from '../models/movement.model';

export const MOCK_MOVEMENTS: Movement[] = [
  { id: 'MOV-001', accountId: 'ACC-001', date: '2026-04-15', description: 'Stipendio Aprile', amount: 2500, type: 'CREDIT', category: 'Lavoro' },
  { id: 'MOV-002', accountId: 'ACC-001', date: '2026-04-16', description: 'Affitto Aprile', amount: -850, type: 'DEBIT', category: 'Casa' },
  { id: 'MOV-003', accountId: 'ACC-001', date: '2026-04-20', description: 'Spesa supermercato', amount: -127.45, type: 'DEBIT', category: 'Spese' },
  { id: 'MOV-004', accountId: 'ACC-001', date: '2026-04-22', description: 'Bolletta luce', amount: -92.4, type: 'DEBIT', category: 'Casa' },
  { id: 'MOV-005', accountId: 'ACC-001', date: '2026-04-25', description: 'Rimborso spese trasferta', amount: 150, type: 'CREDIT', category: 'Lavoro' },
  { id: 'MOV-006', accountId: 'ACC-001', date: '2026-04-28', description: 'Farmacia', amount: -23.9, type: 'DEBIT', category: 'Spese' },
  { id: 'MOV-007', accountId: 'ACC-002', date: '2026-04-22', description: 'Fattura cliente Verdi SRL', amount: 4200, type: 'CREDIT', category: 'Lavoro' },
  { id: 'MOV-008', accountId: 'ACC-002', date: '2026-04-25', description: 'Pagamento fornitore Bianchi SPA', amount: -1850, type: 'DEBIT', category: 'Lavoro' },
  { id: 'MOV-009', accountId: 'ACC-003', date: '2026-04-30', description: 'Giroconto risparmio', amount: 300, type: 'CREDIT', category: 'Spese' },
  { id: 'MOV-010', accountId: 'ACC-004', date: '2026-04-18', description: 'Affitto studio', amount: -1200, type: 'DEBIT', category: 'Casa' },
];
