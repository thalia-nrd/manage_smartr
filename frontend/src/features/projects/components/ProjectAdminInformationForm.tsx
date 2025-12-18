'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import ProjectForm from './ProjectForm';
import { useStore } from '@/store';
import CreateClientForm from '@/features/clients/components/CreateClientForm';

interface ProjectAdminInformationFormProps {
  clients?: { id: string; name: string }[];
  projects?: { id: string; name: string }[];
  isLoadingClients?: boolean;
  isLoadingProjects?: boolean;
  formData: {
    clientId?: string | null;
    clientName?: string;
    projectId?: string;
    projectName?: string;
  };
  validationError: string | null;
  onSelectChange: (field: string, value: string) => void;
  onBack: () => void;
  onNext: () => void;
  isClientDialogOpen: boolean;
  onClientDialogChange: (open: boolean) => void;
  isProjectDialogOpen: boolean;
  onProjectDialogChange: (open: boolean) => void;
}

const ProjectAdminInformationForm = ({
  clients = [],
  projects = [],
  isLoadingClients = false,
  isLoadingProjects = false,
  formData,
  validationError,
  onSelectChange,
  onBack,
  onNext,
  isClientDialogOpen,
  onClientDialogChange,
  isProjectDialogOpen,
  onProjectDialogChange,
}: ProjectAdminInformationFormProps) => {
  const { selectProject } = useStore((state) => state.project);

  return (
    <Card className="w-full max-w-md mx-auto border-none shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-semibold text-center text-gray-800">
          Onboard Project
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6 px-8 pb-8">
        {validationError && (
          <div className="bg-red-500/10 p-3 text-sm text-red-500 rounded-lg">
            {validationError}
          </div>
        )}

        {/* Client Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Client
          </label>
          <Select
            value={formData.clientId || ''}
            onValueChange={(value) => onSelectChange('client', value)}
            disabled={isLoadingClients}
          >
            <SelectTrigger>
              {isLoadingClients ? (
                <Spinner />
              ) : (
                <SelectValue
                  placeholder="Select a client"
                  className={formData.clientId ? 'font-extrabold text-xl text-primary' : ''}
                />
              )}
            </SelectTrigger>

            <SelectContent className="w-[--radix-select-trigger-width] max-w-sm cursor-pointer">
              {clients.length === 0
                ? 'No Client'
                : clients.map((client) => (
                    <SelectItem
                      key={client.id}
                      value={client.id}
                      className="cursor-pointer border-b last:border-b-0"
                    >
                      <span className="text-sm font-semibold">{client.name}</span>
                    </SelectItem>
                  ))}

              {/* Add new Client button visually inside dropdown */}
              <div className="px-2 py-1 border-t mt-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => onClientDialogChange(true)}
                >
                  <Plus /> Add new Client
                </Button>
              </div>
            </SelectContent>
          </Select>
        </div>

        {/* Project Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project
          </label>
          <Select
            value={formData.projectId || ''}
            onValueChange={(value) => onSelectChange('project', value)}
          >
            <SelectTrigger>
              {isLoadingProjects ? (
                <Spinner />
              ) : (
                <SelectValue
                  placeholder="Select a project"
                  className={formData.projectId ? 'font-extrabold text-xl text-primary' : ''}
                />
              )}
            </SelectTrigger>

            <SelectContent className="w-[--radix-select-trigger-width] max-w-sm cursor-pointer">
              {projects.length === 0
                ? 'No Project'
                : projects.map((project) => (
                    <SelectItem
                      key={project.id}
                      value={project.id}
                      className="cursor-pointer border-b last:border-b-0"
                    >
                      <span className="text-sm font-semibold">{project.name}</span>
                    </SelectItem>
                  ))}

              {/* Add new Project button visually inside dropdown */}
              <div className="px-2 py-1 border-t mt-1">
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => onProjectDialogChange(true)}
                >
                  <Plus /> Add new Project
                </Button>
              </div>
            </SelectContent>
          </Select>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <Button onClick={onBack} variant="ghost" size="lg">
            Go Back
          </Button>
          <Button onClick={onNext} size="lg" className="flex-1 w-full">
            Next
          </Button>
        </div>

        {/* Client Dialog (mounted outside dropdown) */}
        <Dialog open={isClientDialogOpen} onOpenChange={onClientDialogChange}>
          <DialogContent className="bg-white max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col gap-6">
            <DialogHeader>
              <DialogTitle className="text-left text-3xl font-extrabold">
                Client Information
              </DialogTitle>
            </DialogHeader>
            <div className="flex w-full flex-1 justify-center overflow-y-auto px-6">
              <CreateClientForm />
            </div>
          </DialogContent>
        </Dialog>

        {/* Project Dialog (mounted outside dropdown) */}
        <Dialog open={isProjectDialogOpen} onOpenChange={onProjectDialogChange}>
          <DialogContent
            forceMount
            className="bg-white max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col"
          >
            <DialogHeader>
              <DialogTitle className="text-left text-3xl font-extrabold">
                Project Information
              </DialogTitle>
            </DialogHeader>
            <div className="flex w-full flex-1 justify-center overflow-y-auto px-6">
              <ProjectForm
                onCancel={() => onProjectDialogChange(false)}
                onSuccess={(project) => {
                  selectProject(project);
                  onProjectDialogChange(false);
                }}
              />
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default ProjectAdminInformationForm;