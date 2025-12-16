import { Request, Response } from 'express';
import { InvoiceService } from './invoice.service';
import { prisma } from '../../infrastructure/database/prisma';

const invoiceService = new InvoiceService();

export class InvoiceController {
  async get(req: Request, res: Response) {
    try {
      const { invoiceId } = req.params;

      const invoice = await invoiceService.getInvoice(invoiceId);

      res.status(200).json(invoice);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || null;

      const pagination = await invoiceService.pagination(req.user!.id, {
        page,
        limit,
      });

      res.status(201).json(pagination);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async generateInvoice(req: Request, res: Response) {
    try {
      const { orderId } = req.params;

      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { project: true },
      })

      await invoiceService.createInvoice(order!.project.id, orderId, order!.project.totalCost); 

      res.status(201).json({ message: "Invoice PDF Generated Successfully" });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
