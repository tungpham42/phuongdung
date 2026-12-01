import { auth } from './firebaseAuth';

export async function api<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await auth.currentUser?.getIdToken();
  const res = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Yêu cầu thất bại (mã lỗi ${res.status})`);
  }
  return res.json();
}

export const crud = (resource: string) => ({
  list: () => api<any[]>(`/api/admin/${resource}`),
  create: (data: unknown) => api(`/api/admin/${resource}`, { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: unknown) =>
    api(`/api/admin/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id: string) => api(`/api/admin/${resource}/${id}`, { method: 'DELETE' }),
});
