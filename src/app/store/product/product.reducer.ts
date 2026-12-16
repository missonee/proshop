import { createReducer, on } from "@ngrx/store";
import {
    Product,
    ProductCategory,
    ProductSummary,
} from "../../features/products/models/product";
import * as ProductAction from "./product.actions";
import {
    PRODUCT_PAGE_SIZE,
    ProductSortField,
    PRODUCT_SORT_ORDER,
    ProductSortOrder,
} from "../../features/products/constants/product.constants";

export interface ProductState {
    products: ProductSummary[];
    selectedProduct: Product | null;
    total: number;
    skip: number;
    limit: number;
    deletedProductIds: number[];
    deletedProductCategories: { id: number; category: string | null }[];
    categories: ProductCategory[];
    categoriesLoading: boolean;
    categoriesError: string | null;
    category: string | null;
    sortBy: ProductSortField | null;
    sortOrder: ProductSortOrder;
    loading: boolean;
    error: string | null;
}

export const initialProductState: ProductState = {
    products: [],
    selectedProduct: null,
    total: 0,
    skip: 0,
    limit: PRODUCT_PAGE_SIZE,
    deletedProductIds: [],
    deletedProductCategories: [],
    categories: [],
    categoriesLoading: false,
    categoriesError: null,
    category: null,
    sortBy: null,
    sortOrder: PRODUCT_SORT_ORDER.ASC,
    loading: false,
    error: null,
}

export const productReducer = createReducer(
    initialProductState,

    // Details for more products
    on(ProductAction.loadProducts, (state, { category, sortBy, order }) => ({
        ...state,
        loading: true,
        error: null,
        category,
        sortBy,
        sortOrder: order,
    })),
    on(ProductAction.loadProductsSuccess, (state, { response, skip, limit, category, sortBy, order }) => {
        const deletedCount = category
            ? state.deletedProductCategories.filter(
                deleted => deleted.category === category,
            ).length
            : state.deletedProductIds.length;
        const visibleProducts = response.products.filter(
            product => !state.deletedProductIds.includes(product.id),
        );
        const pageStart = deletedCount > 0 ? skip : 0;

        return {
            ...state,
            loading: false,
            error: null,
            products: visibleProducts.slice(pageStart, pageStart + limit),
            total: Math.max(0, response.total - deletedCount),
            skip,
            limit,
            category,
            sortBy,
            sortOrder: order,
        };
    }),
    on(ProductAction.loadProductCategories, state => ({
        ...state,
        categoriesLoading: true,
        categoriesError: null,
    })),
    on(ProductAction.loadProductCategoriesSuccess, (state, { categories }) => ({
        ...state,
        categories,
        categoriesLoading: false,
        categoriesError: null,
    })),
    on(ProductAction.loadProductCategoriesFailure, (state, { error }) => ({
        ...state,
        categoriesLoading: false,
        categoriesError: error,
    })),
    on(ProductAction.loadProductsError, (state, {error}) => ({
        ...state,
        loading: false,
        error,
    })),

    // Details for one product
    on(ProductAction.loadProductById, (state) => ({
        ...state,
        selectedProduct: null,
        loading: true,
        error: null,
    })),

    on(ProductAction.loadProductByIdSuccess, (state, {product}) => ({
        ...state,
        selectedProduct: product,
        loading: false,
    })),

    on(ProductAction.loadProductByIdError, (state, {error}) => ({
        ...state,
        loading: false,
        error: error
    })),

    on(ProductAction.updateProduct, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),
    on(ProductAction.updateProductSuccess, (state, { product }) => ({
        ...state,
        products: state.products.map(existingProduct =>
            existingProduct.id === product.id ? product : existingProduct
        ),
        selectedProduct: product,
        loading: false,
        error: null,
    })),
    on(ProductAction.updateProductError, (state, { error }) => ({
        ...state,
        loading: false,
        error,
    })),
    on(ProductAction.deleteProduct, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),
    on(ProductAction.deleteProductSuccess, (state, { product }) => {
        const alreadyDeleted = state.deletedProductIds.includes(product.id);

        return {
            ...state,
            products: state.products.filter(existingProduct => existingProduct.id !== product.id),
            selectedProduct:
                state.selectedProduct?.id === product.id ? null : state.selectedProduct,
            deletedProductIds: alreadyDeleted
                ? state.deletedProductIds
                : [...state.deletedProductIds, product.id],
            deletedProductCategories: alreadyDeleted
                ? state.deletedProductCategories
                : [
                    ...state.deletedProductCategories,
                    {
                        id: product.id,
                        category:
                            state.selectedProduct?.id === product.id
                                ? state.selectedProduct.category
                                : null,
                    },
                ],
            total: alreadyDeleted ? state.total : Math.max(0, state.total - 1),
            loading: false,
            error: null,
        };
    }),
    on(ProductAction.deleteProductError, (state, { error }) => ({
        ...state,
        loading: false,
        error,
    })),

)