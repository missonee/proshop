import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ProductState } from "./product.reducer";

export const selectProductState = createFeatureSelector<ProductState>('products');
export const selectProducts = createSelector(
    selectProductState,
    (productsState) => productsState.products
);
export const selectProductTotal = createSelector(
    selectProductState,
    (productsState) => productsState.total
);
export const selectProductSkip = createSelector(
    selectProductState,
    (productsState) => productsState.skip
);
export const selectProductLimit = createSelector(
    selectProductState,
    (productsState) => productsState.limit
);
export const selectDeletedProductIds = createSelector(
    selectProductState,
    (productsState) => productsState.deletedProductIds
);
export const selectDeletedProductCategories = createSelector(
    selectProductState,
    (productsState) => productsState.deletedProductCategories
);
export const selectProductCategories = createSelector(
    selectProductState,
    (productsState) => productsState.categories
);
export const selectProductCategory = createSelector(
    selectProductState,
    (productsState) => productsState.category
);
export const selectProductSortBy = createSelector(
    selectProductState,
    (productsState) => productsState.sortBy
);
export const selectProductSortOrder = createSelector(
    selectProductState,
    (productsState) => productsState.sortOrder
);
export const selectProductCategoriesError = createSelector(
    selectProductState,
    (productsState) => productsState.categoriesError
);
export const selectProductById = createSelector(
    selectProductState,
    (productsState) => productsState.selectedProduct
);

export const selectError = createSelector(
    selectProductState,
    (productsState) => productsState.error
);
export const selectLoading = createSelector(
    selectProductState,
    (productsState) => productsState.loading
);

