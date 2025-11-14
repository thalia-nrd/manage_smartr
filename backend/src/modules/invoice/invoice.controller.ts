import { Request, Response } from 'express';
import { InvoiceService } from './invoice.service';

const invoiceService = new InvoiceService();

export class InvoiceController {
  async getAll(req: Request, res: Response) {
    try {
      const { projectId } = req.body;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const pagination = await invoiceService.pagination(projectId, {
        page,
        limit,
      });

      res.status(201).json(pagination);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
