'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { lineBreak } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import * as z from 'zod';
import { login } from '../services/login';

export const loginFormSchema = z.object({
  email: z.string().min(1, 'Enter your email').email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
});

export type loginFormSchemaType = z.infer<typeof loginFormSchema>;

const LoginForm = () => {
  const router = useRouter();

  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<loginFormSchemaType>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const submitHandler = async (data: loginFormSchemaType) => {
    setIsLoading(true);
    try {
      await login(data);
      router.push('/'); // middleware will handle role-based routing
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'An error occurred while logging in'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(submitHandler)}
        className="max-w-3xs w-full flex flex-col gap-2"
      >
        <div className="flex flex-col gap-0.5">
          <Input
            type="email"
            {...form.register('email')}
            placeholder="Enter your email"
            onInput={() => setServerError(null)}
          />

          <Input
            type="password"
            {...form.register('password')}
            placeholder="Enter your password"
            onInput={() => setServerError(null)}
          />
        </div>
        {/* Server Error */}
        {serverError && (
          <p className="bg-red-500/10 p-2 text-center rounded-md">
            {lineBreak(serverError, 'text-sm text-red-500')}
          </p>
        )}
        {/* Input Error */}
        {!!Object.keys(form.formState.errors).length && (
          <div className="space-y-2 my-2">
            {Object.keys(form.formState.errors).map((key) => (
              <div
                key={key}
                className="w-full p-2 text-sm bg-red-500/10 text-red-500 text-center rounded-lg"
              >
                {lineBreak(
                  form.formState.errors[key as keyof loginFormSchemaType]
                    ?.message as string
                )}
              </div>
            ))}
          </div>
        )}
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? <Spinner /> : 'Sign In'}
        </Button>
      </form>
    </FormProvider>
  );
};

export default LoginForm;
