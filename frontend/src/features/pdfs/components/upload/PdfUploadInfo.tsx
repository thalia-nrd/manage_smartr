'use client';
import PdfInfoLine from '../display/PdfInfoLine';
import StatusBadge from './UploadStatus';
import { Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PdfUploadInfoProps {
  file: File | { name: string };
  status: 'success' | 'failed' | 'uploading';
  progress?: number;
  uploadedUrl?: string;
  previewMode?: boolean;
  isDeleting?: boolean;
  onDelete: () => void;
  onRetry: () => void;
}

const PdfUploadInfo = ({
  file,
  status = 'uploading',
  progress = 0,
  uploadedUrl,
  previewMode = false,
  isDeleting = false,
  onDelete,
  onRetry,
}: PdfUploadInfoProps) => {
  const fileName = file.name;

  return (
    <>
      <div className="flex items-center gap-6 sm:gap-3 px-4 sm:px-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
        <div className="flex-1 min-w-0">
          <PdfInfoLine
            fileName={fileName}
            status={status}
            progress={progress}
          />
        </div>
        <div className="flex items-center sm:flex-col flex-shrink-0">
          <div
            className={
              status === 'success' && previewMode ? 'cursor-pointer' : ''
            }
          >
            <StatusBadge
              status={status}
              progress={progress}
              fileName={fileName}
              fileUrl={uploadedUrl}
              onRetry={onRetry}
            />
          </div>
          {status !== 'uploading' && (
            <Button
              onClick={onDelete}
              variant={'ghost'}
              aria-label="Delete file"
              className="flex-shrink-0"
            >
              {isDeleting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Trash2 className="w-5 h-5" />
              )}
            </Button>
          )}
        </div>
      </div>
    </>
  );
};

export default PdfUploadInfo;
