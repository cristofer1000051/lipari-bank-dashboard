import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HasUnsavedChanges } from '../../../core/forms/unsaved-changes.guard';

@Component({
  selector: 'app-new-transfer',
  template: `
    <main class="page">
      <h1>Nuovo bonifico</h1>
      <label>
        Causale
        <input type="text" [value]="reason()" (input)="onReasonInput($event)" />
      </label>
    </main>
  `,
  styles: `.page { max-width: 640px; margin: 32px auto; padding: 0 16px; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewTransfer implements HasUnsavedChanges {
  protected readonly reason = signal('');

  onReasonInput(event: Event): void {
    this.reason.set((event.target as HTMLInputElement).value);
  }

  hasUnsavedChanges(): boolean {
    return this.reason().trim() !== '';
  }
}
