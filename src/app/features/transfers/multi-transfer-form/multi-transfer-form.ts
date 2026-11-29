import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HasUnsavedChanges } from '../../../core/forms/unsaved-changes.guard';
import { futureDateValidator, IBAN_IT_PATTERN } from '../../../core/forms/transfer-validators';
import { NotificationService } from '../../../core/notifications/notification.service';
import { BankCurrencyPipe } from '../../../shared/pipes/bank-currency-pipe';

@Component({
  selector: 'app-multi-transfer-form',
  imports: [ReactiveFormsModule, RouterLink, BankCurrencyPipe],
  templateUrl: './multi-transfer-form.html',
  styleUrl: './multi-transfer-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MultiTransferForm implements HasUnsavedChanges {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly notifications = inject(NotificationService);

  protected readonly submitted = signal(false);

  readonly form = this.fb.group({
    description: ['', [Validators.required, Validators.maxLength(140)]],
    executionDate: ['', [Validators.required, futureDateValidator]],
    beneficiaries: this.fb.array([this.createBeneficiary()]),
  });

  get beneficiaries() {
    return this.form.controls.beneficiaries;
  }

  private readonly formValue = toSignal(this.form.valueChanges, { initialValue: this.form.value });

  readonly totalAmount = computed(() =>
    (this.formValue().beneficiaries ?? []).reduce((sum, b) => sum + (Number(b.amount) || 0), 0),
  );

  private createBeneficiary() {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      iban: ['', [Validators.required, Validators.pattern(IBAN_IT_PATTERN)]],
      amount: this.fb.control<number | null>(null, [
        Validators.required,
        Validators.min(0.01),
        Validators.max(50000),
      ]),
    });
  }

  addBeneficiary(): void {
    this.beneficiaries.push(this.createBeneficiary());
  }

  removeBeneficiary(index: number): void {
    if (this.beneficiaries.length > 1) {
      this.beneficiaries.removeAt(index);
    }
  }

  protected showError(index: number, field: 'name' | 'iban' | 'amount'): boolean {
    const control = this.beneficiaries.at(index).controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    console.log('Bonifico multiplo:', value);
    this.notifications.success(
      `Bonifico multiplo inviato a ${value.beneficiaries.length} beneficiari`,
    );
    this.beneficiaries.clear();
    this.addBeneficiary();
    this.form.reset();
    this.submitted.set(false);
  }

  hasUnsavedChanges(): boolean {
    return this.form.dirty;
  }
}
