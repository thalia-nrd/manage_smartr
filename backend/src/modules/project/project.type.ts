import { Project } from '@prisma/client';

export type CreateProjectDTO = {
  userId: string;
  name: string;
  siteAddress?: string;
  totalCost: number;
  startDate: Date;
  endDate: Date;
};

export type UpdateProjectDTO = Partial<CreateProjectDTO>;

export type ProjectResponse = Project;

export type ShortGetProjectResponse = {
  id: string;
  name: string;
  user: {
    id: string;
    name: string;
  };
};
