import { fetchApi } from '@/lib/api';
import { ServerResponse } from '@/types/backend';
import {
  EditRequestType,
  PdfHistoryType,
  PdfManagementListType,
} from '../types/pdf';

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

export async function fetchAllPdfsWithPagination(
  projectId: string,
  page: number,
  limit: number,
  status?: string
): Promise<ServerResponse<PdfManagementListType>> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (status) {
    params.append('status', status);
  }

  return fetchApi<ServerResponse<PdfManagementListType>>(
    `${BASE_URL}/management/${projectId}?${params.toString()}`
  );
}

export async function fetchAllHistory(
  projectId: string,
  page: number,
  limit: number
): Promise<ServerResponse<PdfHistoryType>> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  return fetchApi<ServerResponse<PdfHistoryType>>(
    `${BASE_URL}/management/${projectId}/history?${params.toString()}`
  );
}

export async function fetchEditRequestDetail(
  projectId: string,
  pdfNumber: string
): Promise<EditRequestType> {
  return fetchApi<EditRequestType>(
    `${BASE_URL}/management/${projectId}/detail/${pdfNumber}`
  );
}
