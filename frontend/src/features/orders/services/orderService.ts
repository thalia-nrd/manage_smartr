import { fetchApi } from '@/lib/api';
import { ServerResponse, PaginationParams } from '@/types/backend';
import { Order } from '@backend/types';
import { NoteMessageType, OrderType } from '../types/orderType';
import { ProjectType } from '@/features/projects/types/project';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';

export const fetchAllOrders = async (params?: PaginationParams) => {
  const queryParams = new URLSearchParams();
  if (params?.page) {
    queryParams.append('page', params.page.toString());
  }
  if (params?.limit) {
    queryParams.append('limit', params.limit.toString());
  }

  const url = `/api/order${
    queryParams.toString() ? `?${queryParams.toString()}` : ''
  }`;

  const orders = await fetchApi<
    ServerResponse<
      Order & {
        project: ProjectType;
        pdfs: PdfDocumentType[];
        noteMessages: NoteMessageType[];
      }
    >
  >(url);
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

export const fetchManufacturingOrders = async () => {
  const orders = await fetchApi<
    Array<
      Order & {
        pdfs: PdfDocumentType[];
        noteMessages: NoteMessageType[];
      }
    >
  >('/api/order/manufacturing');

  return orders.map(
    (order): Omit<OrderType, 'project'> => ({
      ...order,
      orderDate: order.orderDate ? new Date(order.orderDate) : new Date(),
      deliveryDate: order.deliveryDate
        ? new Date(order.deliveryDate)
        : new Date(),
      createdAt: order.createdAt ? new Date(order.createdAt) : new Date(),
      pdfs: order.pdfs as PdfDocumentType[],
      noteMessages: order.noteMessages as NoteMessageType[],
    })
  );
};
