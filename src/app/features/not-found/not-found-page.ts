import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <main class="page">
      <h1>Pagina non trovata</h1>
      <p>L'indirizzo che hai aperto non esiste.</p>
      <a routerLink="/dashboard">Torna alla dashboard</a>
    </main>
  `,
  styles: `.page { max-width: 640px; margin: 48px auto; padding: 0 16px; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {}
