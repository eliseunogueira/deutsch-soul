import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'success' | 'warning' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  className,
  children,
  disabled,
  ...props
}, ref) => {
  const baseStyles = `
    inline-flex items-center justify-center rounded-lg font-medium
    transition-all duration-150 ease-in-out focus-visible:outline-none
    focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black
    disabled:cursor-not-allowed disabled:opacity-50
  `;

  const variants = {
    primary: `
      bg-[var(--color-brand)] text-white
      hover:bg-[var(--color-brand-dark)]
      focus-visible:ring-[var(--color-brand)]
      shadow-sm hover:shadow-md active:scale-[0.98]
    `,
    secondary: `
      bg-white text-[var(--color-text-main)]
      border border-[var(--color-border)]
      hover:bg-neutral-50 dark:hover:bg-neutral-800
      focus-visible:ring-[var(--color-brand)]
      shadow-xs hover:shadow-sm
    `,
    ghost: `
      bg-transparent text-[var(--color-text-main)]
      hover:bg-neutral-100 dark:hover:bg-neutral-800
      focus-visible:ring-[var(--color-brand)]
    `,
    success: `
      bg-[var(--color-success)] text-white
      hover:bg-[var(--color-success-dark)]
      focus-visible:ring-[var(--color-success)]
    `,
    warning: `
      bg-[var(--color-warning)] text-white
      hover:bg-[var(--color-warning-dark)]
      focus-visible:ring-[var(--color-warning)]
    `,
    danger: `
      bg-[var(--color-error)] text-white
      hover:bg-[var(--color-error-dark)]
      focus-visible:ring-[var(--color-error)]
    `,
  };

  const sizes = {
    xs: 'px-2.5 py-1.5 text-xs',
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-5 py-3 text-base',
  };

  return (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export { Button };