import { Status, StatusProps } from '@/components/common/Status';
import { useMemo, useState } from 'react';
import { OrderStatusType } from '../../types/orderType';

const orderStatusOptions: StatusProps['options'] = [
  {
    value: OrderStatusType.pending,
    label: 'Order Placed',
    color: 'gray',
  },
  {
    value: OrderStatusType.ordered,
    label: 'Order Confirmed',
    color: 'yellow',
  },
  {
    value: OrderStatusType.manufacturing,
    label: 'Order Manufacturing',
    color: 'brown',
  },
  {
    value: OrderStatusType.delivery,
    label: 'Order Delivering',
    color: 'blue',
  },
  {
    value: OrderStatusType.delivered,
    label: 'Order Delivered',
    color: 'green',
  },
  {
    value: OrderStatusType.manufactured,
    label: 'Order Manufactured',
    color: 'purple',
  },
  {
    value: OrderStatusType.rejected,
    label: 'Order Rejected',
    color: 'red',
  },
];

interface OrderStatusProps extends StatusProps {
  isEditable?: boolean;
}

export function OrderStatus({
  status = OrderStatusType.pending,
  isEditable = false,
  ...props
}: OrderStatusProps) {
  const [orderStatus, setOrderStatus] = useState(status);

  const currentStatus = useMemo(
    () => orderStatusOptions?.find((option) => option.value === orderStatus),
    [orderStatus]
  );

  return (
    <Status
      {...props}
      status={currentStatus?.label}
      color={currentStatus?.color ?? 'gray'}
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
