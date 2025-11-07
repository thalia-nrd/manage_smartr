export interface UserType {
  id: string;
  companyName: string;
  email: string;
  name: string;
  phoneNumber: string;
  address: string;
  role: UserRoleType;
  status?: UserStatusType;
  avatar?: string;
}

export const USER_STATUS = {
  ACTIVE: 'active',
  ON_HOLD: 'onHold',
  INACTIVE: 'inactive',
} as const;

export type UserStatusType = (typeof USER_STATUS)[keyof typeof USER_STATUS];

export const USER_ROLE = {
  ADMIN: 'admin',
  CLIENT: 'client',
  DRIVER: 'driver',
  MANUFACTURER: 'manufacturer',
  SALES: 'sales',
} as const;

export type UserRoleType = (typeof USER_ROLE)[keyof typeof USER_ROLE];
