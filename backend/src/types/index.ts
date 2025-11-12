// Re-export all Prisma types and enums for use in frontend
// This automatically exports all models and enums from the schema
// The frontend bundler will tree-shake unused exports (like PrismaClient)
export * from '@prisma/client';
export type * from '@prisma/client';

// Automatically extract ResponseTypes from Controllers
// This ensures the type always matches the actual backend response
import type { ClientController } from '../modules/client/client.controller';
import type { ProjectController } from '../modules/project/project.controller';

type ClientControllerInstance = InstanceType<typeof ClientController>;
export type DashboardResponseType = Awaited<
  ReturnType<ClientControllerInstance['getDashboardData']>
>;

type ProjectControllerInstance = InstanceType<typeof ProjectController>;
export type PdfChartResponseType = Awaited<
  ReturnType<ProjectControllerInstance['getProgressData']>
>;
