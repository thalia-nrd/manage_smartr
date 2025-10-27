'use client';

import PdfChart from '@/features/pdfs/components/display/PdfChart';

const ClinetHomePage = () => {
  return (
    <>
      <div className="space-y-6">
        {/* TODO: Get the user's name from the store */}
        <h2>Hello, John!</h2>
        <PdfChart />
      </div>
    </>
  );
};

export default ClinetHomePage;
