'use client';

import React from 'react';
import { Spinner } from '@/components/ui/spinner';
import { useStore } from '@/store';
import { useClient } from '@/hook/useClients';

const ClientAdminInfoCard = () => {
  const selectedClient = useStore((state) => state.client.selectedClientId);
  const { data, isLoading, error } = useClient(selectedClient);

  if (isLoading) return <div><Spinner /></div>;
  if (error) return <div>Failed to load client data.</div>;
  if (!data) return <div>No client information available.</div>;

  return (
    <div className="bg-white/50 rounded-xl p-8 shadow-xs flex flex-col gap-6 w-full">
      {data && (
        <div key={data.id}>
          <h4 className="font-bold text-lg">Client Information</h4>
          <div
            key={data.id}
            className="grid grid-cols-[120px_minmax(0,1fr)] gap-y-2 text-gray-700 pt-4"
          >
            <p className="font-semibold text-gray-900">Client Name:</p>
            <p className="wrap-break-word">{data.name}</p>

            <p className="font-semibold text-gray-900">Phone:</p>
            <p className="wrap-break-word">{data.phoneNumber}</p>

            <p className="font-semibold text-gray-900">Email:</p>
            <p className="wrap-break-word">{data.email}</p>

            <p className="font-semibold text-gray-900">Address:</p>
            <p className="wrap-break-word">{data.address}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientAdminInfoCard;
