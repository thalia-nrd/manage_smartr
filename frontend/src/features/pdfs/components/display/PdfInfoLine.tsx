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
    <div className="flex items-center gap-3 w-full">
      <div className="text-red-500">
        <PdfIcon size={'sm'} />
      </div>
      <div className="flex flex-col">
        <p className="text-sm font-medium text-gray-900 truncate">{fileName}</p>
        {status === 'uploading' && (
          <Progress value={progress} indicatorClassName="bg-blue-500" />
        )}
      </div>
    </div>
  );
};
export default PdfInfoLine;
