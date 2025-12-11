<<<<<<< HEAD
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
=======
import type { User } from "@backend/types";
import { UserRoleType } from "@backend/types";

export type EmployeeRole =
  | typeof UserRoleType.driver
  | typeof UserRoleType.manufacturer
  | typeof UserRoleType.sales;

export interface EmployeeType extends User {
  role: EmployeeRole;
}
>>>>>>> main
