import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { signupSchema } from "../../model/signupSchema";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { selectAuthError } from "@/features/auth/model/authSelector";
import { useForm } from "react-hook-form";
import { SignUpFormValues } from "@/features/auth/model/auth.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupThunk } from "../../model/signupThunk";
import './signupForm.scss';
import { PasswordInput } from "@/shared/ui/PasswordInput";
import AuthSwitcher, { AuthMode } from "@/shared/ui/AuthSwitcher/ui/AuthSwitcher";

interface SignupFormProps {
  className?: string;
  onSuccess: () => void;
  onSwitch: (mode: AuthMode) => void;
}

function SignupForm({
  className = '',
  onSuccess,
  onSwitch
}: SignupFormProps): React.JSX.Element {
  const signupForm = 'signup-form'

  const { t } = useTranslation()

  const dispatch = useAppDispatch()

  const authError = useAppSelector(selectAuthError)

  const schema = useMemo(
    () => signupSchema(t),
    [t]
  )

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<SignUpFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: ''
    }
  })

  const onSubmit = async (values: SignUpFormValues): Promise<void> => {
    try {
      await dispatch(signupThunk(values)).unwrap()
      reset()
      onSuccess?.()
    } catch (error) {
      console.error('Registration failed:', error);
    }
  }

  return (
    <form
      className={`${signupForm} ${className}`}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={`${signupForm}__field`}>
        <label
          className={`${signupForm}__label`}
          htmlFor="email">Email</label>
        <input
          id="email"
          className={`${signupForm}__input`}
          type="email"
          placeholder="Your working email"
          {...register('email')}
          aria-invalid={Boolean(errors.email)}
        />

        {errors.email && (
          <p className={`${signupForm}__error`}>{errors.email?.message}</p>
        )}
      </div>

      <div className={`${signupForm}__field`}>
        <PasswordInput
          label="Password"
          id="password"
          registration={register('password')}
          autoComplete="current-password"
          size={20}
        />

        {errors.password && (
          <p className={`${signupForm}__error`}>{errors.password?.message}</p>
        )}
      </div>

      <div className={`${signupForm}__field`}>
        <PasswordInput
          label="Confirm password"
          id="confirm-password"
          registration={register('confirmPassword')}
          autoComplete="new-password"
          size={20}
        />

        {errors.confirmPassword && (
          <p className={`${signupForm}__error`}>{errors.confirmPassword?.message}</p>
        )}
      </div>

      {authError && (
        <p
          className={`${signupForm}__error`}
          role="alert"
        >
          {authError}
        </p>
      )}

      <button
        type="submit"
        className={`${signupForm}__btn`}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Signing up...' : 'Sign up'}
      </button>

      <AuthSwitcher
        mode='signup'
        onSwitch={onSwitch}
      />
    </form>
  );
}

export default SignupForm;
