import { Request, Response } from 'express';
import { PdfService } from '../pdf/pdf.service';
import { ProjectService } from '../project/project.service';

const projectService = new ProjectService();
const pdfService = new PdfService();

export class AdminController {
  async dashboard(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const project = await projectService.getById(projectId);
      const pdfs = await pdfService.getAllByProject(projectId);

      const lastRequestsChanged = [
        ...pdfs.request.map((pdf) => ({
          status: 'requested' as const,
          ...pdf,
        })),
        ...pdfs.changed.map((pdf) => ({
          status: 'changed' as const,
          ...pdf,
        })),
      ]
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 3)
        .map((item) => ({
          fileName: item.name,
          status: item.status,
        }));

      const orders = project.orders.map((order) => ({
        id: order.id,
        status: order.status,
        deliveryDate: order.orderDate,
      }));

      const salesPerson = project.salesPerson
        ? {
            name: project.salesPerson.name,
            email: project.salesPerson.email,
            profileUrl: project.salesPerson.profileUrl,
          }
        : null;

      res.json({
        project: {
          name: project.name,
          startDate: project.startDate,
          endDate: project.endDate,
          address: project.siteAddress,
          salesPerson: salesPerson,
        },
        wall: {
          fileRemained: pdfs.ready.length,
          lastRequests: lastRequestsChanged,
        },
        order: orders,
      });
    } catch (err) {
      res.status(403).json({ error: (err as Error).message });
    }
  }
}
