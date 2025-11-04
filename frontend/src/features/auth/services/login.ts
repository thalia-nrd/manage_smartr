import { loginFormSchemaType } from '../components/LoginForm';

export const login = async (data: loginFormSchemaType) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/signin`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(data),
    }
  );

  if (res.status === 404) {
    throw new Error('Route not found');
  }

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'An error occurred while logging in');
  }

  return res.json();
};
