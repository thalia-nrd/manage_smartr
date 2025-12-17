'use client';

import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useAllHistoryWithPagination } from '@/hook/usePdfs';
import { PdfHistoryType } from '../../types/pdf';
import { PdfIcon } from '@/components/common/PdfIcon';
import { DataTableAccordion } from '@/components/table/DataTableAccordion';
import { Status } from '@/components/common/Status';

const columnHelper = createColumnHelper<PdfHistoryType>();

const PdfHistoryTable = () => {
  const {
    histories,
    isLoading,
    pagination = { page: 1, limit: 10, total: 0 } as any,
    updatePage,
    updateLimit,
  } = useAllHistoryWithPagination();

  const columns = useMemo(
    () => [
      columnHelper.accessor('updatedAt', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Edited Date" />
        ),
        cell: ({ getValue }) => {
          const v = getValue() as any;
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
        cell: ({ row }) => {
          const prev = (row.original as any).previousPdfDocument;
          return prev?.pdfNumber || row.original.previousPdfDocumentId;
        },
        meta: {
          className: 'col-span-1',
        },
      }),
      columnHelper.accessor('nextPdfDocumentId', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="New PDF#" />
        ),
        cell: ({ row }) => {
          const next = (row.original as any).nextPdfDocument;
          return next?.pdfNumber || row.original.nextPdfDocumentId || '-';
        },
        meta: {
          className: 'col-span-1',
        },
      }),
      columnHelper.accessor('status', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ getValue }) => {
          const status = getValue();
          if (status === 'approved') {
            return <Status status="Approved" color="green" outline />;
          }
          if (status === 'denied') {
            return <Status status="Rejected" color="red" outline />;
          }
          return <Status status={status} color="yellow" outline />;
        },
        meta: {
          className: 'col-span-1',
        },
      }),
    ],
    []
  );

  return (
    <DataTableAccordion<PdfHistoryType>
      columns={columns}
      data={(histories?.data || []) as PdfHistoryType[]}
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
      useDirectData={true}
      getRowId={(row) => row.id}
      hasAccordionContent={(row) => Boolean(row.description)}
      renderAccordionContent={(row) => {
        const data = row.original as any;
        const files = data.files || [];

        return (
          <div className="bg-[#F8F9FA] p-6 rounded-xl border border-gray-100 mx-4 mb-4">
            {/* User */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                  data.userName || 'User'
                )}&background=E5E7EB&color=374151&size=40`}
                alt={data.userName || 'User'}
                className="w-10 h-10 rounded-full object-cover border border-white shadow-sm"
              />
              <span className="font-semibold text-[15px] text-[#374151]">
                {data.userName || 'Client'}
              </span>
            </div>

            {/* Request Description Box */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-5">
              <div className="text-[11px] font-bold text-gray-800 uppercase tracking-wider mb-2">
                Request
              </div>
              <p className="text-[14px] text-gray-500 leading-relaxed">
                {data.description || 'No description provided.'}
              </p>
            </div>

            {/* Attached Files */}
            {files.length > 0 && (
              <div className="space-y-3 px-2">
                <div className="text-[11px] font-bold text-gray-800 uppercase tracking-wider mb-2">
                  Attached Files
                </div>
                {files.map((file: any, index: number) => (
                  <div
                    key={file.id || index}
                    className="flex items-center gap-3"
                  >
                    <PdfIcon size="sm" className="text-[#E57E7E]" />
                    <span className="text-[13px] text-gray-500 font-medium">
                      {file.fileName || `File ${index + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }}
    />
  );
};

export default PdfHistoryTable;
