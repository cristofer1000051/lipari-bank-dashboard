import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Movement } from '../../../core/models/movement.model';
import { BankCurrencyPipe } from '../../../shared/pipes/bank-currency-pipe';
import { MovementNote } from '../../../shared/components/movement-note/movement-note';

@Component({
  selector: 'app-movement-list',
  imports: [DatePipe, BankCurrencyPipe, MovementNote],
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
