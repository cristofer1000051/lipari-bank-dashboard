import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { TransferForm } from './transfer-form';
import { IbanValidatorService } from '../../../core/forms/iban-validator.service';

describe('TransferForm', () => {
  let fixture: ComponentFixture<TransferForm>;
  let component: TransferForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransferForm],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: IbanValidatorService, useValue: { validateUnique: () => of(null) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TransferForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('il form è invalido quando è vuoto', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('l IBAN IT123 non passa la validazione pattern', () => {
    const iban = component.form.controls.recipientIban;
    iban.setValue('IT123');
    expect(iban.hasError('pattern')).toBe(true);
  });

  it('l IBAN IT60X0542811101000000123456 passa la validazione pattern', () => {
    const iban = component.form.controls.recipientIban;
    iban.setValue('IT60X0542811101000000123456');
    expect(iban.hasError('pattern')).toBe(false);
    expect(iban.valid).toBe(true);
  });

  it('il pulsante Invia è disabilitato se il form è invalido', () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button[type=submit]');
    expect(button?.disabled).toBe(true);
  });

  it('un importo maggiore di 50.000 fallisce il validatore max', () => {
    const amount = component.form.controls.amount;
    amount.setValue(50000.01);
    expect(amount.hasError('max')).toBe(true);
    amount.setValue(50000);
    expect(amount.hasError('max')).toBe(false);
  });

  it('rifiuta una data nel passato', () => {
    const date = component.form.controls.executionDate;
    date.setValue('2020-01-01');
    expect(date.hasError('pastDate')).toBe(true);
  });

  it('con tutti i campi corretti il pulsante Invia si abilita', async () => {
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    component.form.setValue({
      recipientName: 'Giulia Bianchi',
      recipientIban: 'IT68D0300203280000400162854',
      amount: 150,
      description: 'Affitto',
      executionDate: tomorrow,
    });
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button[type=submit]');
    expect(component.form.valid).toBe(true);
    expect(button?.disabled).toBe(false);
  });

  it('segnala modifiche non salvate quando il form è dirty', () => {
    expect(component.hasUnsavedChanges()).toBe(false);
    component.form.controls.recipientName.markAsDirty();
    expect(component.hasUnsavedChanges()).toBe(true);
  });
});
