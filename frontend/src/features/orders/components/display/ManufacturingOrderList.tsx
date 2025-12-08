'use client';

import { OrderType } from '../../types/orderType';
import { ManufacturingOrderCard } from './ManufacturingOrderCard';

interface ManufacturingOrderListProps {
  orders: OrderType[];
}

export const ManufacturingOrderList = ({
  orders,
}: ManufacturingOrderListProps) => {
  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <ManufacturingOrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};
