import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { AccountService } from '../../../core/services/account';
import { BalanceDisplay } from '../../../shared/components/balance-display/balance-display';

// SMART: inietta il servizio, prende i dati e decide cosa fare.
@Component({
  selector: 'app-account-summary-card',
  imports: [BalanceDisplay],
  templateUrl: './account-summary-card.html',
  styleUrl: './account-summary-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountSummaryCard {
  private readonly accountService = inject(AccountService);

  readonly accountId = input.required<string>();

  // Quando cambia accountId, il conto viene ricalcolato
  readonly account = computed(() => this.accountService.getAccount(this.accountId()));

  onRefresh(): void {
    console.log('Aggiornamento richiesto per il conto', this.accountId());
  }
}
