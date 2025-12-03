'use client';

import React, { useMemo } from 'react';
import { useClients } from '@/hook/useClients';
import { Button } from '@/components/ui/button';
import ClientStatus from '@/features/clients/components/ClientStatus';
import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { ClientType } from '@/features/clients/types/clientTypes';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SearchBar } from '@/components/common/SearchBar';
import { EditIcon } from 'lucide-react';

const columnHelper = createColumnHelper<Partial<ClientType>>();

const AdminClientsPage = () => {
  const { clients, isLoading, pagination, updatePage, updateLimit } =
    useClients();

  const [search, setSearch] = React.useState('');
  const [debouncedSearch, setDebouncedSearch] = React.useState('');

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const filteredClients = useMemo(() => {
    if (!clients?.data) return [];

    const query = debouncedSearch.toLowerCase();
    if (!query) return clients.data;

    return clients.data.filter((client) => {
      const nameMatch = client.name?.toLowerCase().includes(query);
      const companyMatch = client.companyName?.toLowerCase().includes(query);
      const projectMatch = Array.isArray(client.projects)
        ? client.projects.some((p) =>
            (typeof p === 'string' ? p : p.name).toLowerCase().includes(query)
          )
        : false;

      return nameMatch || companyMatch || projectMatch;
    });
  }, [clients, debouncedSearch]);

  const columns = useMemo(() => {
    return [
      columnHelper.accessor('name', {
        id: 'clientName',
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Client Name" />
        ),
        cell: ({ row }) => {
          const client = row.original;

          return (
            <div className="flex items-center gap-2">
              <Avatar className="size-14 text-2xl">
                {client.profileUrl ? (
                  <AvatarImage src={client.profileUrl} />
                ) : (
                  <AvatarFallback className="text-muted-foreground opacity-70">
                    {client.companyName?.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                )}
              </Avatar>
              <div>
                <p className="text-sm text-gray-600">{client.companyName}</p>
                <p className="font-semibold">{client.name}</p>
              </div>
            </div>
          );
        },
      }),

      columnHelper.accessor('status', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ getValue }) => {
          return <ClientStatus status={getValue()} />;
        },
      }),

      columnHelper.accessor('projects', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Project List" />
        ),
        cell: ({ getValue }) => {
          const projects = getValue();

          return (
            <span className="text-sm">
              {Array.isArray(projects) && projects.length > 0
                ? projects
                    .map((p) => (typeof p === 'string' ? p : p.name))
                    .join(', ')
                : '—'}
            </span>
          );
        },
      }),

      columnHelper.display({
        id: 'edit',
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Edit" />
        ),
        cell: ({ row }) => {
          return (
            <Button
              variant="ghost"
              icon={<EditIcon size={16} />}
              onClick={() =>
                console.log('✏️ Edit clicked for:', row.original.id)
              }
            ></Button>
          );
        },
      }),
    ];
  }, []);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Client Information</h1>
        <Button onClick={() => console.log('+ Add New Info Clicked')}>
          + Add New Information
        </Button>
      </div>

      <div className="mb-4">
        <SearchBar
          value={search}
          placeholder="Search client name, company, or projects..."
          onChange={setSearch}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredClients}
        pagination={pagination}
        onPageChange={updatePage}
        onLimitChange={updateLimit}
        isFetching={isLoading}
      />
    </>
  );
};

export default AdminClientsPage;
