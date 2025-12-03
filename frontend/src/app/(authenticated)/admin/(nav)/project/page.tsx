'use client';

import { useProjects } from '@/hook/useProjects';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { ProjectType } from '@/features/projects/types/project';
import { SearchBar } from '@/components/common/SearchBar';
import { EditIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';

const columnHelper = createColumnHelper<Partial<ProjectType>>();

const AdminProjectsPage = () => {
  const { projects, isLoading, pagination, updatePage, updateLimit } =
    useProjects();

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];

    const query = debouncedSearch.toLowerCase();
    if (!query) return projects;

    return projects.filter((project) => {
      const projectNameMatch = project.name?.toLowerCase().includes(query);
      const userMatch = project.user?.name?.toLowerCase().includes(query);
      const addressMatch = project.siteAddress?.toLowerCase().includes(query);

      return projectNameMatch || userMatch || addressMatch;
    });
  }, [projects, debouncedSearch]);

  const paginatedFilteredProjects = useMemo(() => {
    const startIndex = (pagination.page - 1) * pagination.limit;
    const endIndex = startIndex + pagination.limit;
    return filteredProjects.slice(startIndex, endIndex);
  }, [filteredProjects, pagination.page, pagination.limit]);

  const displayPagination = useMemo(
    () => ({
      ...pagination,
      total: filteredProjects.length,
      totalPages: Math.ceil(filteredProjects.length / pagination.limit),
    }),
    [filteredProjects.length, pagination]
  );

  useEffect(() => {
    updatePage(1);
  }, [debouncedSearch]);

  const columns = useMemo(() => {
    return [
      columnHelper.accessor('name', {
        id: 'projectName',
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Project Name" />
        ),
        cell: ({ row }) => {
          const project = row.original;

          return (
            <div className="flex items-center gap-2">
              <div>
                <p className="font-semibold">{project.name}</p>
                <p className="text-xs text-gray-600">{project.user?.name}</p>
              </div>
            </div>
          );
        },
      }),

      columnHelper.accessor('siteAddress', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Site Address" />
        ),
        cell: ({ getValue }) => {
          return <p className="text-sm text-gray-600">{getValue()}</p>;
        },
      }),

      columnHelper.accessor('totalCost', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Total Cost" />
        ),
        cell: ({ getValue }) => {
          return <p className="text-sm text-gray-600">{getValue()}</p>;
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
              onClick={() => router.push(`/admin/project/${row.original.id}`)}
            ></Button>
          );
        },
      }),
    ];
  }, []);

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Project Information</h1>
        <Button onClick={() => router.push(`/admin/project/new`)}>
          + Add New Information
        </Button>
      </div>

      <div className="mb-4">
        <SearchBar
          value={search}
          placeholder="Search project name, client name, or site address..."
          onChange={setSearch}
        />
      </div>

      <DataTable
        columns={columns}
        data={paginatedFilteredProjects}
        pagination={displayPagination}
        onPageChange={updatePage}
        onLimitChange={updateLimit}
        isFetching={isLoading}
        maxHeight="500px"
      />
    </>
  );
};

export default AdminProjectsPage;
