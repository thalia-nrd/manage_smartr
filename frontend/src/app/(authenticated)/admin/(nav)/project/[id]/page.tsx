'use client';

import ProjectForm from '@/features/projects/components/ProjectForm';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { fetchProjectById } from '@/features/projects/services/projectService';
import { ProjectType } from '@/features/projects/types/project';

const ProjectFormPage = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [project, setProject] = useState<ProjectType | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProject = async () => {
      try {
        if (id === 'new') return;

        const data = await fetchProjectById(id);
        setProject(data);
      } catch (error) {
        console.error('Failed to load project:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProject();
    }
  }, [id]);

  const handleCancel = () => {
    router.push('/admin/project');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <ProjectForm onCancel={handleCancel} project={project} />
    </div>
  );
};

export default ProjectFormPage;
