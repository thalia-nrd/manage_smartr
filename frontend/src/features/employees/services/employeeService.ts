import { fetchApi } from "@/lib/api";
import { ServerResponse, PaginationParams } from "@/types/backend";
import { EmployeeType } from "../types/employeeTypes";


const BASE_URL = "/api/employee";

export async function getAllEmployees(
  params?: PaginationParams
): Promise<ServerResponse<EmployeeType>> {
  const queryParams = new URLSearchParams();

  if (params?.page) queryParams.append("page", params.page.toString());
  if (params?.limit) queryParams.append("limit", params.limit.toString());

  const url = `${BASE_URL}${
    queryParams.toString() ? `?${queryParams.toString()}` : ""
  }`;

  return fetchApi<ServerResponse<EmployeeType>>(url);
}

export async function getEmployeeById(
  id: string
): Promise<EmployeeType> {
  return fetchApi<EmployeeType>(`${BASE_URL}/${id}`);
}
