import { AsyncPipe } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';

import * as AuthActions from '../../store/auth/auth.actions';
import {
  selectAuthError,
  selectAuthLoading,
  selectAuthSuccess,
  selectAuthUser,
} from '../../store/auth/auth.selectors';
import type { AuthCredentials, SignUpRequest } from './models/auth.model';

@Component({
  imports: [AsyncPipe, FormsModule, RouterLink],
  selector: 'app-auth',
  styleUrl: './auth.scss',
  templateUrl: './auth.html',
})
export class Auth {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  protected readonly mode = toSignal(
    this.route.data.pipe(
      map(data => (data['authMode'] === 'sign-up' ? 'sign-up' : 'sign-in')),
    ),
    { initialValue: 'sign-in' },
  );
  protected readonly loading$ = this.store.select(selectAuthLoading);
  protected readonly error$ = this.store.select(selectAuthError);
  protected readonly success$ = this.store.select(selectAuthSuccess);
  protected readonly authUser$ = this.store.select(selectAuthUser);

  protected readonly credentials: AuthCredentials = { username: '', password: '' };
  protected readonly profile: Pick<SignUpRequest, 'firstName' | 'lastName'> = {
    firstName: '',
    lastName: '',
  };

  constructor() {
    effect(() => {
      this.mode();
      this.store.dispatch(AuthActions.clearAuthFeedback());
    });
  }

  protected submit(): void {
    const action =
      this.mode() === 'sign-in'
        ? AuthActions.signIn({ credentials: this.credentials })
        : AuthActions.signUp({
            user: { ...this.profile, ...this.credentials },
          });
    this.store.dispatch(action);
  }
}
