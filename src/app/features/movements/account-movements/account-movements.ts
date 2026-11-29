import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Movement, MovementCategory } from '../../../core/models/movement.model';
import { AccountMovementService } from '../../../core/services/account-movement';
import { MovementList } from '../movement-list/movement-list';

type CategoryFilter = 'Tutte' | MovementCategory;

interface MovementsState {
  loading: boolean;
  error: boolean;
  movements: Movement[];
}

@Component({
  selector: 'app-account-movements',
  imports: [MovementList],
  templateUrl: './account-movements.html',
  styleUrl: './account-movements.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountMovements {
  private readonly movementService = inject(AccountMovementService);

  readonly id = input('ACC-001');

  readonly state = toSignal(
    toObservable(this.id).pipe(
      switchMap(id =>
        this.movementService.getMovements(id).pipe(
          map((movements): MovementsState => ({ loading: false, error: false, movements })),
          startWith<MovementsState>({ loading: true, error: false, movements: [] }),
          catchError(() => of<MovementsState>({ loading: false, error: true, movements: [] })),
        ),
      ),
    ),
    { initialValue: { loading: true, error: false, movements: [] } as MovementsState },
  );

  readonly searchTerm = signal('');
  readonly selectedCategory = signal<CategoryFilter>('Tutte');

  readonly categories: CategoryFilter[] = ['Tutte', 'Casa', 'Lavoro', 'Spese'];

  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();
    return this.state().movements.filter(movement =>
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
