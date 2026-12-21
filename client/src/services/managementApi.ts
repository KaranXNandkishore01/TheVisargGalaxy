import { STUDIO_CONFIG } from '@/lib/env';

const TOKEN_STORAGE_KEY = 'visarg_mngt_token';
export const AUTH_CHANGE_EVENT = 'visarg-auth-change';

export function getAdminToken(): string | null {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setAdminToken(token: string): void {
  sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearAdminToken(): void {
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

async function adminFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAdminToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${STUDIO_CONFIG.apiBaseUrl}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'Unable to reach the API server. Please verify the backend service is live and CORS is configured.'
    );
  }

  let body: { success?: boolean; message?: string; data?: T } = {};
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    body = (await res.json()) as { success?: boolean; message?: string; data?: T };
  }

  if (!res.ok) {
    if (res.status === 401) {
      clearAdminToken();
    }
    throw new Error(
      body.message || `Server returned HTTP ${res.status}. Please check the backend deployment.`
    );
  }

  return body.data as T;
}

export interface OrderRecord {
  _id: string;
  fullName: string;
  email: string;
  company: string;
  serviceRequired: string;
  budget: string;
  timeline: string;
  description: string;
  status: 'new' | 'reviewed' | 'in_progress' | 'completed' | 'archived';
  adminNotes: string;
  createdAt: string;
}

export interface ServiceOfferRecord {
  _id?: string;
  number: string;
  slug: string;
  title: string;
  description: string;
  offerBadge: string;
  pricingNote: string;
  capabilities: string[];
  visualType: 'brand' | 'ux' | 'engineering' | 'ai';
  isActive: boolean;
}

export interface ProjectRecord {
  _id?: string;
  slug: string;
  title: string;
  category: 'Brand Identity' | 'Digital Experiences' | 'Web Applications' | 'AI & Innovation';
  shortDescription: string;
  overview: string;
  challenge: string;
  approach: string;
  imageUrl: string;
  architecture: string[];
  deliverables: string[];
  aspect: 'wide' | 'tall' | 'square';
  isPublished: boolean;
}

export interface BlogPostRecord {
  _id?: string;
  slug: string;
  title: string;
  category: 'Design' | 'Technology' | 'AI' | 'Business' | 'Digital Innovation';
  readingTime: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  authorNote: string;
  isPublished: boolean;
}

export interface TeamMemberRecord {
  _id?: string;
  name: string;
  designation: string;
  thought: string;
  photoUrl: string;
  order: number;
  isPublished: boolean;
}

export async function loginManagement(userId: string, password: string) {
  const data = await adminFetch<{ token: string; userId: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ userId, password }),
  });
  setAdminToken(data.token);
  return data;
}

export async function verifySession() {
  return adminFetch<{ userId: string; role: string }>('/auth/me');
}

export interface ProjectOrderRecord {
  _id: string;
  orderId: string;
  clientName: string;
  phone: string;
  email: string;
  projectName: string;
  serviceRequired: string;
  paymentOption: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  status: 'placed' | 'reviewed' | 'in_progress' | 'completed' | 'on_hold';
  statusNote: string;
  createdAt: string;
}

export const projectOrdersApi = {
  list: () => adminFetch<ProjectOrderRecord[]>('/admin/project-orders'),
  update: (id: string, status: ProjectOrderRecord['status'], statusNote: string) =>
    adminFetch<ProjectOrderRecord>(`/admin/project-orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, statusNote }),
    }),
  remove: (id: string) =>
    adminFetch<{ message: string }>(`/admin/project-orders/${id}`, { method: 'DELETE' }),
};

export const ordersApi = {
  list: () => adminFetch<OrderRecord[]>('/admin/orders'),
  update: (id: string, status: OrderRecord['status'], adminNotes: string) =>
    adminFetch<OrderRecord>(`/admin/orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, adminNotes }),
    }),
  remove: (id: string) =>
    adminFetch<{ message: string }>(`/admin/orders/${id}`, { method: 'DELETE' }),
};

export const servicesApi = {
  list: () => adminFetch<ServiceOfferRecord[]>('/admin/services'),
  create: (payload: ServiceOfferRecord) =>
    adminFetch<ServiceOfferRecord>('/admin/services', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id: string, payload: ServiceOfferRecord) =>
    adminFetch<ServiceOfferRecord>(`/admin/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id: string) =>
    adminFetch<{ message: string }>(`/admin/services/${id}`, { method: 'DELETE' }),
};

export const projectsApi = {
  list: () => adminFetch<ProjectRecord[]>('/admin/projects'),
  create: (payload: ProjectRecord) =>
    adminFetch<ProjectRecord>('/admin/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id: string, payload: ProjectRecord) =>
    adminFetch<ProjectRecord>(`/admin/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id: string) =>
    adminFetch<{ message: string }>(`/admin/projects/${id}`, { method: 'DELETE' }),
};

export const blogsApi = {
  list: () => adminFetch<BlogPostRecord[]>('/admin/blogs'),
  create: (payload: BlogPostRecord) =>
    adminFetch<BlogPostRecord>('/admin/blogs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id: string, payload: BlogPostRecord) =>
    adminFetch<BlogPostRecord>(`/admin/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id: string) =>
    adminFetch<{ message: string }>(`/admin/blogs/${id}`, { method: 'DELETE' }),
};

export const teamApi = {
  list: () => adminFetch<TeamMemberRecord[]>('/admin/team'),
  create: (payload: TeamMemberRecord) =>
    adminFetch<TeamMemberRecord>('/admin/team', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  update: (id: string, payload: TeamMemberRecord) =>
    adminFetch<TeamMemberRecord>(`/admin/team/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  remove: (id: string) =>
    adminFetch<{ message: string }>(`/admin/team/${id}`, { method: 'DELETE' }),
};

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > 1.8 * 1024 * 1024) {
      reject(new Error('Image must be smaller than 1.8 MB.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.readAsDataURL(file);
  });
}
