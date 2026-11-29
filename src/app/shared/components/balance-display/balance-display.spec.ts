import { ComponentFixture, TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';

import { BalanceDisplay } from './balance-display';

describe('BalanceDisplay', () => {
  let component: BalanceDisplay;
  let fixture: ComponentFixture<BalanceDisplay>;

  beforeEach(async () => {
    registerLocaleData(localeIt);
    await TestBed.configureTestingModule({
      imports: [BalanceDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(BalanceDisplay);
    component = fixture.componentInstance;
    // Gli input required vanno passati prima del primo render
    fixture.componentRef.setInput('balance', 12450);
    fixture.componentRef.setInput('accountName', 'Conto Principale');
    fixture.componentRef.setInput('lastUpdate', '2026-05-07T10:30:00');
    fixture.componentRef.setInput('accountType', 'PRIVATE');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mostra il saldo formattato', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('€ 12.450,00');
  });
});
