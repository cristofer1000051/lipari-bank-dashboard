import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MultiTransferForm } from './multi-transfer-form';

describe('MultiTransferForm', () => {
  let fixture: ComponentFixture<MultiTransferForm>;
  let component: MultiTransferForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultiTransferForm],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(MultiTransferForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('parte con un beneficiario', () => {
    expect(component.beneficiaries.length).toBe(1);
  });

  it('aggiunge e rimuove beneficiari, ma ne lascia sempre almeno uno', () => {
    component.addBeneficiary();
    expect(component.beneficiaries.length).toBe(2);
    component.removeBeneficiary(0);
    component.removeBeneficiary(0);
    expect(component.beneficiaries.length).toBe(1);
  });

  it('calcola il totale in tempo reale', () => {
    component.addBeneficiary();
    component.beneficiaries.at(0).controls.amount.setValue(100);
    component.beneficiaries.at(1).controls.amount.setValue(50.5);
    expect(component.totalAmount()).toBe(150.5);
  });
});
