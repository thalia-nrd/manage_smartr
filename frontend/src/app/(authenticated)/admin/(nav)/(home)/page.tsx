'use client';

import React from 'react';
import ProjectAdminInfoCard from '@/features/projects/components/ProjectAdminInformationCard';
import NotificationsCard from '@/features/notifications/components/NotificationAdminCard';
import ClientAdminInfoCard from '@/features/clients/components/ClientAdminInformationCard';
import { useClients } from '@/features/clients/services/services';

const AdminHomePage = () => {
  const { data } = useClients();

  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">
        Hello, {data?.name ?? 'User'}!
      </h2>

      <div className="flex gap-6">
        <div className="flex flex-col gap-4 w-1/2">
          <ProjectAdminInfoCard />
          <ClientAdminInfoCard />
        </div>

        <div className="flex w-1/2">
          <NotificationsCard />
        </div>
      </div>
    </div>
  );
};

export default AdminHomePage;
