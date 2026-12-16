import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, finalize, Observable, shareReplay, tap, throwError } from 'rxjs';

import { AuthTokens } from '../../features/auth/models/auth.model';
import * as AuthActions from '../../store/auth/auth.actions';
import { selectAuthUser } from '../../store/auth/auth.selectors';
import { AuthApi } from './api-auth';

@Injectable({ providedIn: 'root' })
export class AuthSession {
  private readonly store = inject(Store);
  private readonly authApi = inject(AuthApi);
  private readonly authUser = this.store.selectSignal(selectAuthUser);
  private refreshRequest$: Observable<AuthTokens> | null = null;

  getAccessToken(): string | null {
    return this.authUser()?.accessToken ?? null;
  }

  getRefreshToken(): string | null {
    return this.authUser()?.refreshToken ?? null;
  }

  refreshSession(): Observable<AuthTokens> {
    if (!this.refreshRequest$) {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        this.expireSession();
        return throwError(() => new Error('No refresh token is available.'));
      }

      this.refreshRequest$ = this.authApi.refreshSession(refreshToken).pipe(
        tap(tokens => this.store.dispatch(AuthActions.updateAuthTokens({ tokens }))),
        catchError(error => {
          this.expireSession();
          return throwError(() => error);
        }),
        finalize(() => {
          this.refreshRequest$ = null;
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }

    return this.refreshRequest$;
  }

  expireSession(): void {
    this.store.dispatch(AuthActions.authSessionExpired());
  }
}
