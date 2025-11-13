import { OrderType } from '@/features/orders/types/order';
import { ProjectType } from '@/features/projects/types/project';

export interface PdfDocumentType {
  id: string;
  pdfNumber: string;
  projectId: string;
  orderId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  project: ProjectType;
  order: OrderType;
  editRequests: EditRequestType[];
}

export interface EditRequestType {
  id: string;
  pdfNumber: string;
  previousPdfDocumentId: string;
  nextPdfDocumentId: string;
  description: string;
  status: EditRequestStatusType;
  createdAt: Date;
  updatedAt: Date;
}

export enum EditRequestStatusType {
  REQUESTED = 'requested',
  CHANGED = 'changed',
  APPROVED = 'approved',
  DENIED = 'denied',
}

export enum PdfStatusType {
  READY = 'Ready',
  EDIT_REQUESTED = 'Edit Requested',
  EDIT_COMPLETED = 'Edit Completed',
  ORDER_PENDING = 'Order Pending',
  ORDER_COMPLETED = 'Order Completed',
}

export const EDIT_REQUEST_STATUS_MAP = {
  [EditRequestStatusType.REQUESTED]: PdfStatusType.EDIT_REQUESTED,
  [EditRequestStatusType.CHANGED]: PdfStatusType.EDIT_COMPLETED,
  [EditRequestStatusType.APPROVED]: PdfStatusType.READY,
  [EditRequestStatusType.DENIED]: PdfStatusType.EDIT_REQUESTED,
};

export type DisplayPdfType = {
  id: string;
  name: string;
};
