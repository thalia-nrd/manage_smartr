import { Invoice } from '@prisma/client';
import { prisma } from '../../infrastructure/database/prisma';
import {
  paginate,
  PaginationParams,
  PaginationResult,
} from '../../core/pagination/pagination';

export class InvoiceService {
  async pagination(
    projectId: string,
    pagination: PaginationParams
  ): Promise<PaginationResult<Invoice>> {
    return paginate(
      (args) =>
        prisma.invoice.findMany({
          ...args,
          where: { order: { projectId: projectId } },
          include: { order: true },
        }),
      () => prisma.order.count(),
      pagination
    );
  }
}
