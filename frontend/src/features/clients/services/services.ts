'use client';

import { useQuery } from '@tanstack/react-query';

async function fetchClients(id?: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const url = id ? `${baseUrl}/api/client/${id}` : `${baseUrl}/api/client`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch clients');
  return response.json();
}

export function useClients(id?: string) {
  return useQuery({
    queryKey: ['clients', id],
    queryFn: () => fetchClients(id),
    staleTime: 0,
  });
}
