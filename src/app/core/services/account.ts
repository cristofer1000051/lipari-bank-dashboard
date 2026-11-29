import { Injectable } from '@angular/core';
import { Account } from '../models/account.model';
import { MOCK_ACCOUNTS } from '../data/accounts.mock';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  getAccount(id: string): Account | undefined {
    return MOCK_ACCOUNTS.find(account => account.id === id);
  }
}
