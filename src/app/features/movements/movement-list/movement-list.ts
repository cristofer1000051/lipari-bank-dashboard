import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Movement } from '../../../core/models/movement.model';
import { BankCurrencyPipe } from '../../../shared/pipes/bank-currency-pipe';

// PRESENTATIONAL: mostra la lista che riceve, non sa da dove arrivano i dati.
@Component({
  selector: 'app-movement-list',
  imports: [DatePipe, BankCurrencyPipe],
  templateUrl: './movement-list.html',
  styleUrl: './movement-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovementList {
  readonly movements = input<Movement[]>([]);

  readonly movementSelected = output<Movement>();

  onMovementClick(movement: Movement): void {
    this.movementSelected.emit(movement);
  }
}
