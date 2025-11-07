import { fetchApi } from '@/lib/api';

export interface ProjectResponse {
  id: string;
  name: string;
  user: {
    id: string;
    name: string;
  };
}

// TODO:　it'll be added later
// export interface ProjectForm {
//   userId: string;
//   name: string;
//   siteAddress: string | null;
//   totalCost: number;
//   numberOfPdfs: number;
// }

const BASE_URL = '/api/project';

export async function fetchAllProjects(): Promise<ProjectResponse[]> {
  return fetchApi<ProjectResponse[]>(BASE_URL);
}

// TODO:　they'll be added later
// export async function fetchProjectById(id: string): Promise<ProjectResponse> {
//   return fetchApi<ProjectResponse>(`${BASE_URL}/${id}`);
// }

// export async function createProject(
//   data: ProjectForm
// ): Promise<ProjectResponse> {
//   return fetchApi<ProjectResponse>(BASE_URL, {
//     method: 'POST',
//     body: JSON.stringify(data),
//   });
// }

// export async function updateProject(
//   id: string,
//   data: ProjectForm
// ): Promise<ProjectResponse> {
//   return fetchApi<ProjectResponse>(`${BASE_URL}/${id}`, {
//     method: 'PUT',
//     body: JSON.stringify(data),
//   });
// }

// export async function deleteProject(id: string): Promise<void> {
//   return fetchApi<void>(`${BASE_URL}/${id}`, {
//     method: 'DELETE',
//   });
// }
