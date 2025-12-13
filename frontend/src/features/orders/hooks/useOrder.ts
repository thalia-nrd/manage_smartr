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
import { useInvoiceMutations } from '@/features/invoices/hooks/useInvoice';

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
  const { create: createInvoice } = useInvoiceMutations();
  const [generatingInvoiceOrderIds, setGeneratingInvoiceOrderIds] = useState<
    Set<string>
  >(new Set());

  const updateStatus = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: { status: OrderStatusValue };
    }) => {
      let oldStatus: OrderStatusValue | undefined;
      queryClient
        .getQueriesData<ServerResponse<OrderType>>({
          queryKey: ['orders'],
        })
        .forEach(([_, queryData]) => {
          if (queryData) {
            const order = queryData.data.find((o) => o.id === id);
            if (order) oldStatus = order.status as OrderStatusValue;
          }
        });

      if (shouldCreatePDF(oldStatus, data.status)) {
        await createInvoice.mutateAsync(id);
        return await updateOrderStatus(id, data);
      } else {
        return await updateOrderStatus(id, data);
      }
    },

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ['orders'] });

      const previousData = queryClient.getQueriesData({ queryKey: ['orders'] });

      // Check if invoice will be generated
      let oldStatus: OrderStatusValue | undefined;
      queryClient
        .getQueriesData<ServerResponse<OrderType>>({
          queryKey: ['orders'],
        })
        .forEach(([_, queryData]) => {
          if (queryData) {
            const order = queryData.data.find((o) => o.id === id);
            if (order) oldStatus = order.status as OrderStatusValue;
          }
        });

      // If invoice will be generated, track this order
      if (shouldCreatePDF(oldStatus, data.status)) {
        setGeneratingInvoiceOrderIds((prev) => new Set(prev).add(id));
      }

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

    onSuccess: (data, variables) => {
      // Remove from generating set if invoice was created
      if (data.invoiceId) {
        setGeneratingInvoiceOrderIds((prev) => {
          const next = new Set(prev);
          next.delete(variables.id);
          return next;
        });
      }

      // Update the cache immediately with the response data including invoiceId
      queryClient.setQueriesData<ServerResponse<OrderType>>(
        { queryKey: ['orders'] },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            data: old.data.map((order) =>
              order.id === variables.id
                ? {
                    ...order,
                    status: variables.data.status,
                    invoiceId: data.invoiceId || order.invoiceId,
                  }
                : order
            ),
          };
        }
      );
    },

    onError: (err, variables, context) => {
      // Remove from generating set on error
      setGeneratingInvoiceOrderIds((prev) => {
        const next = new Set(prev);
        next.delete(variables.id);
        return next;
      });

      if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }

      if (
        err.message?.includes('invoice') ||
        err.message?.includes('Invoice')
      ) {
        toast.error(
          'Status could not be updated due to invoice creation failure'
        );
      } else {
        toast.error('Status update failed');
      }
      console.error('Status Update failed:', err);
    },

    onSettled: (data, error, variables) => {
      // Ensure generating flag is cleared even if onSuccess didn't run
      if (variables) {
        setGeneratingInvoiceOrderIds((prev) => {
          const next = new Set(prev);
          next.delete(variables.id);
          return next;
        });
      }
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });

  return {
    updateStatus,
    generatingInvoiceOrderIds,
  };
}

function shouldCreatePDF(
  oldStatus: OrderStatusValue | undefined,
  newStatus: OrderStatusValue
): boolean {
  return oldStatus === 'pending' && newStatus === 'ordered';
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
