'use client';

import { cn } from '@/lib/utils';
import { getInitials } from '@/lib/utils';
import React from 'react';

interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  name?: string;
  initials?: string;
  fallbackColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
};

const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      initials,
      fallbackColor = 'bg-primary/20',
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = React.useState(!src);
    const displayInitials = initials || (name ? getInitials(name) : '?');

    if (imageError) {
      return (
        <div
          className={cn(
            'flex items-center justify-center rounded-full font-semibold',
            fallbackColor,
            'text-primary',
            sizeClasses[size],
            className
          )}
        >
          {displayInitials}
        </div>
      );
    }

    return (
      <img
        ref={ref}
        src={src || '/images/default-avatar.png'}
        alt={alt || name || 'Avatar'}
        onError={() => setImageError(true)}
        className={cn('rounded-full object-cover', sizeClasses[size], className)}
        {...props}
      />
    );
  }
);
Avatar.displayName = 'Avatar';

export default Avatar;