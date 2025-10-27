import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import React, { PropsWithChildren, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ColorLabel } from '@/components/ui/color-label';

const ProjectSelect = () => {
  const { projects, selectedProject, fetchAll, selectProject } = useStore(
    (state) => state.project
  );

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div>
      <Select
        value={selectedProject?.id || ''}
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
                {selectedProject.clientName}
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
          {projects.map((project) => (
            <SelectItem
              key={project.id}
              value={project.id}
              className="cursor-pointer border-b last:border-b-0"
            >
              <div className="flex flex-col">
                <span className="text-sm font-semibold">{project.name}</span>
                {project.clientName && (
                  <span className="text-sm text-muted-foreground mt-1">
                    {project.clientName}
                  </span>
                )}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProjectSelect;
