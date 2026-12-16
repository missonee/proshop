import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

import {
  deleteProduct,
  loadProductById,
} from '../../../../store/product/product.actions';
import {
  selectError,
  selectLoading,
  selectProductById,
} from '../../../../store/product/product.selectors';
import { Product } from '../../models/product';
import { selectIsAuthenticated } from '../../../../store/auth/auth.selectors';

@Component({
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    AsyncPipe,
  ],
  selector: 'app-product-view',
  styleUrl: './product-view.scss',
  templateUrl: './product-view.html',
})
export class ProductView implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  product$: Observable<Product | null> = this.store.select(selectProductById);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);
  readonly isAuthenticated = this.store.selectSignal(selectIsAuthenticated);
  readonly confirmingDelete = signal(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.store.dispatch(loadProductById({ id: Number(id) }));
    }
  }

  requestDelete(): void {
    if (this.isAuthenticated()) {
      this.confirmingDelete.set(true);
    }
  }

  cancelDelete(): void {
    this.confirmingDelete.set(false);
  }

  confirmDelete(id: number): void {
    if (this.isAuthenticated()) {
      this.store.dispatch(deleteProduct({ id }));
    }
  }
}
