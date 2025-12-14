import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import {
  fetchAllInvoices,
  createInvoice,
  fetchInvoicePdf,
} from '../services/invoiceService';
import { InvoiceType } from '../types/invoiceType';
import { ServerResponse, PaginationParams } from '@/types/backend';
import { useStore } from '@/store';

export function useInvoice(initialPage = 1, initialLimit = 10) {
  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    limit: initialLimit,
  });

  const { selectedProject } = useStore((state) => state.project);

  const {
    data: invoices,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<InvoiceType>>({
    queryKey: ['invoices', pagination.page, pagination.limit],
    queryFn: () => fetchAllInvoices(selectedProject!.id, pagination),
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
    invoices,
    isLoading,
    isError,
    refetch,
    pagination: invoices?.pagination,
    updatePage,
    updateLimit,
  };
}

export function useInvoicePdf(projectId: string, invoiceId: string) {
  return useQuery({
    queryKey: ['invoicePdf', projectId, invoiceId],
    queryFn: () => fetchInvoicePdf(projectId, invoiceId),
    enabled: false, // manual fetch only
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useInvoiceMutations() {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: (orderId: string) => createInvoice(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
    },
  });

  return { create };
}
