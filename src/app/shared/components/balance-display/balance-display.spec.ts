import { ComponentFixture, TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';

import { BalanceDisplay } from './balance-display';

describe('BalanceDisplay', () => {
  let component: BalanceDisplay;
  let fixture: ComponentFixture<BalanceDisplay>;
  let element: HTMLElement;

  beforeEach(async () => {
    registerLocaleData(localeIt);
    await TestBed.configureTestingModule({
      imports: [BalanceDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(BalanceDisplay);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    fixture.componentRef.setInput('balance', 12450);
    fixture.componentRef.setInput('accountName', 'Conto Principale');
    fixture.componentRef.setInput('lastUpdate', '2026-05-07T10:30:00');
    fixture.componentRef.setInput('accountType', 'PRIVATE');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mostra il saldo formattato con BankCurrencyPipe', () => {
    expect(element.querySelector('.balance')?.textContent?.trim()).toBe('€ 12.450,00');
  });

  it('non mostra l avviso con saldo positivo', () => {
    expect(element.textContent).not.toContain('Saldo negativo');
  });

  it('mostra l avviso "Saldo negativo" se il saldo è minore di zero', async () => {
    fixture.componentRef.setInput('balance', -50);
    await fixture.whenStable();
    expect(element.textContent).toContain('Saldo negativo');
  });

  it('il click su "Aggiorna" emette refreshRequested', () => {
    const emitted = vi.fn();
    component.refreshRequested.subscribe(emitted);

    element.querySelector<HTMLButtonElement>('button')!.click();

    expect(emitted).toHaveBeenCalledTimes(1);
  });
});
