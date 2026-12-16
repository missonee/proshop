import { createReducer, on } from '@ngrx/store';

import { AuthUser } from '../../features/auth/models/auth.model';
import * as AuthActions from './auth.actions';

export interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  success: 'sign-in' | 'sign-up' | null;
}

export const initialAuthState: AuthState = {
  user: null,
  loading: false,
  error: null,
  success: null,
};

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.signIn, AuthActions.signUp, state => ({
    ...state,
    loading: true,
    error: null,
    success: null,
  })),
  on(AuthActions.signInSuccess, (state, { user }) => ({
    ...state,
    user,
    loading: false,
    error: null,
    success: 'sign-in',
  })),
  on(AuthActions.signInFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    success: null,
  })),
  on(AuthActions.loadCurrentUserSuccess, (state, { user }) => ({
    ...state,
    user: state.user ? { ...state.user, ...user } : user,
    error: null,
  })),
  on(AuthActions.loadCurrentUserFailure, (state, { error }) =>
    state.user ? { ...state, error } : state,
  ),
  on(AuthActions.signUpSuccess, state => ({
    ...state,
    loading: false,
    error: null,
    success: 'sign-up',
  })),
  on(AuthActions.signUpFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    success: null,
  })),
  on(AuthActions.updateAuthTokens, (state, { tokens }) => ({
    ...state,
    user: state.user ? { ...state.user, ...tokens } : null,
  })),
  on(AuthActions.authSessionExpired, () => ({
    ...initialAuthState,
    error: 'Your session expired. Please sign in again.',
  })),
  on(AuthActions.clearAuthFeedback, state => ({
    ...state,
    error: null,
    success: null,
  })),
);
