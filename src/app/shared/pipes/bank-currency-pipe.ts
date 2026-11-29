import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'bankCurrency',
  pure: true, // default: ricalcola solo quando cambia il valore in ingresso
})
export class BankCurrencyPipe implements PipeTransform {
  // 12450 → "€ 12.450,00"   |   -850 → "-€ 850,00"   |   null → "—"
  transform(value: number | null | undefined, currency = 'EUR'): string {
    if (value === null || value === undefined) return '—';

    // Da solo, Intl con 'it-IT' scrive "12.450,00 €" (simbolo dopo)
    // e "2500,00 €" (senza punto sotto i 10.000). Per questo
    // formattiamo solo il numero e mettiamo noi il simbolo davanti.
    // 'de-DE' usa gli stessi separatori dell'italiano (. e ,)
    // ma mette il punto delle migliaia anche a 2.500.
    const number = new Intl.NumberFormat('de-DE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Math.abs(value));

    const symbol = new Intl.NumberFormat('it-IT', { style: 'currency', currency })
      .formatToParts(0)
      .find(part => part.type === 'currency')?.value ?? currency;

    const sign = value < 0 ? '-' : '';
    return `${sign}${symbol} ${number}`;
  }
}
