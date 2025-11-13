import { OrderType } from '@/features/orders/types/orderType';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';
// import type { Invoice as InvoiceBase } from '@backend/types';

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
