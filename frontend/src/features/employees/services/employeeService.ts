import { fetchApi } from '@/lib/api';
import { EmployeeType, EmployeeRoleType } from '../types/employeeTypes';

const BASE_URL = '/api/employee';

export interface CreateEmployeePayload {
  name: string;
  email: string;
  password: string;
  role: EmployeeRoleType;
  phoneNumber?: string;
}

export interface UpdateEmployeePayload {
  name?: string;
  email?: string;
  password?: string;
  role?: EmployeeRoleType;
  phoneNumber?: string;
}

export async function getEmployeeById(id: string): Promise<EmployeeType> {
  return fetchApi<EmployeeType>(`${BASE_URL}/${id}`);
}

export async function createEmployee(
  data: CreateEmployeePayload
): Promise<EmployeeType> {
  return fetchApi<EmployeeType>(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateEmployee(
  id: string,
  data: UpdateEmployeePayload
): Promise<EmployeeType> {
  return fetchApi<EmployeeType>(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteEmployee(id: string): Promise<void> {
  return fetchApi<void>(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}
