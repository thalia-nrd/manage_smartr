'use client';
import { useState, useRef } from 'react';
import { PdfIcon } from '@/components/common/PdfIcon';
import { DisplayPdfType } from '../../types/pdf';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PdfViewerDialog from '../display/PdfViewerDialog';

type Variant = 'default' | 'cart';

interface PdfCardProps {
  pdf: DisplayPdfType;
  variant?: Variant;
  isSelected?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
}

export const PdfCard = ({
  pdf,
  isSelected = false,
  onClick,
  variant = 'default',
  onRemove,
}: PdfCardProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isCart = variant === 'cart';

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    if (isCart) {
      e.preventDefault();
      return;
    }

    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('application/pdf-id', pdf.id);
    e.dataTransfer.setData('application/pdf-name', pdf.name);
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    // TODO:add file url
    <PdfViewerDialog name={pdf.name} file={''}>
      <div
        ref={cardRef}
        draggable={!isCart}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClick={onClick}
        className={`
        relative flex flex-col gap-2 p-4 rounded-xl w-40 h-36 transition-all duration-200 hover:shadow-lg
        ${
          !isCart && (isDragging ? 'cursor-grabbing opacity-50' : 'cursor-grab')
        }
        ${isCart && 'cursor-default'}
        ${
          isCart
            ? 'bg-white'
            : isSelected
            ? 'bg-blue-500 text-white'
            : 'bg-muted text-gray-700 hover:bg-gray-200'
        }
      `}
      >
        <div
          className={`flex justify-center p-2 rounded-sm bg-white max-w-12 ${
            isCart ? 'bg-white' : 'bg-muted'
          }`}
        >
          <PdfIcon size="md" className="text-red-500" />
        </div>

        <p
          className={`
        text-xs wrap-anywhere w-full
        ${isSelected ? 'text-white' : 'text-gray-700'}
      `}
        >
          {pdf.name}
        </p>

        {onRemove && (
          <Button
            onClick={onRemove}
            variant={'none'}
            className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors text-xs px-0 has-[>svg]:px-0"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
    </PdfViewerDialog>
  );
};
