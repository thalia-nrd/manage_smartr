'use client';

import React from "react";
import { useClients } from "@/hook/useClients";
import { Spinner } from "@/components/ui/spinner";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import ClientStatus from "@/features/clients/components/ClientStatus";

const AdminClientsPage = () => {
  const { clients, isLoading, isError } = useClients();

  if (isLoading) {
    return <Spinner />;
  }

  if (isError) {
    return <div>Error loading clients.</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center">
        <h1>Client Information</h1>
        <Button variant="default">+ Add New Information</Button>
      </div>
         <div className="bg-white rounded-2 mt-4">
            <div className="flex justify-between gap-2 py-4">
              <input type="text" placeholder="search"/>
              <input type="text" placeholder="filter" />
            </div>

            <div className="space-y-2">
            {/* Header Row */}
            <div className="grid grid-cols-4 gap-4 items-center border border-gray-200 p-2">
              <p className="text-sm font-medium text-gray-400">Client Information</p>
              <p className="text-sm font-medium text-gray-400">Status</p>
              <p className="text-sm font-medium text-gray-400">Project List</p>
              <p className="text-sm font-medium text-gray-400">Edit</p>
            </div>

            {/* Client Rows */}
            {clients.map((client) => (
              <div
                key={client.id}
                className="grid grid-cols-4 gap-4 items-center border-b border-gray-200 py-2"
              >
                <div className="flex items-center gap-2">
                  <img src={client.logoUrl} alt={`${client.companyName} logo`} />
                  <div>
                    <p className="font-semibold">{client.companyName}</p>
                    <p className="text-sm">{client.name}</p>
                  </div>
                </div>
                <p className="text-sm"><ClientStatus status={client.status} /></p>
                <span className="text-sm">
                  {Array.isArray(client.projects) && client.projects.length > 0
                    ? client.projects.join(', ')
                    : '—'}
                </span>
                <Button
                  variant="link"
                  className="text-sm p-0 text-blue-400 hover:text-blue-300"
                >
                  Edit
                </Button>
              </div>
            ))}
          </div>
          </div>
        <Pagination totalPages={5} currentPage={1} onPageChange={(page) => console.log(page)} />
      </div>
  );
};

export default AdminClientsPage;
