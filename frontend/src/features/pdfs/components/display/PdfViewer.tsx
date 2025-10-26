'use client';

import React from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();


interface PdfViewerProps {
  file: File | string;
  initialScale?: number;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ file, initialScale = 1.0 }) => {
  const [numPages, setNumPages] = React.useState<number | null>(null);

  const pdfSource = React.useMemo(() => {
    if (typeof file === "string") return file;
    return URL.createObjectURL(file);
  }, [file]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return (
    <div className="flex flex-col items-center">
      <Document
        file="/dummy.pdf"
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={(error) => console.error("PDF load error:", error)}
      >
        <Page pageNumber={1} scale={initialScale} />
      </Document>

      {numPages && <p className="mt-2 text-sm text-gray-500">Total pages: {numPages}</p>}
    </div>
  );
};

export default PdfViewer;