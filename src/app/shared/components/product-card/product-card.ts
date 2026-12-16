import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ProductSummary } from '../../../features/products/models/product';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectIsAuthenticated } from '../../../store/auth/auth.selectors';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  readonly product = input.required<ProductSummary>();
  private readonly store = inject(Store);
  readonly isAuthenticated = this.store.selectSignal(selectIsAuthenticated);
}
