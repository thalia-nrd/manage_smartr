'use client';

import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { useAllPdfsWithPagination } from '@/hook/usePdfs';
import { PDFStatus } from './PdfStatus';
import { PdfEditRequestedType } from '../../types/pdf';
import { PdfIcon } from '@/components/common/PdfIcon';
import { DataTableAccordion } from '@/components/table/DataTableAccordion';
import { Button } from '@/components/ui/button';
import { PdfEditRejectDialog } from '../edit/PdfEditRejectDialog';
import { PdfEditApproveDialog } from '../edit/PdfEditApproveDialog';

const columnHelper = createColumnHelper<PdfEditRequestedType>();

const PdfEditRequestedTable = () => {
  const { pdfs, isLoading, pagination, updatePage, updateLimit } =
    useAllPdfsWithPagination(1, 10, 'editRequested');
  const [activeRowId, setActiveRowId] = useState<string | null>(null);

  const columns = useMemo(
    () => [
      columnHelper.accessor('updatedAt', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Update Date" />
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
      columnHelper.accessor('pdfNumber', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Pdf Number" />
        ),
        cell: ({ getValue }) => getValue(),
        meta: {
          className: 'col-span-1',
        },
      }),
      columnHelper.accessor('status', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ getValue }) => {
          const v = getValue();
          return <PDFStatus status={v} />;
        },
        meta: {
          className: 'col-span-1',
        },
      }),
    ],
    []
  );

  return (
    <DataTableAccordion<PdfEditRequestedType>
      columns={columns}
      data={
        (pdfs?.data || []).map((p) => ({
          ...p,
          description:
            (p as any).description ?? (p as any).editRequest?.description ?? '',
          userName: (p as any).userName ?? '',
          editRequest: (p as any).editRequest ?? null,
        })) as PdfEditRequestedType[]
      }
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
      useDirectData={true}
      getRowId={(row) => row.id}
      activeRowId={activeRowId}
      onActiveRowIdChange={setActiveRowId}
      hasAccordionContent={(row) => {
        const data = row as any;
        return Boolean(
          data.description ||
            data.editRequest?.description ||
            data.editRequest?.files?.length > 0
        );
      }}
      renderAccordionContent={(row) => {
        const data = row.original as any;
        const editRequest = data.editRequest;
        const files = editRequest?.files || [];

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
                {data.description ||
                  editRequest?.description ||
                  'No description provided.'}
              </p>
            </div>

            {/* Attached Files */}
            <div className="space-y-3 mb-6 px-2">
              {files.map((file: any, index: number) => (
                <div key={file.id || index} className="flex items-center gap-3">
                  <PdfIcon size="sm" className="text-[#E57E7E]" />
                  <span className="text-[13px] text-gray-500 font-medium">
                    {file.fileName || `File ${index + 1}`}
                  </span>
                  <span className="text-[13px] text-gray-400 font-medium ml-1">
                    5.7MB
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-2">
              <PdfEditRejectDialog
                editRequestId={editRequest?.id}
                onSuccess={() => setActiveRowId(null)}
                onReject={(reason) => {
                  console.log('Rejected with reason:', reason);
                }}
              >
                <Button
                  variant="outline"
                  className="px-10 py-5 rounded-xl border-gray-200 text-gray-400 font-bold text-[15px] bg-white hover:bg-gray-50"
                >
                  Reject
                </Button>
              </PdfEditRejectDialog>
              <PdfEditApproveDialog
                editRequestId={editRequest?.id}
                onSuccess={() => setActiveRowId(null)}
              >
                <Button className="px-10 py-5 rounded-xl bg-[#2D2E32] hover:bg-[#1A1B1E] text-white font-bold text-[15px] shadow-sm">
                  Approve
                </Button>
              </PdfEditApproveDialog>
            </div>
          </div>
        );
      }}
    />
  );
};

export default PdfEditRequestedTable;
