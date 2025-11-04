import { redirect } from 'next/navigation';

export const logout = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/signout`,
    {
      method: 'POST',
      credentials: 'include',
    }
  );

  if (response.status === 401) {
    return redirect('/auth');
  }

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'An error occurred while logging out');
  }
  return response.json();
};
