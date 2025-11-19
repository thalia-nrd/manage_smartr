import { IndexTabBox, IndexTabConfig } from '@/components/common/IndexTabBox';
import { GetAllPdfResponse } from '@/features/pdfs/services/getPdfService';
import { PdfGrid } from './PdfGrid';
import ReadyToOrderTab from './ReadyToOrderTab';

interface PdfStatusTabProps {
  data: GetAllPdfResponse;
}

const PdfStatusTab = ({ data }: PdfStatusTabProps) => {
  const wallTabs: IndexTabConfig[] = [
    {
      id: 'readyToOrder',
      label: 'Ready to Order',
      count: data.ready.length,
      color: 'gray',
      content: (
        <>
          <ReadyToOrderTab pdfs={data.ready} />
        </>
      ),
    },
    {
      id: 'editRequested',
      label: 'Edit Requested',
      count: data.request.length,
      color: 'yellow',
      content: <PdfGrid pdfs={data.request} />,
    },
    {
      id: 'editCompleted',
      label: 'Edit Completed',
      count: data.changed.length,
      color: 'blue',
      content: <PdfGrid pdfs={data.changed} />,
    },
    {
      id: 'ordered',
      label: 'Ordered',
      count: data.ordered.length,
      color: 'green',
      // TODO: get status "panding" and "confirmed"
      content: (
        <div className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Pending</h3>
            <PdfGrid pdfs={data.ordered} />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Confirmed</h3>
            <PdfGrid pdfs={data.ordered} />
          </div>
        </div>
      ),
    },
  ];
  return (
    <>
      <IndexTabBox tabs={wallTabs} />;
    </>
  );
};

export default PdfStatusTab;
