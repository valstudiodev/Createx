import './authSwitcher.scss';

export type AuthMode = 'login' | 'signup'

interface AuthSwitcherProps {
  mode: AuthMode;
  onSwitch: (mode: AuthMode) => void;
  className?: string;
}

function AuthSwitcher({
  mode,
  onSwitch,
  className = ''
}: AuthSwitcherProps): React.JSX.Element {
  const authSwitcher = 'auth-switcher'

  const isLogin = mode === 'login'

  const nextMode: AuthMode = isLogin ? 'signup' : 'login'

  return (
    <div className={`${authSwitcher} ${className}`}>
      <span className={`${authSwitcher}__text`}>
        {isLogin
          ? 'Dont have an account?'
          : 'Already have an account?'
        }
      </span>
      <button
        type='button'
        className={`${authSwitcher}__switcher`}
        onClick={() => onSwitch(nextMode)}
        aria-label={isLogin ? 'Sign in' : 'Sign up'}
        aria-pressed={isLogin}
      >
        {isLogin ? 'Sign up' : 'Sign in'}
      </button>
    </div>

  );
}

export default AuthSwitcher;