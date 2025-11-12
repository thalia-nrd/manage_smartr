export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface ServerResponse<T> {
  data: T[];
  pagination: {
    total: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}
