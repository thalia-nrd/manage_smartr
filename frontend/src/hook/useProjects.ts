import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchAllProjects,
  // fetchProjectById,
  // createProject,
  // updateProject,
  // deleteProject,
  ProjectResponse,
  // ProjectForm,
} from '../features/projects/services/projectService';

export function useProjects() {
  const {
    data: projects = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<ProjectResponse[]>({
    queryKey: ['projects'],
    queryFn: fetchAllProjects,
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  return {
    projects,
    isLoading,
    isError,
    refetch,
  };
}

// TODO: they'll be added later
// export function useProject(id: string | null) {
//   return useQuery<ProjectResponse>({
//     queryKey: ['projects', id],
//     queryFn: () => fetchProjectById(id!),
//     enabled: !!id,
//   });
// }

// export function useProjectMutations() {
//   const queryClient = useQueryClient();

//   const create = useMutation({
//     mutationFn: createProject,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['projects'] });
//     },
//   });

//   const update = useMutation({
//     mutationFn: ({ id, data }: { id: string; data: ProjectForm }) =>
//       updateProject(id, data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['projects'] });
//     },
//   });

//   const remove = useMutation({
//     mutationFn: deleteProject,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['projects'] });
//     },
//   });

//   return { create, update, remove };
// }
