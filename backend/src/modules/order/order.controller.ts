import { Request, Response } from 'express';
import { OrderService } from './order.service';
import { Order, OrderStatusType, UserRoleType } from '@prisma/client';
import { PaginationResult } from '../../core/pagination/pagination';

const orderService = new OrderService();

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
        pdfIds,
      );
      res.status(201).json(newOrder);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
