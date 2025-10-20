export type SignUpPayload = {
  email: string;
  password: string;
  name: string;
  companyName?: string;
  role: string;
};

export type SignInPayload = {
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
    role: string;
    company?: {
      id: string;
      name: string;
    };
  };
};
