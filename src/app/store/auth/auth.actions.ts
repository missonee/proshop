import { createAction, props } from '@ngrx/store';

import {
  AuthCredentials,
  AuthTokens,
  AuthUser,
  SignUpRequest,
} from '../../features/auth/models/auth.model';

export const signIn = createAction(
  '[Auth] Sign In',
  props<{ credentials: AuthCredentials }>(),
);
export const signInSuccess = createAction(
  '[Auth] Sign In Success',
  props<{ user: AuthUser }>(),
);
export const signInFailure = createAction(
  '[Auth] Sign In Failure',
  props<{ error: string }>(),
);
export const loadCurrentUserSuccess = createAction(
  '[Auth] Load Current User Success',
  props<{ user: AuthUser }>(),
);
export const loadCurrentUserFailure = createAction(
  '[Auth] Load Current User Failure',
  props<{ error: string }>(),
);

export const signUp = createAction('[Auth] Sign Up', props<{ user: SignUpRequest }>());
export const signUpSuccess = createAction(
  '[Auth] Sign Up Success',
  props<{ user: AuthUser }>(),
);
export const signUpFailure = createAction(
  '[Auth] Sign Up Failure',
  props<{ error: string }>(),
);

export const updateAuthTokens = createAction(
  '[Auth] Update Tokens',
  props<{ tokens: AuthTokens }>(),
);
export const authSessionExpired = createAction('[Auth] Session Expired');

export const clearAuthFeedback = createAction('[Auth] Clear Feedback');
