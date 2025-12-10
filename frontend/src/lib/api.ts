import { toast } from 'sonner';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public response: Response
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function fetchApi<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const isFormData = options?.body instanceof FormData;

  const headers: HeadersInit = isFormData
    ? {
        ...options?.headers,
      }
    : {
        'Content-Type': 'application/json',
        ...options?.headers,
      };

  const res = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  if (!res.ok) {
    const data = await res.json();
    toast.error(data?.error || 'Something went wrong', {
      action: {
        label: 'Dismiss',
        onClick: () => {
          location.reload();
        },
      },
    });
    const errorLog = `API request failed: ${res.statusText} \n${data?.error}`;
    console.error(errorLog);
    throw new ApiError(errorLog, res.status, res);
  }

  return res.json();
}
