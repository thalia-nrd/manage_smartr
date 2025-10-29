import { cn } from '@/lib/utils';
import React from 'react';

type logoProps = {
  size: keyof typeof sizeClasses;
  hideBg?: boolean;
};

const sizeClasses = {
  xl: {
    bg: 'w-36 h-36',
    logo: 'w-24 h-24',
    radius: 'rounded-lg',
  },
  lg: {
    bg: 'w-24 h-24',
    logo: 'w-16 h-16',
    radius: 'rounded-lg',
  },
  sm: {
    bg: 'w-15 h-15',
    logo: 'w-8 h-8',
    radius: 'rounded-md',
  },
  xs: {
    bg: 'w-11 h-11',
    logo: 'w-6 h-6',
    radius: 'rounded-sm',
  },
} as const;

export function Logo({ size, hideBg }: logoProps) {
  const current = sizeClasses[size];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center',
        hideBg ? '' : 'bg-primary',
        current.radius,
        current.bg
      )}
    >
      <img src="/logo.png" alt="Logo" className={current.logo} />
    </div>
  );
}
