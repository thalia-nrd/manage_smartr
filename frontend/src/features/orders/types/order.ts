export const ORDER_STATUS = {
  PLACED: 'Order Placed',
  CONFIRMED: 'Order Confirmed',
  MANUFACTURING: 'Order Manufacturing',
  DELIVERING: 'Order Delivering',
  DELIVERED: 'Order Delivered',
  MANUFACTURED: 'Order Manufactured',
  REJECTED: 'Order Rejected',
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
