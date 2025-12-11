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
