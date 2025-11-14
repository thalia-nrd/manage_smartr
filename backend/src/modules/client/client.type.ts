import { UserRoleType, UserStatusType } from '@prisma/client';

export type ClientPayload = {
  email: string;
  password: string;
  name: string;
  status?: UserStatusType;
  address?: string;
  phoneNumber?: string;
  companyName?: string;
  role: UserRoleType;
  profileUrl?: string;
};
