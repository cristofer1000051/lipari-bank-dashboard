import { Injectable } from '@angular/core';
import { delay, map, Observable, of } from 'rxjs';
import { Customer } from '../models/customer.model';

const MOCK_CUSTOMERS: Customer[] = [
  { id: 'USR-001', firstName: 'Mario', lastName: 'Rossi', fiscalCode: 'RSSMRA80A01H501Z', accountType: 'PRIVATE' },
  { id: 'USR-002', firstName: 'Giulia', lastName: 'Bianchi', fiscalCode: 'BNCGLI85M41F205X', accountType: 'PRIVATE' },
  { id: 'USR-003', firstName: 'Luca', lastName: 'Verdi', fiscalCode: 'VRDLCU78C15L219K', accountType: 'BUSINESS' },
  { id: 'USR-004', firstName: 'Francesca', lastName: 'Russo', fiscalCode: 'RSSFNC90D52F839T', accountType: 'PRIVATE' },
  { id: 'USR-005', firstName: 'Alessandro', lastName: 'Ferrari', fiscalCode: 'FRRLSN82E10A944Q', accountType: 'BUSINESS' },
  { id: 'USR-006', firstName: 'Chiara', lastName: 'Esposito', fiscalCode: 'SPSCHR88H63F839W', accountType: 'PRIVATE' },
  { id: 'USR-007', firstName: 'Marco', lastName: 'Romano', fiscalCode: 'RMNMRC75L20G273P', accountType: 'BUSINESS' },
  { id: 'USR-008', firstName: 'Sara', lastName: 'Colombo', fiscalCode: 'CLMSRA92P44F205J', accountType: 'PRIVATE' },
  { id: 'USR-009', firstName: 'Davide', lastName: 'Ricci', fiscalCode: 'RCCDVD84S05A662N', accountType: 'BUSINESS' },
];

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  search(term: string): Observable<Customer[]> {
    const text = term.trim().toLowerCase();
    return of(MOCK_CUSTOMERS).pipe(
      delay(500),
      map(customers =>
        customers.filter(customer =>
          `${customer.firstName} ${customer.lastName} ${customer.fiscalCode}`
            .toLowerCase()
            .includes(text),
        ),
      ),
    );
  }
}
