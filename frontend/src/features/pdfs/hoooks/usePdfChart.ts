import { PdfChartResponseType } from '@backend/types';
import { useQuery } from '@tanstack/react-query';
import { getPdfChart } from '../services/getPdfChart';

export const usePdfChart = (projectId?: string) => {
  const { data, isLoading, isError, refetch } = useQuery<PdfChartResponseType>({
    queryKey: ['pdfChart'],
    queryFn: () => getPdfChart(projectId!),
    enabled: !!projectId,
    staleTime: 1000 * 60 * 1, // 1 minute cache
    refetchOnMount: true, // refetch if stale
    refetchOnWindowFocus: false, // don't refetch on focus
  });
  return { data, isLoading, isError, refetch };
};
