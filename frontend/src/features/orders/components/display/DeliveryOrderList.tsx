'use client';

import { OrderType, OrderStatusValue } from '../../types/orderType';
import { DeliveryOrderCard } from './DeliveryOrderCard';

interface DeliveryOrderListProps {
  orders: OrderType[];
  onStatusChange?: (orderId: string, newStatus: OrderStatusValue) => void;
  updatingOrderId?: string;
}

export const DeliveryOrderList = ({
  orders,
  onStatusChange,
  updatingOrderId,
}: DeliveryOrderListProps) => {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <DeliveryOrderCard
          key={order.id}
          order={order}
          onStatusChange={onStatusChange}
          isUpdating={updatingOrderId === order.id}
        />
      ))}
    </div>
  );
};

