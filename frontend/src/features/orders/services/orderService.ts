import { fetchApi } from '@/lib/api';
import { ServerResponse } from '@/types/backend';
import { Order } from '@backend/types';
import { NoteMessageType, OrderType } from '../types/order';
import { ProjectType } from '@/features/projects/types/project';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';

export const fetchAllOrders = async () => {
  const orders = await fetchApi<
    ServerResponse<
      Order & {
        project: ProjectType;
        pdfs: PdfDocumentType[];
        noteMessages: NoteMessageType[];
      }
    >
  >('/api/order');
  return {
    ...orders,
    data: orders.data.map(
      (order): OrderType => ({
        ...order,
        orderDate: order.orderDate ? new Date(order.orderDate) : new Date(),
        deliveryDate: order.deliveryDate
          ? new Date(order.deliveryDate)
          : new Date(),
        project: order.project as ProjectType,
        pdfs: order.pdfs as PdfDocumentType[],
        noteMessages: order.noteMessages as NoteMessageType[],
      })
    ),
  };
};
