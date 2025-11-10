import { Status, StatusProps } from '@/components/common/Status';
import { useMemo, useState } from 'react';
import { PdfStatusType } from '../../types/pdf';

const pdfStatusOptions: StatusProps['options'] = [
  {
    value: PdfStatusType.ready,
    label: 'Ready to Order',
    color: 'gray' as const,
  },
  {
    value: PdfStatusType.editRequested,
    label: 'Edit Requested',
    color: 'yellow',
  },
  {
    value: PdfStatusType.editCompleted,
    label: 'Edit Completed',
    color: 'blue',
  },
  {
    value: PdfStatusType.orderPending,
    label: 'Order Pending',
    color: 'brown',
  },
  {
    value: PdfStatusType.orderCompleted,
    label: 'Order Completed',
    color: 'green',
  },
];

interface PDFStatusProps extends StatusProps {
  isEditable?: boolean;
}

export function PDFStatus({
  status = PdfStatusType.ready,
  isEditable = false,
  ...props
}: PDFStatusProps) {
  const [pdfStatus, setPdfStatus] = useState(status);

  const currentStatus = useMemo(
    () => pdfStatusOptions?.find((option) => option.value === pdfStatus),
    [pdfStatus]
  );

  return (
    <Status
      {...props}
      status={currentStatus?.label}
      color={currentStatus?.color ?? 'gray'}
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
