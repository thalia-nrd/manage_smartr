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
  editRequestId?: string;
}

const BASE_URL = '/api/pdf';

export async function fetchAllPdfs(
  projectId: string
): Promise<GetAllPdfResponse> {
  return fetchApi<GetAllPdfResponse>(`${BASE_URL}/${projectId}`);
}

export async function fetchPdfUrl(
  projectId: string,
  fileId: string
): Promise<string> {
  const url = `${BASE_URL}/${projectId}/${fileId}`;

  const response = await fetchApi<{ url: string }>(url);

  if (!response?.url) {
    throw new Error('URL not found in response');
  }

  return response.url;
}
