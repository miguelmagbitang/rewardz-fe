// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.Login)
  },
  {
    path: '',
    loadComponent: () => import('./layout/layout').then(m => m.Layout),
    children: [
      { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'campaigns', loadComponent: () => import('./campaigns/campaigns').then(m => m.Campaigns) },
      { path: 'rewards', loadComponent: () => import('./rewards/rewards').then(m => m.Rewards) },
      { path: 'transactions', loadComponent: () => import('./transactions/transactions').then(m => m.Transactions) },
      { path: 'tenants', loadComponent: () => import('./tenants/tenants').then(m => m.Tenants) },
      { path: 'users', loadComponent: () => import('./users/users').then(m => m.Users) },
    ]
  },
  { path: '**', redirectTo: 'login' }
];
