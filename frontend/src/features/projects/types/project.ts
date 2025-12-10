import { UserType } from '@/features/auth/types/user';
import { OrderType } from '@/features/orders/types/orderType';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';

export interface ProjectDrawing {
  url?: string;
  fileName?: string;
}

export interface ProjectType {
  id: string;
  name: string;
  siteAddress: string;
  totalCost: number;
  numberOfPdfs: number;
  startDate: Date;
  endDate: Date;
  user: UserType;
  salesPerson: UserType;
  orders: OrderType[];
  pdfDocuments: PdfDocumentType[];
  structuralDrawings?: ProjectDrawing;
  architecturalDrawings?: ProjectDrawing;
}
