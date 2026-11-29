import { ComponentFixture, TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { AccountMovements } from './account-movements';

describe('AccountMovements', () => {
  let component: AccountMovements;
  let fixture: ComponentFixture<AccountMovements>;
  let http: HttpTestingController;

  beforeEach(async () => {
    registerLocaleData(localeIt);
    await TestBed.configureTestingModule({
      imports: [AccountMovements],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountMovements);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.componentRef.setInput('id', 'ACC-002');
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('carica i movimenti del conto ricevuto come input', async () => {
    http.expectOne('/api/movements?accountId=ACC-002').flush([
      { id: 'MOV-007', accountId: 'ACC-002', date: '2026-04-22', description: 'Fattura cliente', amount: 4200, type: 'CREDIT', category: 'Lavoro' },
    ]);
    await fixture.whenStable();
    expect(component.state().movements.length).toBe(1);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Fattura cliente');
  });

  it('mostra un messaggio se la richiesta fallisce', async () => {
    http.expectOne('/api/movements?accountId=ACC-002').flush(null, { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(component.state().error).toBe(true);
  });
});
