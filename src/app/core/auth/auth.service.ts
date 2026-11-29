import { computed, Injectable, signal } from '@angular/core';

export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}

const USERS: Record<UserRole, User> = {
  customer: { id: 'USR-001', firstName: 'Mario', lastName: 'Rossi', email: 'mario.rossi@example.com', role: 'customer' },
  admin: { id: 'ADM-001', firstName: 'Laura', lastName: 'Neri', email: 'laura.neri@example.com', role: 'admin' },
};

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly _currentUser = signal<User | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this._currentUser() !== null);

  login(role: UserRole): User {
    const user = USERS[role];
    this._currentUser.set(user);
    return user;
  }

  logout(): void {
    this._currentUser.set(null);
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn();
  }

  getCurrentUser(): User | null {
    return this._currentUser();
  }
}
