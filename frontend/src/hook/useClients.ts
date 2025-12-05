// TODO:This code will be like this: they'll be add later
import { ClientType } from '@/features/clients/types/clientTypes';
import { ClientFormType } from '@/app/(authenticated)/admin/new-project/2-client-info/page';
import { PaginationParams, ServerResponse } from '@/types/backend';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import {
  getAllClients,
  getClientById,
  updateClient,
  createClient,
  deleteClient,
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
  const { data: client, isLoading } = useQuery<ClientType>({
    queryKey: ['clients', id],
    queryFn: () => getClientById(id as string),
    enabled: !!id,
  });

  return { client, isLoading };
}

type UpdateClientData = Partial<ClientType> & { id: string };

export function useUpdateClient() {
  const queryClient = useQueryClient();

  return useMutation({
     mutationFn:(data: UpdateClientData) => updateClient(data.id, data),
     onSuccess: (updatedClient) => {
       queryClient.setQueryData(["clients", updatedClient.id], updatedClient);
       queryClient.invalidateQueries({ queryKey: ['clients'] });
     },
 });
}

export function useCreateClient() {
   const queryClient = useQueryClient();

   return useMutation({
     mutationFn: (data: ClientFormType) => createClient(data),
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['clients'] });
     },
   });
 }

 export function useDeleteClient() {
   const queryClient = useQueryClient();
    return useMutation({
      mutationFn: (id: string) => deleteClient(id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['clients'] });
      },
    });
 }