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

interface PdfListCardProps {
  files: PdfDocumentType[];
  projectId: string;
}

export const PdfListCard = ({ files, projectId }: PdfListCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const pdfIds = files.map((f) => f.id);
  const { data: pdfUrls, isLoading } = usePdfUrls(projectId, pdfIds, isOpen);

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
          files.map((file) => (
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
                {pdfUrls?.[file.id] && (
                  <a
                    href={pdfUrls[file.id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 cursor-pointer hover:underline"
                  >
                    Preview
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </HoverCardContent>
    </HoverCard>
  );
};
