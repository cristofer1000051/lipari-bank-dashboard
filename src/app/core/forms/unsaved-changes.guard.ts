import { CanDeactivateFn } from '@angular/router';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = component =>
  component.hasUnsavedChanges()
    ? confirm('Hai modifiche non salvate. Vuoi davvero uscire?')
    : true;
