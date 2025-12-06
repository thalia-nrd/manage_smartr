'use client';

import ProjectForm from '@/features/projects/components/ProjectForm';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { fetchProjectById } from '@/features/projects/services/projectService';
import { ProjectType } from '@/features/projects/types/project';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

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
    <div className="bg-transparent space-y-4 w-full">
      <Button
        type="button"
        size={'sm'}
        variant={'ghost'}
        className="text-lg font-extrabold"
        onClick={handleCancel}
      >
        <ChevronLeft className="w-5 h-5" />
        Back
      </Button>
      <div className="flex justify-center items-center mx-auto p-5">
        <div className="px-10 py-6 bg-white rounded-2xl">
          <h3 className="font-extrabold mb-10">Project information</h3>
          <ProjectForm onCancel={handleCancel} project={project} />
        </div>
      </div>
    </div>
  );
};

export default ProjectFormPage;
