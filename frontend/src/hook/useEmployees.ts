import { getAllEmployees, getEmployeeById } from "@/features/employees/services/employeeService";
import { EmployeeType } from "@/features/employees/types/employeeTypes";
import { useState } from "react";
import type { PaginationParams, ServerResponse } from "@/types/backend";
import { useQuery } from "@tanstack/react-query";

export function useEmployees(initialPage = 1, initialLimit = 10) {
  const [pagination, setPagination] = useState<PaginationParams>({
    page: initialPage,
    limit: initialLimit,
  });

  const {
    data: employees,
    isLoading,
    isError,
    refetch,
  } = useQuery<ServerResponse<EmployeeType>>({
    queryKey: ["employees", pagination.page, pagination.limit],
    queryFn: () => getAllEmployees(pagination),
    staleTime: 1000 * 60 * 1,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const updatePage = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const updateLimit = (limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  };

  return {
    employees,
    isLoading,
    isError,
    refetch,
    pagination: employees?.pagination,
    updatePage,
    updateLimit,
  };
}

export function useEmployee(id: string | null) {
  const {
    data: employee,
    isLoading,
  } = useQuery<EmployeeType>({
    queryKey: ["employee", id],
    queryFn: () => getEmployeeById(id as string) as Promise<EmployeeType>,
    enabled: !!id,
  });

  return { employee, isLoading };
}