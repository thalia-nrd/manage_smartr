import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import { cn } from '@/lib/utils';
import { ColorLabel } from '@/components/ui/color-label';
import { useProjects } from '@/hook/useProjects';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const ProjectSelect = () => {
  const { projects, isLoading } = useProjects();
  const { selectedProjectId, selectProject } = useStore(
    (state) => state.project
  );

  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  if (isLoading) {
    return (
      <div className="bg-transparent min-w-0 rounded-full border-none shadow-none cursor-pointer focus-visible:ring-0">
        Loading...
      </div>
    );
  }

  return (
    <div>
      <Select
        value={selectedProjectId || undefined}
        onValueChange={(id) => selectProject(id)}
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
                  {project.user.name && (
                    <span className="text-sm text-muted-foreground mt-1">
                      {project.user.name}
                    </span>
                  )}
                </div>
              </SelectItem>
            ))}
          <Button
            variant={'ghost'}
            href={'/admin/new-project/1-project-info'}
            className="w-full hover:scale-100 active:scale-100 justify-start"
          >
            <Plus />
            Add new Project
          </Button>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProjectSelect;
