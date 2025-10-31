import { CheckCircle2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PdfViewerDialog from '../display/PdfViewerDialog';

interface StatusBadgeProps {
  status: 'success' | 'failed' | 'uploading';
  progress: number;
  fileName?: string;
  fileUrl?: string;
  onRetry: () => void;
  onPreviewClick?: () => void;
}
const StatusBadge = ({
  status,
  progress,
  fileName,
  fileUrl,
  onRetry,
  onPreviewClick,
}: StatusBadgeProps) => {
  switch (status) {
    case 'success':
      const previewButton = (
        <Button
          variant={'none'}
          onClick={onPreviewClick}
          disabled={!onPreviewClick}
          className="flex items-center gap-2 text-green-600 hover:text-green-700 disabled:cursor-default group px-0 has-[>svg]:px-0"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-medium underline decoration-green-600/50 group-hover:decoration-green-700 underline-offset-2">
            Preview
          </span>
        </Button>
      );

      if (fileName && fileUrl) {
        return (
          <PdfViewerDialog name={fileName} file={fileUrl}>
            {previewButton}
          </PdfViewerDialog>
        );
      }

      return previewButton;

    case 'failed':
      return (
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 text-red-600">
            <X className="w-5 h-5" />
            <span className="text-sm font-medium">Failed</span>
          </div>
          <Button
            variant={'none'}
            onClick={onRetry}
            className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition-colors"
          >
            Retry
          </Button>
        </div>
      );
    case 'uploading':
      return (
        <span className="text-sm font-medium text-blue-500 px-6">
          {progress}%
        </span>
      );
    default:
      return null;
  }
};

export default StatusBadge;
