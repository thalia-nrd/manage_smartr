import { Status, StatusProps } from '@/components/common/Status';
import { useState } from 'react';
import { PDF_STATUS } from '../../types/pdf';

const pdfStatusOptions: StatusProps['options'] = [
  { value: PDF_STATUS.READY, label: 'Ready to Order', color: 'gray' as const },
  {
    value: PDF_STATUS.EDIT_REQUESTED,
    label: 'Edit Requested',
    color: 'yellow',
  },
  {
    value: PDF_STATUS.EDIT_COMPLETED,
    label: 'Edit Completed',
    color: 'blue',
  },
  {
    value: PDF_STATUS.ORDER_PENDING,
    label: 'Order Pending',
    color: 'brown',
  },
  {
    value: PDF_STATUS.ORDER_COMPLETED,
    label: 'Order Completed',
    color: 'green',
  },
];

interface PDFStatusProps extends StatusProps {
  isEditable?: boolean;
}

export function PDFStatus({
  status = PDF_STATUS.READY,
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
