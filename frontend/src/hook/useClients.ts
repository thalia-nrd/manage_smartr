// TODO:This code will be like this: they'll be add later
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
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

export function useClients() {
  const {
    data: clients = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<ClientResponse[]>({
    queryKey: ['clients'],
    queryFn: getAllClients,
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

   return {
     clients,
     isLoading,
     isError,
     refetch,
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
