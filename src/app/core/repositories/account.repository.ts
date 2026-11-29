import { Observable } from 'rxjs';
import { Account } from '../models/account.model';

export abstract class AccountRepository {
  abstract findAll(): Observable<Account[]>;
  abstract findById(id: string): Observable<Account | null>;
}
