export interface PaginationParams {
  page?: number;
  limit?: number | null;
}

export interface PaginationResult<T> {
  data: T[];
  pagination: {
    total: number;
    totalPages: number;
    page: number;
    limit?: number | null;
  };
}

/**
 * Paginate helper for Prisma queries
 */
export async function paginate<T>(
  modelQuery: (args: any) => Promise<T[]>,
  countQuery: () => Promise<number>,
  { page = 1, limit }: PaginationParams,
  queryArgs: any = {}
): Promise<PaginationResult<T>> {
  const skip = (page - 1) * (limit ?? 0);

  const args = {
    ...queryArgs,
    skip,
    ...(
      limit ?
      {take: limit,} :
      {}
    )
  };

  const [data, total] = await Promise.all([
    modelQuery(args),
    countQuery(),
  ]);

  return {
    data,
    pagination: {
      total,
      totalPages: Math.ceil(total / (limit ?? 1)),
      page,
      limit,
    },
  };
}
