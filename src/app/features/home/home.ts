import { Component } from '@angular/core';
import { CurrencyConverter } from '../dashboard/currency-converter/currency-converter';
import { TickerWidget } from '../dashboard/ticker-widget/ticker-widget';
import { AccountSummaryCard } from '../dashboard/account-summary-card/account-summary-card';
import { AccountMovements } from '../movements/account-movements/account-movements';

@Component({
  selector: 'app-home',
  imports: [CurrencyConverter, TickerWidget, AccountSummaryCard, AccountMovements],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
