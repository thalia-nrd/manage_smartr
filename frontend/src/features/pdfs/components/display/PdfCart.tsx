'use client';
import { useState } from 'react';
import { PdfIcon } from '@/components/common/PdfIcon';
import { DisplayPdfType } from '../../types/pdf';
import { PdfCard } from './PdfCard';

interface PdfCartProps {
  addedPdfIds: string[];
  pdfsMap: Map<string, DisplayPdfType>;
  onRemove: (id: string) => void;
  onDrop: (id: string) => void;
}

export const PdfCart = ({
  addedPdfIds,
  pdfsMap,
  onRemove,
  onDrop,
}: PdfCartProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pdfId = e.dataTransfer.types.includes('application/pdf-id');
    if (pdfId) {
      e.dataTransfer.dropEffect = 'copy';
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const pdfId = e.dataTransfer.getData('application/pdf-id');
    if (pdfId && !addedPdfIds.includes(pdfId)) {
      onDrop(pdfId);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg py-6 px-6 w-full transition-colors ${
        isDragging
          ? 'border-blue-500 bg-blue-200 text-blue-300'
          : 'border-blue-300 bg-blue-100 text-blue-300'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {addedPdfIds.length === 0 ? (
        <div className="flex flex-col items-center gap-1 py-4">
          <h4 className="text-2xl font-extrabold">Drag & Drop</h4>
          <PdfIcon size="md" />
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {addedPdfIds.map((id) => {
            const pdf = pdfsMap.get(id);
            return pdf ? (
              <PdfCard
                variant={'cart'}
                key={id}
                pdf={pdf}
                onRemove={() => onRemove(id)}
              />
            ) : null;
          })}
        </div>
      )}
    </div>
  );
};
