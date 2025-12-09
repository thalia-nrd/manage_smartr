import { Request, Response } from 'express';
import { ProjectService } from './project.service';
import {
  ShortGetProjectResponse,
  CreateProjectDTO,
  UpdateProjectDTO,
} from './project.type';
import { PdfService } from '../pdf/pdf.service';
import { OrderService } from '../order/order.service';
import { OrderStatusType } from '@prisma/client';

const projectService = new ProjectService();
const pdfService = new PdfService();
const orderService = new OrderService();

export class ProjectController {
  async getAll(req: Request, res: Response) {
    try {
      const { user } = req;
      const projects: ShortGetProjectResponse[] = await projectService.getAll(
        user!.userRole,
        user!.id
      );
      res.json(
        projects.map((p) => ({
          id: p.id,
          name: p.name,
          siteAddress: p.siteAddress,
          totalCost: p.totalCost,
          user: p.user
            ? {
                id: p.user.id,
                name: p.user.name,
              }
            : null,
        }))
      );
    } catch (err) {
      res.status(403).json({ error: (err as Error).message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const project = await projectService.getById(projectId);
      const documentUrls =
        await projectService.getProjectDocumentUrls(projectId);

      res.json(this.formatProjectResponse(project, documentUrls));
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const projectData: CreateProjectDTO = {
        name: req.body.name,
        siteAddress: req.body.siteAddress,
        totalCost: parseFloat(req.body.totalCost),
        numberOfPdfs: req.body.numberOfPdfs
          ? parseInt(req.body.numberOfPdfs)
          : null,
        startDate: req.body.startDate ? new Date(req.body.startDate) : null,
        endDate: req.body.endDate ? new Date(req.body.endDate) : null,
      };

      const newProject = await projectService.create(projectData);

      if (req.files) {
        const files = req.files as {
          [fieldname: string]: Express.Multer.File[];
        };

        const updateData: UpdateProjectDTO = {};

        if (files.structuralDrawings?.[0]) {
          const path = await projectService.uploadProjectDrawingToStorage(
            {
              fileName: files.structuralDrawings[0].originalname,
              file: files.structuralDrawings[0],
            },
            newProject.id,
            'structural'
          );
          updateData.structuralDrawingsPath = path;
          updateData.structuralDrawingsFileName =
            files.structuralDrawings[0].originalname;
          console.log('✅ Structural drawings uploaded');
        }

        if (files.architecturalDrawings?.[0]) {
          const path = await projectService.uploadProjectDrawingToStorage(
            {
              fileName: files.architecturalDrawings[0].originalname,
              file: files.architecturalDrawings[0],
            },
            newProject.id,
            'architectural'
          );
          updateData.architecturalDrawingsPath = path;
          updateData.architecturalDrawingsFileName =
            files.architecturalDrawings[0].originalname;
          console.log('✅ Architectural drawings uploaded');
        }

        if (Object.keys(updateData).length > 0) {
          await projectService.update(newProject.id, updateData);
        }
      }

      const project = await projectService.getById(newProject.id);
      const documentUrls = await projectService.getProjectDocumentUrls(
        newProject.id
      );

      res.json(this.formatProjectResponse(project, documentUrls));
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const updateData: UpdateProjectDTO = {};

      if (!req.body || Object.keys(req.body).length === 0) {
        console.error('❌ req.body is empty!');
        return res.status(400).json({
          error: 'Request body is empty. Check multer configuration.',
        });
      }

      if (!req.body.name || !req.body.siteAddress || !req.body.totalCost) {
        console.error('❌ Missing required fields');
        console.log('Received fields:', Object.keys(req.body));
        return res.status(400).json({
          error: 'Missing required fields: name, siteAddress, totalCost',
        });
      }

      if (req.body.name !== undefined) {
        updateData.name = req.body.name;
      }
      if (req.body.siteAddress !== undefined) {
        updateData.siteAddress = req.body.siteAddress;
      }
      if (req.body.totalCost !== undefined) {
        updateData.totalCost = parseFloat(req.body.totalCost);
      }
      if (req.body.numberOfPdfs !== undefined) {
        updateData.numberOfPdfs =
          req.body.numberOfPdfs === 'null'
            ? null
            : parseInt(req.body.numberOfPdfs);
      }
      if (req.body.startDate !== undefined) {
        updateData.startDate =
          req.body.startDate === 'null' ? null : new Date(req.body.startDate);
      }
      if (req.body.endDate !== undefined) {
        updateData.endDate =
          req.body.endDate === 'null' ? null : new Date(req.body.endDate);
      }

      if (req.body.deleteStructuralDrawings === 'true') {
        console.log('Deleting structural drawings from storage...');
        await projectService.deleteProjectDrawingFromStorage(
          projectId,
          'structural'
        );
        updateData.structuralDrawingsPath = null;
        updateData.structuralDrawingsFileName = null;
        console.log('✅ Structural drawings deleted from storage');
      }

      if (req.body.deleteArchitecturalDrawings === 'true') {
        console.log('Deleting architectural drawings from storage...');
        await projectService.deleteProjectDrawingFromStorage(
          projectId,
          'architectural'
        );
        updateData.architecturalDrawingsPath = null;
        updateData.architecturalDrawingsFileName = null;
        console.log('✅ Architectural drawings deleted from storage');
      }

      if (req.files) {
        const files = req.files as {
          [fieldname: string]: Express.Multer.File[];
        };

        if (files.structuralDrawings?.[0]) {
          console.log('Uploading structural drawings...');
          const path = await projectService.uploadProjectDrawingToStorage(
            {
              fileName: files.structuralDrawings[0].originalname,
              file: files.structuralDrawings[0],
            },
            projectId,
            'structural'
          );
          updateData.structuralDrawingsPath = path;
          updateData.structuralDrawingsFileName =
            files.structuralDrawings[0].originalname;
          console.log('✅ Structural drawings uploaded');
        }

        if (files.architecturalDrawings?.[0]) {
          console.log('Uploading architectural drawings...');
          const path = await projectService.uploadProjectDrawingToStorage(
            {
              fileName: files.architecturalDrawings[0].originalname,
              file: files.architecturalDrawings[0],
            },
            projectId,
            'architectural'
          );
          updateData.architecturalDrawingsPath = path;
          updateData.architecturalDrawingsFileName =
            files.architecturalDrawings[0].originalname;
          console.log('✅ Architectural drawings uploaded');
        }
      }

      const updatedProject = await projectService.update(projectId, updateData);

      const documentUrls =
        await projectService.getProjectDocumentUrls(projectId);

      res.json(this.formatProjectResponse(updatedProject, documentUrls));
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      await projectService.delete(projectId);
      res.json({ message: 'Project deleted successfully' });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  private async getProgressData(projectId: string) {
    const project = await projectService.getById(projectId);
    const pdfs = await pdfService.getAllByProject(projectId);
    const totalPdfs =
      pdfs.ready.length +
      pdfs.request.length +
      pdfs.changed.length +
      pdfs.ordered.length;

    const totalCompleted = pdfs.ordered
      .filter(async (pdf) => pdf.orderId != null)
      .filter(
        async (pdf) =>
          (await orderService.getById(pdf.orderId!))?.status !=
          OrderStatusType.pending
      ).length;
    const totalEditing =
      pdfs.request.length +
      pdfs.changed.length +
      (pdfs.ordered.length - totalCompleted);

    const calcPercentage = (count: number) => {
      return totalPdfs > 0 ? (count / totalPdfs) * 100 : 0;
    };

    return {
      totalCost: project.totalCost,
      inventoryPercentage: calcPercentage(pdfs.ready.length),
      editingPercentage: calcPercentage(totalEditing),
      completedPercentage: calcPercentage(totalCompleted),
    };
  }

  async getProgress(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const data = await this.getProgressData(projectId);
      res.json(data);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  private formatProjectResponse(
    project: any,
    documentUrls: {
      structuralDrawingsUrl?: string;
      architecturalDrawingsUrl?: string;
    }
  ) {
    return {
      ...project,
      structuralDrawings: documentUrls.structuralDrawingsUrl
        ? {
            url: documentUrls.structuralDrawingsUrl,
            fileName: project.structuralDrawingsFileName,
          }
        : undefined,
      architecturalDrawings: documentUrls.architecturalDrawingsUrl
        ? {
            url: documentUrls.architecturalDrawingsUrl,
            fileName: project.architecturalDrawingsFileName,
          }
        : undefined,
      structuralDrawingsPath: undefined,
      structuralDrawingsFileName: undefined,
      architecturalDrawingsPath: undefined,
      architecturalDrawingsFileName: undefined,
    };
  }
}
