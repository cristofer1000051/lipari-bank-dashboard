import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

import { IbanValidatorService } from './iban-validator.service';

describe('IbanValidatorService', () => {
  let service: IbanValidatorService;

  beforeEach(() => {
    service = TestBed.inject(IbanValidatorService);
  });

  it('segnala un IBAN già usato', async () => {
    const result = await firstValueFrom(service.validateUnique(new FormControl('IT60X0542811101000000123456')));
    expect(result).toEqual({ duplicated: true });
  });

  it('accetta un IBAN nuovo', async () => {
    const result = await firstValueFrom(service.validateUnique(new FormControl('IT68D0300203280000400162854')));
    expect(result).toBeNull();
  });
});
