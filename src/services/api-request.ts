import type { ApiResponse } from '../types/api-types';

/**
 * Serialize an object of query parameters into a query string
 */
function serializeQueryParams(
  params: Record<string, string | number | boolean>
): string {
  const queryString = Object.keys(params)
    .map(
      (key) =>
        encodeURIComponent(key) + '=' + encodeURIComponent(String(params[key]))
    )
    .join('&');
  return queryString ? `${queryString}` : '';
}

export async function apiRequest<TRequest, TResponse>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
  url: string,
  body?: TRequest,
  queryParams?: Record<string, string | number | boolean> // Optional query parameters
): Promise<ApiResponse<TResponse>> {
  try {
    // Append query parameters if provided
    if (queryParams) {
      const queryString = serializeQueryParams(queryParams);
      const separator = url.includes('?') ? '&' : '?';
      url += `${separator}${queryString}`;
    }

    const fetchOptions: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    };

    const res = await fetch(url, fetchOptions);

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(
        `HTTP error! Status: ${res.status}, Message: ${errorText}`
      );
    }

    const data: ApiResponse<TResponse> = await res.json();
    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
}
