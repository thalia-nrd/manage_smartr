import React from 'react';
import { ColorType } from '@/types/color';
import { cn } from '@/lib/utils';

interface BadgeProps {
  count: number;
  color?: ColorType;
  className?: string;
}

export const Badge = ({ count, color = 'primary', className }: BadgeProps) => {
  const colorClass = {
    primary: 'bg-primary text-primary-foreground',
    red: 'bg-red-500 text-white',
    green: 'bg-green-500 text-white',
    blue: 'bg-blue-500 text-white',
    yellow: 'bg-yellow-500 text-white',
    purple: 'bg-purple-500 text-white',
    brown: 'bg-amber-600 text-white',
    gray: 'bg-gray-500 text-white',
    black: 'bg-black text-white',
    white: 'bg-gray-100 text-gray-800',
  }[color];

  return (
    <span
      className={cn(
        'absolute inline-flex items-center justify-center min-w-6 h-6 px-1.5 text-xs font-bold rounded-full',
        colorClass,
        className
      )}
      style={{ aspectRatio: '1 / 1' }}
    >
      {count}
    </span>
  );
};
