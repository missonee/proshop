import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';

import { API_BASE_URL } from '../constants/api.constants';
import { AuthSession } from '../services/auth-session';

const CURRENT_USER_URL = `${API_BASE_URL}/auth/me`;

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.url !== CURRENT_USER_URL) {
    return next(request);
  }

  const authSession = inject(AuthSession);
  const accessToken = authSession.getAccessToken();
  const authorizedRequest = accessToken
    ? request.clone({ setHeaders: { Authorization: `Bearer ${accessToken}` } })
    : request;

  return next(authorizedRequest).pipe(
    catchError(error => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401) {
        return throwError(() => error);
      }

      if (!authSession.getRefreshToken()) {
        authSession.expireSession();
        return throwError(() => error);
      }

      return authSession.refreshSession().pipe(
        switchMap(tokens =>
          next(
            request.clone({
              setHeaders: { Authorization: `Bearer ${tokens.accessToken}` },
            }),
          ),
        ),
      );
    }),
  );
};
