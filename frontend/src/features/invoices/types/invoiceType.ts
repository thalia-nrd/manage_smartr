import { OrderType } from '@/features/orders/types/orderType';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';
import { OrderStatusType } from '@backend/types';

type InvoiceBase = {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  projectId: string;
  orderId: string;
  pdfs: PdfDocumentType[];
  deliveryDate: string;
  invoicePdf: PdfDocumentType;
  order: OrderType;
};

export interface InvoiceType
  extends Omit<
    InvoiceBase,
    'deliveryDate' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'order'
  > {
  deliveryDate: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  order: OrderType;
}

export interface InvoiceResponse {
  url: string;
  order?:
    | {
        projectId: string;
        id: string;
        createdAt: Date;
        status: OrderStatusType;
        orderDate: Date;
        deliveryDate: Date;
      }
    | undefined;
  id?: string | undefined;
  orderId?: string | undefined;
  invoiceNumber?: string | undefined;
  totalAmount?: number | undefined;
  issueDate?: Date | undefined;
  dueDate?: Date | null | undefined;
  createdAt?: Date | undefined;
}
