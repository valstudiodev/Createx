import { useTranslation } from 'react-i18next';
import './resetPassword.scss';
import { useAppDispatch } from '@/app/store/hooks';
import { useState } from 'react';
import { resetPasswordSchema } from '@/features/auth/password-reset/model/resetPasswordSchema';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { resetPasswordThunk } from '@/features/auth/password-reset/model/resetPasswordThunk';

interface ResetPasswordProps {
  onBack: () => void;
  className?: string;
}

interface ResetPasswordValues {
  email: string;
}

function ResetPassword({
  onBack,
  className = ''
}: ResetPasswordProps): React.JSX.Element {
  const resetPassword = 'reset-password'

  const { t } = useTranslation()

  const dispatch = useAppDispatch()

  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const schema = resetPasswordSchema(t)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ResetPasswordValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: ''
    }
  })

  const onSubmit = async (values: ResetPasswordValues): Promise<void> => {
    setServerError(null)
    setIsSuccess(false)

    try {
      await dispatch(resetPasswordThunk(values.email)).unwrap()

      setIsSuccess(true)
      reset()

    } catch (error) {
      console.error('Password reset failed:', error);
      setServerError('Unable to process your request. Please try again.');
    }
  }

  return (
    <form
      className={`${resetPassword} ${className}`}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={`${resetPassword}__field`}>
        <label htmlFor="reset-email">
          Email
        </label>
        <input
          id='reset-email'
          type="email"
          autoComplete='email'
          placeholder='Your email'
          {...register('email')}
          aria-invalid={Boolean(errors.email)}
          className={`${resetPassword}__input`}
        />

        {errors.email && (
          <p className={`${resetPassword}__error`}>
            {errors.email.message}
          </p>
        )}

        {isSuccess && (
          <p className={`${resetPassword}__success`} role="status">
            If an account exists with this email, you'll receive a password reset link.
          </p>
        )}

        {serverError && (
          <p className={`${resetPassword}__error`} role="alert">
            {serverError}
          </p>
        )}
      </div>

      <div className={`${resetPassword}__actions`}>
        <button
          type='submit'
          disabled={isSubmitting}
          className={`${resetPassword}__btn ${resetPassword}__btn--submit`}
        >
          {isSubmitting ? 'Sending...' : 'Reset password'}
        </button>

        <button
          type='button'
          onClick={onBack}
          className={`${resetPassword}__btn ${resetPassword}__btn--back `}
        >
          Back
        </button>
      </div>
    </form>
  );
}

export default ResetPassword;