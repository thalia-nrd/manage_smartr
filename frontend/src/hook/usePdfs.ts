'use client';

import { useQuery } from '@tanstack/react-query';
import {
  fetchAllPdfs,
  GetAllPdfResponse,
} from '../features/pdfs/services/getPdfService';
import { useStore } from '@/store';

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
