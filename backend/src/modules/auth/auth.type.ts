import { UserRoleType } from '@prisma/client';

export type SignUpPayload = {
  email: string;
  password: string;
  name: string;
  companyName?: string;
  role: UserRoleType;
};

export type SignInPayload = {
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  supabaseToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
    role: UserRoleType;
    companyName: string;
  };
};
