import type { User } from "@backend/types";
import { UserRoleType } from "@backend/types";

export type EmployeeRole =
  | typeof UserRoleType.driver
  | typeof UserRoleType.manufacturer
  | typeof UserRoleType.sales;

export interface EmployeeType extends User {
  role: EmployeeRole;
}
