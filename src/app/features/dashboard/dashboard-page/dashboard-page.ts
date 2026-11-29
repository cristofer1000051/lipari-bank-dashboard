import { Component } from '@angular/core';
import { CurrencyConverter } from '../currency-converter/currency-converter';
import { TickerWidget } from '../ticker-widget/ticker-widget';
import { AccountSummaryCard } from '../account-summary-card/account-summary-card';
import { AccountMovements } from '../../movements/account-movements/account-movements';

@Component({
  selector: 'app-dashboard-page',
  imports: [CurrencyConverter, TickerWidget, AccountSummaryCard, AccountMovements],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPage {}
