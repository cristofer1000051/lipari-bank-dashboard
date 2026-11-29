import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Movement, MovementCategory } from '../../../core/models/movement.model';
import { MovementList } from '../movement-list/movement-list';

type CategoryFilter = 'Tutte' | MovementCategory;

// Mock: al G9 arrivano da JSON Server con HttpClient
const MOCK_MOVEMENTS: Movement[] = [
  { id: 'MOV-001', accountId: 'ACC-001', date: '2026-04-15', description: 'Stipendio Aprile', amount: 2500, type: 'CREDIT', category: 'Lavoro' },
  { id: 'MOV-002', accountId: 'ACC-001', date: '2026-04-16', description: 'Affitto Aprile', amount: -850, type: 'DEBIT', category: 'Casa' },
  { id: 'MOV-003', accountId: 'ACC-001', date: '2026-04-20', description: 'Spesa supermercato', amount: -127.45, type: 'DEBIT', category: 'Spese' },
  { id: 'MOV-004', accountId: 'ACC-001', date: '2026-04-22', description: 'Bolletta luce', amount: -92.4, type: 'DEBIT', category: 'Casa' },
  { id: 'MOV-005', accountId: 'ACC-001', date: '2026-04-25', description: 'Rimborso spese trasferta', amount: 150, type: 'CREDIT', category: 'Lavoro' },
  { id: 'MOV-006', accountId: 'ACC-001', date: '2026-04-28', description: 'Farmacia', amount: -23.9, type: 'DEBIT', category: 'Spese' },
];

// SMART: tiene i dati e lo stato dei filtri, poi passa alla lista
// solo i movimenti già filtrati.
@Component({
  selector: 'app-account-movements',
  imports: [MovementList],
  templateUrl: './account-movements.html',
  styleUrl: './account-movements.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountMovements {
  readonly movements = signal<Movement[]>(MOCK_MOVEMENTS);
  readonly searchTerm = signal('');
  readonly selectedCategory = signal<CategoryFilter>('Tutte');

  readonly categories: CategoryFilter[] = ['Tutte', 'Casa', 'Lavoro', 'Spese'];

  // Si ricalcola da solo quando cambia uno dei tre signal letti qui dentro
  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();
    return this.movements().filter(movement =>
      movement.description.toLowerCase().includes(term) &&
      (category === 'Tutte' || movement.category === category)
    );
  });

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onCategoryChange(event: Event): void {
    this.selectedCategory.set((event.target as HTMLSelectElement).value as CategoryFilter);
  }

  onMovementSelected(movement: Movement): void {
    console.log('Movimento selezionato:', movement.id);
    // G7: qui navigheremo al dettaglio con il Router
  }
}
