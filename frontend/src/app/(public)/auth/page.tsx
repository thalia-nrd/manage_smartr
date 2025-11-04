'use client';

import { Logo } from '@/components/common/Logo';
import LoginForm from '@/features/auth/components/LoginForm';
import { useRouter } from 'next/navigation';

const AuthPage = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-8 items-center justify-center h-screen  pb-35">
      <div className="flex flex-col gap-1 items-center">
        <Logo size="lg" hideBg />
        <h1 className="text-3xl">ManageSmartr</h1>
      </div>
      <LoginForm />
    </div>
  );
};

export default AuthPage;
