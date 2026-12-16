import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../constants/api.constants';
import {
  Product,
  ProductCategory,
  ProductDeleteResponse,
  ProductListResponse,
} from '../../features/products/models/product';
import {
  ProductSortField,
  PRODUCT_SORT_ORDER,
  ProductSortOrder,
} from '../../features/products/constants/product.constants';

const PRODUCT_LIST_FIELDS =
  'id,title,description,category,price,discountPercentage,rating,stock,thumbnail';

function getProductListParams(
  limit: number,
  skip: number,
  sortBy: ProductSortField | null,
  order: ProductSortOrder,
): HttpParams {
  let params = new HttpParams()
    .set('limit', limit)
    .set('skip', skip)
    .set('select', PRODUCT_LIST_FIELDS);

  if (sortBy) {
    params = params.set('sortBy', sortBy).set('order', order);
  }

  return params;
}

@Injectable({ providedIn: 'root' })
export class ProductApi {
    private httpClient = inject(HttpClient);

    getProducts(
      limit: number,
      skip: number,
      sortBy: ProductSortField | null = null,
      order: ProductSortOrder = PRODUCT_SORT_ORDER.ASC,
    ): Observable<ProductListResponse> {
      return this.httpClient.get<ProductListResponse>(`${API_BASE_URL}/products`, {
        params: getProductListParams(limit, skip, sortBy, order),
      });
    }

    getProductCategories(): Observable<ProductCategory[]> {
      return this.httpClient.get<ProductCategory[]>(`${API_BASE_URL}/products/categories`);
    }

    getProductCategoryList(): Observable<string[]> {
      return this.httpClient.get<string[]>(`${API_BASE_URL}/products/category-list`);
    }

    getProductsByCategory(
      category: string,
      limit: number,
      skip: number,
      sortBy: ProductSortField | null = null,
      order: ProductSortOrder = PRODUCT_SORT_ORDER.ASC,
    ): Observable<ProductListResponse> {
      const encodedCategory = encodeURIComponent(category);

      return this.httpClient.get<ProductListResponse>(
        `${API_BASE_URL}/products/category/${encodedCategory}`,
        { params: getProductListParams(limit, skip, sortBy, order) },
      );
    }

    getProductById(id: number): Observable<Product> {
        return this.httpClient
            .get<Product>(`${API_BASE_URL}/products/${id}`);
    }

    deleteProduct(id: number): Observable<ProductDeleteResponse> {
        return this.httpClient.delete<ProductDeleteResponse>(`${API_BASE_URL}/products/${id}`);
    }

    updateProduct(product: Product): Observable<Product> {
        return this.httpClient.patch<Product>(
            `${API_BASE_URL}/products/${product.id}`,
            product
        );
    }
}
