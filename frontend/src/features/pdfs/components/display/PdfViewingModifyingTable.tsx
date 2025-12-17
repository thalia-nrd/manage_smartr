'use client';

import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { useAllPdfsWithPagination } from '@/hook/usePdfs';
import { PDFStatus } from './PdfStatus';
import { PdfManagementListType } from '../../types/pdf';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PdfIcon } from '@/components/common/PdfIcon';
import PdfViewerDialog from './PdfViewerDialog';

const columnHelper = createColumnHelper<Partial<PdfManagementListType>>();

const PdfViewingModifyingTable = () => {
  const { pdfs, isLoading, pagination, updatePage, updateLimit } =
    useAllPdfsWithPagination();
  const [openDialogId, setOpenDialogId] = useState<string | null>(null);

  const columns = useMemo(
    () => [
      columnHelper.accessor('updatedAt', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Update Date" />
        ),
        cell: ({ getValue }) => {
          const v = getValue();
          if (!v) return '';
          // Value might be a Date or an ISO string from the server. Coerce to Date safely.
          const d = v instanceof Date ? v : new Date(v as any);
          if (Number.isNaN(d.getTime())) return '';
          return d.toLocaleDateString();
        },
      }),
      // columnHelper.accessor('pdfNumber', {
      //   enableSorting: true,
      //   header: ({ column }) => (
      //     <DataTableColumnHeader column={column} title="Pdf Number" />
      //   ),
      //   cell: ({ row, getValue }) => {
      //     const pdfNumber = getValue();
      //     return (
      //       <>
      //         {String(pdfNumber)}
      //         <Dialog
      //           open={openDialogId === String(pdfNumber)}
      //           onOpenChange={(open) =>
      //             setOpenDialogId(open ? String(pdfNumber) : null)
      //           }
      //         >
      //           <DialogTrigger asChild>
      //             <Button variant={'link'}>Previous</Button>
      //           </DialogTrigger>
      //           <DialogContent className="w-auto max-w-fit">
      //             <DialogHeader>
      //               <DialogTitle>PDF #{pdfNumber || ''}</DialogTitle>
      //             </DialogHeader>
      //             <div className="flex justify-center py-4">
      //               {row.original.pdfs && row.original.pdfs.length > 0
      //                 ? row.original.pdfs.map((pdf) => (
      //                     <div key={(pdf as any).id ?? pdf.name}>
      //                       <PdfIcon size="sm" />
      //                       <p>{pdf.name}</p>
      //                     </div>
      //                   ))
      //                 : null}
      //             </div>
      //           </DialogContent>
      //         </Dialog>
      //       </>
      //     );
      //   },
      // }),
      columnHelper.accessor('pdfNumber', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Pdf Number" />
        ),
        cell: ({ row, getValue }) => {
          const pdfNumber = getValue();
          return (
            <>
              {String(pdfNumber)}
              <Dialog
                open={openDialogId === String(pdfNumber)}
                onOpenChange={(open) =>
                  setOpenDialogId(open ? String(pdfNumber) : null)
                }
              >
                <DialogTrigger asChild>
                  <Button variant={'link'}>Previous</Button>
                </DialogTrigger>
                <DialogContent className="w-auto max-w-4xl">
                  <DialogHeader>
                    <DialogTitle>PDF #{pdfNumber || ''}</DialogTitle>
                  </DialogHeader>
                  <div className="py-4">
                    {row.original.pdfs && row.original.pdfs.length > 0 ? (
                      <div className="space-y-3">
                        {row.original.pdfs.map((pdf) => {
                          const pdfData = pdf as any;
                          const createdAt = pdfData.createdAt
                            ? new Date(pdfData.createdAt).toLocaleDateString()
                            : '';
                          return (
                            <PdfViewerDialog
                              key={pdfData.id ?? pdfData.name}
                              pdfId={pdfData.id}
                              name={pdfData.name}
                              buttons={
                                <div className="flex justify-center mt-4">
                                  <DialogClose asChild>
                                    <Button variant="ghost" size="xl">
                                      Go Back
                                    </Button>
                                  </DialogClose>
                                </div>
                              }
                            >
                              <div className="flex items-center justify-between gap-4 rounded-lg border p-3 hover:bg-accent cursor-pointer">
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                  <PdfIcon size="sm" className="shrink-0" />
                                  <span className="text-sm truncate flex-1">
                                    {pdfData.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-4 shrink-0">
                                  <span className="text-xs text-muted-foreground">
                                    {createdAt}
                                  </span>
                                  {pdfData.isEdited && (
                                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                                      Edited
                                    </span>
                                  )}
                                </div>
                              </div>
                            </PdfViewerDialog>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        No PDFs available
                      </p>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </>
          );
        },
      }),
      columnHelper.accessor('status', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ getValue }) => {
          const v = getValue();
          return <PDFStatus status={typeof v === 'string' ? v : undefined} />;
        },
      }),
    ],
    [openDialogId]
  );

  return (
    <DataTable
      columns={columns}
      data={pdfs?.data ?? []}
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
      useDirectData={true}
    />
  );
};

export default PdfViewingModifyingTable;
