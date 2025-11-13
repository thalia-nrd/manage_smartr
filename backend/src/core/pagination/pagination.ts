export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginationResult<T> {
  data: T[];
  pagination: {
    total: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}

/**
 * Paginate helper for Prisma queries
 */
export async function paginate<T>(
  modelQuery: (args: any) => Promise<T[]>,
  countQuery: () => Promise<number>,
  { page = 1, limit = 10 }: PaginationParams,
  queryArgs: any = {}
): Promise<PaginationResult<T>> {
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    modelQuery({
      ...queryArgs,
      skip,
      take: limit,
    }),
    countQuery(),
  ]);

  return {
    data,
    pagination: {
      total,
      totalPages: Math.ceil(total / limit),
      page,
      limit,
    },
  };
}
