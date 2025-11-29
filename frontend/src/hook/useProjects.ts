import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchAllProjects,
  fetchProjectById,
  createProject,
  updateProject,
  // deleteProject,
  ProjectUpdateForm,
  ProjectCard,
} from '../features/projects/services/projectService';
import { ProjectType } from '../features/projects/types/project';

export function useProjects() {
  const {
    data: projects = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<ProjectType[]>({
    queryKey: ['projects'],
    queryFn: fetchAllProjects,
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  console.log('useProjects fetched data:', projects);

  return {
    projects,
    isLoading,
    isError,
    refetch,
  };
}

export function useProject(id: string | null) {
  return useQuery<ProjectCard>({
    queryKey: ['projects', id],
    queryFn: () => fetchProjectById(id!),
    enabled: !!id,
  });
}

export function useProjectMutations() {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProjectUpdateForm }) =>
      updateProject(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });

  // const remove = useMutation({
  //   mutationFn: deleteProject,
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ['projects'] });
  //   },
  // });

  return { create, update };
}
