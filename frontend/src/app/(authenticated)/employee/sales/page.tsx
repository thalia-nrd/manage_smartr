'use client';

import { useState } from 'react';
import { EmployeeHeader } from '@/components/layout/EmployeeHeader';
import { EmployeeSectionHeader } from '@/components/layout/EmployeeSectionHeader';
import { ClientList } from '@/features/clients/components/ClientList';
import { useClients, useClientMutations } from '@/features/clients/hooks/useClients';
import { ClientStatusType } from '@/features/clients/services/clientService';

const SalesPage = () => {
  const { clients, isLoading, isError } = useClients();
  const { updateStatus } = useClientMutations();
  const [updatingClientId, setUpdatingClientId] = useState<string | undefined>();

  const handleStatusChange = (clientId: string, newStatus: ClientStatusType) => {
    setUpdatingClientId(clientId);
    updateStatus.mutate(
      { id: clientId, status: newStatus },
      {
        onSettled: () => {
          setUpdatingClientId(undefined);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <>
        <EmployeeHeader title="Sales" />
        <main className="container mx-auto px-8 py-8">
          <EmployeeSectionHeader title="Clients" />
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">Loading...</p>
          </div>
        </main>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <EmployeeHeader title="Sales" />
        <main className="container mx-auto px-8 py-8">
          <EmployeeSectionHeader title="Clients" />
          <div className="flex justify-center items-center h-64">
            <p className="text-red-500">Error loading clients. Please try again.</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <EmployeeHeader title="Sales" />
      <main className="container mx-auto px-8 py-8">
        <EmployeeSectionHeader title="Clients" />
        {clients.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">No clients found.</p>
          </div>
        ) : (
          <ClientList
            clients={clients}
            onStatusChange={handleStatusChange}
            updatingClientId={updatingClientId}
          />
        )}
      </main>
    </>
  );
};

export default SalesPage;
