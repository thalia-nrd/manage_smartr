import { Status } from '@/components/common/Status';
import { StatusProps } from '@/components/common/Status';
import { useState } from 'react';
import { ORDER_STATUS } from '../../types/order';

const OrderStatusOptions = [
  {
    value: 'ORDER_STATUS.PLACED',
    label: 'Order Placed',
    color: 'gray' as const,
  },
  {
    value: 'ORDER_STATUS.CONFIRMED',
    label: 'Order Confirmed',
    color: 'yellow' as const,
  },
  {
    value: 'ORDER_STATUS.MANUFACTURING',
    label: 'Order Manufacturing',
    color: 'brown' as const,
  },
  {
    value: 'ORDER_STATUS.DELIVERING',
    label: 'Order Delivering',
    color: 'blue' as const,
  },
  {
    value: 'ORDER_STATUS.DELIVERED',
    label: 'Order Delivered',
    color: 'green' as const,
  },
  {
    value: 'ORDER_STATUS.MANUFACTURED',
    label: 'Order Manufactured',
    color: 'purple' as const,
  },
  {
    value: 'ORDER_STATUS.REJECTED',
    label: 'Order Rejected',
    color: 'red' as const,
  },
];

interface OrderStatusProps extends StatusProps {
  interactive?: boolean;
}

export function OrderStatus({
  status = ORDER_STATUS.PLACED,
  ...props
}: OrderStatusProps) {
  const [orderStatus, setOrderStatus] = useState(status);

  return (
    <Status
      {...props}
      status={orderStatus}
      onSelect={props.onSelect ?? ((newStatus) => setOrderStatus(newStatus))}
      options={OrderStatusOptions}
    />
  );
}
