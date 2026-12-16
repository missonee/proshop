import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { CartResponse } from '../../features/cart/models/cart';
import { CartApi } from './api-cart';

describe('CartApi', () => {
  let service: CartApi;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CartApi);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should fetch carts', () => {
    const response: CartResponse = {
      carts: [],
      total: 0,
      skip: 0,
      limit: 0,
    };
    let result: CartResponse | undefined;

    service.getCarts().subscribe(value => {
      result = value;
    });

    const request = httpTestingController.expectOne(
      'https://dummyjson.com/carts'
    );
    expect(request.request.method).toBe('GET');
    request.flush(response);

    expect(result).toEqual(response);
  });
});
