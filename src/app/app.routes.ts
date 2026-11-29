import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { BranchSearch } from './features/admin/branch-search/branch-search';
import { CustomerSearch } from './features/admin/customer-search/customer-search';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'branches', component: BranchSearch },
  { path: 'customers', component: CustomerSearch },
  { path: '**', redirectTo: 'home' },
];
