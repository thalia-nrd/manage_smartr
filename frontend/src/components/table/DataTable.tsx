'use client';

import * as React from 'react';

import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import '@/types/table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { DataTableViewOptions } from './DataTableViewOptions';
import { DataTablePagination, PaginationType } from './DataTablePagination';

interface DataTableProps<TData> {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  pagination?: PaginationType;
  onPageChange?: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  isFetching: boolean;
  filter?: string;
  tbodyClass?: string;
  hideNoResults?: boolean;
  maxHeight?: string;
  useDirectData?: boolean;
}

export function DataTable<TData>({
  columns,
  data: originalData,
  pagination,
  onPageChange,
  onLimitChange,
  isFetching,
  filter,
  tbodyClass,
  hideNoResults,
  maxHeight,
  useDirectData = false,
}: DataTableProps<TData>) {
  const [localData, setLocalData] = React.useState<TData[]>(originalData);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const data = useDirectData ? originalData : localData;

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    ...(pagination && {
      initialState: {
        pagination: {
          pageSize: pagination.limit,
        },
      },
    }),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  React.useEffect(() => {
    if (!useDirectData) {
      setLocalData(originalData);
    }
  }, [originalData, useDirectData]);

  React.useEffect(() => {
    if (pagination) {
      table.setPageSize(pagination.limit);
    }
  }, [pagination?.limit, table]);

  return (
    <div className={`w-full ${filter ? '' : 'sm:'} space-y-4`}>
      <div className="flex items-center gap-4">
        {filter && (
          <Input
            placeholder={'Filter by ' + filter}
            value={(table.getColumn(filter)?.getFilterValue() as string) ?? ''}
            onChange={(event) =>
              table.getColumn(filter)?.setFilterValue(event.target.value)
            }
            className="max-w-sm"
          />
        )}
        <DataTableViewOptions table={table} />
      </div>
      <div
        className="rounded-md border overflow-auto"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup, i) => (
              <TableRow key={headerGroup.id + i}>
                {headerGroup.headers.map((header, j) => {
                  return (
                    <TableHead
                      key={header.id + i + j}
                      className={header.column.columnDef.meta?.className}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className={tbodyClass}>
            {isFetching ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-24 text-center"
                >
                  <Spinner className="mx-auto my-24 w-8 h-8 text-muted-foreground/80" />
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length || hideNoResults ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="relative"
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cell.column.columnDef.meta?.className}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {pagination && onPageChange && onLimitChange && (
        <DataTablePagination
          table={table}
          pagination={pagination}
          onPageChange={onPageChange}
          onLimitChange={onLimitChange}
        />
      )}
    </div>
  );
}
