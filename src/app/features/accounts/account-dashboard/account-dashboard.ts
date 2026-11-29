import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { AccountRepository } from '../../../core/repositories/account.repository';
import { BankCurrencyPipe } from '../../../shared/pipes/bank-currency-pipe';

@Component({
  selector: 'app-account-dashboard',
  imports: [BankCurrencyPipe],
  templateUrl: './account-dashboard.html',
  styleUrl: './account-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountDashboard {
  private readonly repository = inject(AccountRepository);

  protected readonly title: string = inject(ActivatedRoute).snapshot.data['title'] ?? 'Conti';
  protected readonly accounts = toSignal(this.repository.findAll());
}
