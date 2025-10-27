'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  items: {
    label: string;
    icon: React.ReactNode;
    href: string;
  }[];
  className?: string;
}

const Sidebar = ({ items, className }: SidebarProps) => {
  const pathname = usePathname();
  const active = items.find((item) => item.href === pathname)?.href;

  return (
    <div className={cn('flex flex-col gap-2 relative w-52', className)}>
      {items.map((item) => (
        <Button
          variant="none"
          key={item.href}
          href={item.href}
          className="relative z-10 text-left px-4 py-2 justify-start hover:bg-primary/5 transition-all duration-500 hover:ring-2 hover:ring-primary/5"
        >
          {active === item.href && (
            <motion.div
              layoutId="activeBackground"
              className="absolute inset-0 bg-primary rounded-md z-0"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
          <motion.span
            className={cn('relative z-10 flex items-center gap-2')}
            animate={{
              color:
                active === item.href
                  ? 'var(--color-white)'
                  : 'var(--color-primary)',
            }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            {item.icon}
            {item.label}
          </motion.span>
        </Button>
      ))}
    </div>
  );
};

export default Sidebar;
