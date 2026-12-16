import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { catchError, exhaustMap, map, of, tap } from 'rxjs';

import { AuthApi } from '../../core/services/api-auth';
import { getErrorMessage } from '../../core/utils/error.utils';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {
  private readonly actions$ = inject(Actions);
  private readonly authApi = inject(AuthApi);
  private readonly router = inject(Router);

  signIn$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.signIn),
      exhaustMap(({ credentials }) =>
        this.authApi.signIn(credentials).pipe(
          map(user => AuthActions.signInSuccess({ user })),
          catchError(error => of(AuthActions.signInFailure({ error: getErrorMessage(error) }))),
        ),
      ),
    ),
  );

  loadCurrentUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.signInSuccess),
      exhaustMap(() =>
        this.authApi.getCurrentUser().pipe(
          map(user => AuthActions.loadCurrentUserSuccess({ user })),
          catchError(error =>
            of(AuthActions.loadCurrentUserFailure({ error: getErrorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  signUp$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.signUp),
      exhaustMap(({ user }) =>
        this.authApi.signUp(user).pipe(
          map(createdUser => AuthActions.signUpSuccess({ user: createdUser })),
          catchError(error => of(AuthActions.signUpFailure({ error: getErrorMessage(error) }))),
        ),
      ),
    ),
  );

  navigateAfterAuth$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.signInSuccess, AuthActions.signUpSuccess),
        tap(() => {
          void this.router.navigate(['/product-catalog']);
        }),
      ),
    { dispatch: false },
  );
}
