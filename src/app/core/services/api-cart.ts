import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../constants/api.constants';
import { Cart, CartResponse } from '../../features/cart/models/cart';

@Injectable({ providedIn: 'root' })
export class CartApi {
  private httpClient = inject(HttpClient);

  getCarts(): Observable<CartResponse> {
    return this.httpClient.get<CartResponse>(`${API_BASE_URL}/carts`);
  }

  addProduct(productId: number, cart: Cart | null): Observable<Cart> {
    const existingProduct = cart?.products.find(item => item.id === productId);
    const products = cart
      ? cart.products.map(item => ({
          id: item.id,
          quantity:
            item.id === productId ? item.quantity + 1 : item.quantity,
        }))
      : [];

    if (!existingProduct) {
      products.push({ id: productId, quantity: 1 });
    }

    if (cart) {
      return this.httpClient.put<Cart>(`${API_BASE_URL}/carts/${cart.id}`, {
        products,
      });
    }

    return this.httpClient.post<Cart>(`${API_BASE_URL}/carts/add`, {
      userId: 1,
      products,
    });
  }

  removeProduct(cart: Cart, productId: number): Observable<Cart> {
    const products = cart.products
      .filter(product => product.id !== productId)
      .map(({ id, quantity }) => ({ id, quantity }));

    return this.httpClient.put<Cart>(`${API_BASE_URL}/carts/${cart.id}`, {
      products,
    });
  }

  clearCart(cart: Cart): Observable<Cart> {
    return this.httpClient.put<Cart>(`${API_BASE_URL}/carts/${cart.id}`, {
      products: [],
    });
  }
}
