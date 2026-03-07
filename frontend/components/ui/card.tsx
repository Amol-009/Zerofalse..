'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  elevated?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass = false, elevated = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-lg border border-border transition-all duration-300',
        glass ? 'glass' : 'bg-surface',
        elevated && 'bg-surface-elevated shadow-lg',
        'hover:shadow-lg hover:border-primary/30',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';

export default Card;