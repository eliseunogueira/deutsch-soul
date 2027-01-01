import { forwardRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'subtle';
}

const Card = forwardRef<HTMLDivElement, CardProps>(({
  variant = 'default',
  className,
  children,
  ...props
}, ref) => {
  const variants = {
    default: 'rounded-xl border bg-white shadow-sm dark:bg-neutral-900 dark:shadow-md transition-shadow duration-200 hover:shadow-md dark:hover:shadow-lg',
    elevated: 'rounded-xl border bg-white shadow-md dark:bg-neutral-900 dark:shadow-lg',
    subtle: 'rounded-lg border bg-neutral-50 dark:bg-neutral-900/50 shadow-xs',
  };

  return (
    <div
      ref={ref}
      className={`card-premium ${variants[variant]} ${className || ''}`}
      {...props}
    />
  );
});

Card.displayName = 'Card';

export { Card };