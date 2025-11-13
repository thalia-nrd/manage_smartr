'use client';

import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { createColumnHelper } from '@tanstack/react-table';
import { useMemo } from 'react';
import { useOrders } from '../../hooks/useOrder';
import { OrderType } from '../../types/orderType';
import { OrderStatus } from './OrderStatus';

const columnHelper = createColumnHelper<Partial<OrderType>>();

const OrderClientTable = () => {
  const { orders, isLoading, pagination, updatePage, updateLimit } =
    useOrders();

  const columns = useMemo(
    () => [
      columnHelper.accessor('id', {
        enableSorting: true,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Order #" />
        ),
      }),
      columnHelper.accessor('orderDate', {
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
            ?.map((pdf) => pdf.name)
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
      columnHelper.accessor('status', {
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ getValue }) => <OrderStatus status={getValue()} />,
      }),
    ],
    []
  );

  return (
    <DataTable
      columns={columns}
      data={orders?.data ?? []}
      isFetching={isLoading}
      pagination={pagination}
      onPageChange={updatePage}
      onLimitChange={updateLimit}
    />
  );
};

export default OrderClientTable;
