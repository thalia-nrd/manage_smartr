import { Status } from '@/components/common/Status';
import { StatusProps } from '@/components/common/Status';
import { useState } from 'react';
import { ORDER_STATUS } from '../../types/order';

const orderStatusOptions: StatusProps['options'] = [
  {
    value: ORDER_STATUS.PLACED,
    label: 'Order Placed',
    color: 'gray',
  },
  {
    value: ORDER_STATUS.CONFIRMED,
    label: 'Order Confirmed',
    color: 'yellow',
  },
  {
    value: ORDER_STATUS.MANUFACTURING,
    label: 'Order Manufacturing',
    color: 'brown',
  },
  {
    value: ORDER_STATUS.DELIVERING,
    label: 'Order Delivering',
    color: 'blue',
  },
  {
    value: ORDER_STATUS.DELIVERED,
    label: 'Order Delivered',
    color: 'green',
  },
  {
    value: ORDER_STATUS.MANUFACTURED,
    label: 'Order Manufactured',
    color: 'purple',
  },
  {
    value: ORDER_STATUS.REJECTED,
    label: 'Order Rejected',
    color: 'red',
  },
];

interface OrderStatusProps extends StatusProps {
  isEditable?: boolean;
}

export function OrderStatus({
  status = ORDER_STATUS.PLACED,
  isEditable = false,
  ...props
}: OrderStatusProps) {
  const [orderStatus, setOrderStatus] = useState(status);

  return (
    <Status
      {...props}
      status={orderStatus}
      color={
        orderStatusOptions?.find((option) => option.value === orderStatus)
          ?.color ?? 'gray'
      }
      onSelect={
        isEditable
          ? (newStatus) => {
              setOrderStatus(newStatus);
              props.onSelect?.(newStatus);
            }
          : undefined
      }
      options={isEditable ? orderStatusOptions : undefined}
    />
  );
}
