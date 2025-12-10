'use client';

import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

import CreateClientForm from '@/features/orders/components/display/CreateClientForm';

const ClientFormPage = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const handleCancel = () => {
    router.push('/admin/client');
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
                <h3 className="text-2xl font-bold mb-8 text-center">Client Information</h3>
              <CreateClientForm />
            </div>
        </div>
    </div>
  );
};

export default ClientFormPage;