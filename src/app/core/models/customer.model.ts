import { AccountType } from './account.model';

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  fiscalCode: string;
  accountType: AccountType;
}
