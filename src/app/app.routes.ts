import { Routes } from '@angular/router';
import { authRoutes } from './features/auth/auth.routes';
import { productRoutes } from './features/products/product.routes';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'product-catalog',
    pathMatch: 'full',
  },
  ...productRoutes,
  ...authRoutes,
   {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFound),
  },
];
