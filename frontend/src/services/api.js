const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function postJson(endpoint, payload) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Unable to submit request right now.');
  }
  return data;
}

export function createDemoBooking(payload) {
  return postJson('/demo-bookings', payload);
}

export function createCallbackRequest(payload) {
  return postJson('/callbacks', payload);
}

export function submitTeacherApplication(payload) {
  return postJson('/teachers/apply', payload);
}
