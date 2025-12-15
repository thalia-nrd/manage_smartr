import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { PdfIcon } from '@/components/common/PdfIcon';
import { PdfDocumentType } from '@/features/pdfs/types/pdf';
import { useState } from 'react';
import { usePdfUrls } from '@/features/pdfs/hoooks/usePdfUrl';
import { Spinner } from '@/components/ui/spinner';
import PdfViewerDialog from '@/features/pdfs/components/display/PdfViewerDialog';
import { Button } from '../ui/button';
import { DialogClose } from '../ui/dialog';
import { Download } from 'lucide-react';

interface PdfListCardProps {
  files: PdfDocumentType[];
  projectId: string;
}

export const PdfListCard = ({ files, projectId }: PdfListCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const pdfIds = files.map((f) => f.id);
  const { data: pdfUrls, isLoading } = usePdfUrls(projectId, pdfIds, isOpen);

  const createDownloadHandler = (fileUrl: string, fileName: string) => {
    return () => {
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
  };

  const createCustomButtons = (fileUrl: string, fileName: string) => {
    return (
      <div className="flex items-center gap-6 mt-4">
        <DialogClose asChild>
          <Button variant="ghost" size="xl">
            Close
          </Button>
        </DialogClose>

        <Button
          variant="default"
          size="xl"
          className="flex-1"
          onClick={createDownloadHandler(fileUrl, fileName)}
        >
          <Download className="mr-2 h-4 w-4" />
          Download File
        </Button>
      </div>
    );
  };

  return (
    <HoverCard onOpenChange={setIsOpen}>
      <HoverCardTrigger asChild>
        <span className="flex gap-2 cursor-pointer underline">
          <span className="text-red-600">
            <PdfIcon size="xs" />
          </span>
          View
        </span>
      </HoverCardTrigger>

      <HoverCardContent className="w-80 p-2 space-y-2">
        {isLoading ? (
          <div className="flex justify-center py-4">
            <Spinner className="w-4 h-4" />
          </div>
        ) : (
          files.map((file) => {
            const fileUrl = pdfUrls?.[file.id];

            return (
              <div
                key={file.id}
                className="flex items-start justify-between text-sm"
              >
                <div className="flex items-start space-x-2">
                  <span className="text-red-600">
                    <PdfIcon size="xs" />
                  </span>
                  <span className="whitespace-normal break-all text-sm font-medium">
                    {file.name}
                  </span>
                </div>

                <div className="shrink-0 flex items-center space-x-2">
                  {fileUrl && (
                    <PdfViewerDialog
                      name={file.name}
                      file={fileUrl}
                      buttons={createCustomButtons(fileUrl, file.name)}
                    >
                      <Button
                        variant="link"
                        size="sm"
                        className="h-auto p-0 text-blue-600 hover:underline"
                      >
                        Preview
                      </Button>
                    </PdfViewerDialog>
                  )}
                </div>
              </div>
            );
          })
        )}
      </HoverCardContent>
    </HoverCard>
  );
};
