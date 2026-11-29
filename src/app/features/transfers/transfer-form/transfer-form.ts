import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HasUnsavedChanges } from '../../../core/forms/unsaved-changes.guard';
import { futureDateValidator, IBAN_IT_PATTERN } from '../../../core/forms/transfer-validators';
import { IbanValidatorService } from '../../../core/forms/iban-validator.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import { BankCurrencyPipe } from '../../../shared/pipes/bank-currency-pipe';

@Component({
  selector: 'app-transfer-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './transfer-form.html',
  styleUrl: './transfer-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransferForm implements HasUnsavedChanges {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly ibanValidator = inject(IbanValidatorService);
  private readonly notifications = inject(NotificationService);
  private readonly currency = new BankCurrencyPipe();

  protected readonly submitted = signal(false);

  readonly form = this.fb.group({
    recipientName: ['', [Validators.required, Validators.minLength(3)]],
    recipientIban: this.fb.control('', {
      validators: [Validators.required, Validators.pattern(IBAN_IT_PATTERN)],
      asyncValidators: [this.ibanValidator.validateUnique.bind(this.ibanValidator)],
    }),
    amount: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0.01),
      Validators.max(50000),
    ]),
    description: ['', [Validators.required, Validators.maxLength(140)]],
    executionDate: ['', [Validators.required, futureDateValidator]],
  });

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.form.pending) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    console.log('Bonifico:', value);
    this.notifications.success(
      `Bonifico inviato a ${value.recipientName} su ${value.recipientIban} per ${this.currency.transform(value.amount)}`,
    );
    this.form.reset();
    this.submitted.set(false);
  }

  hasUnsavedChanges(): boolean {
    return this.form.dirty;
  }
}
