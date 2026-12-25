const API_BASE = import.meta.env.VITE_API_URL || '/api';
const AUTH_STORAGE_KEY = 'gurukul_auth';

function getStoredToken() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw)?.token ?? null;
  } catch {
    return null;
  }
}

function handleUnauthorized() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  if (window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
}

async function requestJson(endpoint, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && !options.skipAuthRedirect) {
    handleUnauthorized();
    throw new Error('Session expired. Please log in again.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Unable to submit request right now.');
  }
  return data;
}

export function createDemoBooking(payload) {
  return requestJson('/demo-bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
    skipAuthRedirect: true,
  });
}

export function createCallbackRequest(payload) {
  return requestJson('/callbacks', {
    method: 'POST',
    body: JSON.stringify(payload),
    skipAuthRedirect: true,
  });
}

export function submitTeacherApplication(payload) {
  return requestJson('/teachers/apply', {
    method: 'POST',
    body: JSON.stringify(payload),
    skipAuthRedirect: true,
  });
}

export function loginUser(credentials) {
  return requestJson('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
    skipAuthRedirect: true,
  });
}

export function getCurrentUser() {
  return requestJson('/auth/me', {
    method: 'GET',
  });
}

// ================= ADMIN: PARENT INQUIRIES PIPELINE =================
export function getParentInquiries(params = {}) {
  const query = new URLSearchParams();
  if (params.status && params.status !== 'ALL') query.set('status', params.status);
  if (params.search && params.search.trim()) query.set('search', params.search.trim());
  const qs = query.toString();
  return requestJson(`/admin/inquiries${qs ? `?${qs}` : ''}`, {
    method: 'GET',
  });
}

export function createParentInquiry(data) {
  return requestJson('/admin/inquiries', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateInquiryStatus(id, status) {
  return requestJson(`/admin/inquiries/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function updateInquiryNotes(id, notes) {
  return requestJson(`/admin/inquiries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ notes }),
  });
}
