'use client';
import { useState } from 'react';
import { DisplayPdfType } from '../../types/pdf';
import { PdfCard } from './PdfCard';

type PdfGridProps = {
  pdfs?: DisplayPdfType[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  hideActions?: boolean;
};

export const PdfGrid = ({ pdfs = [], selectedId, onSelect, hideActions = false }: PdfGridProps) => {
  const [selected, setSelected] = useState<string | null>(
    selectedId || pdfs[0]?.id || null
  );

  const handleSelect = (id: string) => {
    setSelected(id);
    onSelect?.(id);
  };

  return (
    <div className="flex flex-wrap gap-4">
      {pdfs.map((pdf) => (
        <PdfCard
          key={pdf.id}
          pdf={pdf}
          isSelected={selected === pdf.id}
          onClick={() => handleSelect(pdf.id)}
          hideActions={hideActions}
        />
      ))}
    </div>
  );
};
