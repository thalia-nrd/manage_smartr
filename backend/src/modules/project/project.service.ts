import { PrismaClient, UserRoleType } from '@prisma/client';
import {
  CreateProjectDTO,
  UpdateProjectDTO,
  DocumentInput,
} from './project.type';
import { supabase } from '../../config/supabase';

const prisma = new PrismaClient();

export class ProjectService {
  async getAll(role: UserRoleType, userId: string) {
    if (role === UserRoleType.admin) {
      return prisma.project.findMany({
        include: {
          user: true,
          salesPerson: true,
        },
      });
    }

    return prisma.project.findMany({
      where: { userId },
      include: {
        user: true,
        salesPerson: true,
      },
    });
  }

  async getById(projectId: string) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        user: true,
        orders: true,
        pdfDocuments: { select: { id: true } },
        salesPerson: true,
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

  async registerPdf(projectId: string, pdfId: string, fileName: string) {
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

  async getProjectDocumentUrls(projectId: string): Promise<{
    structuralDrawingsUrl?: string;
    architecturalDrawingsUrl?: string;
  }> {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: {
        structuralDrawingsPath: true,
        architecturalDrawingsPath: true,
      },
    });

    if (!project) throw new Error('Project not found');

    const urls: {
      structuralDrawingsUrl?: string;
      architecturalDrawingsUrl?: string;
    } = {};

    if (project.structuralDrawingsPath) {
      const { data } = await supabase.storage
        .from('structural-documents')
        .createSignedUrl(project.structuralDrawingsPath, 3600);
      urls.structuralDrawingsUrl = data?.signedUrl;
    }

    if (project.architecturalDrawingsPath) {
      const { data } = await supabase.storage
        .from('architectural-documents')
        .createSignedUrl(project.architecturalDrawingsPath, 3600);
      urls.architecturalDrawingsUrl = data?.signedUrl;
    }

    return urls;
  }

  async deleteProjectDrawingFromStorage(
    projectId: string,
    kind: 'structural' | 'architectural'
  ): Promise<void> {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: {
        structuralDrawingsPath: true,
        architecturalDrawingsPath: true,
      },
    });

    if (!project) {
      throw new Error('Project not found');
    }

    const path =
      kind === 'structural'
        ? project.structuralDrawingsPath
        : project.architecturalDrawingsPath;

    const bucketName =
      kind === 'structural'
        ? 'structural-documents'
        : 'architectural-documents';

    if (path) {
      const { error } = await supabase.storage.from(bucketName).remove([path]);

      if (error) {
        console.error(`Failed to delete ${kind} drawings from storage:`, error);
      }
    }
  }

  async uploadProjectDrawingToStorage(
    file: DocumentInput,
    projectId: string,
    kind: 'structural' | 'architectural'
  ): Promise<string> {
    const path = `${projectId}/${file.fileName}`;

    const bucketName =
      kind === 'structural'
        ? 'structural-documents'
        : 'architectural-documents';

    const { error } = await supabase.storage
      .from(bucketName)
      .upload(path, file.file.buffer, {
        contentType: file.file.mimetype,
        upsert: true,
      });

    if (error)
      throw new Error(`Failed to upload ${kind} drawings: ${error.message}`);

    return path;
  }
}
