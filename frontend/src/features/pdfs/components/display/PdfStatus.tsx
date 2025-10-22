import { Status } from '@/components/common/Status';
import { StatusProps } from '@/components/common/Status';
import { useState } from 'react';
import { PDF_STATUS } from '../../types/pdf';

const PDFStatusOptions = [
  { value: PDF_STATUS.READY, label: 'Ready to Order', color: 'gray' as const },
  {
    value: PDF_STATUS.EDIT_REQUESTED,
    label: 'Edit Requested',
    color: 'yellow' as const,
  },
  {
    value: PDF_STATUS.EDIT_COMPLETED,
    label: 'Edit Completed',
    color: 'blue' as const,
  },
  { value: PDF_STATUS.ORDERED, label: 'Ordered', color: 'green' as const },
];

// interactive
export function PDFStatus({
  status = PDF_STATUS.READY,
  ...props
}: StatusProps) {
  const [pdfStatus, setPdfStatus] = useState(status);

  return (
    <Status
      {...props}
      status={pdfStatus}
      onSelect={props.onSelect ?? ((newStatus) => setPdfStatus(newStatus))}
      options={PDFStatusOptions}
    />
  );
}
