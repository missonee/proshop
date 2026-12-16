import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { loadProductById } from '../../../../store/product/product.actions';
import {
  selectError,
  selectLoading,
  selectProductById,
} from '../../../../store/product/product.selectors';
import { ProductForm } from '../product-form/product-form';

@Component({
  imports: [AsyncPipe, MatButtonModule, MatIconModule, ProductForm, RouterLink],
  selector: 'app-product-edit',
  styleUrl: './product-edit.scss',
  templateUrl: './product-edit.html',
})
export class ProductEdit implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  readonly product$ = this.store.select(selectProductById);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.store.dispatch(loadProductById({ id }));
  }
}
