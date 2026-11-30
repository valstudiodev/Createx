import { Modal } from '@/shared/ui';
import { AuthModalType } from '../../model/authModal.types';
import type { AuthView } from '@/widgets/auth-modal/model/authModal.types'
import './authModal.scss';
import LoginForm from '@/features/auth/login/ui/LoginForm/LoginForm';
import SignupForm from '@/features/auth/signup/ui/SignupForm/SignupForm';
import { AuthMode } from '@/shared/ui/AuthSwitcher/ui/AuthSwitcher';
import { useAppDispatch } from '@/app/store/hooks';
import { openAuthModal } from '../../model/authModalSlice';
import { useEffect, useState } from 'react';
import ResetPassword from '@/features/auth/password-reset/ui/ResetPassword';

interface AuthModalProps {
  type: AuthModalType;
  onClose: () => void;
  onSuccess: () => void;
  className?: string;
}

function AuthModal({
  className = '',
  type,
  onClose,
  onSuccess
}: AuthModalProps): React.JSX.Element | null {
  const authModal = 'auth-modal'

  const dispatch = useAppDispatch()

  const [view, setView] = useState<AuthView>('auth');

  useEffect(() => {
    if (type) {
      setView('auth')
    }
  }, [type]);

  if (!type) return null

  const isLogin = type === 'login'

  const handleSwitch = (nextMode: AuthMode): void => {
    dispatch(openAuthModal({ type: nextMode }))
  }

  return (
    <Modal
      title={isLogin ? 'Sign in' : 'Sign up'}
      text={
        isLogin
          ? 'Sign in to your account using email and password provided during registration.'
          : 'Registration takes less than a minute but gives you full control over your studying.'
      }
      isOpen={Boolean(type)}
      onClose={onClose}
      className={`${authModal} ${className}`}
    >
      {view === 'forgot-password' ? (
        <ResetPassword
          onBack={() => setView('auth')}
        />
      ) : (
        isLogin
          ? <LoginForm
            onSuccess={onSuccess}
            onSwitch={handleSwitch}
            onForgotPassword={() => setView('forgot-password')}

          />
          : <SignupForm
            onSuccess={onClose}
            onSwitch={handleSwitch}
          />
      )}
    </Modal>
  );
}

export default AuthModal;