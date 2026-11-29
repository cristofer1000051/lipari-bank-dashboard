import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { BranchService } from './branch';

describe('BranchService', () => {
  let service: BranchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BranchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('trova le filiali per città', async () => {
    const branches = await firstValueFrom(service.search('milano'));
    expect(branches.length).toBe(2);
  });

  it('restituisce tutte le filiali con il termine vuoto', async () => {
    const branches = await firstValueFrom(service.search(''));
    expect(branches.length).toBe(7);
  });
});
