'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { lineBreak } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCreateEmployee } from '@/hook/useEmployees';
import { EMPLOYEE_ROLES, EmployeeRoleType } from '../../types/employeeTypes';
import { UserRoleType } from '@backend/types';
import * as z from 'zod';

const employeeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(
    [UserRoleType.driver, UserRoleType.manufacturer, UserRoleType.sales],
    {
      required_error: 'Role is required',
    }
  ),
  phoneNumber: z.string().optional(),
});

export type EmployeeFormType = z.infer<typeof employeeSchema>;

const ROLE_LABELS: Record<EmployeeRoleType, string> = {
  [UserRoleType.driver]: 'Driver',
  [UserRoleType.manufacturer]: 'Manufacturer',
  [UserRoleType.sales]: 'Sales',
};

const CreateEmployeeForm = () => {
  const router = useRouter();
  const createEmployee = useCreateEmployee();

  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<EmployeeFormType>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: undefined,
      phoneNumber: '',
    },
  });

  const submitHandler = async (data: EmployeeFormType) => {
    setIsLoading(true);
    try {
      await createEmployee.mutateAsync(data);
      router.back();
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unknown error occurred.';
      setServerError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(submitHandler)}
        className="w-full flex flex-col gap-10"
        onKeyDown={(e) => {
          if (e.key === 'Tab') e.stopPropagation();
        }}
      >
        <div className="flex flex-col gap-6">
          {/* NAME */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              {...form.register('name')}
              placeholder="Enter full name"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <Input
              type="email"
              {...form.register('email')}
              placeholder="Enter email address"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <Input
              type="password"
              {...form.register('password')}
              placeholder="Enter password"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          {/* ROLE */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Role <span className="text-red-500">*</span>
            </label>
            <Controller
              control={form.control}
              name="role"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {EMPLOYEE_ROLES.map((role) => (
                      <SelectItem key={role} value={role}>
                        {ROLE_LABELS[role]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {/* PHONE */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Telephone
            </label>
            <Input
              type="text"
              {...form.register('phoneNumber')}
              placeholder="Enter phone number"
              onInput={() => setServerError(null)}
            />
          </div>
        </div>

        {/* SERVER ERROR */}
        {serverError && (
          <p className="bg-red-500/10 p-2 text-center rounded-md">
            {lineBreak(serverError, 'text-sm text-red-500')}
          </p>
        )}

        {/* INPUT ERRORS */}
        {!!Object.keys(form.formState.errors).length && (
          <div className="space-y-2 my-2">
            {Object.keys(form.formState.errors).map((key) => (
              <div
                key={key}
                className="w-full p-2 text-sm bg-red-500/10 text-red-500 text-center rounded-lg"
              >
                {
                  form.formState.errors[key as keyof EmployeeFormType]
                    ?.message as string
                }
              </div>
            ))}
          </div>
        )}

        {/* BUTTONS */}
        <div className="flex gap-4">
          <Button type="button" onClick={() => router.back()} variant="ghost">
            Go Back
          </Button>

          <Button
            type="submit"
            disabled={isLoading}
            size="lg"
            className="flex-1 w-full"
          >
            {isLoading ? <Spinner /> : 'Create New Employee'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default CreateEmployeeForm;
