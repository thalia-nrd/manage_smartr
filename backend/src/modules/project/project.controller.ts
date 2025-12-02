import { Request, Response } from 'express';
import { ProjectService } from './project.service';
import { ShortGetProjectResponse } from './project.type';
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
      res.json(project);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const newProject = await projectService.create(req.body);
      res.status(201).json(newProject);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const updated = await projectService.update(projectId, req.body);
      res.json(updated);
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
}
