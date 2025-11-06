'use client';

import UserFormTemplate from '@/components/common/UserForm';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect } from 'react';

const employeeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  tel: z.string().min(1, 'Tel number is required'),
  email: z.string().email('Enter a valid email'),
  duty: z.string().optional(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type EmployeeFormType = z.infer<typeof employeeSchema>;

const AdminEmployeeDetailPage = () => {

  const router = useRouter();

  const handleBack = () => {
    router.back();
  }

  const form = useForm<EmployeeFormType>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      name: 'aaaa',
      tel: '',
      email: '',
      duty: '',
      password: '',
    },
  });

  // todo: implement data fetching logic

  /* useEffect(() => {
    async function fetchEmployeeData() {
      const res = await fetch('/api/employee/1');
      const data = await res.json();

      form.reset({
        name: data.name,
        tel: data.tel,
        email: data.email,
        duty: data.duty,
        password: "",
      });
    }

    fetchEmployeeData();
  }, [form]);*/

  useEffect(() => {
    // dummy user data
    const data = {
      name: 'John Doe',
      tel: '111-222-3333',
      email: 'john.doe@example.com',
      duty: 'Software Engineer',
      password: '',
    };

    form.reset({
      ...data,
      password: '',
    });
  }, [form]);

  const handleSave = (data: EmployeeFormType) => {
    console.log('Saved data:', data);

    // todo: implement data saving logic - put or patch since this is the update form
  };

  return (
    <div>
      <Button 
        variant="none" 
        type="button" 
        className="self-start ml-6"
        onClick={handleBack}
      >
        Back
      </Button>

      <UserFormTemplate form={form} onSubmit={handleSave}>
        <div className="flex flex-col gap-3">
          <div>
            <label className="block font-medium mb-1 text-sm">Name</label>
            <Input {...form.register('name')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Telephone</label>
            <Input {...form.register('tel')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Email</label>
            <Input {...form.register('email')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Duty</label>
            <Input {...form.register('duty')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Password</label>
            <Input {...form.register('password')} type="password" />
          </div>
        </div>

        <div className="flex justify-center">
          <Button type="submit" className="w-full mt-4">
            Save
          </Button>
        </div>
      </UserFormTemplate>
    </div>
  );
};

export default AdminEmployeeDetailPage;
