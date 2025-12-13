import { useQuery } from '@tanstack/react-query';
import { fetchPdfUrl } from '../services/getPdfService';

export function usePdfUrls(
  projectId: string,
  pdfIds: string[],
  enabled: boolean
) {
  return useQuery({
    queryKey: ['pdf-urls', projectId, pdfIds],
    queryFn: async () => {
      if (!pdfIds || pdfIds.length === 0) {
        return {} as Record<string, string>;
      }

      const urls = await Promise.all(
        pdfIds.map((id) => fetchPdfUrl(projectId, id))
      );

      return urls.reduce((acc, url, index) => {
        acc[pdfIds[index]] = url;
        return acc;
      }, {} as Record<string, string>);
    },
    enabled: enabled && pdfIds.length > 0,
    staleTime: 1000 * 60 * 5,
  });
}
