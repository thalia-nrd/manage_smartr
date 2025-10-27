'use client';

import { OrderStatus } from '@/features/orders/components/display/OrderStatus';
import { ORDER_STATUS } from '@/features/orders/types/order';
import PdfChart from '@/features/pdfs/components/display/PdfChart';
import { PDFStatus } from '@/features/pdfs/components/display/PdfStatus';
import { PDF_STATUS } from '@/features/pdfs/types/pdf';

const ClinetHomePage = () => {
  return (
    <div className="px-70 py-12">
      <PdfChart />
      <PDFStatus status={PDF_STATUS.ORDER_PENDING} isEditable />
      <OrderStatus status={ORDER_STATUS.DELIVERING} isEditable />
    </div>
  );
};

export default ClinetHomePage;
