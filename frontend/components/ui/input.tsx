'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, icon, iconPosition = 'left', type = 'text', ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          ref={ref}
          type={type}
          className={cn(
            'w-full rounded-lg border border-border bg-surface-elevated px-4 py-2.5 text-base',
            'text-text-primary placeholder-text-muted',
            'transition-all duration-300',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background',
            'hover:border-primary/50',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-secondary focus:ring-secondary',
            icon && (iconPosition === 'left' ? 'pl-10' : 'pr-10'),
            className
          )}
          {...props}
        />
        {icon && (
          <div
            className={cn(
              'absolute top-1/2 -translate-y-1/2 text-text-secondary',
              iconPosition === 'left' ? 'left-3' : 'right-3'
            )}
          >
            {icon}
          </div>
        )}
        {error && (
          <p className="mt-1.5 text-sm text-secondary">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };

export default Input;
