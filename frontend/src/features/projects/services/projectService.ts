import { fetchApi } from '@/lib/api';
import { ProjectType } from '../types/project';
export interface ProjectForm {
  name: string;
  siteAddress: string;
  totalCost: number;
  numberOfPdfs: number;
  startDate?: Date;
  endDate?: Date;
  StructuralDrawings?: File;
  ArchitecturalDrawings?: File;
}
export interface ProjectUpdateForm {
  name?: string;
  siteAddress?: string;
  totalCost?: number;
  numberOfPdfs?: number;
  userId?: string;
  startDate?: Date;
  endDate?: Date;
  StructuralDrawings?: File;
  ArchitecturalDrawings?: File;
  pdfDocuments?: string[];
}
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

export async function fetchProjectById(id: string): Promise<ProjectCard> {
  return fetchApi<ProjectCard>(`${BASE_URL}/${id}`);
}

export async function createProject(data: ProjectForm): Promise<ProjectType> {
  return fetchApi<ProjectType>(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateProject(
  id: string,
  data: ProjectUpdateForm
): Promise<ProjectType> {
  return fetchApi<ProjectType>(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// export async function deleteProject(id: string): Promise<void> {
//   return fetchApi<void>(`${BASE_URL}/${id}`, {
//     method: 'DELETE',
//   });
// }
