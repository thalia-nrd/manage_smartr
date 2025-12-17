import { OrderType } from '@/features/orders/types/orderType';
import { ProjectType } from '@/features/projects/types/project';
import type {
  PdfDocument as PdfDocumentBase,
  EditRequest as EditRequestBase,
} from '@backend/types';
import { EditRequestStatusType as ServerEditRequestStatusType } from '@backend/types';

export interface PdfDocumentType extends PdfDocumentBase {
  project: ProjectType;
  order: OrderType;
  editRequests: EditRequestType[];
}

export interface EditRequestType extends EditRequestBase {
  pdfDocument: PdfDocumentType;
}

// Re-export the enum with a different name for clarity
export const EditRequestStatusType = ServerEditRequestStatusType;
export type EditRequestStatusType =
  (typeof ServerEditRequestStatusType)[keyof typeof ServerEditRequestStatusType];

export const PdfStatusType = {
  ready: 'ready',
  editRequested: 'editRequested',
  editCompleted: 'editCompleted',
  orderPending: 'orderPending',
  orderCompleted: 'orderCompleted',
};

export const EditRequestStatusMap: Record<EditRequestStatusType, string> = {
  [EditRequestStatusType.requested]: PdfStatusType.editRequested,
  [EditRequestStatusType.changed]: PdfStatusType.editCompleted,
  [EditRequestStatusType.approved]: PdfStatusType.ready,
  [EditRequestStatusType.denied]: PdfStatusType.editRequested,
};

export type DisplayPdfType = {
  id: string;
  name: string;
  editRequestId?: string;
};

export interface PdfManagementListType {
  id: string;
  updateAt: string;
  pdfNumber: string;
  pdfs: PdfDocumentBase[];
  status: typeof PdfStatusType;
}

export interface PdfEditRequestedType {
  id: string;
  updateAt: string;
  pdfNumber: string;
  status: typeof PdfStatusType;
  description: string;
  userName: string;
  pdfs: PdfDocumentBase[];
}

export interface PdfHistoryType {
  id: string;
  pdfNumber: string;
  pdfs: PdfDocumentBase[];
  status: typeof EditRequestStatusType;
  previousPdfDocumentId: string;
  nextPdfDocumentId: string | null;
  description: string;
  createdAt: Date;
  updateAt: string;
  userName: string;
}
