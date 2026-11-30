import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useMemo, useState } from "react";
import { LoginFormValues, loginSchema } from "../../model/loginSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { loginThunk } from "../../model/loginThunk";
import { selectAuthError } from "@/features/auth/model/authSelector";
import './loginForm.scss';
import { PasswordInput } from "@/shared/ui/PasswordInput";
import { AuthSwitcher } from "@/shared/ui/AuthSwitcher";
import { AuthMode } from "@/shared/ui/AuthSwitcher/ui/AuthSwitcher";

interface LoginFormProps {
  className?: string;
  onSuccess: () => void;
  onSwitch: (mode: AuthMode) => void;
  onForgotPassword: () => void;
}

function LoginForm({
  className = '',
  onSuccess,
  onSwitch,
  onForgotPassword
}: LoginFormProps): React.JSX.Element {
  const loginForm = 'login-form'
  const { t } = useTranslation()

  const dispatch = useAppDispatch()

  const authError = useAppSelector(selectAuthError)

  const schema = useMemo(
    () => loginSchema(t),
    [t]
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  })

  const onSubmit = async (values: LoginFormValues): Promise<void> => {

    try {
      await dispatch(loginThunk(values)).unwrap()
      reset()
      onSuccess?.()
    } catch (error) {
      console.error('Login failed:', error);
    }
  }

  return (
    <form
      className={`${loginForm} ${className}`}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={`${loginForm}__field`}>
        <label
          className={`${loginForm}__label`}
          htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register('email')}
          aria-invalid={Boolean(errors.email)}
          className={`${loginForm}__input`}
          placeholder="Your working email"
        />
        {errors.email && (
          <p className={`${loginForm}__error`}>
            {errors.email?.message}
          </p>
        )}
      </div>

      <PasswordInput
        label="Password"
        id="password"
        registration={register('password')}
        autoComplete="current-password"
        size={20}
      />

      <div className={`${loginForm}__wrap`}>
        <div className={`${loginForm}__remember`}>
          <input
            id="remember"
            type="checkbox"
            className={`${loginForm}__checkbox`}
            aria-invalid={Boolean(errors.rememberMe)}
            {...register('rememberMe')}
          />
          <label htmlFor="remember">Keep me signed in</label>
          {errors.rememberMe && (
            <p className={`${loginForm}__error`}>
              {errors.rememberMe?.message}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onForgotPassword}
          className="login-form__forgot"
        >
          Forgot password?
        </button>
      </div>

      {authError && (
        <p
          className={`${loginForm}__error`}
          role="alert"
        >
          {authError}
        </p>
      )}


      <button
        type="submit"
        className={`${loginForm}__btn`}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>

      <AuthSwitcher
        mode='login'
        onSwitch={onSwitch}
      />
    </form>
  );
}

export default LoginForm;