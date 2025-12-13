'use client';

import { useState } from 'react';
import { EmployeeHeader } from '@/components/layout/EmployeeHeader';
import { EmployeeSectionHeader } from '@/components/layout/EmployeeSectionHeader';
import { ManufacturingOrderList } from '@/features/orders/components/display/ManufacturingOrderList';
import { useManufacturingOrders, useManufacturingOrderMutations } from '@/features/orders/hooks/useOrder';
import { OrderType, OrderStatusValue } from '@/features/orders/types/orderType';

const ManufacturerPage = () => {
  const { orders, isLoading, isError } = useManufacturingOrders();
  const { updateStatus } = useManufacturingOrderMutations();
  const [updatingOrderId, setUpdatingOrderId] = useState<string | undefined>();

  // Add dummy project data to match OrderType interface
  const ordersWithProject: OrderType[] = orders.map((order) => ({
    ...order,
    project: {
      id: order.projectId,
      name: '',
      siteAddress: '',
      totalCost: 0,
      numberOfPdfs: 0,
      startDate: new Date(),
      endDate: new Date(),
      user: {
        id: '',
        companyName: '',
        email: '',
        name: '',
        phoneNumber: '',
        address: '',
        role: 'client' as const,
      },
      salesPerson: null,
      orders: [],
      pdfDocuments: [],
    },
  }));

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
        <EmployeeHeader title="Manufacturer" />
        <main className="container mx-auto px-8 py-8">
          <EmployeeSectionHeader title="Manufacturing Orders" />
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
        <EmployeeHeader title="Manufacturer" />
        <main className="container mx-auto px-8 py-8">
          <EmployeeSectionHeader title="Manufacturing Orders" />
          <div className="flex justify-center items-center h-64">
            <p className="text-red-500">Error loading orders. Please try again.</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <EmployeeHeader title="Manufacturer" />
      <main className="container mx-auto px-8 py-8">
        <EmployeeSectionHeader title="Manufacturing Orders" />
        {ordersWithProject.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">No manufacturing orders found.</p>
          </div>
        ) : (
          <ManufacturingOrderList
            orders={ordersWithProject}
            onStatusChange={handleStatusChange}
            updatingOrderId={updatingOrderId}
          />
        )}
      </main>
    </>
  );
};

export default ManufacturerPage;
