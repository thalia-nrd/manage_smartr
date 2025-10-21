export const ORDER_STATUS = {
  PLACED: 'placed',
  CONFIRMED: 'confirmed',
  MANUFACTURING: 'manufacturing',
  DELIVERING: 'delivering',
  DELIVERED: 'delivered',
  MANUFACTURED: 'manufactured',
  REJECTED: 'rejected',
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];
