import { type FC, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
};

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

const baseWrapperClasses =
  'flex items-center gap-2 rounded-xl border bg-white dark:bg-gray-900 transition-all duration-200 focus-within:ring-2 focus-within:ring-sky-500/50 focus-within:border-sky-500';
const baseInputClasses =
  'w-full bg-transparent px-4 py-2.5 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none';
const errorClasses =
  'border-red-400 dark:border-red-500 focus-within:ring-red-500/50 focus-within:border-red-500';
const normalClasses =
  'border-gray-200 dark:border-gray-700';

export const Input: FC<InputProps> = ({
  label,
  error,
  icon,
  iconPosition = 'left',
  className = '',
  id,
  ...props
}) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}
      <div
        className={[
          baseWrapperClasses,
          error ? errorClasses : normalClasses,
        ].join(' ')}
      >
        {icon && iconPosition === 'left' && (
          <span className="pl-3">{icon}</span>
        )}
        <input
          id={inputId}
          className={[baseInputClasses, className].join(' ')}
          {...props}
        />
        {icon && iconPosition === 'right' && (
          <span className="pr-3">{icon}</span>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-500 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};

export const Textarea: FC<TextareaProps> = ({
  label,
  error,
  className = '',
  id,
  ...props
}) => {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={[
          'w-full rounded-xl border bg-white dark:bg-gray-900 px-4 py-2.5 text-gray-900 dark:text-gray-100',
          'placeholder:text-gray-400 dark:placeholder:text-gray-500',
          'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500',
          error ? errorClasses : normalClasses,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-500 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};
