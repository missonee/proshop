import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { selectAuthUser, selectIsAuthenticated } from '../../../store/auth/auth.selectors';
import { loadProducts } from '../../../store/product/product.actions';
import {
  PRODUCT_PAGE_SIZE,
  PRODUCT_SORT_ORDER,
} from '../../../features/products/constants/product.constants';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    AsyncPipe,
  ],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  protected readonly authUser$ = this.store.select(selectAuthUser);
  protected readonly isAuthenticated$ = this.store.select(selectIsAuthenticated);

  protected goToCatalog(): void {
    const currentPath = this.router.url.split(/[?#]/, 1)[0];

    if (currentPath === '/product-catalog') {
      this.store.dispatch(
        loadProducts({
          limit: PRODUCT_PAGE_SIZE,
          skip: 0,
          category: null,
          sortBy: null,
          order: PRODUCT_SORT_ORDER.ASC,
        }),
      );
    }
  }
}
