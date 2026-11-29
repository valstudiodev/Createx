export type AuthModalType = 'login' | 'signup' | null;

export interface AuthModalState {
  type: AuthModalType;
  redirectTo: string | null;
}