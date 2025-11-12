// Re-export all Prisma types and enums for use in frontend
// This automatically exports all models and enums from the schema
// The frontend bundler will tree-shake unused exports (like PrismaClient)
export * from '@prisma/client';
export type * from '@prisma/client';
