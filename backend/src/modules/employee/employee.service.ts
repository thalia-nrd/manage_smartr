import { User, UserRoleType } from '@prisma/client';
import {
  paginate,
  PaginationParams,
  PaginationResult,
} from '../../core/pagination/pagination';
import { prisma } from '../../infrastructure/database/prisma';

export class EmployeeService {
  async pagination(
    pagination: PaginationParams
  ): Promise<PaginationResult<User>> {
    const where = { role: {
        in: [UserRoleType.driver, UserRoleType.manufacturer, UserRoleType.sales]
    } };
    return paginate(
      (args) =>
        prisma.user.findMany({
          ...args,
          where,
          include: {
            projects: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        }),
      () => prisma.user.count({ where }),
      pagination
    );
  }
}
