'use client';

import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useOrders, useOrderMutations } from '../../hooks/useOrder';
import {
  OrderListType,
  OrderStatusType,
  OrderStatusValue,
} from '../../types/orderType';
import { OrderStatus } from './OrderStatus';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { PdfListCard } from '@/components/common/PdfListCard';
import { useState } from 'react';
import { InvoicePdfButton } from '@/features/invoices/components/InvoicePdfButton';

const columnHelper = createColumnHelper<Partial<OrderListType>>();

const StatusCell = ({
  initialStatus,
  orderId,
  updateStatusMutation,
}: {
  initialStatus: OrderStatusValue;
  orderId: string;
  updateStatusMutation: any;
}) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    const nextStatus = newStatus as OrderStatusValue;
    if (nextStatus === initialStatus) return;

    setIsUpdating(true);
    try {
      await updateStatusMutation.mutateAsync({
        id: orderId,
        data: { status: nextStatus },
      });
    } catch (error) {
      console.error('Fail to update status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const statusOptions = Object.values(OrderStatusType);

  return (
    <Select
      value={initialStatus}
      onValueChange={handleStatusChange}
      disabled={isUpdating}
    >
      <SelectTrigger
        onClick={(e) => e.stopPropagation()}
        className="gap-4 w-fit p-0 min-w-0 rounded-full border-none shadow-none focus-visible:ring-0 cursor-pointer"
      >
        <OrderStatus status={initialStatus} />
        {isUpdating && <Spinner className="w-3 h-3" />}
      </SelectTrigger>

      <SelectContent className="w-[--radix-select-trigger-width] max-w-sm cursor-pointer">
        {statusOptions.map((statusType) => (
          <SelectItem
            key={statusType}
            value={statusType}
            className="cursor-pointer"
          >
            <OrderStatus status={statusType} />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

const OrderAdminTable = () => {
  const { orders, isLoading, pagination, updatePage, updateLimit } =
    useOrders();
  const { updateStatus, generatingInvoiceOrderIds } = useOrderMutations();

  const columns = useMemo(
    () => [
      columnHelper.accessor('invoiceId', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Invoice #" />
        ),
        cell: ({ getValue, row }) => {
          const invoiceId = getValue();
          const orderId = row.original.id;
          const projectId = row.original.projectId;
          const isGenerating =
            orderId && generatingInvoiceOrderIds.has(orderId);

          if (isGenerating) {
            return (
              <div className="flex items-center gap-2">
                <Spinner className="w-4 h-4" />
                <span className="text-sm text-muted-foreground">
                  Generating...
                </span>
              </div>
            );
          }

          return invoiceId ? (
            <InvoicePdfButton
              invoiceId={invoiceId}
              projectId={projectId}
              orderId={orderId}
              display={invoiceId}
              variant="link"
              className="hover:cursor-pointer p-0"
            />
          ) : (
            '-'
          );
        },
      }),
      columnHelper.accessor('orderDate', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Order Date" />
        ),
        cell: ({ getValue }) => getValue()?.toLocaleDateString(),
      }),
      columnHelper.accessor('id', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Order #" />
        ),
      }),
      columnHelper.accessor('pdfs', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="PDF List" />
        ),
        cell: ({ row }) =>
          row.original.pdfs &&
          row.original.projectId &&
          row.original.pdfs.length > 0 && (
            <PdfListCard
              projectId={row.original.projectId}
              files={row.original.pdfs}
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
      columnHelper.accessor('status', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ row }) => (
          <StatusCell
            initialStatus={
              (row.original.status as OrderStatusValue) ?? 'pending'
            }
            orderId={row.original.id!}
            updateStatusMutation={updateStatus}
          />
        ),
      }),
    ],
    [updateStatus, generatingInvoiceOrderIds]
  );

  return (
    <DataTable
      columns={columns}
      data={orders?.data ?? []}
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
      useDirectData={true}
    />
  );
};

export default OrderAdminTable;
