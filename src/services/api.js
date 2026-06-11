const API_URL = import.meta.env.VITE_API_URL || '/api';

let authToken = localStorage.getItem('auth_token') || '';

export function setAuthToken(token) {
  authToken = token || '';

  if (authToken) {
    localStorage.setItem('auth_token', authToken);
  } else {
    localStorage.removeItem('auth_token');
  }
}

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (authToken) {
    headers.set('Authorization', `Bearer ${authToken}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || 'Nao foi possivel concluir a operacao.');
  }

  return data;
}

function endpoint(path) {
  return path.startsWith('/') ? path : `/${path}`;
}

export const api = {
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  listUsers: () => apiRequest('/users'),
  getUser: (id) => apiRequest(`/users/${id}`),
  createUser: (payload) => apiRequest('/users', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (id, payload) => apiRequest(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteUser: (id) => apiRequest(`/users/${id}`, { method: 'DELETE' }),
  listResource: (resource) => apiRequest(endpoint(resource)),
  createResource: (resource, payload) => apiRequest(endpoint(resource), { method: 'POST', body: JSON.stringify(payload) }),
  updateResource: (resource, id, payload) => apiRequest(`${endpoint(resource)}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteResource: (resource, id) => apiRequest(`${endpoint(resource)}/${id}`, { method: 'DELETE' })
};
