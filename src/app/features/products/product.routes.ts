import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const productRoutes: Routes = [
  {
    path: 'product-catalog',
    loadComponent: () =>
      import('./components/product-catalog/product-catalog').then(m => m.ProductCatalog),
  },
  {
    path: 'product/:id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/product-edit/product-edit').then(m => m.ProductEdit),
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./components/product-view/product-view').then(m => m.ProductView),
  },
];
