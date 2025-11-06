import { Order, OrderStatusType, PdfDocument } from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma';

export class OrderService {
  async getAll(): Promise<(Order & { pdfs: PdfDocument[] })[]> {
    const orders = await prisma.order.findMany({
      include: {
        pdfs: true,
      },
    });

    return orders;
  }

  async getAllByStatus(
    status: OrderStatusType
  ): Promise<(Order & { pdfs: PdfDocument[] })[]> {
    const orders = await prisma.order.findMany({
      where: { status },
      include: {
        pdfs: status === OrderStatusType.manufacturing,
        project: true,
      },
    });

    return orders;
  }

  async updateOrderStatus(
    orderId: string,
    currentStatus: OrderStatusType,
    status: OrderStatusType
  ): Promise<Order | null> {
    const updatedOrder = await prisma.order.update({
      where: { id: orderId, status: currentStatus },
      data: { status },
    });

    return updatedOrder;
  }

  async getById(orderId: string): Promise<Order | null> {
    return prisma.order.findUnique({
      where: { id: orderId },
    });
  }
}
