import { PdfDocumentType } from '@/features/pdfs/types/pdf';
import { ProjectType } from '@/features/projects/types/project';
import type { Order as OrderBase } from '@backend/types';
import {
  OrderStatusType as ServerOrderStatusType,
  NoteMessage,
} from '@backend/types';

export type NoteMessageType = NoteMessage;

export interface OrderType extends OrderBase {
  project: ProjectType;
  pdfs: PdfDocumentType[];
  noteMessages: NoteMessageType[];
}

export const OrderStatusType = ServerOrderStatusType;
export type OrderStatusType = typeof ServerOrderStatusType;
