'use client';

import { Button } from '@/components/ui/button';
import { logout } from '@/features/auth/services/logout';
import { LogOutIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface EmployeeHeaderProps {
  title: string;
}

export const EmployeeHeader = ({ title }: EmployeeHeaderProps) => {
  const router = useRouter();

  const logoutHandler = async () => {
    await logout();
    router.push('/auth');
  };

  return (
    <header className="bg-slate-700 text-white px-8 py-5 flex items-center justify-between border-t-4 border-blue-500">
      <h1 className="text-2xl font-semibold">{title}</h1>

      <Button
        variant="none"
        onClick={logoutHandler}
        className="flex items-center gap-2 text-white hover:bg-slate-600 transition-colors rounded-md px-3 py-2"
      >
        Log out
        <LogOutIcon className="w-5 h-5" />
      </Button>
    </header>
  );
};
