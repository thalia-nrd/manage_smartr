import { Status, StatusProps } from '@/components/common/Status';
import { useState } from 'react';
import { PdfStatusType } from '../../types/pdf';

const pdfStatusOptions: StatusProps['options'] = [
  {
    value: PdfStatusType.READY,
    label: 'Ready to Order',
    color: 'gray' as const,
  },
  {
    value: PdfStatusType.EDIT_REQUESTED,
    label: 'Edit Requested',
    color: 'yellow',
  },
  {
    value: PdfStatusType.EDIT_COMPLETED,
    label: 'Edit Completed',
    color: 'blue',
  },
  {
    value: PdfStatusType.ORDER_PENDING,
    label: 'Order Pending',
    color: 'brown',
  },
  {
    value: PdfStatusType.ORDER_COMPLETED,
    label: 'Order Completed',
    color: 'green',
  },
];

interface PDFStatusProps extends StatusProps {
  isEditable?: boolean;
}

export function PDFStatus({
  status = PdfStatusType.READY,
  isEditable = false,
  ...props
}: PDFStatusProps) {
  const [pdfStatus, setPdfStatus] = useState(status);

  return (
    <Status
      {...props}
      status={pdfStatus}
      color={
        pdfStatusOptions?.find((option) => option.value === pdfStatus)?.color ??
        'gray'
      }
      onSelect={
        isEditable
          ? (newStatus) => {
              setPdfStatus(newStatus);
              props.onSelect?.(newStatus);
            }
          : undefined
      }
      options={isEditable ? pdfStatusOptions : undefined}
    />
  );
}
