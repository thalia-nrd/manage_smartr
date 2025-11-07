export const fetchPdfChart = async (id: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/project/${id}/progress`,
    {
      method: 'GET',
      credentials: 'include',
    }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch pdf chart');
  }

  return res.json();
};
