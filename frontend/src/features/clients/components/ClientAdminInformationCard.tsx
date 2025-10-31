'use client';

import React from 'react';
import { useClients } from '../services/services';

interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
}

const ClientAdminInfoCard = () => {
  const { data, isLoading, error } = useClients();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Failed to load client data.</div>;
  if (!data || data.length === 0)
  return <div>No client information available.</div>;

  return (
    <div className="bg-white/50 rounded-xl p-8 shadow-xs flex flex-col gap-6 w-full">

      {data.map((client: Client) => (
        <div key={client.id}>
          <h4 className="font-bold text-lg">Client Information</h4>
            <div
              key={client.id}
              className="grid grid-cols-[120px_minmax(0,1fr)] gap-y-2 text-gray-700 pt-4"
            >
              <p className="font-semibold text-gray-900">Client Name:</p>
              <p className="wrap-break-word">{client.name}</p>

              <p className="font-semibold text-gray-900">Phone:</p>
              <p className="wrap-break-word">{client.phone}</p>

              <p className="font-semibold text-gray-900">Email:</p>
              <p className="wrap-break-word">{client.email}</p>

              <p className="font-semibold text-gray-900">Address:</p>
              <p className="wrap-break-word">{client.address}</p>
            </div>
        </div>
      ))}

    </div>
  );
};

export default ClientAdminInfoCard;