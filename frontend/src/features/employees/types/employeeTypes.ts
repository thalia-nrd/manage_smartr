import type { User as EmployeeBase, Project } from '@backend/types';
import { UserRoleType } from '@backend/types';

export interface EmployeeType extends EmployeeBase {
  projects?: Project[];
}

export const EMPLOYEE_ROLES = [
  UserRoleType.driver,
  UserRoleType.manufacturer,
  UserRoleType.sales,
] as const;

export type EmployeeRoleType = (typeof EMPLOYEE_ROLES)[number];
