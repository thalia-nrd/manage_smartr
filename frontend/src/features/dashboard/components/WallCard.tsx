import { CardContent, CardHeader } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import PdfInfoLine from '@/features/pdfs/components/display/PdfInfoLine';
import { PDFStatus } from '@/features/pdfs/components/display/PdfStatus';
import { EditRequestStatusMap } from '@/features/pdfs/types/pdf';
import Link from 'next/link';
import { Fragment } from 'react';
import { DashboardType } from '../types/dashboardType';
import { DashboardCard, DashboardTitle } from './DashboardCard';

const WallCard = ({ walls }: { walls?: DashboardType['wall'] }) => {
  return (
    <DashboardCard>
      <CardHeader className="flex justify-between">
        <DashboardTitle>Wall Updates</DashboardTitle>
        <Link
          href={`/client/walls`}
          onClick={() => {
            const scrollContainer = document.getElementById(
              'client-scroll-container'
            );
            scrollContainer?.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="cursor-pointer hover:text-primary-foreground hover:bg-primary hover:scale-105 active:scale-95 transition-all w-10 h-10 flex items-center justify-center rounded-full shadow bg-white text-muted-foreground"
        >
          ↗︎
        </Link>
      </CardHeader>
      <CardContent>
        {walls ? (
          <div className="grid grid-cols-2 gap-4">
            <p className="text-sm font-extrabold">PDF</p>
            <p className="text-sm font-extrabold">Status</p>
            {walls.lastRequests.map((pdf) => (
              <Fragment key={`${pdf.fileName}`}>
                <PdfInfoLine fileName={pdf.fileName} iconSize="xs" />
                <div>
                  <PDFStatus
                    outline={true}
                    size="xs"
                    status={EditRequestStatusMap[pdf.status]}
                  />
                </div>
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="text-center text-sm text-muted-foreground flex justify-center items-center h-full w-full">
            <Spinner />
          </div>
        )}
      </CardContent>
    </DashboardCard>
  );
};

export default WallCard;
