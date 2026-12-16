export interface AuthCredentials {
  username: string;
  password: string;
}

export interface SignUpRequest extends AuthCredentials {
  firstName: string;
  lastName: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  image?: string;
  accessToken?: string;
  refreshToken?: string;
}
