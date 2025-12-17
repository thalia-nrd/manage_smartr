'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { PdfIcon } from '@/components/common/PdfIcon';
import { CircleCheck, Trash2 } from 'lucide-react';

interface AttachedFile {
  file: File;
  id: string;
}

interface PdfEditRequestConfirmDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  pdfName?: string;
  requestText: string;
  attachedFiles: AttachedFile[];
  onConfirm: () => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + 'B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB';
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB';
};

const PdfEditRequestConfirmDialog: React.FC<PdfEditRequestConfirmDialogProps> = ({
  isOpen,
  onOpenChange,
  pdfName,
  requestText,
  attachedFiles,
  onConfirm,
  onCancel,
  isSubmitting = false,
}) => {
  const handlePreview = (file: File) => {
    const url = URL.createObjectURL(file);
    window.open(url, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl w-full p-0 gap-0 bg-white border-none rounded-xl overflow-hidden z-[100]">
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b border-gray-100">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Confirm Your Request
          </DialogTitle>
        </DialogHeader>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* PDF Info and Request Text */}
          <div className="flex gap-6">
            {/* PDF Icon and Name */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0 w-24">
              <div className="w-16 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                <PdfIcon size="lg" className="text-red-500" />
              </div>
              <p className="text-xs text-gray-600 text-center break-all leading-tight">
                {pdfName}
              </p>
            </div>

            {/* Request Text */}
            <div className="flex-1">
              <p className="text-sm text-gray-700 leading-relaxed">
                {requestText}
              </p>
            </div>
          </div>

          {/* Attached Files */}
          {attachedFiles.length > 0 && (
            <div className="space-y-2">
              {attachedFiles.map(({ file, id }) => (
                <div
                  key={id}
                  className="flex items-center gap-3 py-2"
                >
                  <PdfIcon size="sm" className="text-red-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700 truncate flex-1">
                    {file.name}
                  </span>
                  <span className="text-sm text-gray-500 flex-shrink-0">
                    {formatFileSize(file.size)}
                  </span>
                  <button
                    onClick={() => handlePreview(file)}
                    className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 flex-shrink-0"
                  >
                    <CircleCheck className="h-4 w-4" />
                    Preview
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-6 py-4 border-t border-gray-100">
          <Button
            variant="ghost"
            className="font-medium"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            className="flex-1 bg-black hover:bg-gray-800"
            onClick={onConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Confirm your Request'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PdfEditRequestConfirmDialog;
