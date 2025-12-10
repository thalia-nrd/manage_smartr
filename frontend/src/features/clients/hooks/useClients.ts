import { useQuery } from '@tanstack/react-query';
import { getAllClients } from '../services/clientService';
import { ClientType } from '../types/clientTypes';
import { ServerResponse } from '@/types/backend';

export function useClients() {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<ClientType>>({
    queryKey: ['clients'],
    queryFn: () => getAllClients(),
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  return {
    clients: data?.data ?? [],
    isLoading,
    isError,
    refetch,
    pagination: data?.pagination,
  };
}
