import { fetchApi } from '@/lib/api';
import { ServerResponse, PaginationParams } from '@/types/backend';
import { Order } from '@backend/types';
import {
  NoteMessageType,
  OrderStatusValue,
  OrderType,
} from '../types/orderType';
import { ProjectType } from '@/features/projects/types/project';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';

const BASE_URL = '/api/order';

export const fetchAllOrders = async (params?: PaginationParams) => {
  const queryParams = new URLSearchParams();
  if (params?.page) {
    queryParams.append('page', params.page.toString());
  }
  if (params?.limit) {
    queryParams.append('limit', params.limit.toString());
  }

  const url = `/api/order${queryParams.toString() ? `?${queryParams.toString()}` : ''
    }`;

  const orders = await fetchApi<
    ServerResponse<
      Order & {
        project: ProjectType;
        pdfs: PdfDocumentType[];
        noteMessages: NoteMessageType[];
        invoice?: { id: string } | null;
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
        invoiceId: order.invoice?.id || '',
      })
    ),
  };
};

export async function updateOrderStatus(
  id: string,
  data: { status: OrderStatusValue }
): Promise<OrderType> {
  const order = await fetchApi<
    Order & {
      invoice?: { id: string } | null;
    }
  >(`${BASE_URL}/status/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  return {
    ...order,
    orderDate: order.orderDate ? new Date(order.orderDate) : new Date(),
    deliveryDate: order.deliveryDate
      ? new Date(order.deliveryDate)
      : new Date(),
    createdAt: order.createdAt ? new Date(order.createdAt) : new Date(),
    invoiceId: order.invoice?.id || '',
  } as OrderType;
}

export async function createOrder(data: {
  projectId: string;
  deliveryDate?: Date | null;
  pdfIds?: string[];
}): Promise<OrderType> {
  const order = await fetchApi<
    Order & {
      invoice?: { id: string } | null;
      project: ProjectType;
      pdfs: PdfDocumentType[];
      noteMessages: NoteMessageType[];
    }
  >(`${BASE_URL}/${data.projectId}`, {
    method: 'POST',
    body: JSON.stringify({
      deliveryDate: data.deliveryDate,
      pdfIds: data.pdfIds ?? [],
    }),
  });

  return {
    ...order,
    orderDate: order.orderDate ? new Date(order.orderDate) : new Date(),
    deliveryDate: order.deliveryDate
      ? new Date(order.deliveryDate)
      : new Date(),
    createdAt: order.createdAt ? new Date(order.createdAt) : new Date(),
    project: order.project as ProjectType,
    pdfs: order.pdfs as PdfDocumentType[],
    noteMessages: order.noteMessages as NoteMessageType[],
    invoiceId: order.invoice?.id || '',
  } as OrderType;
}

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

export const fetchDeliveryOrders = async () => {
  const orders = await fetchApi<
    Array<
      Order & {
        pdfs: PdfDocumentType[];
        noteMessages: NoteMessageType[];
        project: ProjectType;
      }
    >
  >('/api/order/delivery');

  return orders.map(
    (order): OrderType => ({
      ...order,
      orderDate: order.orderDate ? new Date(order.orderDate) : new Date(),
      deliveryDate: order.deliveryDate
        ? new Date(order.deliveryDate)
        : new Date(),
      createdAt: order.createdAt ? new Date(order.createdAt) : new Date(),
      pdfs: order.pdfs as PdfDocumentType[],
      noteMessages: order.noteMessages as NoteMessageType[],
      project: order.project as ProjectType,
    })
  );
};

export async function createEditRequest(data: {
  pdfId: string;
  pdfNumber: string;
  description: string;
  files?: File[];
}): Promise<void> {
  const formData = new FormData();
  formData.append('pdfId', data.pdfId);
  formData.append('pdfNumber', data.pdfNumber);
  formData.append('description', data.description);

  if (data.files) {
    for (const file of data.files) {
      formData.append('files', file);
    }
  }

  await fetchApi<void>(`${BASE_URL}/edit-request`, {
    method: 'POST',
    body: formData,
  });
}

export async function confirmEditRequest(editRequestId: string): Promise<void> {
  await fetchApi<void>(`${BASE_URL}/edit-request/${editRequestId}/confirm`, {
    method: 'POST',
  });
}

export async function rejectEditRequest(
  projectId: string,
  editRequestId: string,
  reason?: string
): Promise<void> {
  await fetchApi<void>(
    `${BASE_URL}/edit-request/${projectId}/${editRequestId}/reject`,
    {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }
  );
}

export async function approveEditRequest(
  projectId: string,
  editRequestId: string,
  file: File
): Promise<void> {
  const formData = new FormData();
  formData.append('file', file);

  await fetchApi<void>(
    `/api/order/edit-request/${projectId}/${editRequestId}/approve`,
    {
      method: 'POST',
      body: formData,
    }
  );
}
