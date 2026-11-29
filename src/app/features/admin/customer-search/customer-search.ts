import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map, startWith, switchMap, tap } from 'rxjs';
import { Customer } from '../../../core/models/customer.model';
import { CustomerService } from '../../../core/services/customer';

interface CustomerSearchState {
  loading: boolean;
  customers: Customer[];
}

@Component({
  selector: 'app-customer-search',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-search.html',
  styleUrl: './customer-search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerSearch {
  private readonly customerService = inject(CustomerService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly searchControl = new FormControl('');

  private readonly results$ = this.searchControl.valueChanges.pipe(
    tap(() => console.log('emission')),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(term =>
      this.customerService.search(term ?? '').pipe(
        map((customers): CustomerSearchState => ({ loading: false, customers })),
        startWith<CustomerSearchState>({ loading: true, customers: [] }),
      ),
    ),
    takeUntilDestroyed(this.destroyRef),
  );

  protected readonly results = toSignal(this.results$, {
    initialValue: { loading: false, customers: [] } as CustomerSearchState,
  });
}
