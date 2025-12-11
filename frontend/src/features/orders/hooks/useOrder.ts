import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import {
  fetchAllOrders,
  fetchManufacturingOrders,
  updateOrderStatus,
} from '../services/orderService';
import { OrderType, OrderStatusValue } from '../types/orderType';
import { ServerResponse, PaginationParams } from '@/types/backend';
import { toast } from 'sonner';

export function useOrders(initialPage = 1, initialLimit = 10) {
  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    limit: initialLimit,
  });

  const {
    data: orders,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<OrderType>>({
    queryKey: ['orders', pagination.page, pagination.limit],
    queryFn: () => fetchAllOrders(pagination),
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  const updatePage = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const updateLimit = (limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 })); // Reset to page 1 when changing limit
  };

  return {
    orders,
    isLoading,
    isError,
    refetch,
    pagination: orders?.pagination,
    updatePage,
    updateLimit,
  };
}

export function useOrderMutations() {
  const queryClient = useQueryClient();

  const updateStatus = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { status: OrderStatusValue };
    }) => updateOrderStatus(id, data),

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ['orders'] });

      const previousData = queryClient.getQueriesData({ queryKey: ['orders'] });

      queryClient.setQueriesData<ServerResponse<OrderType>>(
        { queryKey: ['orders'] },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.map((order) =>
              order.id === id ? { ...order, status: data.status } : order
            ),
          };
        }
      );

      return { previousData };
    },

    onError: (err, variables, context) => {
      if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }

      toast.error('Status update failed');
      console.error('Status update failed:', err);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });

  return { updateStatus };
}

export function useManufacturingOrders() {
  const {
    data: orders,
    isLoading,
    isError,
    refetch,
  } = useQuery<Omit<OrderType, 'project'>[]>({
    queryKey: ['manufacturing-orders'],
    queryFn: () => fetchManufacturingOrders(),
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  return {
    orders: orders ?? [],
    isLoading,
    isError,
    refetch,
  };
}
