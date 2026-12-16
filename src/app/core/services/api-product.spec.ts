import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  Product,
  ProductCategory,
  ProductDeleteResponse,
  ProductListResponse,
} from '../../features/products/models/product';
import { PRODUCT_SORT_FIELDS, PRODUCT_SORT_ORDER } from '../../features/products/constants/product.constants';
import { ProductApi } from './api-product';

describe('ProductApi', () => {
  let service: ProductApi;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductApi);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should fetch a selected page of products', () => {
    const response: ProductListResponse = {
      products: [
        {
          id: 11,
          title: 'Annibale Colombo Bed',
          description: 'A bed',
          category: 'furniture',
          price: 1899.99,
          discountPercentage: 8.57,
          rating: 4.14,
          stock: 5,
          thumbnail: 'https://example.com/bed.webp',
        },
      ],
      total: 194,
      skip: 10,
      limit: 10,
    };
    let result: ProductListResponse | undefined;

    service.getProducts(10, 10).subscribe(value => {
      result = value;
    });

    const request = httpTestingController.expectOne(
      request => request.url === 'https://dummyjson.com/products'
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('10');
    expect(request.request.params.get('select')).toBe(
      'id,title,description,category,price,discountPercentage,rating,stock,thumbnail'
    );
    request.flush(response);

    expect(result).toEqual(response);
  });

  it('should apply API sorting when a sort field is selected', () => {
    service
      .getProducts(12, 0, PRODUCT_SORT_FIELDS.TITLE, PRODUCT_SORT_ORDER.ASC)
      .subscribe();

    const request = httpTestingController.expectOne(
      request => request.url === 'https://dummyjson.com/products',
    );
    expect(request.request.params.get('sortBy')).toBe('title');
    expect(request.request.params.get('order')).toBe('asc');
    request.flush({ products: [], total: 0, skip: 0, limit: 12 });
  });

  it('should fetch product categories with names and URLs', () => {
    const response: ProductCategory[] = [
      {
        slug: 'smartphones',
        name: 'Smartphones',
        url: 'https://dummyjson.com/products/category/smartphones',
      },
    ];
    let result: ProductCategory[] | undefined;

    service.getProductCategories().subscribe(value => {
      result = value;
    });

    const request = httpTestingController.expectOne(
      'https://dummyjson.com/products/categories',
    );
    expect(request.request.method).toBe('GET');
    request.flush(response);

    expect(result).toEqual(response);
  });

  it('should fetch the product category slug list', () => {
    const response = ['smartphones', 'laptops'];
    let result: string[] | undefined;

    service.getProductCategoryList().subscribe(value => {
      result = value;
    });

    const request = httpTestingController.expectOne(
      'https://dummyjson.com/products/category-list',
    );
    expect(request.request.method).toBe('GET');
    request.flush(response);

    expect(result).toEqual(response);
  });

  it('should fetch a selected page of products in a category', () => {
    const response: ProductListResponse = {
      products: [],
      total: 0,
      skip: 10,
      limit: 10,
    };
    let result: ProductListResponse | undefined;

    service.getProductsByCategory('smartphones', 10, 10).subscribe(value => {
      result = value;
    });

    const request = httpTestingController.expectOne(
      request => request.url === 'https://dummyjson.com/products/category/smartphones',
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('limit')).toBe('10');
    expect(request.request.params.get('skip')).toBe('10');
    expect(request.request.params.get('select')).toBe(
      'id,title,description,category,price,discountPercentage,rating,stock,thumbnail',
    );
    request.flush(response);

    expect(result).toEqual(response);
  });

  it('should fetch a product by ID', () => {
    service.getProductById(3).subscribe();

    const request = httpTestingController.expectOne(
      'https://dummyjson.com/products/3'
    );
    expect(request.request.method).toBe('GET');
    request.flush({});
  });

  it('should delete a product by ID', () => {
    const response: ProductDeleteResponse = {
      id: 3,
      isDeleted: true,
      deletedOn: '2026-12-11T00:00:00.000Z',
    };
    let result: ProductDeleteResponse | undefined;

    service.deleteProduct(3).subscribe(value => {
      result = value;
    });

    const request = httpTestingController.expectOne(
      'https://dummyjson.com/products/3'
    );
    expect(request.request.method).toBe('DELETE');
    request.flush(response);

    expect(result).toEqual(response);
  });

  it('should update a product with PATCH', () => {
    const product: Product = {
      id: 3,
      title: 'Updated product',
      description: 'Updated description',
      category: 'smartphones',
      price: 25,
      discountPercentage: 0,
      rating: 4.5,
      stock: 10,
      tags: [],
      brand: 'Example',
      sku: 'EX-3',
      weight: 1,
      dimensions: { width: 1, height: 1, depth: 1 },
      warrantyInformation: '',
      shippingInformation: '',
      availabilityStatus: 'In Stock',
      reviews: [],
      returnPolicy: '',
      minimumOrderQuantity: 1,
      meta: { createdAt: '', updatedAt: '', barcode: '', qrCode: '' },
      thumbnail: '',
      images: [],
    };
    let result: unknown;

    service.updateProduct(product).subscribe(response => {
      result = response;
    });

    const request = httpTestingController.expectOne(
      'https://dummyjson.com/products/3'
    );
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual(product);
    request.flush(product);

    expect(result).toEqual(product);
  });
});
