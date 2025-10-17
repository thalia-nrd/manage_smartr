import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Spinner } from './spinner';

const buttonVariants = cva(
  "cursor-pointer no-underline inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-extrabold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:scale-102 active:scale-98",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
        blue: 'bg-blue-500 text-white hover:bg-blue-500/90',
        none: 'hover:scale-100 active:scale-100',
      },
      size: {
        // default: "h-9 px-4 py-2 has-[>svg]:px-3",
        // sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        // lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        xl: 'h-10 text-lg px-6 has-[>svg]:px-4',
        lg: 'h-9 text-sm px-6 has-[>svg]:px-4',
        md: 'h-7 text-xs px-6 has-[>svg]:px-4 rounded-sm',
        sm: 'h-5 text-2xs px-6 has-[>svg]:px-4 rounded-sm',
        icon: 'size-9',
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'lg',
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  href,
  children,
  icon,
  isLoading = false,
  disabled = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    href?: string;
    icon?: React.ReactNode;
    isLoading?: boolean;
  }) {
  const Comp = asChild ? Slot : href ? Link : 'button';

  const content = isLoading ? (
    <Spinner />
  ) : (
    <>
      {icon}
      {children}
    </>
  );

  const buttonClassName = cn(
    buttonVariants({ variant, size }),
    icon ? 'flex gap-1.5' : '',
    disabled ? 'opacity-15 cursor-not-allowed' : '',
    href ? 'inline-flex' : '',
    className
  );

  return (
    <Comp
      data-slot="button"
      className={buttonClassName}
      href={href}
      {...(props as any)}
    >
      {content}
    </Comp>
  );
}

export { Button, buttonVariants };
