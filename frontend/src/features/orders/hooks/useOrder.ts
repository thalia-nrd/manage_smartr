import { useQuery } from '@tanstack/react-query';
import { fetchAllOrders } from '../services/orderService';
import { OrderType } from '../types/order';
import { ServerResponse } from '@/types/backend';

export function useOrders() {
  const {
    data: orders,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<OrderType>>({
    queryKey: ['orders'],
    queryFn: fetchAllOrders,
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  return {
    orders,
    isLoading,
    isError,
    refetch,
  };
}
