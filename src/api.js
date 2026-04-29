const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('mindfulu_token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }

  return data;
}

const api = {
  // Auth
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  signup: (name, email, password, role) =>
    request('/auth/signup', { method: 'POST', body: JSON.stringify({ name, email, password, role }) }),
  googleLogin: (role) =>
    request('/auth/google', { method: 'POST', body: JSON.stringify({ role }) }),
  getMe: () => request('/auth/me'),

  // Resources
  getResources: () => request('/resources'),
  getResource: (id) => request(`/resources/${id}`),
  createResource: (data) => request('/resources', { method: 'POST', body: JSON.stringify(data) }),
  deleteResource: (id) => request(`/resources/${id}`, { method: 'DELETE' }),

  // Sessions
  getSessions: () => request('/sessions'),
  createSession: (data) => request('/sessions', { method: 'POST', body: JSON.stringify(data) }),
  bookSession: (id) => request(`/sessions/${id}/book`, { method: 'PUT' }),
  cancelSession: (id) => request(`/sessions/${id}/cancel`, { method: 'PUT' }),
  deleteSession: (id) => request(`/sessions/${id}`, { method: 'DELETE' }),

  // Groups
  getGroups: () => request('/groups'),
  createGroup: (data) => request('/groups', { method: 'POST', body: JSON.stringify(data) }),
  joinGroup: (id) => request(`/groups/${id}/join`, { method: 'PUT' }),
  getGroupPosts: (id) => request(`/groups/${id}/posts`),
  addGroupPost: (id, text) => request(`/groups/${id}/posts`, { method: 'POST', body: JSON.stringify({ text }) }),
  deleteGroup: (id) => request(`/groups/${id}`, { method: 'DELETE' }),

  // Admin
  getAdminStats: () => request('/admin/stats'),
  getAdminActivity: () => request('/admin/activity'),
  getAdminUpcoming: () => request('/admin/upcoming'),

  // Consultations
  getConsultations: () => request('/consultations'),
  getConsultation: (sessionId) => request(`/consultations/${sessionId}`),
  startConsultation: (sessionId) => request(`/consultations/${sessionId}/start`, { method: 'POST' }),
  sendMessage: (sessionId, text) => request(`/consultations/${sessionId}/message`, { method: 'POST', body: JSON.stringify({ text }) }),
  startCall: (sessionId, type) => request(`/consultations/${sessionId}/call`, { method: 'POST', body: JSON.stringify({ type }) }),
  getPrescription: (sessionId) => request(`/consultations/${sessionId}/prescribe`, { method: 'POST' }),

  // Messages
  getDailyMessage: () => request('/messages/daily'),
  getAllMessages: () => request('/messages'),
};

export default api;
