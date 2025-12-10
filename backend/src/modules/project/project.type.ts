import { Project } from '@prisma/client';

export type CreateProjectDTO = {
  name: string;
  siteAddress: string;
  totalCost: number;
  numberOfPdfs?: number | null;
  startDate?: Date | null;
  endDate?: Date | null;
  structuralDrawingsPath?: string | null;
  structuralDrawingsFileName?: string | null;
  architecturalDrawingsPath?: string | null;
  architecturalDrawingsFileName?: string | null;
};

export type UpdateProjectDTO = Partial<CreateProjectDTO> & {
  userId?: string;
};

export type ProjectResponse = Project;

export type DocumentInput = { fileName: string; file: Express.Multer.File };
