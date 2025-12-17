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
  getSortedRowModel,
  useReactTable,
  Row,
} from '@tanstack/react-table';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { DataTableViewOptions } from './DataTableViewOptions';
import { DataTablePagination, PaginationType } from './DataTablePagination';

interface DataTableAccordionProps<TData> {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  pagination?: PaginationType;
  onPageChange?: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  isFetching: boolean;
  filter?: string;
  hideNoResults?: boolean;
  useDirectData?: boolean;
  // Accordion specific props
  renderAccordionContent?: (row: Row<TData>) => React.ReactNode;
  getRowId?: (row: TData, index: number) => string;
  hasAccordionContent?: (row: TData) => boolean;
  activeRowId?: string | null;
  onActiveRowIdChange?: (id: string | null) => void;
}

export function DataTableAccordion<TData>({
  columns,
  data: originalData,
  pagination,
  onPageChange,
  onLimitChange,
  isFetching,
  filter,
  hideNoResults,
  useDirectData = false,
  renderAccordionContent,
  getRowId,
  hasAccordionContent = () => true,
  activeRowId,
  onActiveRowIdChange,
}: DataTableAccordionProps<TData>) {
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
    getRowId: getRowId,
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
    <div className="w-full space-y-4">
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

      <div className="rounded-lg border border-gray-200 bg-white">
        {/* Header */}
        {table.getHeaderGroups().map((headerGroup) => (
          <div
            key={headerGroup.id}
            className="grid gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 font-medium text-sm text-gray-600"
            style={{
              gridTemplateColumns: headerGroup.headers
                .map(
                  (header) =>
                    header.column.columnDef.meta?.className?.match(
                      /col-span-(\d+)/
                    )?.[1] || '1'
                )
                .map((span) => `repeat(${span}, minmax(0, 1fr))`)
                .join(' '),
            }}
          >
            {headerGroup.headers.map((header) => (
              <div
                key={header.id}
                className={header.column.columnDef.meta?.className}
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
              </div>
            ))}
          </div>
        ))}

        {/* Body with Accordion */}
        {isFetching ? (
          <div className="py-24 text-center">
            <Spinner className="mx-auto w-8 h-8 text-muted-foreground/80" />
          </div>
        ) : table.getRowModel().rows?.length || hideNoResults ? (
          <Accordion
            type="single"
            collapsible
            className="w-full"
            value={activeRowId || undefined}
            onValueChange={(val) => onActiveRowIdChange?.(val || null)}
          >
            {table.getRowModel().rows.map((row) => {
              const rowData = row.original;
              const showAccordion = hasAccordionContent(rowData);

              return (
                <AccordionItem
                  key={row.id}
                  value={row.id}
                  className="border-b last:border-b-0"
                  disabled={!showAccordion}
                >
                  <AccordionTrigger
                    className={`hover:no-underline hover:bg-gray-50 px-6 py-4 data-[state=open]:bg-gray-50 ${
                      !showAccordion ? 'cursor-default' : ''
                    }`}
                  >
                    <div
                      className="grid gap-4 w-full text-left"
                      style={{
                        gridTemplateColumns: row
                          .getVisibleCells()
                          .map(
                            (cell) =>
                              cell.column.columnDef.meta?.className?.match(
                                /col-span-(\d+)/
                              )?.[1] || '1'
                          )
                          .map((span) => `repeat(${span}, minmax(0, 1fr))`)
                          .join(' '),
                      }}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <div
                          key={cell.id}
                          className={cell.column.columnDef.meta?.className}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </div>
                      ))}
                    </div>
                  </AccordionTrigger>

                  {showAccordion && renderAccordionContent && (
                    <AccordionContent className="px-6 py-4 bg-gray-50">
                      {renderAccordionContent(row)}
                    </AccordionContent>
                  )}
                </AccordionItem>
              );
            })}
          </Accordion>
        ) : (
          <div className="py-24 text-center text-gray-500">No results.</div>
        )}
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
