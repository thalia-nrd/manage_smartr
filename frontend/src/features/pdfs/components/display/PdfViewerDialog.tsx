'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { EditIcon, CheckCircle, RefreshCw } from 'lucide-react';
import { useStore } from '@/store';
import { toast } from 'sonner';
import PdfEditRequestDialog from '../edit/PdfEditRequestDialog';
import { confirmEditRequest } from '@/features/orders/services/orderService';
import { useQueryClient } from '@tanstack/react-query';

// lazy load
const PdfViewer = dynamic(() => import('./PdfViewer'), {
  ssr: false,
  loading: () => <p className="text-center py-6">Loading PDF viewer...</p>,
});

interface PdfViewerDialogProps {
  file?: File | string;
  name?: string;
  pdfId?: string;
  editRequestId?: string;
  buttons?: React.ReactNode;
  children?: React.ReactNode;
  hideActions?: boolean;
}

const PdfViewerDialog: React.FC<PdfViewerDialogProps> = ({
  file,
  name,
  pdfId,
  editRequestId,
  buttons,
  children,
  hideActions = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const { addToCart, isInCart } = useStore((state) => state.cart);
  const queryClient = useQueryClient();
  const isEditCompleted = !!editRequestId;

  const pdfFile = file || '/dummy.pdf';
  // todo: replace the dummy URL with real PDF from backend

  const displayName =
    name ||
    (file instanceof File
      ? file.name
      : pdfFile.toString().split('/').pop() || 'PDF Viewer');

  const handleAddToCart = () => {
    if (!pdfId) {
      toast.error('PDF ID is missing');
      return;
    }
    if (isInCart(pdfId)) {
      toast.info('This PDF is already in your cart');
      return;
    }
    addToCart(pdfId);
    toast.success('Added to Next Delivery');
  };

  const handleConfirmChange = async () => {
    if (!editRequestId) {
      toast.error('Edit request ID is missing');
      return;
    }
    setIsConfirming(true);
    try {
      await confirmEditRequest(editRequestId);
      await queryClient.invalidateQueries({ queryKey: ['pdfs'] });
      toast.success('Change confirmed. PDF is now ready to order.');
      setIsOpen(false);
    } catch (error) {
      toast.error('Failed to confirm change');
      console.error(error);
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children || <Button variant="outline">Open PDF Viewer</Button>}
      </DialogTrigger>

      <DialogContent className="max-w-6xl w-full max-h-[80vh] overflow-auto p-6 flex flex-col gap-4 bg-white justify-self-center rounded-xl">
        <div className="flex justify-between items-center">
          <DialogHeader>
            <DialogTitle className='className="text-lg font-semibold'>
              {displayName}
            </DialogTitle>
          </DialogHeader>
        </div>

        <div className="bg-gray-50 rounded-xl flex-1 overflow-auto py-4">
          <PdfViewer file={pdfFile} />
        </div>

        {buttons || (
          <div className="flex items-center gap-6 mt-4">
            <DialogClose asChild>
              <Button variant="ghost" size="xl">
                Close
              </Button>
            </DialogClose>

            {isEditCompleted ? (
              <>
                <PdfEditRequestDialog pdfId={pdfId} pdfName={displayName} onClose={() => setIsOpen(false)}>
                  <Button variant="outline" size="xl" className="flex-1">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Request Another Change
                  </Button>
                </PdfEditRequestDialog>

                <Button
                  variant="default"
                  className="flex-1"
                  size="xl"
                  onClick={handleConfirmChange}
                  disabled={isConfirming}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {isConfirming ? 'Confirming...' : 'Confirm the Change and Ready to Order'}
                </Button>
              </>
            ) : !hideActions && (
              <>
                <PdfEditRequestDialog pdfId={pdfId} pdfName={displayName} onClose={() => setIsOpen(false)}>
                  <Button variant="outline" size="xl" className="flex-1">
                    <EditIcon className="mr-2 h-4 w-4" />
                    Edit Request
                  </Button>
                </PdfEditRequestDialog>

                <DialogClose asChild>
                  <Button
                    variant="default"
                    className="flex-1"
                    size="xl"
                    onClick={handleAddToCart}
                  >
                    + Add to Next Delivery
                  </Button>
                </DialogClose>
              </>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PdfViewerDialog;
