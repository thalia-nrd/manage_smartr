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
  showControls?: boolean;
}

const PdfViewer: React.FC<PdfViewerProps> = ({
  file,
  initialScale = 1.0,
  showControls = true,
}) => {
  const [numPages, setNumPages] = React.useState<number | null>(null);
  const [pageNumber, setPageNumber] = React.useState(1);
  const [scale, setScale] = React.useState(initialScale);

  const pdfSource = React.useMemo(() => {
    if (typeof file === "string") return file;
    return URL.createObjectURL(file);
  }, [file]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  const goToPrevPage = () => setPageNumber((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () =>
    setPageNumber((prev) => (numPages ? Math.min(prev + 1, numPages) : prev));

  const zoomIn = () => setScale((prev) => prev + 0.2);
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.2));
  const fitToWidth = () => setScale(1.0);

  return (
    <div className="flex flex-col items-center w-full">
      {showControls && (
        <div className="flex flex-wrap gap-2 mb-4 justify-center">
          <button onClick={zoomOut} className="px-3 py-1 border rounded text-sm">
            - Zoom
          </button>
          <button onClick={zoomIn} className="px-3 py-1 border rounded text-sm">
            + Zoom
          </button>
          <button onClick={fitToWidth} className="px-3 py-1 border rounded text-sm">
            Fit Width
          </button>
        </div>
      )}

      <Document
        file={pdfSource}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={(error) => console.error("PDF load error:", error)}
      >
        <Page pageNumber={pageNumber} scale={scale} />
      </Document>

      <div className="flex flex-wrap gap-2 justify-center my-4">
            <button
                  onClick={goToPrevPage}
                  disabled={pageNumber <= 1}
                  className="px-3 py-1 border rounded text-sm"
                >
                  Prev
                </button>
                <button
                  onClick={goToNextPage}
                  disabled={numPages ? pageNumber >= numPages : true}
                  className="px-3 py-1 border rounded text-sm"
                >
                  Next
                </button>
      </div>

      {numPages && (
        <p className="text-sm text-gray-500">
          Page {pageNumber} of {numPages}
        </p>
      )}
    </div>
  );
};

export default PdfViewer;