import { Invoice } from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma';
import {
  paginate,
  PaginationParams,
  PaginationResult,
} from '../../core/pagination/pagination';
import { supabase } from '../../config/supabase';
import puppeteer from 'puppeteer';

export class InvoiceService {
  async pagination(
    userId: string,
    pagination: PaginationParams
  ): Promise<PaginationResult<Invoice>> {
    return paginate(
      (args) =>
        prisma.invoice.findMany({
          ...args,
          where: { order: { project: { userId: userId } } },
          include: { order: {
            include: {
              // Exclude Invoice PDFs from the list (legacy data cleanup)
              pdfs: {
                where: {
                  NOT: {
                    name: { startsWith: 'Invoice #' }
                  }
                }
              }
            }
          } },
        }),
      () => prisma.invoice.count(),
      pagination
    );
  }

  async getInvoice(invoiceId: string) {
    const invoice = await prisma.invoice.findFirst({
      where: {
        id: invoiceId,
      },
      include: { order: true },
    });

    const { data, error } = await supabase.storage
      .from('invoices')
      .createSignedUrl(`${invoice!.invoiceNumber}.pdf`, 3600);

    if (error || !data?.signedUrl) {
      throw new Error(
        `Failed to create signed URL: ${error?.message || 'Unknown error'}`
      );
    }

    return { ...invoice, url: data.signedUrl };
  } 

  async createInvoice(
    projectId: string,
    orderId: string,
    totalCost: number
  ): Promise<void> {
    try {
      const projectPdfs = await prisma.pdfDocument.findMany({
        where: { projectId: projectId },
        distinct: ['pdfNumber'],
      });

      const orderPdfs = await prisma.pdfDocument.findMany({
        where: { orderId: orderId },
        distinct: ['pdfNumber'],
      });

      if (projectPdfs.length === 0) {
        throw new Error('No PDFs found for project');
      }

      const totalAmount = totalCost * (orderPdfs.length / projectPdfs.length);

      const { id } = await prisma.invoice.create({
        data: {
          orderId,
          totalAmount,
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 dias
        },
      });

      await this.generateInvoicePDF(id);
    } catch (error) {
      throw error;
    }
  }

  async generateInvoicePDF(invoiceId: string) {
    // 1. Search invoice and get all data
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        order: {
          include: {
            project: {
              include: {
                user: true,
                salesPerson: true,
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
        },
      },
    });

    if (!invoice) throw new Error('Invoice not found');

    const project = invoice.order.project;
    const client = project.user;
    const salesPerson = project.salesPerson;

    const invoiceNumber = invoice.invoiceNumber;

    // 2. Gerar HTML do PDF
    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
            h1 { text-align: center; }
            .header { display: flex; justify-content: space-between; align-items: center; }
            .logo { height: 80px; }
            .section { margin-top: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
            th { background-color: #f5f5f5; }
            .total { text-align: right; font-weight: bold; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <img class="logo" src="https://yourdomain.com/logo.png" alt="Logo" />
            <div>
              <h1>Invoice</h1>
              <p>Invoice #: ${invoiceNumber}</p>
              <p>Issue Date: ${new Date().toLocaleDateString()}</p>
              <p>Due Date: ${invoice?.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : '-'}</p>
            </div>
          </div>

          <div class="section">
            <h3>Client Info</h3>
            <p><strong>Name:</strong> ${client?.name}</p>
            <p><strong>Company:</strong> ${client?.companyName || '-'}</p>
            <p><strong>Email:</strong> ${client?.email}</p>
            <p><strong>Address:</strong> ${client?.address || '-'}</p>
          </div>

          <div class="section">
            <h3>Project Info</h3>
            <p><strong>Name:</strong> ${project.name}</p>
            <p><strong>Site Address:</strong> ${project.siteAddress}</p>
            <p><strong>Salesperson:</strong> ${salesPerson?.name || '-'}</p>
            <p><strong>Total Cost:</strong> $${project.totalCost.toFixed(2)}</p>
          </div>

          <div class="section">
            <h3>Order Info</h3>
            <p><strong>Status:</strong> ${invoice.order.status}</p>
            <p><strong>Order Date:</strong> ${new Date(invoice.order.orderDate).toLocaleDateString()}</p>
            <p><strong>Delivery Date:</strong> ${new Date(invoice.order.deliveryDate).toLocaleDateString()}</p>
          </div>

          <div class="section">
            <h3>Items</h3>
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${invoice.order.pdfs
                  .map(
                    (item) => `
                  <tr>
                    <td>${item.name}</td>
                    <td>1</td>
                    <td>$0.00</td>
                    <td>$0.00</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <p class="total">Total Amount: $${invoice?.totalAmount.toFixed(2) || project.totalCost.toFixed(2)}</p>
        </body>
      </html>
    `;

    // 3. Generate PDF with Puppeteer
    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
    await browser.close();

    // 4. Upload to Supabase Storage
    const fileName = `${invoice.invoiceNumber}.pdf`;
    const { data: invoiceData, error } = await supabase.storage
      .from('invoices')
      .upload(fileName, pdfBuffer, {
        contentType: 'application/pdf',
        upsert: true,
      });

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from('invoices')
      .getPublicUrl(fileName);

    return {
      url: urlData.publicUrl,
    };
  }
}
