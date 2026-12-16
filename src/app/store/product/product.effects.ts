import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';

import * as ProductActions from './product.actions';
import { ProductApi } from '../../core/services/api-product';
import {
  selectDeletedProductCategories,
  selectDeletedProductIds,
} from './product.selectors';
import { catchError, exhaustMap, map, of, switchMap, tap, withLatestFrom } from 'rxjs';

function getProductPageRange(
  displaySkip: number,
  displayLimit: number,
  deletedCount: number,
): { apiSkip: number; apiLimit: number } {
  if (deletedCount === 0) {
    return { apiSkip: displaySkip, apiLimit: displayLimit };
  }

  return {
    apiSkip: 0,
    apiLimit: displaySkip + displayLimit + deletedCount,
  };
}

@Injectable()
export class ProductEffects {
  private action$ = inject(Actions);
  private productApi = inject(ProductApi);
  private router = inject(Router);
  private store = inject(Store);

  loadProducts$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductActions.loadProducts),
      withLatestFrom(
        this.store.select(selectDeletedProductIds),
        this.store.select(selectDeletedProductCategories),
      ),
      switchMap(([{ limit, skip, category, sortBy, order }, deletedProductIds, deletedProductCategories]) => {
        const deletedCount = category
          ? deletedProductCategories.filter(
              deleted => deleted.category === category,
            ).length
          : deletedProductIds.length;
        const { apiSkip, apiLimit } = getProductPageRange(
          skip,
          limit,
          deletedCount,
        );
        const productsRequest = category
          ? this.productApi.getProductsByCategory(
              category,
              apiLimit,
              apiSkip,
              sortBy,
              order,
            )
          : this.productApi.getProducts(apiLimit, apiSkip, sortBy, order);

        return productsRequest.pipe(
          map(response =>
            ProductActions.loadProductsSuccess({
              response,
              skip,
              limit,
              category,
              sortBy,
              order,
            }),
          ),
          catchError(error =>
            of(ProductActions.loadProductsError({ error: error.message })),
          ),
        );
      }),
    ),
  );

  loadProductCategories$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductActions.loadProductCategories),
      switchMap(() =>
        this.productApi.getProductCategories().pipe(
          map(categories =>
            ProductActions.loadProductCategoriesSuccess({ categories }),
          ),
          catchError(error =>
            of(
              ProductActions.loadProductCategoriesFailure({
                error: error.message,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  loadProductById$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductActions.loadProductById),
      switchMap(({id}) =>
        this.productApi.getProductById(id).pipe(
          map((response) => ProductActions.loadProductByIdSuccess({ product: response })),
          catchError(error => of(ProductActions.loadProductByIdError({ error: error.message })))
        )
      )
    ));

  updateProduct$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductActions.updateProduct),
      switchMap(({ product }) =>
        this.productApi.updateProduct(product).pipe(
          map(product => ProductActions.updateProductSuccess({ product })),
          catchError(error =>
            of(ProductActions.updateProductError({ error: error.message }))
          )
        )
      )
    )
  );

  deleteProduct$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductActions.deleteProduct),
      exhaustMap(({ id }) =>
        this.productApi.deleteProduct(id).pipe(
          map(product => ProductActions.deleteProductSuccess({ product })),
          catchError(error =>
            of(ProductActions.deleteProductError({ error: error.message }))
          )
        )
      )
    )
  );

  navigateToUpdatedProduct$ = createEffect(
    () =>
      this.action$.pipe(
        ofType(ProductActions.updateProductSuccess),
        tap(({ product }) => {
          void this.router.navigate(['/product', product.id]);
        }),
      ),
    { dispatch: false },
  );

  navigateAfterDelete$ = createEffect(
    () =>
      this.action$.pipe(
        ofType(ProductActions.deleteProductSuccess),
        tap(() => {
          void this.router.navigate(['/product-catalog']);
        }),
      ),
    { dispatch: false },
  );
}