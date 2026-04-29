/**
 * Central API base URL — swap for your backend when ready.
 */
export const API_BASE =
  import.meta.env.VITE_API_BASE_URL ?? 'https://api.example.com'

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...init?.headers,
    },
  })
  if (!res.ok) {
    throw new Error(`API ${path} failed: ${res.status}`)
  }
  return res.json() as Promise<T>
}
