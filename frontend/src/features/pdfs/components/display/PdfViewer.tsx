'use client';

import React, { useState, useEffect, useRef, useMemo, Suspense } from 'react';
import { Button } from '@/components/ui/button';

interface PdfViewerProps {
  file: File | string;
  initialScale?: number;
  showControls?: boolean;
}

// Inner component that uses react-pdf
const PdfViewerInner = ({
  file,
  initialScale = 1.0,
  showControls = true,
}: PdfViewerProps) => {
  const [Document, setDocument] = useState<React.ComponentType<any> | null>(null);
  const [Page, setPage] = useState<React.ComponentType<any> | null>(null);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(initialScale);
  const [isReady, setIsReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    // Dynamically import react-pdf only on client side
    const loadPdf = async () => {
      try {
        console.log('Loading react-pdf...');
        const pdfModule = await import('react-pdf');
        console.log('react-pdf loaded, setting up worker...');
        const { Document: Doc, Page: Pg, pdfjs } = pdfModule;

        // Set worker using CDN (for pdfjs-dist v4.x)
        pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;
        console.log('Worker set to:', pdfjs.GlobalWorkerOptions.workerSrc);

        setDocument(() => Doc);
        setPage(() => Pg);
        setIsReady(true);
        console.log('PDF viewer ready!');
      } catch (error) {
        console.error('Failed to load react-pdf:', error);
        setLoadError(error instanceof Error ? error.message : 'Unknown error');
      }
    };

    loadPdf();
  }, []);

  const pdfSource = useMemo(() => {
    if (typeof file === 'string') return file;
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

  if (loadError) {
    return (
      <div className="flex justify-center items-center min-h-[200px] text-sm text-red-500">
        Failed to load PDF viewer: {loadError}
      </div>
    );
  }

  if (!isReady || !Document || !Page) {
    return (
      <div className="flex justify-center items-center min-h-[200px] text-sm text-muted-foreground">
        Loading PDF viewer...
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center w-full focus:outline-none"
      tabIndex={0}
      aria-label="PDF viewer"
      role="region"
    >
      {showControls && (
        <div
          className="flex flex-wrap gap-2 mb-4 justify-center"
          role="toolbar"
          aria-label="PDF zoom controls"
        >
          <Button
            onClick={zoomOut}
            variant="outline"
            size="sm"
            aria-label="Zoom out"
          >
            − Zoom
          </Button>
          <Button
            onClick={zoomIn}
            variant="outline"
            size="sm"
            aria-label="Zoom in"
          >
            + Zoom
          </Button>
          <Button
            onClick={fitToWidth}
            variant="outline"
            size="sm"
            aria-label="Fit to width"
          >
            Fit Width
          </Button>
        </div>
      )}

      <Document
        file={pdfSource}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={(error: Error) => console.error('PDF load error:', error)}
        loading={
          <p className="text-sm text-muted-foreground">Loading PDF...</p>
        }
        aria-label="PDF document"
      >
        <Page
          pageNumber={pageNumber}
          scale={scale}
          renderAnnotationLayer={false}
          renderTextLayer={false}
          loading={
            <p className="text-sm text-muted-foreground">Rendering page...</p>
          }
        />
      </Document>

      <div
        className="flex flex-wrap gap-2 justify-center my-4"
        role="toolbar"
        aria-label="PDF page navigation"
      >
        <Button
          onClick={goToPrevPage}
          disabled={pageNumber <= 1}
          variant="outline"
          size="sm"
          aria-label="Previous page"
        >
          Prev
        </Button>
        <Button
          onClick={goToNextPage}
          disabled={numPages ? pageNumber >= numPages : true}
          variant="outline"
          size="sm"
          aria-label="Next page"
        >
          Next
        </Button>
      </div>

      {numPages && (
        <p
          className="text-sm text-muted-foreground"
          aria-live="polite"
          aria-atomic="true"
        >
          Page {pageNumber} of {numPages}
        </p>
      )}
    </div>
  );
};

const PdfViewer = React.forwardRef<HTMLDivElement, PdfViewerProps>(
  (props, ref) => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
      setIsMounted(true);
    }, []);

    if (!isMounted) {
      return (
        <div
          ref={ref}
          className="flex justify-center items-center min-h-[200px] text-sm text-muted-foreground"
        >
          Loading...
        </div>
      );
    }

    return (
      <div ref={ref}>
        <PdfViewerInner {...props} />
      </div>
    );
  }
);

PdfViewer.displayName = 'PdfViewer';
export default PdfViewer;
