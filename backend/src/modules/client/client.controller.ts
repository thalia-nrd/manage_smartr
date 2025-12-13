import { Request, Response } from 'express';
import { ClientService } from './client.service';
import { ProjectService } from '../project/project.service';
import { PdfService } from '../pdf/pdf.service';
import { User, UserStatusType } from '@prisma/client';
import { NodemailerAdapter } from '../../infrastructure/mail/nodeMailerAdapter';
import { templateService } from '../../infrastructure/mail/templateService';

const clientService = new ClientService();
const emailService = new NodemailerAdapter();
const projectService = new ProjectService();
const pdfService = new PdfService();

export class ClientController {
  async create(req: Request, res: Response) {
    var user: User | undefined;
    var fileName: string | undefined;
    try {
      const file = req.file;
      const { email, password, name, companyName, address, phoneNumber } =
        req.body;
      user = await clientService.createClient({
        email,
        password,
        name,
        companyName,
        role: 'client',
        address,
        phoneNumber,
      });
      var url;
      const fileExt = file?.originalname.split('.').pop();
      fileName = `${Date.now()}.${fileExt}`;
      if (file) {
        const profileImage = await clientService.uploadProfileImage(
          fileName,
          file,
          user.id
        );
        url = profileImage.url;
      }

      res.status(201).json({
        ...user,
        profileUrl: file ? url : undefined,
      });
    } catch (err) {
      if (user) {
        await clientService.deleteClient(user.id);
      }
      if (fileName) {
        await clientService.deleteProfileImage(fileName);
      }
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || null;
      const users = await clientService.pagination({ limit, page });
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
    var fileName: string | undefined;
    try {
      const file = req.file;
      const clientId = req.params.clientId;
      const fileExt = file?.originalname.split('.').pop();
      fileName = `${Date.now()}.${fileExt}`;

      // get the client info before change
      const previousClient = await clientService.getClientById(clientId);

      var profileUrl: string | undefined;
      if (file) {
        //generate the new file
        const profileImage = await clientService.uploadProfileImage(
          fileName,
          file,
          clientId
        );
        profileUrl = profileImage.url;
      }

      const user = await clientService.updateClient(clientId, {
        ...req.body,
        profileUrl,
      });

      //delete the previous file
      if (previousClient?.profileUrl) {
        const fileName = new URL(previousClient.profileUrl).pathname
          .split('/')
          .pop();
        await clientService.deleteProfileImage(fileName!);
      }

      res.status(200).json(user);
    } catch (err) {
      if (fileName) {
        await clientService.deleteProfileImage(fileName);
      }
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const newStatus = req.body.status as UserStatusType;

      const updated = await clientService.updateClient(clientId, {
        status: newStatus,
      });

      // Send account status change notification
      if (newStatus === UserStatusType.active || newStatus === UserStatusType.onHold) {
        try {
          const templateName = newStatus === UserStatusType.active
            ? 'account-status-active'
            : 'account-status-onhold';

          const html = templateService.render(templateName, {
            clientName: updated.name,
            companyName: updated.companyName || 'N/A',
          });

          const statusLabel = newStatus === UserStatusType.active ? 'Active' : 'On Hold';

          await emailService.sendMail({
            to: updated.email,
            subject: `Account Status Updated: ${statusLabel} - ManageSmartr`,
            html,
          });
        } catch (error) {
          console.error('Failed to send account status change email:', error);
        }
      }

      res.status(200).json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const client = await clientService.getClientById(clientId);
      if (client?.profileUrl) {
        const fileName = new URL(client.profileUrl).pathname.split('/').pop();
        await clientService.deleteProfileImage(fileName!);
      }
      await clientService.deleteClient(clientId);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  private async getDashboardData(projectId: string) {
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

    return {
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
    };
  }

  async dashboard(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const data = await this.getDashboardData(projectId);
      res.json(data);
    } catch (err) {
      res.status(403).json({ error: (err as Error).message });
    }
  }
}
