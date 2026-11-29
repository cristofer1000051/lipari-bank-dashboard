import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { delay, map, Observable, of } from 'rxjs';

const USED_IBANS = ['IT60X0542811101000000123456'];

@Injectable({
  providedIn: 'root',
})
export class IbanValidatorService {
  validateUnique(control: AbstractControl): Observable<ValidationErrors | null> {
    const iban = String(control.value ?? '').toUpperCase();
    return of(USED_IBANS.includes(iban)).pipe(
      delay(800),
      map(duplicated => (duplicated ? { duplicated: true } : null)),
    );
  }
}
