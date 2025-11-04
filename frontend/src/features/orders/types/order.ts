import { ProjectType } from '@/features/projects/types/project';

export interface OrderType {
  id: string;
  projectId: string;
  productId: string;
  quantity: number;
  price: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  orderDate: Date;
  deliveryDate: Date;
  project: ProjectType;
  // pdfs: PdfDocumentType[];
  // noteMessages: NoteMessageType[];
}

export const ORDER_STATUS = {
  PLACED: 'pending',
  CONFIRMED: 'ordered',
  MANUFACTURING: 'manufacturing',
  DELIVERING: 'delivery',
  DELIVERED: 'delivered',
  MANUFACTURED: 'manufactured',
  REJECTED: 'rejected',
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
