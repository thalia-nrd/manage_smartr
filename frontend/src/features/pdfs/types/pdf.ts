export interface PdfType {
  status: PdfStatusType;
  // TODO: To be added
}

export type PdfStatusType = (typeof PDF_STATUS)[keyof typeof PDF_STATUS];

export const PDF_STATUS = {
  READY: 'READY',
  EDIT_REQUESTED: 'EDIT_REQUESTED',
  EDIT_COMPLETED: 'EDIT_COMPLETED',
  ORDERED: 'ORDERED',
};
