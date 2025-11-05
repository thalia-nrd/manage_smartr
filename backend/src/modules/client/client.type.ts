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

export type ClientResponse = {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  address?: string;
  companyName?: string;
  role: UserRoleType;
  status: UserStatusType;
  profileUrl?: string;
};
