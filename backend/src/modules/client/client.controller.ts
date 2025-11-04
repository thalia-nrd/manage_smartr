import { Request, Response } from 'express';
import { ClientService } from './client.service';
import { ProjectService } from '../project/project.service';
import { PdfService } from '../pdf/pdf.service';

const clientService = new ClientService();
const projectService = new ProjectService();
const pdfService = new PdfService();

export class ClientController {
  async create(req: Request, res: Response) {
    try {
      const { email, password, name, companyName, address, phoneNumber } =
        req.body;
      const user = await clientService.createClient({
        email,
        password,
        name,
        companyName,
        role: 'client',
        address,
        phoneNumber,
      });
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const users = await clientService.getAllClients();
      res.status(200).json(users);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const user = await clientService.getClientById(clientId);
      res.status(200).json(user);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const updated = await clientService.updateClient(clientId, req.body);
      res.status(200).json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const updated = await clientService.updateClient(clientId, {
        status: req.body.status,
      });
      res.status(200).json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      await clientService.deleteClient(clientId);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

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
