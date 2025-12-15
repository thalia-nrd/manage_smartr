'use client';

import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useInvoice } from '../hooks/useInvoice';
import { InvoiceType } from '../types/invoiceType';
import { PdfListCard } from '@/components/common/PdfListCard';
import { InvoicePdfButton } from './InvoicePdfButton';
import { FileText } from 'lucide-react';

const columnHelper = createColumnHelper<Partial<InvoiceType>>();

const InvoiceTable = () => {
  const { invoices, isLoading, pagination, updatePage, updateLimit } =
    useInvoice();

  const columns = useMemo(
    () => [
      columnHelper.accessor('id', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Invoice #" />
        ),
      }),
      columnHelper.accessor('orderId', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Order #" />
        ),
      }),
      columnHelper.accessor('createdAt', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Order Date" />
        ),
        cell: ({ getValue }) => getValue()?.toLocaleDateString(),
      }),
      columnHelper.accessor('order.pdfs', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="PDF List" />
        ),
        cell: ({ row }) =>
          row.original.order?.pdfs &&
          row.original.order?.projectId &&
          row.original.order?.pdfs.length > 0 && (
            <PdfListCard
              projectId={row.original.order?.projectId}
              files={row.original.order?.pdfs}
            />
          ),
      }),
      columnHelper.accessor('deliveryDate', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Delivery Date" />
        ),
        cell: ({ getValue }) => getValue()?.toLocaleDateString(),
      }),
      columnHelper.accessor('invoicePdf', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Invoice" />
        ),
        cell: ({ row }) => {
          const invoiceId = row.original.id;

          if (!invoiceId) {
            return null;
          }

          return (
            <InvoicePdfButton
              invoiceId={invoiceId}
              orderId={row.original.orderId}
              display={<FileText className="w-4 h-4" />}
            />
          );
        },
      }),
    ],
    []
  );

  return (
    <DataTable
      columns={columns}
      data={invoices?.data ?? []}
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
    />
  );
};

export default InvoiceTable;
