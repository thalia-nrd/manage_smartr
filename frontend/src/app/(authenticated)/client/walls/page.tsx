'use client';
import PdfChart from '@/features/pdfs/components/display/PdfChart';
import PdfStatusTab from '@/features/pdfs/components/display/PdfStatusTab';
import { usePdfs } from '@/hook/usePdfs';

const ClientWallsPage = () => {
  const { pdfs } = usePdfs();
  return (
    <div className="p-6 space-y-16 mb-12">
      <PdfStatusTab data={pdfs} />
      <PdfChart />
    </div>
  );
};

export default ClientWallsPage;
