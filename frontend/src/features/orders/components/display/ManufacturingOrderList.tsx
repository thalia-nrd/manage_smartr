'use client';

import { OrderType, OrderStatusValue } from '../../types/orderType';
import { ManufacturingOrderCard } from './ManufacturingOrderCard';

interface ManufacturingOrderListProps {
  orders: OrderType[];
  onStatusChange?: (orderId: string, newStatus: OrderStatusValue) => void;
  updatingOrderId?: string;
}

export const ManufacturingOrderList = ({
  orders,
  onStatusChange,
  updatingOrderId,
}: ManufacturingOrderListProps) => {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <ManufacturingOrderCard
          key={order.id}
          order={order}
          onStatusChange={onStatusChange}
          isUpdating={updatingOrderId === order.id}
        />
      ))}
    </div>
  );
};
