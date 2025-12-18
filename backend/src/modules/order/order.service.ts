import {
  EditRequestStatusType,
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
import { supabase } from '../../config/supabase';
import { InvoiceService } from '../invoice/invoice.service';
import { NodemailerAdapter } from '../../infrastructure/mail/nodeMailerAdapter';
import { templateService } from '../../infrastructure/mail/templateService';

export class OrderService {
  private emailService: NodemailerAdapter;
  private invoiceService: InvoiceService;

  constructor() {
    this.emailService = new NodemailerAdapter();
    this.invoiceService = new InvoiceService();
  }

  async pagination(
    pagination: PaginationParams
  ): Promise<PaginationResult<Order>> {
    return paginate(
      (args) =>
        prisma.order.findMany({
          ...args,
          include: {
            // Exclude Invoice PDFs from the list (legacy data cleanup)
            pdfs: {
              where: {
                NOT: {
                  name: { startsWith: 'Invoice #' }
                }
              }
            },
            invoice: true
          },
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
          include: {
            // Exclude Invoice PDFs from the list (legacy data cleanup)
            pdfs: {
              where: {
                NOT: {
                  name: { startsWith: 'Invoice #' }
                }
              }
            },
            invoice: true
          },
        }),
      () => prisma.order.count({ where }),
      pagination
    );
  }

  async getAllByStatus(status: OrderStatusType) {
    const includePdfs = status === OrderStatusType.manufacturing ||
      status === OrderStatusType.delivery;
    const orders = await prisma.order.findMany({
      where: { status },
      include: {
        // Exclude Invoice PDFs from the list (legacy data cleanup)
        pdfs: includePdfs ? {
          where: {
            NOT: {
              name: { startsWith: 'Invoice #' }
            }
          }
        } : false,
        project: {
          include: {
            user: true,
          },
        },
        noteMessages: true,
        invoice: true,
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
      include: {
        project: {
          include: {
            user: true,
          },
        },
        // Exclude Invoice PDFs from the list (legacy data cleanup)
        pdfs: {
          where: {
            NOT: {
              name: { startsWith: 'Invoice #' }
            }
          }
        },
      },
    });

    if (status === OrderStatusType.ordered) {
      const alreadyHasInvoice = await prisma.invoice.findUnique({
        where: { orderId },
      });

      if (!alreadyHasInvoice) {
        const project = updatedOrder.project;

        if (!project) {
          return await prisma.order.findUnique({
            where: { id: orderId },
            include: { invoice: true },
          });
        }

        // Create invoice using InvoiceService
        const newInvoice = await this.invoiceService.createInvoice(
          project.id,
          updatedOrder.id,
          project.totalCost
        );

        // Send invoice generated email to client
        if (newInvoice) {
          try {
            const invoiceHtml = templateService.render('invoice-generated', {
              clientName: updatedOrder.project.user.name,
              invoiceNumber: newInvoice.invoiceNumber,
              orderId: updatedOrder.id,
              projectName: updatedOrder.project.name,
              totalAmount: newInvoice.totalAmount.toFixed(2),
              issueDate: new Date(newInvoice.issueDate).toLocaleDateString(),
              dueDate: new Date(newInvoice.dueDate).toLocaleDateString(),
            });

            await this.emailService.sendMail({
              to: updatedOrder.project.user.email,
              subject: `Invoice Generated #${newInvoice.invoiceNumber} - ManageSmartr`,
              html: invoiceHtml,
            });
          } catch (error) {
            console.error('Failed to send invoice generated email:', error);
          }
        }
      }

      // Send order confirmed email to client
      try {
        const html = templateService.render('order-confirmed', {
          clientName: updatedOrder.project.user.name,
          orderId: updatedOrder.id,
          projectName: updatedOrder.project.name,
          pdfCount: String(updatedOrder.pdfs.length),
          deliveryDate: new Date(
            updatedOrder.deliveryDate
          ).toLocaleDateString(),
        });

        await this.emailService.sendMail({
          to: updatedOrder.project.user.email,
          subject: 'Order Confirmed - ManageSmartr',
          html,
        });
      } catch (error) {
        console.error('Failed to send order confirmed email:', error);
      }
    }

    // Send delivery status change notifications
    const deliveryStatuses = [
      OrderStatusType.manufacturing,
      OrderStatusType.manufactured,
      OrderStatusType.delivery,
      OrderStatusType.delivered,
      OrderStatusType.rejected,
    ];

    if (deliveryStatuses.includes(status)) {
      const statusConfig: Record<
        string,
        { label: string; class: string; message: string }
      > = {
        manufacturing: {
          label: 'Manufacturing',
          class: 'manufacturing',
          message:
            'Your order is now being manufactured. We will notify you when production is complete.',
        },
        manufactured: {
          label: 'Manufactured',
          class: 'manufactured',
          message:
            'Your order has been manufactured and is ready for delivery.',
        },
        delivery: {
          label: 'Out for Delivery',
          class: 'delivering',
          message:
            'Your order is on its way! It will arrive on the scheduled delivery date.',
        },
        delivered: {
          label: 'Delivered',
          class: 'delivered',
          message:
            'Your order has been delivered. Thank you for your business!',
        },
        rejected: {
          label: 'Rejected',
          class: 'rejected',
          message:
            'Unfortunately, your order has been rejected. Please contact our team for more details.',
        },
      };

      const config = statusConfig[status];

      // Send to client
      try {
        const clientHtml = templateService.render('delivery-status', {
          clientName: updatedOrder.project.user.name,
          orderId: updatedOrder.id,
          projectName: updatedOrder.project.name,
          previousStatus: '-',
          newStatus: config.label,
          statusClass: config.class,
          deliveryDate: new Date(
            updatedOrder.deliveryDate
          ).toLocaleDateString(),
          statusMessage: config.message,
        });

        await this.emailService.sendMail({
          to: updatedOrder.project.user.email,
          subject: `Order Status Update: ${config.label} - ManageSmartr`,
          html: clientHtml,
        });
      } catch (error) {
        console.error('Failed to send delivery status email to client:', error);
      }

      // Send to admin
      try {
        const adminHtml = templateService.render('delivery-status-admin', {
          clientName: updatedOrder.project.user.name,
          clientEmail: updatedOrder.project.user.email,
          orderId: updatedOrder.id,
          projectName: updatedOrder.project.name,
          previousStatus: '-',
          newStatus: config.label,
          statusClass: config.class,
          deliveryDate: new Date(
            updatedOrder.deliveryDate
          ).toLocaleDateString(),
        });

        await this.emailService.sendMail({
          to: process.env.ADMIN_EMAIL || process.env.SMTP_FROM!,
          subject: `Order Status Update: ${config.label} - ManageSmartr`,
          html: adminHtml,
        });
      } catch (error) {
        console.error('Failed to send delivery status email to admin:', error);
      }
    }

    // Return order with invoice relation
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

  async create(
    projectId: string,
    deliveryDate: Date,
    pdfs: string[]
  ): Promise<Order> {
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
    description: string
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
      include: { files: true },
    });
  }

  async addFilesToEditRequest(
    editRequestId: string,
    file: Express.Multer.File
  ) {
    const fileName = `${Date.now()}-${file.originalname}`;
    const { data, error } = await supabase.storage
      .from('edit-request-files')
      .upload(fileName, file.buffer, {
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
        fileName: fileName,
        fileId: data.id,
      },
    });
  }

  async getEditRequestFile(id: string) {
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

    return { ...editRequestFile, url: data.signedUrl };
  }

  async approveEditRequest(
    editRequestId: string,
    pdfId: string,
  ) {
    return await prisma.editRequest.update({
      data: {
        status: EditRequestStatusType.approved,
        nextPdfDocumentId: pdfId,
      },
      where: { id: editRequestId },
    });
  }

  async confirmEditRequest(editRequestId: string) {
    return await prisma.editRequest.update({
      data: {
        status: EditRequestStatusType.approved,
      },
      where: { id: editRequestId },
    });
  }

  async rejectEditRequest(editRequestId: string, reason?: string) {
    // We can save the reason in description or a new field.
    // Spec says "Admin rejects the order request", "All PDFs goes back to READY state".
    // For EditRequest, we just set status to denied.
    return await prisma.editRequest.update({
      data: {
        status: EditRequestStatusType.denied,
        // If we had a rejectReason field, we would save it here.
        // For now just updating status.
      },
      where: { id: editRequestId },
    });
  }
}
