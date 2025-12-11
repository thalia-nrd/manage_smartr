<<<<<<< HEAD
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  CreateEmployeePayload,
  UpdateEmployeePayload,
} from '@/features/employees/services/employeeService';
import { EmployeeType } from '@/features/employees/types/employeeTypes';

export function useEmployee(id: string | null) {
  const { data: employee, isLoading, isError, error } = useQuery<EmployeeType>({
    queryKey: ['employees', id],
    queryFn: () => getEmployeeById(id as string),
    enabled: !!id,
  });

  return { employee, isLoading, isError, error };
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateEmployeePayload) => createEmployee(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    },
  });
}

export function useUpdateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...data }: UpdateEmployeePayload & { id: string }) =>
      updateEmployee(id, data),
    onSuccess: (updatedEmployee) => {
      queryClient.setQueryData(['employees', updatedEmployee.id], updatedEmployee);
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    },
  });
}

export function useDeleteEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteEmployee(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    },
  });
}
=======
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
>>>>>>> main
