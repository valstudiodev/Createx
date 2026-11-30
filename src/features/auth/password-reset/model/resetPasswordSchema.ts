import * as yup from 'yup';
import type { TFunction } from 'i18next';

export const resetPasswordSchema = (t: TFunction) =>
  yup.object({
    email: yup
      .string()
      .trim()
      .email(t('forms.validation.email.invalid'))
      .required(t('forms.validation.email.required'))
  })