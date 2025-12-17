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
      content: <PdfGrid pdfs={data.request} hideActions />,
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
      content: <PdfGrid pdfs={data.ordered} hideActions />,
    },
  ];
  return (
    <>
      <IndexTabBox tabs={wallTabs} />;
    </>
  );
};

export default PdfStatusTab;
