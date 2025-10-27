'use client';
import PdfInfoLine from '../display/PdfInfoLine';
import StatusBadge from './UploadStatus';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
// import PdfViewerDialog from '../display/PdfViewerDialog';

interface PdfUploadInfoProps {
  file: File | { name: string };
  status: 'success' | 'failed' | 'uploading';
  progress?: number;
  uploadedUrl?: string;
  previewMode?: boolean;
  onDelete: () => void;
  onRetry: () => void;
}

const PdfUploadInfo = ({
  file,
  status = 'uploading',
  progress = 0,
  uploadedUrl,
  previewMode = false,
  onDelete,
  onRetry,
}: PdfUploadInfoProps) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const fileName = file.name;

  const handleStatusClick = () => {
    if (status === 'success' && previewMode) {
      setIsPreviewOpen(true);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-col">
          <PdfInfoLine
            fileName={fileName}
            status={status}
            progress={progress}
          />
        </div>

        <div className="inline-flex flex-wrap items-center gap-4">
          <div
            className={
              status === 'success' && previewMode ? 'cursor-pointer' : ''
            }
            onClick={handleStatusClick}
          >
            <StatusBadge
              status={status}
              progress={progress}
              onRetry={onRetry}
              onPreviewClick={previewMode ? handleStatusClick : undefined}
            />
          </div>
          <Button onClick={onDelete} variant={'ghost'} aria-label="Delete file">
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
      {/* TODO:implement PdfViewerDialog component
      {previewMode && uploadedUrl && (
        <PdfViewerDialog
          open={isPreviewOpen}
          onOpenChange={setIsPreviewOpen}
          fileName={fileName}
          pdfUrl={uploadedUrl}
        />
      )} */}
    </>
  );
};

export default PdfUploadInfo;
