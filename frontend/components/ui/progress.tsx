'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}

const colorClasses = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-secondary',
};

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value, max = 100, color = 'primary', className, ...props }, ref) => {
    const percentage = Math.min((value / max) * 100, 100);

    return (
      <div
        ref={ref}
        className={cn('w-full bg-surface-elevated rounded-full h-2 overflow-hidden', className)}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        {...props}
      >
        <div
          className={cn(colorClasses[color], 'h-2 rounded-full transition-all duration-300')}
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  }
);
Progress.displayName = 'Progress';

export default Progress;