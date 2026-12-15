import { STUDIO_CONFIG } from '@/lib/env';
import type { InquiryApiResponse, InquiryFormValues } from '@/types';

export async function submitProjectInquiry(
  values: InquiryFormValues
): Promise<InquiryApiResponse> {
  const response = await fetch(`${STUDIO_CONFIG.apiBaseUrl}/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  });

  const data = (await response.json()) as InquiryApiResponse;

  if (!response.ok) {
    throw new Error(data.message || 'Unable to submit inquiry at this time.');
  }

  return data;
}
