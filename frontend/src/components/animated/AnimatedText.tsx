'use client';
import { EASING_QUADRATIC_OUT } from '@/constants/ui';
import { cn } from '@/lib/utils';
import { Easing, motion } from 'framer-motion';
import { PropsWithChildren } from 'react';

type Direction = 'top' | 'bottom' | 'left' | 'right';

interface AnimatedTextProps extends PropsWithChildren {
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  ease?: Easing;
}

const AnimatedText = ({
  direction = 'bottom',
  delay = 0,
  duration = 0.5,
  ease = EASING_QUADRATIC_OUT,
  children,
  className,
}: AnimatedTextProps) => {
  let initialTransform = {};
  switch (direction) {
    case 'top':
      initialTransform = { y: '-100%' };
      break;
    case 'bottom':
      initialTransform = { y: '100%' };
      break;
    case 'left':
      initialTransform = { x: '-100%' };
      break;
    case 'right':
      initialTransform = { x: '100%' };
      break;
  }

  return (
    <div className={cn('overflow-hidden pb-1', className)}>
      <motion.div
        className={`inline-block ${className || ''}`}
        initial={initialTransform}
        animate={{ x: 0, y: 0 }}
        transition={{
          delay,
          duration,
          ease,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default AnimatedText;
