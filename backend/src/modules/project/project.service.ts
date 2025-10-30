import { PrismaClient, UserRoleType } from '@prisma/client';
import {
  CreateProjectDTO,
  ShortGetProjectResponse,
  UpdateProjectDTO,
} from './project.type';

const prisma = new PrismaClient();

export class ProjectService {
  async getAll(
    role: UserRoleType,
    userId: string
  ): Promise<ShortGetProjectResponse[]> {
    if (role === UserRoleType.admin) {
      return prisma.project.findMany({
        include: {
          user: true,
        },
      });
    }

    return prisma.project.findMany({
      where: { userId },
      include: {
        user: true,
      },
    });
  }

  async getById(projectId: string) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        user: true,
        orders: true,
        pdfDocuments: true
      },
    });

    if (!project) throw new Error('Project not found');
    return project;
  }

  async getByUser(userId: string) {
    return prisma.project.findMany({
      where: { userId },
      include: { orders: true },
    });
  }

  async create(data: CreateProjectDTO) {
    return prisma.project.create({
      data,
    });
  }

  async update(projectId: string, data: UpdateProjectDTO) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });
    if (!project) throw new Error('Project not found');

    return prisma.project.update({
      where: { id: projectId },
      data,
    });
  }

  async registerPdf(projectId:string, pdfId: string, fileName: string) {
    return prisma.pdfDocument.create({
      data: {
        id: pdfId,
        projectId,
        name: fileName,
      },
    });
  }

  async delete(projectId: string) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });
    if (!project) throw new Error('Project not found');

    return prisma.project.delete({ where: { id: projectId } });
  }
}
