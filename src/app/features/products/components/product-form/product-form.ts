import { Component, inject, input, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';

import { Product } from '../../models/product';
import {
  updateProduct,
} from '../../../../store/product/product.actions';
import {
  selectError,
  selectLoading,
} from '../../../../store/product/product.selectors';
import { AsyncPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-product-form',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    AsyncPipe,
    RouterLink,
  ],
  styleUrl: './product-form.scss',
  templateUrl: './product-form.html',
})
export class ProductForm implements OnInit {
  private readonly store = inject(Store);

  readonly product = input.required<Product>();
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);

  readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)],
    }),
  });

  ngOnInit(): void {
    const product = this.product();
    this.form.reset({
      title: product.title,
      description: product.description,
      price: product.price,
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const updatedProduct: Product = {
      ...this.product(),
      title: values.title.trim(),
      description: values.description.trim(),
      price: values.price,
    };

    this.store.dispatch(updateProduct({ product: updatedProduct }));
  }
}
