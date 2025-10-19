import { Status } from "@/components/common/Status";
import { StatusProps } from "@/components/common/Status";

const OrderStatusOptions = [
  { value: 'placed', label: 'Order Placed', color: 'gray' as const },
  { value: 'manufacturing', label: 'Order Manufacturing', color: 'brown' as const },
  { value: 'confirmed', label: 'Order Confirmed', color: 'yellow' as const },
  { value: 'delivering', label: 'Order Delivering', color: 'blue' as const },
  { value: 'delivered', label: 'Order Delivered', color: 'green' as const },
  { value: 'manufactured', label: 'Order Manufactured', color: 'purple' as const },
  { value: 'rejected', label: 'Order Rejected', color: 'red' as const },
];

export function OrderStatus(props: StatusProps) {
  return <Status {...props} options={OrderStatusOptions} />;
}