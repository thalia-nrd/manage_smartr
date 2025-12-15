'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import ProjectAdminInfoCard from '@/features/projects/components/ProjectAdminInformationCard';
import ClientAdminInfoCard from '@/features/clients/components/ClientAdminInformationCard';
import { Button } from '@/components/ui/button';
import { useProjectMutations } from '@/hook/useProjects';
import { useStore } from '@/store';
import { Spinner } from '@/components/ui/spinner';

const CheckInfoPage = () => {
  const router = useRouter();
  const { update } = useProjectMutations();
  const { selectedProject, selectProject } = useStore((state) => state.project);
  const { selectedClientId, selectClient } = useStore((state) => state.client);

  const onNext = async () => {
    try {
      if (!selectedProject?.id) {
        throw new Error('No project selected');
      }
      if (!selectedClientId) {
        throw new Error('No client selected');
      }
      const updatedProject = await update.mutateAsync({
        id: selectedProject.id,
        data: { userId: selectedClientId },
      });
      selectProject(updatedProject);
      if (updatedProject.user?.id) {
        selectClient(updatedProject.user.id);
      }
      router.push('/admin/new-project/3-saved-info');
    } catch (error) {
      console.error(error);
    }
  };

  const onBack = () => {
    router.push('/admin/new-project/1-project-info');
  };

  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="flex flex-col gap-4 max-w-md mx-auto">
        <h2 className="text-center">Check all information</h2>
        <ClientAdminInfoCard />
        <ProjectAdminInfoCard />
        <div className="flex gap-4 pt-4">
          <Button
            onClick={onBack}
            variant={'ghost'}
            size={'lg'}
            disabled={update.isPending}
          >
            Go Back
          </Button>
          <Button
            onClick={onNext}
            size={'lg'}
            className="flex-1 w-full"
            disabled={update.isPending}
          >
            {update.isPending ? <Spinner /> : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CheckInfoPage;
