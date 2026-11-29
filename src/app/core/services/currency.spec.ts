import { TestBed } from '@angular/core/testing';

import { Currency } from './currency';

describe('Currency', () => {
  let service: Currency;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Currency);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('ha i tassi iniziali corretti', () => {
    expect(service.rates()).toEqual({ USD: 1.08, GBP: 0.86, CHF: 0.95, JPY: 162.5 });
  });

  it('sortedRates restituisce i tassi in ordine alfabetico', () => {
    expect(service.sortedRates().map(([symbol]) => symbol)).toEqual(['CHF', 'GBP', 'JPY', 'USD']);
  });

  it('aggiornare un tasso aggiorna il signal con un nuovo oggetto', () => {
    const before = service.rates();

    service.updateRate('USD', 1.1);

    expect(service.rates()['USD']).toBe(1.1);
    expect(service.rates()).not.toBe(before);
    expect(before['USD']).toBe(1.08);
  });

  it('sortedRates si ricalcola quando arriva un nuovo tasso', () => {
    service.updateRate('AUD', 1.65);
    expect(service.sortedRates()[0]).toEqual(['AUD', 1.65]);
  });
});
