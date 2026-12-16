import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  AuthCredentials,
  AuthTokens,
  AuthUser,
  SignUpRequest,
} from '../../features/auth/models/auth.model';
import { API_BASE_URL } from '../constants/api.constants';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly httpClient = inject(HttpClient);

  signIn(credentials: AuthCredentials): Observable<AuthUser> {
    return this.httpClient.post<AuthUser>(`${API_BASE_URL}/auth/login`, {
      ...credentials,
      expiresInMins: 30,
    });
  }

  getCurrentUser(): Observable<AuthUser> {
    return this.httpClient.get<AuthUser>(`${API_BASE_URL}/auth/me`);
  }

  refreshSession(refreshToken: string): Observable<AuthTokens> {
    return this.httpClient.post<AuthTokens>(`${API_BASE_URL}/auth/refresh`, {
      refreshToken,
      expiresInMins: 30,
    });
  }

  signUp(user: SignUpRequest): Observable<AuthUser> {
    return this.httpClient.post<AuthUser>(`${API_BASE_URL}/users/add`, user);
  }
}
