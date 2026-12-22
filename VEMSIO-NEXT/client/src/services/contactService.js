import { appConfig } from '../config/app.js';

export async function submitContactInquiry(payload) {
  const response = await fetch(`${appConfig.apiBaseUrl}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || 'We could not submit your enquiry.');
    error.fields = result.fields || [];
    error.status = response.status;
    throw error;
  }
  return result;
}
