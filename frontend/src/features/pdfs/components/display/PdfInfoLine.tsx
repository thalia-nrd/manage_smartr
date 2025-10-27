import { PdfIcon } from '@/components/common/PdfIcon';
import { Progress } from '@/components/ui/progress';

interface PdfInfoLineProps {
  fileName: string;
  status: 'success' | 'failed' | 'uploading';
  progress: number;
}

const PdfInfoLine = ({
  fileName,
  status = 'uploading',
  progress = 0,
}: PdfInfoLineProps) => {
  return (
    <div className="flex items-center gap-3 w-full min-w-0">
      <div className="text-red-500 flex-shrink-0">
        <PdfIcon size={'sm'} />
      </div>
      <div className="flex flex-col min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-900 break-all">
          {fileName}
        </p>
        {status === 'uploading' && (
          <Progress value={progress} indicatorClassName="bg-blue-500" />
        )}
      </div>
    </div>
  );
};

export default PdfInfoLine;
