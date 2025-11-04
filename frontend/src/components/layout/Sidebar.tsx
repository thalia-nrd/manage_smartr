'use client';

import { Button } from '@/components/ui/button';
import { logout } from '@/features/auth/services/logout';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { BellIcon, LogOutIcon, UserCog2Icon } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';

interface SidebarProps {
  items: {
    label: string;
    icon: React.ReactNode;
    href: string;
  }[];
  className?: string;
}

const Sidebar = ({ items, className }: SidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const active = items.find((item) => item.href === pathname)?.href;

  const logoutHandler = async () => {
    await logout();
    router.push('/auth');
  };

  return (
    <div className="flex flex-col justify-between h-full w-52">
      <div className={cn('flex flex-col gap-2', className)}>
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
      <ul className="flex flex-col [&>li]:border-b [&>li]:last:border-b-0 [&>li]:border-gray-300/80 [&>li]:py-2.5 [&_button]:hover:bg-primary/5 [&_button]:transition-all [&_button]:duration-500 [&_button]:hover:ring-2 [&_button]:hover:ring-primary/5">
        <li>
          <Button variant="none" className="w-full justify-start" disabled>
            <UserCog2Icon className="w-4 h-4" strokeWidth={2.5} />
            Account
          </Button>
        </li>
        <li>
          <Button variant="none" className="w-full justify-start" disabled>
            <BellIcon className="w-4 h-4" strokeWidth={2.5} />
            Notifications
          </Button>
        </li>
        <li>
          <Button
            variant="none"
            className="w-full justify-start"
            onClick={logoutHandler}
          >
            <LogOutIcon className="w-4 h-4" strokeWidth={2.5} />
            Logout
          </Button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
