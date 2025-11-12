import { fetchApi } from '@/lib/api';
import { PdfChartResponseType } from '@backend/types';

export const getPdfChart = async (projectId: string) => {
  const data = await fetchApi<PdfChartResponseType>(
    `/api/project/${projectId}/progress`
  );
  return data;
};
