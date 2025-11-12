import { useQuery } from '@tanstack/react-query';
import { getDashboard } from '../services/dashboardService';
import { DashboardResponseType } from '@backend/types';

export const useDashboard = (projectId?: string) => {
  const {
    data: dashboard,
    isLoading,
    isError,
    refetch,
  } = useQuery<DashboardResponseType>({
    queryKey: ['dashboard', projectId],
    queryFn: () => getDashboard(projectId!),
    enabled: !!projectId,
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  return {
    dashboard,
    isLoading,
    isError,
    refetch,
  };
};
