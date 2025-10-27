export interface PdfType {
  status: PdfStatusType;
  // TODO: To be added
}

export type PdfStatusType = (typeof PDF_STATUS)[keyof typeof PDF_STATUS];

export const PDF_STATUS = {
  READY: 'Ready',
  EDIT_REQUESTED: 'Edit Requested',
  EDIT_COMPLETED: 'Edit Completed',
  ORDER_PENDING: 'Order Pending',
  ORDER_COMPLETED: 'Order Completed',
};
