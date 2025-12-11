'use client';

import React, { useMemo } from 'react';
import { useEmployees } from '@/hook/useEmployees';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { EmployeeType } from '../../types/employeeTypes';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { EditIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SearchBar } from '@/components/common/SearchBar';

const columnHelper = createColumnHelper<Partial<EmployeeType>>();

const EmployeeAdminTable = () => {
  const router = useRouter();
  const { employees, isLoading, pagination, updatePage, updateLimit } =
    useEmployees();
  const [search, setSearch] = React.useState('');
  const [debouncedSearch, setDebouncedSearch] = React.useState('');

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const filteredEmployees = useMemo(() => {
    if (!employees?.data) return [];

    const query = debouncedSearch.toLowerCase();
    if (!query) return employees.data;

    return employees.data.filter((employee: EmployeeType) => {
      const nameMatch = employee.name?.toLowerCase().includes(query);
      const roleMatch = employee.role?.toLowerCase().includes(query);
    
      return nameMatch || roleMatch;
    });
  }, [employees, debouncedSearch]);

  const columns = useMemo(() => {
    return [
      columnHelper.accessor('name', {
        id: 'employeeName',
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Employee Name" />
        ),
        cell: ({ row }) => {
          const employee = row.original;

          return (
            <div className="flex items-center gap-2">
              <Avatar className="size-14 text-2xl">
                {employee.profileUrl && (
                  <AvatarImage src={employee.profileUrl} />
                )}
              </Avatar>
              <div>
                <p className="font-semibold">{employee.name}</p>
              </div>
            </div>
          );
        },
      }),
        columnHelper.accessor('role', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Role" />
        ),
        cell: ({ getValue }) => {
          const role = getValue();
            return <span className="text-sm text-gray-600">{role}</span>;
        },
      }),

      columnHelper.display({
        id: 'edit',
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Edit" />
        ),
        cell: ({ row }) => {
          return (
            <Link href={`/admin/employee/${row.original.id}`}>
              <Button
                variant="ghost"
                icon={<EditIcon size={16} />}
              ></Button>
            </Link>
          );
        },
      }),
    ];
  }, []);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Employee Information</h1>
        <Button onClick={() => router.push('/admin/employee/create')}>
          + Add New Information
        </Button>
      </div>

      <div className="mb-4">
        <SearchBar
          value={search}
          placeholder="Search employee name, role..."
          onChange={setSearch}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredEmployees}
        pagination={pagination}
        onPageChange={updatePage}
        onLimitChange={updateLimit}
        isFetching={isLoading}
      />
    </>
  );
};

export default EmployeeAdminTable;