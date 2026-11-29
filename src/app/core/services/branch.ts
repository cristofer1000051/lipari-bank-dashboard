import { Injectable } from '@angular/core';
import { delay, map, Observable, of } from 'rxjs';
import { Branch } from '../models/branch.model';

const MOCK_BRANCHES: Branch[] = [
  { id: 'BR-001', name: 'Filiale Milano Centro', city: 'Milano', address: 'Via Roma 1' },
  { id: 'BR-002', name: 'Filiale Milano Brera', city: 'Milano', address: 'Via Brera 5' },
  { id: 'BR-003', name: 'Filiale Roma EUR', city: 'Roma', address: 'Viale Europa 100' },
  { id: 'BR-004', name: 'Filiale Torino Crocetta', city: 'Torino', address: 'Corso Re Umberto 50' },
  { id: 'BR-005', name: 'Filiale Napoli Chiaia', city: 'Napoli', address: 'Via Chiaia 210' },
  { id: 'BR-006', name: 'Filiale Palermo Politeama', city: 'Palermo', address: 'Via Libertà 32' },
  { id: 'BR-007', name: 'Filiale Bologna Maggiore', city: 'Bologna', address: 'Piazza Maggiore 6' },
];

@Injectable({
  providedIn: 'root',
})
export class BranchService {
  search(term: string): Observable<Branch[]> {
    const text = term.trim().toLowerCase();
    return of(MOCK_BRANCHES).pipe(
      delay(500),
      map(branches =>
        branches.filter(
          branch =>
            branch.name.toLowerCase().includes(text) || branch.city.toLowerCase().includes(text),
        ),
      ),
    );
  }
}
