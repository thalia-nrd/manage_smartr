'use client';
import { useState } from 'react';
import { DisplayPdfType } from '../../types/pdf';
import { PdfCart } from '../display/PdfCart';
import { PdfGrid } from '../display/PdfGrid';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';

const ReadyToOrderTab = ({ pdfs }: { pdfs: DisplayPdfType[] }) => {
  const [addedPdfIds, setAddedPdfIds] = useState<string[]>([]);

  const pdfsMap = new Map(pdfs.map((pdf) => [pdf.id, pdf]));
  const pdfList = pdfs.filter((pdf) => !addedPdfIds.includes(pdf.id));

  const handleDrop = (id: string) => {
    if (!addedPdfIds.includes(id)) {
      setAddedPdfIds((prev) => [...prev, id]);
    }
  };

  const handleRemove = (id: string) => {
    setAddedPdfIds((prev) => prev.filter((pdfId) => pdfId !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 bg-transparent">
        <PdfGrid pdfs={pdfList} />
        <PdfCart
          addedPdfIds={addedPdfIds}
          pdfsMap={pdfsMap}
          onRemove={handleRemove}
          onDrop={handleDrop}
        />
      </div>
      <div className="flex justify-end">
        {addedPdfIds.length > 0 && (
          <Dialog>
            <DialogTrigger asChild>
              <Button size={'md'} className="bg-black">
                Confirm Next Delivery
              </Button>
            </DialogTrigger>
            {/* TODO:implement calender dialog */}
          </Dialog>
        )}
      </div>
    </div>
  );
};

export default ReadyToOrderTab;
