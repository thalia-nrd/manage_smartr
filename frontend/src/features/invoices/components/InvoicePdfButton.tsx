'use client';

import { useEffect, useRef } from 'react';
import { Loader2, Download } from 'lucide-react';
import PdfViewerDialog from '@/features/pdfs/components/display/PdfViewerDialog';
import { Button } from '@/components/ui/button';
import { DialogClose } from '@/components/ui/dialog';
import { useInvoicePdf } from '../hooks/useInvoice';
import { useStore } from '@/store';

interface InvoicePdfButtonProps {
  invoiceId: string;
  orderId?: string;
  projectId?: string;
  display?: string | React.ReactNode;
  variant?: 'default' | 'ghost' | 'outline' | 'link' | 'none';
  className?: string;
}

export const InvoicePdfButton = ({
  invoiceId,
  orderId,
  projectId: externalProjectId,
  display = 'View Invoice PDF',
  variant = 'ghost',
  className,
}: InvoicePdfButtonProps) => {
  const { selectedProject } = useStore((state) => state.project);
  const projectId = externalProjectId || selectedProject?.id;
  const dialogTriggerRef = useRef<HTMLButtonElement>(null);

  const {
    data: pdfUrl,
    isLoading,
    isError,
    refetch,
  } = useInvoicePdf(projectId || '', invoiceId);

  const handleFetchPdf = () => {
    if (!projectId) {
      console.error('No project selected');
      return;
    }
    refetch();
  };

  const handleDownload = () => {
    if (!pdfUrl) return;

    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${orderId || invoiceId}_invoice.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (pdfUrl && dialogTriggerRef.current) {
      dialogTriggerRef.current.click();
    }
  }, [pdfUrl]);

  const customButtons = (
    <div className="flex items-center gap-6 mt-4">
      <DialogClose asChild>
        <Button variant="ghost" size="xl">
          Close
        </Button>
      </DialogClose>

      <Button
        variant="default"
        size="xl"
        className="flex-1"
        onClick={handleDownload}
      >
        <Download className="mr-2 h-4 w-4" />
        Download Invoice
      </Button>
    </div>
  );

  if (pdfUrl) {
    return (
      <PdfViewerDialog
        name={orderId || `Invoice #${invoiceId}`}
        file={pdfUrl}
        buttons={customButtons}
      >
        <div className="flex flex-col items-center">
          <Button
            ref={dialogTriggerRef}
            variant={variant}
            className={className || 'h-8 w-fit px-2'}
          >
            {display}
          </Button>
        </div>
      </PdfViewerDialog>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <Button
        variant={variant}
        // size="icon"
        onClick={handleFetchPdf}
        disabled={isLoading || !projectId}
        className={className || 'h-8 w-fit px-2'}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>{display}</>
        )}
      </Button>
      {isError && <span className="text-xs text-red-500 mt-1">Error</span>}
    </div>
  );
};
