export type Species = 'DOG' | 'CAT' | 'CATTLE' | 'HORSE' | 'SHEEP' | 'GOAT' | 'OTHER';
export interface Animal { id: number; name: string; species: Species; breed?: string; dateOfBirth?: string; ownerName: string; ownerPhone?: string; createdAt: string; }
export type AnimalInput = Omit<Animal, 'id' | 'createdAt'>;
const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api';
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json', ...init?.headers }, ...init });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message ?? body.error ?? 'Request failed. Is the API running?');
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
export const animalApi = {
  list: (q = '') => request<Animal[]>(`/animals${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  create: (input: AnimalInput) => request<Animal>('/animals', { method: 'POST', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/animals/${id}`, { method: 'DELETE' })
};
export const dashboardApi = { summary: () => request<{totalAnimals:number; registeredOwners:number}>('/dashboard/summary') };