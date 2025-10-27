'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { ColorType } from '@/types/color';

function ColorLabel({
  className,
  variant = 'default',
  color = 'primary',
  rounded = 'full',
  size = 'md',
  ...props
}: React.ComponentProps<'div'> & {
  variant?: 'default' | 'outline';
  color?: ColorType;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  size?: 'sm' | 'md';
}) {
  const colorClass = {
    primary: 'bg-primary text-primary-foreground',
    white: 'bg-white text-primary/50',
    black: 'bg-black text-white',
    red: 'bg-red-50 text-red-500',
    green: 'bg-green-50 text-green-500',
    blue: 'bg-blue-50 text-blue-500',
    yellow: 'bg-yellow-50 text-yellow-500',
    purple: 'bg-purple-50 text-purple-500',
    brown: 'bg-stone-100 text-stone-500',
    gray: 'bg-gray-50 text-gray-500',
  }[color];

  const variantClass = {
    default: '',
    outline: 'border-3 border-real-white shadow',
  }[variant];

  const sizeClass = {
    sm: 'text-xs font-extrabold',
    md: 'text-md',
  }[size];

  const roundedClass = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  }[rounded];

  return (
    <div
      data-slot="ColorLabel"
      className={cn(
        'inline-flex items-center justify-center bg-border shrink-0 px-4 py-1 font-bold',
        colorClass,
        variantClass,
        sizeClass,
        roundedClass,
        className
      )}
      {...props}
    />
  );
}

export { ColorLabel };
