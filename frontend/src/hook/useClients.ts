// TODO:This code will be like this: they'll be add later
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { PaginationParams } from '@/types/backend';
import {
  // ClientForm,
  ClientCard,
  ClientResponse,
  getAllClients,
  getClientById,
  // createClient,
  //updateClient,
  //deleteClient,
} from '../features/clients/services/clientService';

export function useClients(initialPage = 1, initialLimit = 10) {
  const [pagination, setPagination] = useState<PaginationParams>({
      page: initialPage,
      limit: initialLimit,
    });

  const {
    data: clients = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<ClientResponse>({
    queryKey: ['clients', pagination.page, pagination.limit],
    queryFn: () => getAllClients(),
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
     clients: clients || [],
     isLoading,
     isError,
     refetch,
     pagination: clients ? { page: pagination.page, limit: pagination.limit } : undefined,
     updatePage,
     updateLimit,
   };
}

export function useClient(id: string | null) {
  return useQuery<ClientCard>({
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
