import { STUDIO_CONFIG } from '@/lib/env';

export type ProjectOrderStatus =
  | 'placed'
  | 'reviewed'
  | 'in_progress'
  | 'completed'
  | 'on_hold';

export interface CreateOrderPayload {
  clientName: string;
  phone: string;
  email: string;
  projectName: string;
  serviceRequired: string;
  paymentOption: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  website?: string;
}

export interface OrderCreatedResponse {
  orderId: string;
  projectName: string;
  status: ProjectOrderStatus;
  statusNote: string;
  createdAt: string;
}

export interface ProjectStatusResponse {
  orderId: string;
  projectName: string;
  clientName: string;
  serviceRequired: string;
  paymentOption: string;
  budget: string;
  timeline: string;
  status: ProjectOrderStatus;
  statusNote: string;
  createdAt: string;
  updatedAt: string;
}

export async function createProjectOrder(
  payload: CreateOrderPayload
): Promise<OrderCreatedResponse> {
  const res = await fetch(`${STUDIO_CONFIG.apiBaseUrl}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = (await res.json()) as {
    success?: boolean;
    message?: string;
    data?: OrderCreatedResponse;
  };
  if (!res.ok || !body.data) {
    throw new Error(body.message || 'Unable to place project order.');
  }
  return body.data;
}

export async function fetchProjectStatus(
  orderId: string
): Promise<ProjectStatusResponse> {
  const encoded = encodeURIComponent(orderId.trim());
  const res = await fetch(`${STUDIO_CONFIG.apiBaseUrl}/orders/status/${encoded}`);
  const body = (await res.json()) as {
    success?: boolean;
    message?: string;
    data?: ProjectStatusResponse;
  };
  if (!res.ok || !body.data) {
    throw new Error(body.message || 'Project Order ID not found.');
  }
  return body.data;
}
