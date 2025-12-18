// TODO:This code will be like this: they'll be add later
import { ClientType } from '@/features/clients/types/clientTypes';
import { ClientFormType } from '@/features/clients/components/CreateClientForm';
import { PaginationParams, ServerResponse } from '@/types/backend';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import {
  getAllClients,
  getAllClientsNoPagination,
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
    staleTime: 1000 * 60 * 1,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const updatePage = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const updateLimit = (limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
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

export function useAllClientsNoPagination() {
  const {
    data: clients,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<ClientType>>({
    queryKey: ['all-clients'],
    queryFn: getAllClientsNoPagination,
    staleTime: 1000 * 60 * 5,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  return {
    clients,
    isLoading,
    isError,
    refetch,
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
    mutationFn: (data: UpdateClientData) => updateClient(data.id, data),
    onSuccess: (updatedClient) => {
      queryClient.setQueryData(["clients", updatedClient.id], updatedClient);
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['all-clients'] });
    },
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ClientFormType) => createClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['all-clients'] });
    },
  });
}

export function useDeleteClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['all-clients'] });
    },
  });
}