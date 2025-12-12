'use client';

import { useState } from 'react';
import { EmployeeHeader } from '@/components/layout/EmployeeHeader';
import { EmployeeSectionHeader } from '@/components/layout/EmployeeSectionHeader';
import { DeliveryOrderList } from '@/features/orders/components/display/DeliveryOrderList';
import { useDeliveryOrders, useDeliveryOrderMutations } from '@/features/orders/hooks/useOrder';
import { OrderStatusValue } from '@/features/orders/types/orderType';

const DriverPage = () => {
  const { orders, isLoading, isError } = useDeliveryOrders();
  const { updateStatus } = useDeliveryOrderMutations();
  const [updatingOrderId, setUpdatingOrderId] = useState<string | undefined>();

  const handleStatusChange = (orderId: string, newStatus: OrderStatusValue) => {
    setUpdatingOrderId(orderId);
    updateStatus.mutate(
      { id: orderId, data: { status: newStatus } },
      {
        onSettled: () => {
          setUpdatingOrderId(undefined);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <>
        <EmployeeHeader title="Driver" />
        <main className="container mx-auto px-8 py-8">
          <EmployeeSectionHeader title="Deliveries" />
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">Loading...</p>
          </div>
        </main>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <EmployeeHeader title="Driver" />
        <main className="container mx-auto px-8 py-8">
          <EmployeeSectionHeader title="Deliveries" />
          <div className="flex justify-center items-center h-64">
            <p className="text-red-500">Error loading deliveries. Please try again.</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <EmployeeHeader title="Driver" />
      <main className="container mx-auto px-8 py-8">
        <EmployeeSectionHeader title="Deliveries" />
        {orders.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">No deliveries found.</p>
          </div>
        ) : (
          <DeliveryOrderList
            orders={orders}
            onStatusChange={handleStatusChange}
            updatingOrderId={updatingOrderId}
          />
        )}
      </main>
    </>
  );
};

export default DriverPage;
