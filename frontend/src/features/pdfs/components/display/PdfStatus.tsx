import { Status } from "@/components/common/Status";
import { StatusProps } from "@/components/common/Status";
import { useState } from "react";

const PDFStatusOptions = [
  { value: 'ready', label: 'Ready to Order', color: 'gray' as const },
  { value: 'edit_requested', label: 'Edit Requested', color: 'yellow' as const },
  { value: 'edit_completed', label: 'Edit Completed', color: 'blue' as const },
  { value: 'ordered', label: 'Ordered', color: 'green' as const },
];

// interactive
export function PDFStatus(props: StatusProps) {
  const [pdfStatus, setPdfStatus] = useState(props.status ?? "ready");

  return (
    <Status
      {...props}
      status={pdfStatus}
      onSelect={(newStatus) => setPdfStatus(newStatus)}
      options={PDFStatusOptions}
    />
  );
}

// static
export function PDFStatusClient(props: StatusProps) {
  return <Status {...props} options={PDFStatusOptions} />;
}
