// TODO:This code will be like this:
import { fetchApi } from '@/lib/api';

export interface ClientResponse {
  id: string;
  avatarUrl?: string;
  name: string;
  companyName: string;
  status: string;
  phoneNumber: string;
  email: string;
  address: string;
  projects: string[];
}

//export interface ClientForm {
// add props
//}

export interface ClientCard {
  id: string;
  name: string;
  phoneNumber: string;
  email: string;
  address: string;
  projects: string[];
}

const BASE_URL = '/api/client';

export async function getAllClients(): Promise<ClientResponse[]> {
  return fetchApi<ClientResponse[]>(BASE_URL);
}

export async function getClientById(id: string): Promise<ClientCard> {
  return fetchApi<ClientCard>(`${BASE_URL}/${id}`);
}

// export async function createClient(data: ClientForm): Promise<ClientResponse> {
//   return fetchApi<ClientResponse>(BASE_URL, {
//     method: 'POST',
//     body: JSON.stringify(data),
//   });
// }

// export async function updateClient(
//   id: string,
//   data: ClientForm
// ): Promise<ClientResponse> {
//   return fetchApi<ClientResponse>(`${BASE_URL}/${id}`, {
//     method: 'PUT',
//     body: JSON.stringify(data),
//   });
// }

// export async function deleteClient(id: string): Promise<void> {
//   return fetchApi<void>(`${BASE_URL}/${id}`, {
//     method: 'DELETE',
//   });
// }
