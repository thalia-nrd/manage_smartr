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
import { PdfIcon } from '@/components/common/PdfIcon';
import PdfUploadArea from '../upload/PdfUploadArea';
import { approveEditRequest } from '@/features/orders/services/orderService';
import { useStore } from '@/store';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { Check, Trash2 } from 'lucide-react';

interface PdfEditApproveDialogProps {
  children: React.ReactNode;
  editRequestId: string;
  onSuccess?: () => void;
}

export const PdfEditApproveDialog: React.FC<PdfEditApproveDialogProps> = ({
  children,
  editRequestId,
  onSuccess,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { selectedProject } = useStore((state) => state.project);
  const queryClient = useQueryClient();

  const handleUpload = (files: File[]) => {
    if (files.length > 0) {
      setFile(files[0]);
    }
  };

  const handleSave = async () => {
    if (!file || !selectedProject?.id || !editRequestId) {
      toast.error('Missing required information');
      return;
    }

    setIsSubmitting(true);
    try {
      await approveEditRequest(selectedProject.id, editRequestId, file);
      setIsSuccess(true);
      // Invalidate all PDF related queries to update all tabs
      await queryClient.invalidateQueries({ queryKey: ['all-pdfs'] });
      await queryClient.invalidateQueries({ queryKey: ['history-pdfs'] });
      await queryClient.invalidateQueries({ queryKey: ['pdfs'] });
      onSuccess?.();
    } catch (error) {
      console.error('Failed to approve edit request:', error);
      toast.error('Failed to save PDF');
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setFile(null);
    setIsSuccess(false);
    setIsOpen(false);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          setTimeout(reset, 300);
        }
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl w-full p-0 rounded-3xl bg-white shadow-xl border-none overflow-hidden">
        {!isSuccess ? (
          <div className="p-8">
            <DialogHeader className="mb-8">
              <DialogTitle className="text-left text-xl font-bold text-gray-800">
                Upload PDF
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-8">
              <PdfUploadArea
                onUpload={handleUpload}
                maxFileSize={15}
                maxFiles={1}
                variant="vertical"
              />

              {file && (
                <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <PdfIcon size="sm" className="text-[#E57E7E]" />
                    <span className="text-sm text-gray-600 font-medium truncate max-w-[300px]">
                      {file.name}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-400 hover:text-red-500"
                    onClick={() => setFile(null)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              )}

              <div className="flex gap-4 items-center pt-4 border-t border-gray-50">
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
                  onClick={handleSave}
                  disabled={!file || isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save PDF'}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="flex justify-center mb-8">
              <div className="w-32 h-32 rounded-full border-[10px] border-[#8CB339] flex items-center justify-center text-[#8CB339]">
                <Check className="w-16 h-16" strokeWidth={5} />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-8">PDF Saved</h1>

            <Button
              className="max-w-md w-full bg-[#2D2E32] hover:bg-[#1A1B1E] text-white font-bold py-6 rounded-xl shadow-sm"
              onClick={reset}
            >
              Go Back
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
