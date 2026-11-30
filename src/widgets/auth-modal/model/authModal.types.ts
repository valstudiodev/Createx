export type AuthModalType = 'login' | 'signup' | null;

export type AuthView = 'auth' | 'forgot-password';

export interface AuthModalState {
  type: AuthModalType;
  redirectTo: string | null;
}