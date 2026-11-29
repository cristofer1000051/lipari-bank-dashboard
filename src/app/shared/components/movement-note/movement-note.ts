import { ChangeDetectionStrategy, Component, computed, inject, input, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-movement-note',
  template: `<span class="note" [innerHTML]="safeNote()"></span>`,
  styles: `.note { font-size: 13px; color: #475467; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovementNote {
  private readonly sanitizer = inject(DomSanitizer);

  readonly note = input.required<string>();

  protected readonly safeNote = computed(
    () => this.sanitizer.sanitize(SecurityContext.HTML, this.note()) ?? '',
  );
}
