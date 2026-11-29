import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movement } from '../models/movement.model';

@Injectable({
  providedIn: 'root',
})
export class AccountMovementService {
  private readonly http = inject(HttpClient);

  getMovements(accountId: string): Observable<Movement[]> {
    return this.http.get<Movement[]>('/api/movements', { params: { accountId } });
  }

  getMovementById(id: string): Observable<Movement> {
    return this.http.get<Movement>(`/api/movements/${id}`);
  }
}
