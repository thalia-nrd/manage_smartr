'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import CreateEmployeeForm from '@/features/employees/components/admin/CreateEmployeeForm';

const EmployeeCreatePage = () => {
  const router = useRouter();

  const handleCancel = () => {
    router.push('/admin/employee');
  };

  return (
    <div className="bg-transparent space-y-4 w-full">
      <Button
        type="button"
        size="sm"
        variant="ghost"
        className="text-lg font-extrabold"
        onClick={handleCancel}
      >
        <ChevronLeft className="w-5 h-5" />
        Back
      </Button>

      <div className="flex justify-center my-10">
        <div className="bg-white rounded-md shadow-md p-12 mb-6 w-full max-w-md">
          <h3 className="text-2xl font-bold mb-8 text-center">Employee Information</h3>
          <CreateEmployeeForm />
        </div>
      </div>
    </div>
  );
};

export default EmployeeCreatePage;
