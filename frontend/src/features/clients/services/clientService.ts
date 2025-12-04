// TODO:This code will be like this:
import { fetchApi } from '@/lib/api';
import { ClientType } from '../types/clientTypes';
import { PaginationParams, ServerResponse } from '@/types/backend';
import { ClientFormType } from '@/app/(authenticated)/admin/new-project/2-client-info/page';

const BASE_URL = '/api/client';

export async function getAllClients(
  params?: PaginationParams,
): Promise<ServerResponse<ClientType>> {
  const queryParams = new URLSearchParams();
  if (params?.page) {
    queryParams.append('page', params.page.toString());
  }
  if (params?.limit) {
    queryParams.append('limit', params.limit.toString());
  }

  const url = `${BASE_URL}${
    queryParams.toString() ? `?${queryParams.toString()}` : ''
  }`;
  return fetchApi<ServerResponse<ClientType>>(url);
}

export async function getClientById(id: string): Promise<ClientType> {
  return fetchApi<ClientType>(`${BASE_URL}/${id}`);
}

export async function createClient(
  data: ClientFormType
): Promise<ClientType> {
  return fetchApi<ClientType>(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateClient(
   id: string,
   data: Partial<ClientType>
 ): Promise<ClientType> {
   return fetchApi<ClientType>(`${BASE_URL}/${id}`, {
     method: 'PUT',
     body: JSON.stringify(data),
   });
 }

// export async function deleteClient(id: string): Promise<void> {
//   return fetchApi<void>(`${BASE_URL}/${id}`, {
//     method: 'DELETE',
//   });
// }
