'use client';

import { useQuery } from '@tanstack/react-query';

async function fetchProjects(id?: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const url = id ? `${baseUrl}/api/project/${id}` : `${baseUrl}/api/project`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch projects');
  return response.json();
}

export function useProjects(id?: string) {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => fetchProjects(id),
    staleTime: 0,
  });
}
