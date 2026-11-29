import { BankCurrencyPipe } from './bank-currency-pipe';

describe('BankCurrencyPipe', () => {
  const pipe = new BankCurrencyPipe();

  it('formatta un importo in stile italiano', () => {
    expect(pipe.transform(12450)).toBe('€ 12.450,00');
  });

  it('mette il punto delle migliaia anche sotto i 10.000', () => {
    expect(pipe.transform(2500)).toBe('€ 2.500,00');
  });

  it('gestisce gli importi negativi', () => {
    expect(pipe.transform(-850)).toBe('-€ 850,00');
  });

  it('mostra un trattino se il valore manca', () => {
    expect(pipe.transform(null)).toBe('—');
  });
});
