'use client';

import { useQuery } from '@tanstack/react-query';
import {
  fetchAllHistory,
  fetchAllPdfs,
  fetchAllPdfsWithPagination,
  GetAllPdfResponse,
} from '../features/pdfs/services/getPdfService';
import { useStore } from '@/store';
import { PaginationParams, ServerResponse } from '@/types/backend';
import { useState } from 'react';
import {
  PdfHistoryType,
  PdfManagementListType,
  PdfStatusType,
} from '@/features/pdfs/types/pdf';

export function usePdfs() {
  const { selectedProject } = useStore((state) => state.project);

  const {
    data: pdfs = { ready: [], request: [], changed: [], ordered: [] },
    isLoading,
    isError,
    refetch,
  } = useQuery<GetAllPdfResponse>({
    queryKey: ['pdfs'],
    queryFn: () => fetchAllPdfs(selectedProject?.id!),
    enabled: !!selectedProject?.id,
    staleTime: 0, // 0 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });

  return {
    pdfs,
    isLoading,
    isError,
    refetch,
  };
}

export function useAllPdfsWithPagination(initialPage = 1, initialLimit = 10) {
  const { selectedProject } = useStore((state) => state.project);

  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    limit: initialLimit,
  });

  const {
    data: pdfs,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<PdfManagementListType>>({
    queryKey: [
      'all-pdfs',
      selectedProject?.id,
      pagination.page ?? initialPage,
      pagination.limit ?? initialLimit,
    ],
    queryFn: () =>
      fetchAllPdfsWithPagination(
        selectedProject?.id!,
        pagination.page ?? initialPage,
        pagination.limit ?? initialLimit
      ),
    enabled: !!selectedProject?.id,
    staleTime: 1000 * 60 * 5,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  // Keep only items whose status indicates an edit request
  // Backend uses 'request' for edit-requested state; frontend also has PdfStatusType.editRequested.
  const editRequestPdf = (pdfs?.data ?? []).filter((item) => {
    const s = (item as any).status;
    return s === 'request' || s === PdfStatusType.editRequested;
  });

  const updatePage = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const updateLimit = (limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  };

  return {
    pdfs,
    editRequestPdf,
    isLoading,
    isError,
    refetch,
    pagination: pdfs?.pagination,
    updatePage,
    updateLimit,
  };
}

export function useAllHistoryWithPagination(
  initialPage = 1,
  initialLimit = 10
) {
  const { selectedProject } = useStore((state) => state.project);

  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    limit: initialLimit,
  });

  const {
    data: histories,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<PdfHistoryType>>({
    queryKey: [
      'history-pdfs',
      selectedProject?.id,
      pagination.page ?? initialPage,
      pagination.limit ?? initialLimit,
    ],
    queryFn: () =>
      fetchAllHistory(
        selectedProject?.id!,
        pagination.page ?? initialPage,
        pagination.limit ?? initialLimit
      ),
    enabled: !!selectedProject?.id,
    staleTime: 1000 * 60 * 5,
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
    histories,
    isLoading,
    isError,
    refetch,
    pagination: histories?.pagination,
    updatePage,
    updateLimit,
  };
}
