'use client';

import { OrderType } from '../../types/orderType';
import { DeliveryOrderCard } from './DeliveryOrderCard';

interface DeliveryOrderListProps {
  orders: OrderType[];
}

export const DeliveryOrderList = ({ orders }: DeliveryOrderListProps) => {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <DeliveryOrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};

