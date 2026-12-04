import React from 'react';
import { cn } from '@/lib/utils';

const baseStyles =
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group';

const variants = {
  primary: 'bg-[var(--color-yellow)] text-charcoal hover:bg-[#e3b429]',
  secondary: 'bg-[var(--color-offwhite)] text-navy hover:bg-[#ebebe8]',
  outline:
    'border border-[var(--color-border)] bg-transparent text-navy hover:border-navy hover:bg-[var(--color-offwhite)]',
  ghost: 'bg-transparent text-muted hover:text-navy hover:bg-[var(--color-offwhite)]',
  navy: 'bg-[var(--color-navy)] text-white hover:bg-[#080f26]',
  link: 'bg-transparent text-navy underline underline-offset-4 hover:text-yellow px-0 h-auto',
} as const;

const sizes = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-8 text-sm',
  lg: 'h-14 px-10 text-base',
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonVariants({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseStyles, variants[variant], sizes[size], className);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({ variant, size, className })}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
