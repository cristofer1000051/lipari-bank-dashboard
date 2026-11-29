import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const IBAN_IT_PATTERN = /^IT\d{2}[A-Z]\d{22}$/;

export const futureDateValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value as string;
  if (!value) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosen = new Date(`${value}T00:00:00`);
  return chosen >= today ? null : { pastDate: true };
};
