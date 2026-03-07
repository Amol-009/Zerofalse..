'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { 
      variant = 'primary', 
      size = 'md', 
      className, 
      children,
      isLoading = false,
      disabled,
      ...props 
    },
    ref
  ) => {
    // Size variants
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
      xl: 'px-8 py-4 text-xl',
    };

    // Color & style variants
    const variantClasses = {
      primary: 'bg-primary text-black font-semibold hover:brightness-110 glow-primary active:scale-95',
      secondary: 'bg-secondary text-white font-semibold hover:brightness-110 glow-secondary active:scale-95',
      outline: 'border-2 border-primary text-primary font-semibold hover:bg-primary/10 active:scale-95',
      ghost: 'text-primary hover:bg-surface-elevated active:scale-95',
      danger: 'bg-secondary text-white font-semibold hover:brightness-110 active:scale-95',
    };

    // Disabled state
    const disabledClasses = disabled || isLoading 
      ? 'opacity-50 cursor-not-allowed' 
      : '';

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          sizeClasses[size],
          variantClasses[variant],
          disabledClasses,
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="inline-block animate-spin mr-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                <path
                  d="M8 2a6 6 0 0 1 6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;