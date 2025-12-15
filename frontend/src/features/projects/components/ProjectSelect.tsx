import { Button } from '@/components/ui/button';
import { ColorLabel } from '@/components/ui/color-label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useProjects } from '@/hook/useProjects';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { Plus } from 'lucide-react';
import { ProjectType } from '../types/project';
import { useEffect } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { useCurrentRole } from '@/hook/useCurrentRole';

const ProjectSelect = () => {
  const { projects, isLoading } = useProjects();
  const { selectedProject, selectProject } = useStore((state) => state.project);
  const selectClient = useStore((state) => state.client.selectClient);

  const { isAdmin } = useCurrentRole();

  useEffect(() => {
    if (projects.length > 0 && !selectedProject) {
      const firstProject = projects[0] as ProjectType;
      selectProject(firstProject);

      if (firstProject?.user?.id) {
        selectClient(firstProject.user.id);
      }
    }
  }, [projects, selectClient, selectProject, selectedProject]);

  if (isLoading) {
    return (
      <div className="bg-transparent min-w-0 rounded-full border-none shadow-none cursor-pointer focus-visible:ring-0">
        <Spinner />
      </div>
    );
  }

  return (
    <div>
      <Select
        value={selectedProject?.id || undefined}
        onValueChange={(id) => {
          const selected = projects.find(
            (p) => p.id === id
          ) as ProjectType | null;
          selectProject(selected);

          if (selected?.user?.id) {
            selectClient(selected.user.id);
          } else {
            selectClient('');
          }
        }}
      >
        <SelectTrigger
          className={cn(
            'gap-4 w-fit p-0 min-w-0 rounded-full border-none shadow-none focus-visible:ring-0 cursor-pointer',
            selectedProject && 'bg-transparent'
          )}
        >
          {selectedProject ? (
            <>
              <span className="font-extrabold text-xl text-primary">
                {selectedProject?.name}
              </span>

              <ColorLabel
                className="text-sm"
                color="white"
                variant="default"
                size="md"
              >
                {selectedProject?.user?.name}
              </ColorLabel>
            </>
          ) : (
            <SelectValue
              placeholder="Select a project"
              className="bg-transparent min-w-0 rounded-full border-none shadow-none cursor-pointer focus-visible:ring-0"
            />
          )}
        </SelectTrigger>

        <SelectContent className="w-[--radix-select-trigger-width] max-w-sm cursor-pointer">
          {projects &&
            projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id}
                className="cursor-pointer border-b last:border-b-0"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{project.name}</span>
                  {project.user?.name && (
                    <span className="text-sm text-muted-foreground mt-1">
                      {project.user?.name}
                    </span>
                  )}
                </div>
              </SelectItem>
            ))}
          {isAdmin && (
            <Button
              variant={'ghost'}
              href={'/admin/new-project/1-project-info'}
              className="w-full hover:scale-100 active:scale-100 justify-start"
            >
              <Plus />
              Add new Project
            </Button>
          )}
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProjectSelect;
