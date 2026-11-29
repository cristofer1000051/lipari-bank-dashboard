import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { BankCurrencyPipe } from '../../pipes/bank-currency-pipe';
import { AccountType } from '../../../core/models/account.model';

// PRESENTATIONAL: nessun servizio iniettato.
// Riceve i dati con input() e avvisa il padre con output().
@Component({
  selector: 'app-balance-display',
  imports: [DatePipe, BankCurrencyPipe],
  templateUrl: './balance-display.html',
  styleUrl: './balance-display.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BalanceDisplay {
  // INPUT — i dati che arrivano dal padre
  readonly balance = input.required<number>();
  readonly accountName = input.required<string>();
  readonly lastUpdate = input.required<string>();
  readonly accountType = input.required<AccountType>();

  // OUTPUT — l'evento che va al padre (non porta dati: void)
  readonly refreshRequested = output<void>();

  onRefreshClick(): void {
    this.refreshRequested.emit();
  }
}
