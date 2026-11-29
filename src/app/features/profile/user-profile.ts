import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-user-profile',
  template: `
    <main class="page">
      <h1>Profilo</h1>
      @if (user(); as user) {
        <dl>
          <dt>Nome</dt>
          <dd>{{ user.firstName }} {{ user.lastName }}</dd>
          <dt>Email</dt>
          <dd>{{ user.email }}</dd>
          <dt>Codice cliente</dt>
          <dd>{{ user.id }}</dd>
          <dt>Ruolo</dt>
          <dd>{{ user.role }}</dd>
        </dl>
      }
    </main>
  `,
  styles: `
    .page { max-width: 640px; margin: 32px auto; padding: 0 16px; }
    dt { font-weight: 600; margin-top: 12px; }
    dd { margin: 4px 0 0; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfile {
  protected readonly user = inject(AuthService).currentUser;
}
