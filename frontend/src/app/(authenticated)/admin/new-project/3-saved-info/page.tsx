'use client';
import { useState } from 'react';
import { useStore } from '@/store';
import { SuccessCard } from '@/components/common/Success';
import { useRouter } from 'next/navigation';
import PdfUploadDialog from '@/features/pdfs/components/upload/PdfUploadDialog';

const SavePdfPage = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { selectedProject } = useStore((state) => state.project);
  const router = useRouter();

  if (!selectedProject) return;

  const handleCancel = () => router.push('/');
  const handleConfirm = () => {
    setIsOpen(true);
  };

  return (
    <>
      <PdfUploadDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        successRoute="/"
        successTitle={'New project has been launched!'}
        successConfirmMsg={'Go to Project'}
      />
      <SuccessCard
        title="The new information has been successfully saved."
        description={`Would you like to add Wall PDFs to ${selectedProject.name}?`}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        showCancel={true}
        cancelMsg="Go To Project"
        confirmMsg="Add PDF File"
      />
    </>
  );
};

export default SavePdfPage;
