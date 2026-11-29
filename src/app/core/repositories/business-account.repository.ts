import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Account } from '../models/account.model';
import { MOCK_ACCOUNTS } from '../data/accounts.mock';
import { AccountRepository } from './account.repository';

@Injectable()
export class BusinessAccountRepository extends AccountRepository {
  private readonly accounts = MOCK_ACCOUNTS.filter(account => account.type === 'BUSINESS');

  override findAll(): Observable<Account[]> {
    return of(this.accounts).pipe(delay(200));
  }

  override findById(id: string): Observable<Account | null> {
    return of(this.accounts.find(account => account.id === id) ?? null).pipe(delay(200));
  }
}
