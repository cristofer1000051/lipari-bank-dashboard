import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Movement, MovementCategory } from '../../../core/models/movement.model';
import { MOCK_MOVEMENTS } from '../../../core/data/movements.mock';
import { MovementList } from '../movement-list/movement-list';

type CategoryFilter = 'Tutte' | MovementCategory;

@Component({
  selector: 'app-account-movements',
  imports: [MovementList],
  templateUrl: './account-movements.html',
  styleUrl: './account-movements.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountMovements {
  readonly id = input('ACC-001');

  readonly movements = computed(() => MOCK_MOVEMENTS.filter(m => m.accountId === this.id()));
  readonly searchTerm = signal('');
  readonly selectedCategory = signal<CategoryFilter>('Tutte');

  readonly categories: CategoryFilter[] = ['Tutte', 'Casa', 'Lavoro', 'Spese'];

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
  }
}
