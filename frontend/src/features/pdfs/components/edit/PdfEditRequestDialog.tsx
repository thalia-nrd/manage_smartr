'use client';

import React, { useState, useRef } from 'react';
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
import { PdfIcon } from '@/components/common/PdfIcon';
import { EditIcon, Trash2, CircleCheck, Send } from 'lucide-react';
import PdfEditRequestConfirmDialog from './PdfEditRequestConfirmDialog';
import { createEditRequest } from '@/features/orders/services/orderService';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface AttachedFile {
  file: File;
  id: string;
}

interface PdfEditRequestDialogProps {
  children: React.ReactNode;
  pdfId?: string;
  pdfName?: string;
  pdfNumber?: string;
  onClose?: () => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + 'B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB';
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB';
};

const PdfEditRequestDialog: React.FC<PdfEditRequestDialogProps> = ({
  children,
  pdfId,
  pdfName,
  pdfNumber,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [requestText, setRequestText] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter(
      (file) => file.type === 'application/pdf'
    );
    addFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    addFiles(files);
    e.target.value = '';
  };

  const addFiles = (files: File[]) => {
    const newFiles = files.map((file) => ({
      file,
      id: crypto.randomUUID(),
    }));
    setAttachedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handlePreview = (file: File) => {
    const url = URL.createObjectURL(file);
    window.open(url, '_blank');
  };

  const handleReset = () => {
    setRequestText('');
    setAttachedFiles([]);
    setIsConfirmOpen(false);
  };

  const handleSendRequest = () => {
    setIsConfirmOpen(true);
  };

  const handleConfirm = async () => {
    if (!pdfId || !pdfNumber) {
      toast.error('PDF information is missing');
      return;
    }

    setIsSubmitting(true);
    try {
      await createEditRequest({
        pdfId,
        pdfNumber,
        description: requestText,
        files: attachedFiles.map((f) => f.file),
      });
      await queryClient.invalidateQueries({ queryKey: ['pdfs'] });
      toast.success('Edit request submitted successfully');
      setIsConfirmOpen(false);
      setIsOpen(false);
      onClose?.();
      handleReset();
    } catch (error) {
      console.error('Failed to submit edit request:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelConfirm = () => {
    setIsConfirmOpen(false);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => {
        setIsOpen(open);
        if (!open && !isConfirmOpen) handleReset();
      }}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="max-w-6xl w-full p-0 gap-0 bg-black border-none rounded-xl overflow-hidden [&>button]:text-white [&>button]:opacity-70 [&>button]:hover:opacity-100 top-auto bottom-[10%] translate-y-0">
          {/* Header */}
          <DialogHeader className="px-6 py-4">
            <DialogTitle className="flex items-center gap-2 text-white text-lg font-semibold">
              <EditIcon className="h-5 w-5" />
              Edit Request
            </DialogTitle>
          </DialogHeader>

          {/* Content */}
          <div className="px-6 pt-4 pb-4 space-y-4">
            {/* Text Area with Drag & Drop - White Box */}
            <div
              className={`relative bg-white rounded-xl overflow-hidden transition-colors ${
                isDragging ? 'ring-2 ring-blue-500' : ''
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Textarea
                placeholder="Enter your Request"
                value={requestText}
                onChange={(e) => setRequestText(e.target.value)}
                className="min-h-[120px] resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent"
              />

              {/* Upload PDF Button */}
              <div className="flex justify-end px-4 pb-4">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="secondary"
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700"
                  type="button"
                >
                  Upload PDF
                </Button>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              multiple
              onChange={handleFileInput}
              className="hidden"
            />

            {/* Attached Files List - On Black Background */}
            {attachedFiles.length > 0 && (
              <div className="space-y-2">
                {attachedFiles.map(({ file, id }) => (
                  <div
                    key={id}
                    className="flex items-center gap-3 py-2"
                  >
                    <PdfIcon size="sm" className="text-red-500 flex-shrink-0" />
                    <span className="text-sm text-white truncate flex-1">
                      {file.name}
                    </span>
                    <span className="text-sm text-gray-400 flex-shrink-0">
                      {formatFileSize(file.size)}
                    </span>
                    <button
                      onClick={() => handlePreview(file)}
                      className="flex items-center gap-1 text-sm text-green-500 hover:text-green-400 flex-shrink-0"
                    >
                      <CircleCheck className="h-4 w-4" />
                      Preview
                    </button>
                    <button
                      onClick={() => removeFile(id)}
                      className="text-gray-400 hover:text-gray-300 flex-shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer - On Black Background */}
          <div className="flex items-center gap-4 px-6 py-4">
            <DialogClose asChild>
              <Button variant="ghost" className="font-medium text-white hover:text-white hover:bg-gray-800">
                Cancel
              </Button>
            </DialogClose>
            <Button
              variant="outline"
              className="flex-1 gap-2 bg-white hover:bg-gray-100"
              disabled={!requestText.trim()}
              onClick={handleSendRequest}
            >
              <Send className="h-4 w-4" />
              Send a Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog - Outside of Edit Request Dialog */}
      <PdfEditRequestConfirmDialog
        isOpen={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        pdfName={pdfName}
        requestText={requestText}
        attachedFiles={attachedFiles}
        onConfirm={handleConfirm}
        onCancel={handleCancelConfirm}
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default PdfEditRequestDialog;
