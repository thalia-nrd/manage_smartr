'use client';

import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useInvoice } from '../hooks/useInvoice';
import { InvoiceType } from '../types/invoiceType';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';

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
      columnHelper.accessor('order.createdAt', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Order Date" />
        ),
        cell: ({ getValue }) =>
          getValue()?.toLocaleDateString() +
          ' ' +
          getValue()?.toLocaleTimeString(),
      }),
      columnHelper.accessor('pdfs', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="PDF List" />
        ),
        cell: ({ getValue }) =>
          getValue()
            ?.map((pdf: PdfDocumentType) => pdf.name)
            .join(', '),
      }),
      columnHelper.accessor('deliveryDate', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Delivery Date" />
        ),
        cell: ({ getValue }) =>
          getValue()?.toLocaleDateString() +
          ' ' +
          getValue()?.toLocaleTimeString(),
      }),
      columnHelper.accessor('invoicePdf', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        // TODO: Add a link to show the invoice PDF
        cell: ({ getValue }) => <div>{getValue()?.name}</div>,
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
