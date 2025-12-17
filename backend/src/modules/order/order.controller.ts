import { Request, Response } from 'express';
import { OrderService } from './order.service';
import { Order, OrderStatusType, UserRoleType } from '@prisma/client';
import { PaginationResult } from '../../core/pagination/pagination';
import { PdfService } from '../pdf/pdf.service';
import { ProjectService } from '../project/project.service';
import { PdfFile } from '../pdf/pdf.type';

const orderService = new OrderService();
const pdfService = new PdfService();
const projectService = new ProjectService();

export class OrderController {
  async getAll(req: Request, res: Response) {
    try {
      const { id, role } = req.user!;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      var paginationOrder: PaginationResult<Order> | null = null;
      if (role === UserRoleType.admin) {
        paginationOrder = await orderService.pagination({ page, limit });
      } else {
        paginationOrder = await orderService.paginationByUser(id, {
          page,
          limit,
        });
      }

      res.status(201).json(paginationOrder);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAllDelivery(req: Request, res: Response) {
    try {
      const orders = await orderService.getAllByStatus(
        OrderStatusType.delivery
      );
      res.status(201).json(
        orders.map((order) => ({
          id: order.id,
          projectId: order.projectId,
          status: order.status,
          orderDate: order.orderDate,
          deliveryDate: order.deliveryDate,
          createdAt: order.createdAt,
          pdfs: order.pdfs,
          noteMessages: order.noteMessages,
          project: order.project,
          invoiceId: order.invoice?.id,
        }))
      );
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAllManufacturing(req: Request, res: Response) {
    try {
      const orders = await orderService.getAllByStatus(
        OrderStatusType.manufacturing
      );

      res.status(201).json(
        orders.map((order) => ({
          id: order.id,
          projectId: order.projectId,
          status: order.status,
          orderDate: order.orderDate,
          deliveryDate: order.deliveryDate,
          createdAt: order.createdAt,
          pdfs: order.pdfs,
          noteMessages: order.noteMessages,
        }))
      );
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async updateOrderStatus(req: Request, res: Response) {
    const { orderId } = req.params;
    const { status } = req.body;

    try {
      const updatedOrder = await orderService.updateOrderStatus(
        orderId,
        status
      );
      res.status(200).json(updatedOrder);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async create(req: Request, res: Response) {
    const { projectId } = req.params;
    const { deliveryDate, pdfIds } = req.body;

    try {
      const newOrder = await orderService.create(
        projectId,
        deliveryDate,
        pdfIds
      );
      res.status(201).json(newOrder);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async createEditRequest(req: Request, res: Response) {
    const files = req.files;
    const { pdfNumber, pdfId, description } = req.body;
    var editRequestId: string | null = null;

    try {
      const editRequestOrder = await orderService.createEditRequest(
        pdfNumber,
        pdfId,
        description
      );
      editRequestId = editRequestOrder.id;

      for (const file of files as Express.Multer.File[]) {
        await orderService.addFilesToEditRequest(editRequestId!, file);
      }
      res.status(201).json(editRequestOrder);
    } catch (err) {
      if (editRequestId) {
        await orderService.deleteEditRequest(editRequestId!);
      }
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getEditRequestFile(req: Request, res: Response) {
    const { editRequestId } = req.params;

    try {
      const data = await orderService.getEditRequestFile(
        editRequestId as string
      );

      res.status(200).send({ data });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async approveEditRequest(req: Request, res: Response) {
    const file = req.file;
    const { projectId, editRequestId } = req.params;

    try {
      if (!file) return res.status(400).json({ message: 'No file uploaded' });
      const pdfFile: PdfFile = {
        originalName: file.originalname,
        buffer: file.buffer,
        mimetype: file.mimetype,
      };

      const pdfResult = await pdfService.uploadPdf(pdfFile);
      await projectService.registerPdf(
        projectId,
        pdfResult.id,
        pdfResult.fileName
      );

      const editRequestOrder = await orderService.approveEditRequest(
        editRequestId,
        pdfResult.id
      );

      res.status(201).json(editRequestOrder);
    } catch (err) {
      await pdfService.deletePdfByStorage(
        (req.file as Express.Multer.File).originalname
      );
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async confirmEditRequest(req: Request, res: Response) {
    const { editRequestId } = req.params;

    try {
      const editRequest = await orderService.confirmEditRequest(editRequestId);
      res.status(200).json(editRequest);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async rejectEditRequest(req: Request, res: Response) {
    const { editRequestId } = req.params;
    const { reason } = req.body;

    try {
      const editRequest = await orderService.rejectEditRequest(
        editRequestId,
        reason
      );
      res.status(200).json(editRequest);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
