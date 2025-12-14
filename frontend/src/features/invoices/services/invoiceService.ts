import { PdfDocumentType } from '@/features/pdfs/types/pdf';
import { fetchApi } from '@/lib/api';
import { PaginationParams, ServerResponse } from '@/types/backend';
import { InvoiceType, InvoiceResponse } from '../types/invoiceType';

const BASE_URL = '/api/invoice';

export const fetchAllInvoices = async (
  projectId: string,
  params?: PaginationParams
) => {
  const queryParams = new URLSearchParams();
  if (params?.page) {
    queryParams.append('page', params.page.toString());
  }
  if (params?.limit) {
    queryParams.append('limit', params.limit.toString());
  }

  const url = `/api/invoice/${projectId}${
    queryParams.toString() ? `?${queryParams.toString()}` : ''
  }`;

  const invoices = await fetchApi<ServerResponse<InvoiceType>>(url);
  return {
    ...invoices,
    data: invoices.data.map(
      (invoice): InvoiceType => ({
        ...invoice,
        invoicePdf: invoice.invoicePdf as PdfDocumentType,
        deliveryDate: invoice.deliveryDate
          ? new Date(invoice.deliveryDate)
          : new Date(),
        createdAt: invoice.createdAt ? new Date(invoice.createdAt) : new Date(),
        updatedAt: invoice.updatedAt ? new Date(invoice.updatedAt) : new Date(),
        deletedAt: invoice.deletedAt ? new Date(invoice.deletedAt) : null,
      })
    ),
  };
};

export async function createInvoice(
  orderId: string
): Promise<ServerResponse<InvoiceType>> {
  return fetchApi<ServerResponse<InvoiceType>>(
    `${BASE_URL}/generate/${orderId}`,
    {
      method: 'POST',
    }
  );
}

export async function fetchInvoicePdf(
  projectId: string,
  invoiceId: string
): Promise<string> {
  const data = await fetchApi<InvoiceResponse>(
    `/api/invoice/${projectId}/${invoiceId}`
  );

  const fileUrl = data.url;
  if (!fileUrl) {
    throw new Error('PDF URL not found in response');
  }

  return fileUrl;
}
