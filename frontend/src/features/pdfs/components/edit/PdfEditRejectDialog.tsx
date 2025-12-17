'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { rejectEditRequest } from '@/features/orders/services/orderService';
import { useStore } from '@/store';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface PdfEditRejectDialogProps {
  children: React.ReactNode;
  editRequestId?: string;
  onReject?: (reason: string) => void;
  onSuccess?: () => void;
}

export const PdfEditRejectDialog: React.FC<PdfEditRejectDialogProps> = ({
  children,
  editRequestId,
  onReject,
  onSuccess,
}) => {
  const [reason, setReason] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { selectedProject } = useStore((state) => state.project);
  const queryClient = useQueryClient();

  const handleReject = async () => {
    if (!editRequestId || !selectedProject?.id) {
      toast.error('Project or Request ID is missing');
      return;
    }

    setIsSubmitting(true);
    try {
      await rejectEditRequest(selectedProject.id, editRequestId, reason);
      toast.success('Edit request has been rejected');
      // Invalidate all PDF related queries to update all tabs
      await queryClient.invalidateQueries({ queryKey: ['all-pdfs'] });
      await queryClient.invalidateQueries({ queryKey: ['history-pdfs'] });
      await queryClient.invalidateQueries({ queryKey: ['pdfs'] });
      onReject?.(reason);
      onSuccess?.();
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to reject edit request:', error);
      toast.error('Failed to reject edit request');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md w-full p-8 rounded-3xl bg-white shadow-xl border-none">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-center text-xl font-bold text-gray-800">
            Write down the reason you rejected
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <Textarea
            placeholder="Type your reason here..."
            className="min-h-[150px] rounded-2xl bg-gray-50 border-gray-100 p-4 text-sm text-gray-600 focus:ring-1 focus:ring-gray-200 resize-none"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <div className="flex gap-4 items-center pt-2">
            <DialogClose asChild>
              <Button
                variant="ghost"
                className="flex-1 font-bold text-gray-400 hover:bg-transparent hover:text-gray-600"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              className="flex-[2] bg-[#2D2E32] hover:bg-[#1A1B1E] text-white font-bold py-6 rounded-xl shadow-sm disabled:opacity-50"
              onClick={handleReject}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Rejecting...' : 'Reject'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
