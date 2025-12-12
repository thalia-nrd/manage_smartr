import {
  NoteMessage,
  Order,
  OrderStatusType,
  PdfDocument,
} from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma';
import {
  paginate,
  PaginationParams,
  PaginationResult,
} from '../../core/pagination/pagination';
import { InvoiceService } from '../invoice/invoice.service';

export class OrderService {
  async pagination(
    pagination: PaginationParams
  ): Promise<PaginationResult<Order>> {
    return paginate(
      (args) =>
        prisma.order.findMany({
          ...args,
          include: { pdfs: true, invoice: true },
        }),
      () => prisma.order.count(),
      pagination
    );
  }

  async paginationByUser(
    userId: string,
    pagination: PaginationParams
  ): Promise<PaginationResult<Order>> {
    const where = { project: { userId } };
    return paginate(
      (args) =>
        prisma.order.findMany({
          ...args,
          where,
          include: { pdfs: true, invoice: true },
        }),
      () => prisma.order.count({ where }),
      pagination
    );
  }

  async getAllByStatus(status: OrderStatusType) {
    const orders = await prisma.order.findMany({
      where: { status },
      include: {
        pdfs: status === OrderStatusType.manufacturing,
        project: true,
        noteMessages: true,
      },
    });

    return orders;
  }

  async updateOrderStatus(
    orderId: string,
    status: OrderStatusType
  ): Promise<Order | null> {
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status },
    });

    if (status === OrderStatusType.ordered) {
      const alreadyHasInvoice = await prisma.invoice.findUnique({
        where: { orderId },
      });

      if (!alreadyHasInvoice) {
        const project = await prisma.project.findUnique({
          where: { id: updatedOrder.projectId },
        });

        if (!project) {
          // Return order with invoice relation
          return await prisma.order.findUnique({
            where: { id: orderId },
            include: { invoice: true },
          });
        }

        await new InvoiceService().createInvoice(
          project.id,
          updatedOrder.id,
          project.totalCost
        );
      }
    }

    // Return order with invoice relation to include newly created invoice
    return await prisma.order.findUnique({
      where: { id: orderId },
      include: { invoice: true },
    });
  }

  async getById(orderId: string): Promise<Order | null> {
    return prisma.order.findUnique({
      where: { id: orderId },
    });
  }

  async create(projectId: string, deliveryDate: Date, pdfs: string[]): Promise<Order> {
    const newOrder = await prisma.order.create({
      data: {
        projectId,
        status: OrderStatusType.pending,
        deliveryDate,
        pdfs: {
          connect: pdfs.map((pdfId) => ({ id: pdfId })),
        },
      },
    });

    return newOrder;
  }
}
