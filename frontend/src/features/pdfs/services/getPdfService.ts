import { fetchApi } from '@/lib/api';

export interface GetAllPdfResponse {
  ready: PdfDocument[];
  request: PdfDocument[];
  changed: PdfDocument[];
  ordered: PdfDocument[];
}

export interface PdfDocument {
  projectId: string | null;
  id: string;
  pdfNumber: string;
  orderId: string | null;
  name: string;
  createdAt: Date;
}

const BASE_URL = '/api/pdf';

export async function fetchAllPdfs(
  projectId: string
): Promise<GetAllPdfResponse> {
  return fetchApi<GetAllPdfResponse>(`${BASE_URL}/${projectId}`);
}
