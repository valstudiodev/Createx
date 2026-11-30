import { Eye, EyeOff } from "lucide-react";
import { InputHTMLAttributes, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import './passwordInput.scss';

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  registration?: UseFormRegisterReturn;
  className?: string;
  label: string;
  id: string;
  size?: number;
}

function PasswordInput({
  registration,
  className = '',
  label,
  size,
  id,
  ...inputProps
}: PasswordInputProps): React.JSX.Element {
  const passwordInput = 'password-input'

  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = (): void => {
    setIsVisible(prev => !prev)
  }

  return (
    <div className={`${passwordInput} ${className}`}>
      <label
        className={`${passwordInput}__label`}
        htmlFor={id}>
        {label}
      </label>
      <div className={`${passwordInput}__body`}>
        <input
          id={id}
          type={isVisible ? 'text' : 'password'}
          {...inputProps}
          {...registration}
          className={`${passwordInput}__field`}
        />

        <button
          type="button"
          className={`${passwordInput}__btn`}
          onClick={toggleVisibility}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
        >
          {isVisible ? <EyeOff size={size} /> : <Eye size={size} />}
        </button>
      </div>
    </div>

  );
}

export default PasswordInput;