import { NoteMessage, Order, OrderStatusType, PdfDocument } from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma';
import {
  paginate,
  PaginationParams,
  PaginationResult,
} from '../../core/pagination/pagination';
import { supabase } from '../../config/supabase';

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

  async getAllByStatus(
    status: OrderStatusType
  ) {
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

        if (!project) return updatedOrder;

        const projectPdfs = await prisma.pdfDocument.findMany({
          where: { projectId: project!.id },
          distinct: ['pdfNumber'],
        });

        const orderPdfs = await prisma.pdfDocument.findMany({
          where: { orderId: updatedOrder.id },
          distinct: ['pdfNumber'],
        });

        const totalAmount =
          project!.totalCost * (orderPdfs.length / projectPdfs.length);

        await prisma.invoice.create({
          data: {
            orderId,
            totalAmount,
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 dias
          },
        });
      }
    }

    return updatedOrder;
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

  async createEditRequest(
    pdfNumber: string,
    pdfId: string,
    description: string,
  ) {
    const newEditRequest = await prisma.editRequest.create({
      data: {
        pdfNumber,
        previousPdfDocumentId: pdfId,
        description,
      },
    });

    return newEditRequest;
  }

  async deleteEditRequest(editRequestId: string) {
    await prisma.editRequest.delete({
      where: { id: editRequestId },
      include: { files: true }
    });
  }

  async addFilesToEditRequest(
    editRequestId: string,
    file: Express.Multer.File,
  ) {
    const { data, error } = await supabase.storage
      .from("edit-request-files")
      .upload(file.originalname, file.buffer, {
        contentType: file.mimetype,
        cacheControl: '3600',
        upsert: false,
      });
    if (error) {
      throw new Error(`Failed to upload file: ${error.message}`);
    }
    
    await prisma.editRequestFiles.create({
      data: {
        editRequestId,
        fileName: file.originalname,
        fileId: data.id,
      },
    });
  }

  async getEditRequestFile(
    id: string
  ) {
    const editRequestFile = await prisma.editRequestFiles.findUnique({
      where: { id },
    });

    if (!editRequestFile) {
      throw new Error('Edit request file not found');
    }
    
    const fileName = editRequestFile.fileName;
    const { data } = await supabase.storage
        .from('edit-request-files')
        .createSignedUrl(fileName, 3600);

    if (!data || !data.signedUrl) {
      throw new Error('Failed to generate signed URL');
    }

    return { ...editRequestFile, url: data.signedUrl }
  }
}
