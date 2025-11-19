// TODO:This code will be like this: they'll be add later
import { ClientType } from '@/features/clients/types/clientTypes';
import { PaginationParams, ServerResponse } from '@/types/backend';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import {
  getAllClients,
  getClientById,
} from '../features/clients/services/clientService';

export function useClients(initialPage = 1, initialLimit = 10) {
  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    limit: initialLimit,
  });

  const {
    data: clients,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<ClientType>>({
    queryKey: ['clients', pagination.page, pagination.limit],
    queryFn: () => getAllClients(pagination),
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  console.log('useClients fetched data:', clients);

  const updatePage = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const updateLimit = (limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 })); // Reset to page 1 when changing limit
  };

  return {
    clients,
    isLoading,
    isError,
    refetch,
    pagination: clients?.pagination,
    updatePage,
    updateLimit,
  };
}

export function useClient(id: string | null) {
  return useQuery<ClientType>({
    queryKey: ['clients', id],
    queryFn: () => getClientById(id as string),
    enabled: !!id,
  });
}

// export function useCreateClient() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: createClient,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['clients'] });
//     },
//   });
// }
