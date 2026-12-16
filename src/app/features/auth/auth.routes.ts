import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'auth',
    pathMatch: 'full',
    redirectTo: '/auth/sign-in',
  },
  {
    path: 'auth/sign-in',
    loadComponent: () => import('./auth').then(m => m.Auth),
    data: { authMode: 'sign-in' },
  },
  {
    path: 'auth/sign-up',
    loadComponent: () => import('./auth').then(m => m.Auth),
    data: { authMode: 'sign-up' },
  },
];
