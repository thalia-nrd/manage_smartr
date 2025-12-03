import { UserRoleType } from '@prisma/client';

export type SignInPayload = {
  email: string;
  password: string;
};

export type AuthResponse = {
  supabaseToken: string;
  refreshToken: string;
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
