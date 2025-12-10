import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchAllOrders, fetchManufacturingOrders } from '../services/orderService';
import { OrderType } from '../types/orderType';
import { ServerResponse, PaginationParams } from '@/types/backend';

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
