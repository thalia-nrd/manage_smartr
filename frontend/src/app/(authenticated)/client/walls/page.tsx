import { IndexTabBox, IndexTabConfig } from '@/components/common/IndexTabBox';
import { SuccessCard } from '@/components/common/Success';
import PdfChart from '@/features/pdfs/components/display/PdfChart';

const wallTabs: IndexTabConfig[] = [
  {
    id: 'readyToOrder',
    label: 'Ready to Order',
    count: 10,
    color: 'gray',
    content: <div className="text-gray-600">Ready to Order Content</div>,
  },
  {
    id: 'editRequested',
    label: 'Edit Requested',
    count: 3,
    color: 'yellow',
    content: <div className="text-gray-600">Edit Requested Content</div>,
  },
  {
    id: 'editCompleted',
    label: 'Edit Completed',
    count: 1,
    color: 'blue',
    content: <div className="text-gray-600">Edit Completed Content</div>,
  },
  {
    id: 'ordered',
    label: 'Ordered',
    count: 9,
    color: 'green',
    content: (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">Next Delivery</h3>
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-12 text-center bg-blue-50">
          <div className="text-blue-400 mb-2">📄</div>
          <div className="text-blue-500 font-medium">Drag & Drop</div>
        </div>
      </div>
    ),
  },
];

const ClientWallsPage = () => {
  return (
    <div className="p-6 space-y-16 mb-12">
      <IndexTabBox tabs={wallTabs} />
      <PdfChart />
    </div>
  );
};

export default ClientWallsPage;
