import { fetchApi } from '@/lib/api';
import { ProjectType } from '../types/project';
export interface ProjectCard {
  id: string;
  name: string;
  siteAddress: string;
  startDate: string;
  endDate: string;
  totalCost: number;
  numberOfPdfs: number;
}

const BASE_URL = '/api/project';

export async function fetchAllProjects(): Promise<ProjectType[]> {
  return fetchApi<ProjectType[]>(BASE_URL);
}

export async function fetchProjectById(id: string): Promise<ProjectType> {
  return fetchApi<ProjectType>(`${BASE_URL}/${id}`);
}

export async function createProject(data: FormData): Promise<ProjectType> {
  return fetchApi<ProjectType>(BASE_URL, {
    method: 'POST',
    body: data,
  });
}

export async function updateProject(
  id: string,
  data: FormData | Record<string, any>
): Promise<ProjectType> {
  const body = data instanceof FormData ? data : JSON.stringify(data);

  return fetchApi<ProjectType>(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body,
  });
}

// export async function deleteProject(id: string): Promise<void> {
//   return fetchApi<void>(`${BASE_URL}/${id}`, {
//     method: 'DELETE',
//   });
// }
