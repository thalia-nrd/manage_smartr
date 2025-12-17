'use client';

import { OutlineTabBox } from '@/components/common/OutlineTabBox';
import { Button } from '@/components/ui/button';
import PdfEditRequestedTable from '@/features/pdfs/components/display/PdfEditRequestedTable';
import PdfHistoryTable from '@/features/pdfs/components/display/PdfHistoryTable';
import PdfViewingModifyingTable from '@/features/pdfs/components/display/PdfViewingModifyingTable';
import PdfUploadDialog from '@/features/pdfs/components/upload/PdfUploadDialog';
import { useState } from 'react';

const AdminPdfsPage = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const tabs = [
    {
      id: '1',
      label: 'Viewing / Modifying',
      content: <PdfViewingModifyingTable />,
    },
    { id: '2', label: 'Edit Requested', content: <PdfEditRequestedTable /> },
    { id: '3', label: 'PDF History', content: <PdfHistoryTable /> },
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Project Information</h1>
        <Button onClick={() => setIsOpen(true)}>+ Add PDF</Button>
        <PdfUploadDialog
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          successRoute="/"
          successTitle={'New project has been launched!'}
          successConfirmMsg={'Go to Project'}
        />
      </div>
      <OutlineTabBox tabs={tabs} />
    </>
  );
};

export default AdminPdfsPage;
