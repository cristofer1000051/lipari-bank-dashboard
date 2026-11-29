import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { BranchService } from '../../../core/services/branch';

@Component({
  selector: 'app-branch-search',
  imports: [ReactiveFormsModule],
  templateUrl: './branch-search.html',
  styleUrl: './branch-search.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BranchSearch {
  private readonly branchService = inject(BranchService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly searchControl = new FormControl('');

  protected readonly branches = toSignal(
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter(t => (t ?? '').length >= 2 || t === ''),
      switchMap(t => this.branchService.search(t ?? '')),
      takeUntilDestroyed(this.destroyRef),
    ),
    { initialValue: [] },
  );
}
