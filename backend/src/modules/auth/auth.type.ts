interface SignUpPayload {
  email: string;
  password: string;
  name: string;
  companyName?: string;
  role: string;
}

interface SignInPayload {
  email: string;
  password: string;
}

interface AuthResponse {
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
}