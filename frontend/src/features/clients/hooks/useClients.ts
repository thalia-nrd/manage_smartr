import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllClients, updateClientStatus, ClientStatusType } from '../services/clientService';
import { ClientType } from '../types/clientTypes';
import { ServerResponse } from '@/types/backend';
import { toast } from 'sonner';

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

export function useClientMutations() {
  const queryClient = useQueryClient();

  const updateStatus = useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: ClientStatusType;
    }) => {
      return await updateClientStatus(id, status);
    },

    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ['clients'] });

      const previousData = queryClient.getQueriesData({ queryKey: ['clients'] });

      queryClient.setQueriesData<ServerResponse<ClientType>>(
        { queryKey: ['clients'] },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.map((client) =>
              client.id === id ? { ...client, status } : client
            ),
          };
        }
      );

      return { previousData };
    },

    onSuccess: () => {
      toast.success('Client status updated successfully');
    },

    onError: (err, variables, context) => {
      if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
      toast.error('Failed to update client status');
      console.error('Status update failed:', err);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });

  return {
    updateStatus,
  };
}
