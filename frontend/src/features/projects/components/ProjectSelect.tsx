import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStore } from '@/store';
import React, { useEffect } from 'react';

const ProjectSelect = () => {
  const { projects, selectedProject, fetchAll, selectProject } = useStore(
    (state) => state.project,
  );

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div>
      <Select
        value={selectedProject?.id}
        onValueChange={(value) => selectProject(value)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select a project" />
        </SelectTrigger>
        <SelectContent>
          {projects.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              {project.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProjectSelect;
