'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import ProjectAdminInformationForm from '@/features/projects/components/ProjectAdminInformationForm';
import { useStore } from '@/store';
import { useProjects } from '@/hook/useProjects';
import { useAllClientsNoPagination } from '@/hook/useClients';

const ProjectInfoPage = () => {
  const router = useRouter();
  const BASE_ROUTE = '/admin/new-project';
  const { projects, isLoading: isLoadingProjects } = useProjects();
  const { clients, isLoading: isLoadingClients } = useAllClientsNoPagination();
  const { selectedProject, selectProject } = useStore((state) => state.project);
  const { selectedClientId, selectClient } = useStore((state) => state.client);

  const [isClientDialogOpen, setIsClientDialogOpen] = useState(false);
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);

  const [validationError, setValidationError] = useState<string | null>(null);

  const effectiveClientId = clients?.data?.some(
    (c) => c.id === selectedClientId
  )
    ? selectedClientId
    : '';

  const selectedClientName = clients?.data?.find(
    (c) => c.id === selectedClientId
  )?.name;

  const handleSelectChange = (field: string, value: string) => {
    if (field === 'project') {
      const project = projects?.find((p) => p.id === value);
      if (project) selectProject(project);
    } else if (field === 'client') {
      selectClient(value);
    }
  };

  const handleNext = () => {
    // Validation
    if (!selectedClientId) {
      setValidationError('Please select a client');
      return;
    }
    if (!selectedProject) {
      setValidationError('Please select a project');
      return;
    }

    setValidationError(null);
    router.push(`${BASE_ROUTE}/2-check-info`);
  };

  const handleBack = () => {
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <ProjectAdminInformationForm
        clients={clients?.data ?? []}
        projects={projects}
        isLoadingClients={isLoadingClients}
        isLoadingProjects={isLoadingProjects}
        formData={{
          clientId: effectiveClientId,
          clientName: selectedClientName || '',
          projectId: selectedProject?.id || '',
          projectName: selectedProject?.name || '',
        }}
        onSelectChange={handleSelectChange}
        onBack={handleBack}
        onNext={handleNext}
        isClientDialogOpen={isClientDialogOpen}
        onClientDialogChange={setIsClientDialogOpen}
        isProjectDialogOpen={isProjectDialogOpen}
        onProjectDialogChange={setIsProjectDialogOpen}
        validationError={validationError}
      />
    </div>
  );
};

export default ProjectInfoPage;
