import { UserRoleType, UserStatusType } from '@prisma/client';

export type CreateClientPayload = {
  email: string;
  password: string;
  name: string;
  address?: string;
  phoneNumber?: string;
  companyName?: string;
  role: UserRoleType;
};

export type CreateClientResponse = {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  address?: string;
  companyName?: string;
  role: UserRoleType;
  status: UserStatusType;
};
