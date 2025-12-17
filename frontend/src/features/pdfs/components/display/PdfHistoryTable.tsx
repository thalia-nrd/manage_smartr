'use client';

import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useAllHistoryWithPagination } from '@/hook/usePdfs';
import { PdfHistoryType } from '../../types/pdf';
import { PdfIcon } from '@/components/common/PdfIcon';
import { DataTableAccordion } from '@/components/table/DataTableAccordion';

const columnHelper = createColumnHelper<PdfHistoryType>();

const PdfEditRequestedTable = () => {
  const {
    histories,
    isLoading,
    pagination = { page: 1, limit: 10, total: 0 } as any,
    updatePage,
    updateLimit,
  } = useAllHistoryWithPagination();

  const columns = useMemo(
    () => [
      columnHelper.accessor('updateAt', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Edited Date" />
        ),
        cell: ({ getValue }) => {
          const v = getValue();
          if (!v) return '';
          const d = v instanceof Date ? v : new Date(v);
          if (Number.isNaN(d.getTime())) return '';
          return d.toLocaleDateString();
        },
        meta: {
          className: 'col-span-1',
        },
      }),
      columnHelper.accessor('previousPdfDocumentId', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Previous PDF#" />
        ),
        cell: ({ getValue }) => getValue(),
        meta: {
          className: 'col-span-1',
        },
      }),
      columnHelper.accessor('nextPdfDocumentId', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="New PDF#" />
        ),
        cell: ({ getValue }) => getValue(),
        meta: {
          className: 'col-span-1',
        },
      }),
    ],
    []
  );

  return (
    <DataTableAccordion
      columns={columns}
      data={histories ?? []}
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
      useDirectData={true}
      getRowId={(row) => row.id}
      hasAccordionContent={(row) => {
        return Boolean(
          row.description || (row.pdfs && row.pdfs.length > 0) || row.userName
        );
      }}
      renderAccordionContent={(row) => {
        const data = row.original;

        return (
          <div className="flex gap-3">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                data.userName || 'User'
              )}`}
              alt={data.userName}
              className="w-10 h-10 rounded-full shrink-0"
            />
            <div className="flex-1">
              <div className="font-semibold text-sm mb-2">{data.userName}</div>
              {data.description && (
                <div className="mb-3">
                  <div className="text-xs font-medium text-gray-600 mb-1">
                    Request
                  </div>
                  <div className="text-sm text-gray-700">
                    {data.description}
                  </div>
                </div>
              )}
              {data.pdfs && data.pdfs.length > 0 && (
                <div className="space-y-2">
                  {data.pdfs.map((pdf, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm"
                    >
                      <PdfIcon size="sm" />
                      <span className="text-gray-700 flex-1">
                        {pdf.name || `PDF ${index + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      }}
    />
  );
};

export default PdfEditRequestedTable;
