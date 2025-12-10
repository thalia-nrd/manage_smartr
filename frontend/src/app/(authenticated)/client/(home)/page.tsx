'use client';

import { Spinner } from '@/components/ui/spinner';
import ClientStatus from '@/features/clients/components/ClientStatus';
import PdfChart from '@/features/pdfs/components/display/PdfChart';
import { fetchApi } from '@/lib/api';
import { useStore } from '@/store';
import { useEffect, useState } from 'react';
import { DashboardResponseType } from '@backend/types';
import { useDashboard } from '@/features/dashboard/hooks/useDashboard';
import DeliveryCard from '@/features/dashboard/components/DeliveryCard';
import ProjectCard from '@/features/dashboard/components/ProjectCard';
import WallCard from '@/features/dashboard/components/WallCard';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ClientHomePage = () => {
  const { selectedProject, selectProject } = useStore((state) => state.project);
  const { dashboard, isLoading, isError, refetch } = useDashboard(
    selectedProject?.id,
  );

  useEffect(() => {
    if (selectedProject?.id) {
      refetch();
    }
  }, [selectedProject?.id, refetch]);

  useEffect(() => {
    if (isError) {
      toast.error('Error fetching dashboard', {
        action: {
          label: 'Retry',
          onClick: () => refetch(),
        },
      });
    }
  }, [isError]);

  if (!selectedProject?.id) {
    return (
      <div className="text-center text-5xl font-bold opacity-30 py-20 flex justify-center items-center h-full w-full">
        <Spinner className="size-6" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-8">
        <h2>
          Hello
          {selectedProject?.user?.name ? `, ${selectedProject?.user?.name}` : ''}!
        </h2>
        <ClientStatus status={selectedProject?.user?.status || 'active'} />
      </div>
      <PdfChart />
      <div className="flex gap-4">
        <div className="w-full flex flex-col gap-4">
          <ProjectCard project={dashboard?.project} />
          <WallCard walls={dashboard?.wall} />
        </div>
        <DeliveryCard orders={dashboard?.order} />
      </div>
    </div>
  );
};

export default ClientHomePage;
