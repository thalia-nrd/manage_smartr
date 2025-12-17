'use client';

import UserFormTemplate from '@/components/common/UserForm';
import { useRouter, usePathname } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useEmployee,
  useUpdateEmployee,
  useDeleteEmployee,
} from '@/hook/useEmployees';
import {
  EMPLOYEE_ROLES,
  EmployeeRoleType,
} from '@/features/employees/types/employeeTypes';
import { UserRoleType } from '@backend/types';
import * as z from 'zod';
import React from 'react';
import { ChevronLeft } from 'lucide-react';

const employeeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phoneNumber: z.string().optional(),
  email: z.string().email('Enter a valid email'),
  role: z.enum(
    [UserRoleType.driver, UserRoleType.manufacturer, UserRoleType.sales],
    {
      required_error: 'Role is required',
    }
  ),
  password: z.string().optional(),
});

type EmployeeFormType = z.infer<typeof employeeSchema>;

const ROLE_LABELS: Record<EmployeeRoleType, string> = {
  [UserRoleType.driver]: 'Driver',
  [UserRoleType.manufacturer]: 'Manufacturer',
  [UserRoleType.sales]: 'Sales',
};

const AdminEmployeeDetailPage = () => {
  const pathname = usePathname();
  const id = pathname.split('/').pop();

  const { employee, isLoading, isError } = useEmployee(id!);
  const updateEmployee = useUpdateEmployee();
  const deleteEmployee = useDeleteEmployee();
  const router = useRouter();

  const form = useForm<EmployeeFormType>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {},
  });

  React.useEffect(() => {
    if (employee) {
      form.reset({
        name: employee.name ?? '',
        phoneNumber: employee.phoneNumber ?? '',
        email: employee.email ?? '',
        role: employee.role as EmployeeRoleType,
        password: '',
      });
    }
  }, [employee, form]);

  const handleSave = (data: EmployeeFormType) => {
    const payload = {
      id: id!,
      name: data.name,
      phoneNumber: data.phoneNumber,
      email: data.email,
      role: data.role,
      ...(data.password ? { password: data.password } : {}),
    };

    updateEmployee.mutate(payload, {
      onSuccess: () => router.back(),
    });
  };

  const handleDelete = () => {
    const confirmed = confirm(
      'Are you sure you want to delete this employee? This action cannot be undone.'
    );

    if (!confirmed) return;

    deleteEmployee.mutate(id!, {
      onSuccess: () => router.back(),
    });
  };

  if (isLoading) return <Spinner />;

  if (isError || !employee) {
    return (
      <div className="flex flex-col items-center justify-center p-10">
        <p className="text-red-500 mb-4">Employee not found</p>
        <Button variant="ghost" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Button
        variant="ghost"
        type="button"
        className="self-start ml-6 text-lg font-extrabold"
        onClick={() => router.back()}
      >
        <ChevronLeft className="w-5 h-5" />
        Back
      </Button>

      <UserFormTemplate form={form} onSubmit={handleSave}>
        <div className="flex flex-col gap-3">
          <div>
            <label className="block font-medium mb-1 text-sm">Name</label>
            <Input {...form.register('name')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Email</label>
            <Input {...form.register('email')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Telephone</label>
            <Input {...form.register('phoneNumber')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Role</label>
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
          <div>
            <label className="block font-medium mb-1 text-sm">
              Password (leave blank to keep current)
            </label>
            <Input {...form.register('password')} type="password" />
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={form.handleSubmit(handleSave)}
            className="w-full mt-4"
          >
            Save
          </Button>
        </div>
      </UserFormTemplate>

      <div className="flex justify-center">
        <Button variant="blue" className="my-6" onClick={handleDelete}>
          Delete Employee
        </Button>
      </div>
    </div>
  );
};

export default AdminEmployeeDetailPage;
