import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchAllProjects,
  fetchProjectById,
  createProject,
  updateProject,
  // deleteProject,
} from '../features/projects/services/projectService';
import { ProjectType } from '../features/projects/types/project';
import { useMemo, useState } from 'react';

export function useProjects(initialPage = 1, initialLimit = 10) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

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

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const currentItems = projects.slice(startIndex, endIndex);
    const totalPages = Math.ceil(projects.length / limit);

    return {
      data: currentItems,
      pagination: {
        page: currentPage,
        limit,
        total: projects.length,
        totalPages,
      },
    };
  }, [projects, currentPage, limit]);

  const updatePage = (page: number) => {
    setCurrentPage(page);
  };

  const updateLimit = (newLimit: number) => {
    setLimit(newLimit);
    setCurrentPage(1);
  };

  return {
    projects,
    isLoading,
    isError,
    refetch,
    paginatedProjects: paginatedData?.data,
    pagination: paginatedData.pagination,
    updatePage,
    updateLimit,
  };
}

export function useProject(id: string | null) {
  return useQuery<ProjectType>({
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
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: FormData | Record<string, any>;
    }) => updateProject(id, data),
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
