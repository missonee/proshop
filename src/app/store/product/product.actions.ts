import { createAction, props } from "@ngrx/store";
import {
    Product,
    ProductCategory,
    ProductDeleteResponse,
    ProductListResponse,
} from "../../features/products/models/product";
import {
    ProductSortField,
    ProductSortOrder,
} from "../../features/products/constants/product.constants";

//Product Catalog Actions
export const loadProducts = createAction(
    '[Product Catalog] Load Products',
    props<{
        limit: number;
        skip: number;
        category: string | null;
        sortBy: ProductSortField | null;
        order: ProductSortOrder;
    }>()
);
export const loadProductsSuccess = createAction(
    '[Product Catalog] LoadProductsSuccess', 
    props<{
        response: ProductListResponse;
        skip: number;
        limit: number;
        category: string | null;
        sortBy: ProductSortField | null;
        order: ProductSortOrder;
    }>()
);
export const loadProductsError = createAction(
    '[ProductCatalog] loadProductsError',
    props<{error: string}>()
)
export const loadProductCategories = createAction('[Product Catalog] Load Categories');
export const loadProductCategoriesSuccess = createAction(
    '[Product Catalog] Load Categories Success',
    props<{ categories: ProductCategory[] }>(),
);
export const loadProductCategoriesFailure = createAction(
    '[Product Catalog] Load Categories Failure',
    props<{ error: string }>(),
);

//Product View Actions
export const loadProductById = createAction(
    '[Product View] Load Product by ID',
    props<{ id: number }>()
)
export const loadProductByIdSuccess = createAction(
    '[Product View] Load Product by ID Success',
    props<{ product: Product }>()
)
export const loadProductByIdError = createAction(
    '[Product View] Load Product by ID Error',
    props<{ error: string }>()
)

export const updateProduct = createAction(
    '[Product View] Update Product',
    props<{ product: Product }>()
);
export const updateProductSuccess = createAction(
    '[Product View] Update Product Success',
    props<{ product: Product }>()
);
export const updateProductError = createAction(
    '[Product View] Update Product Error',
    props<{ error: string }>()
);

export const deleteProduct = createAction(
    '[Product View] Delete Product',
    props<{ id: number }>()
);
export const deleteProductSuccess = createAction(
    '[Product View] Delete Product Success',
    props<{ product: ProductDeleteResponse }>()
);
export const deleteProductError = createAction(
    '[Product View] Delete Product Error',
    props<{ error: string }>()
);