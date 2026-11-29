import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-maintenance-page',
  template: `
    <main class="page">
      <h1>Servizio in manutenzione</h1>
      <p>Stiamo aggiornando i nostri sistemi. Riprova tra qualche minuto.</p>
    </main>
  `,
  styles: `.page { max-width: 640px; margin: 48px auto; padding: 0 16px; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaintenancePage {}
