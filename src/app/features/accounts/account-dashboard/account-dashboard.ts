import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { AccountRepository } from '../../../core/repositories/account.repository';
import { BankCurrencyPipe } from '../../../shared/pipes/bank-currency-pipe';

@Component({
  selector: 'app-account-dashboard',
  imports: [BankCurrencyPipe, RouterLink],
  templateUrl: './account-dashboard.html',
  styleUrl: './account-dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountDashboard {
  private readonly repository = inject(AccountRepository);

  readonly title = input('Conti');
  protected readonly accounts = toSignal(this.repository.findAll());
}
