'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface PdfViewerProps {
  file: File | string;
  initialScale?: number;
  showControls?: boolean;
}

const PdfViewer = React.forwardRef<HTMLDivElement, PdfViewerProps>(
  ({ file, initialScale = 1.0, showControls = true }, ref) => {
    const [numPages, setNumPages] = React.useState<number | null>(null);
    const [pageNumber, setPageNumber] = React.useState(1);
    const [scale, setScale] = React.useState(initialScale);
    const [isVisible, setIsVisible] = React.useState(false);

    const containerRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 },
      );
      if (containerRef.current) observer.observe(containerRef.current);
      return () => observer.disconnect();
    }, []);

    const pdfSource = React.useMemo(() => {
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

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') goToNextPage();
      if (e.key === 'ArrowLeft') goToPrevPage();
      if (e.key === '+') zoomIn();
      if (e.key === '-') zoomOut();
    };

    return (
      <div
        ref={(el) => {
          containerRef.current = el;
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
        }}
        className="flex flex-col items-center w-full focus:outline-none"
        tabIndex={0}
        onKeyDown={handleKeyDown}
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
              size="md"
              aria-label="Zoom out"
            >
              − Zoom
            </Button>
            <Button
              onClick={zoomIn}
              variant="outline"
              size="md"
              aria-label="Zoom in"
            >
              + Zoom
            </Button>
            <Button
              onClick={fitToWidth}
              variant="outline"
              size="md"
              aria-label="Fit to width"
            >
              Fit Width
            </Button>
          </div>
        )}

        {isVisible ? (
          <React.Suspense
            fallback={
              <p className="text-sm text-muted-foreground">Loading PDF...</p>
            }
          >
            <Document
              file={pdfSource}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadError={(error) => console.error('PDF load error:', error)}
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
                  <p className="text-sm text-muted-foreground">
                    Rendering page...
                  </p>
                }
              />
            </Document>
          </React.Suspense>
        ) : (
          <div className="flex justify-center items-center min-h-[200px] text-sm text-muted-foreground">
            Loading viewer...
          </div>
        )}

        <div
          className="flex flex-wrap gap-2 justify-center my-4"
          role="toolbar"
          aria-label="PDF page navigation"
        >
          <Button
            onClick={goToPrevPage}
            disabled={pageNumber <= 1}
            variant="outline"
            size="md"
            aria-label="Previous page"
          >
            Prev
          </Button>
          <Button
            onClick={goToNextPage}
            disabled={numPages ? pageNumber >= numPages : true}
            variant="outline"
            size="md"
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
  },
);

PdfViewer.displayName = 'PdfViewer';
export default PdfViewer;
