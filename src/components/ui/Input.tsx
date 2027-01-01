import { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'outlined' | 'filled';
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  variant = 'outlined',
  className,
  ...props
}, ref) => {
  const baseStyles = `
    w-full rounded-lg font-medium
    transition-all duration-150 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-0
    disabled:cursor-not-allowed disabled:opacity-50
  `;

  const variants = {
    default: `
      bg-white dark:bg-neutral-900
      border border-neutral-300 dark:border-neutral-700
      text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]
      placeholder:text-[var(--color-text-secondary)] dark:placeholder:text-[var(--color-text-disabled)]
      focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-light)]
      hover:border-neutral-400 dark:hover:border-neutral-600
    `,
    outlined: `
      bg-transparent dark:bg-neutral-900/50
      border-2 border-neutral-200 dark:border-neutral-700
      text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]
      placeholder:text-[var(--color-text-secondary)] dark:placeholder:text-[var(--color-text-disabled)]
      focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-light)]
      hover:border-neutral-300 dark:hover:border-neutral-600
    `,
    filled: `
      bg-neutral-100 dark:bg-neutral-800
      border-2 border-transparent
      text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]
      placeholder:text-[var(--color-text-secondary)] dark:placeholder:text-[var(--color-text-disabled)]
      focus:bg-white dark:focus:bg-neutral-900
      focus:border-[var(--color-brand)] focus:ring-2 focus:ring-[var(--color-brand-light)]
    `,
  };

  return (
    <input
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${className || ''}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };