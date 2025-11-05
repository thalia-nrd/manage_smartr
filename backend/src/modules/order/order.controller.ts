import { Request, Response } from 'express';
import { OrderService } from './order.service';
import { OrderStatusType, UserRoleType } from '@prisma/client';

const orderService = new OrderService();

export class OrderController {
  async getAll(req: Request, res: Response) {
    try {
      const orders = await orderService.getAll();
      res.status(201).json(
        orders.map(({id, orderDate, deliveryDate, pdfs, status}) => ({
          id,
          orderDate,
          deliveryDate,
          pdfs,
          status,
        }))
      );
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
          date: order.orderDate,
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
          date: order.orderDate,
          pdf: order.pdfs,
        }))
      );
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async updateOrderStatus(req: Request, res: Response) {
    const { orderId } = req.params;
    const { status } = req.body;

    const currentStatus =
      req.user?.userRole === UserRoleType.driver
        ? OrderStatusType.delivery
        : OrderStatusType.manufacturing;

    try {
      const updatedOrder = await orderService.updateOrderStatus(
        orderId,
        currentStatus,
        status
      );
      res.status(200).json(updatedOrder);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
