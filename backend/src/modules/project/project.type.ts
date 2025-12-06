import { Project } from '@prisma/client';

export type CreateProjectDTO = {
  name: string;
  siteAddress: string;
  totalCost: number;
  numberOfPdfs?: number;
  startDate?: Date;
  endDate?: Date;
};

export type UpdateProjectDTO = Partial<CreateProjectDTO> & {
  userId?: string;
};

export type ProjectResponse = Project;

export type DocumentInput = { fileName: string; file: Express.Multer.File };
