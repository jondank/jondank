import axios from 'axios';

// Force HTTPS protocol for all requests
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL?.replace(/^http:/, 'https:') || 'https://creative-hub-112.preview.emergentagent.com';
const API = `${BACKEND_URL}/api`;

// Debug logging
console.log('Environment Variables Debug:');
console.log('Original REACT_APP_BACKEND_URL:', process.env.REACT_APP_BACKEND_URL);
console.log('Forced HTTPS BACKEND_URL:', BACKEND_URL);
console.log('Final API URL:', API);

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to ensure HTTPS
apiClient.interceptors.request.use((config) => {
  // Force HTTPS for all requests
  if (config.url && config.url.startsWith('http:')) {
    config.url = config.url.replace('http:', 'https:');
  }
  if (config.baseURL && config.baseURL.startsWith('http:')) {
    config.baseURL = config.baseURL.replace('http:', 'https:');
  }
  
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      // Redirect to admin login if needed
    }
    return Promise.reject(error);
  }
);

// API service functions
export const artworksAPI = {
  getAll: (params = {}) => apiClient.get('/artworks', { params }),
  getById: (id) => apiClient.get(`/artworks/${id}`),
  create: (data) => apiClient.post('/artworks', data),
  update: (id, data) => apiClient.put(`/artworks/${id}`, data),
  delete: (id) => apiClient.delete(`/artworks/${id}`),
  getCategories: () => apiClient.get('/artworks/categories/list'),
};

export const eventsAPI = {
  getAll: (params = {}) => apiClient.get('/events', { params }),
  getById: (id) => apiClient.get(`/events/${id}`),
  create: (data) => apiClient.post('/events', data),
  update: (id, data) => apiClient.put(`/events/${id}`, data),
  delete: (id) => apiClient.delete(`/events/${id}`),
  register: (id, data) => apiClient.post(`/events/${id}/register`, data),
};

export const collectionsAPI = {
  getAll: (params = {}) => apiClient.get('/collections', { params }),
  getById: (id) => apiClient.get(`/collections/${id}`),
  getArtworks: (id) => apiClient.get(`/collections/${id}/artworks`),
  create: (data) => apiClient.post('/collections', data),
  update: (id, data) => apiClient.put(`/collections/${id}`, data),
  delete: (id) => apiClient.delete(`/collections/${id}`),
};

export const artistsAPI = {
  getAll: (params = {}) => apiClient.get('/artists', { params }),
  getById: (id) => apiClient.get(`/artists/${id}`),
  getArtworks: (id) => apiClient.get(`/artists/${id}/artworks`),
  create: (data) => apiClient.post('/artists', data),
  update: (id, data) => apiClient.put(`/artists/${id}`, data),
  delete: (id) => apiClient.delete(`/artists/${id}`),
};

export const newsletterAPI = {
  subscribe: (data) => apiClient.post('/newsletter/subscribe', data),
  getSubscribers: (params = {}) => apiClient.get('/newsletter/subscribers', { params }),
  unsubscribe: (email) => apiClient.post(`/newsletter/unsubscribe/${email}`),
  getStats: () => apiClient.get('/newsletter/stats'),
};

export const adminAPI = {
  login: (data) => apiClient.post('/admin/login', data),
  getDashboard: () => apiClient.get('/admin/dashboard'),
  verifyToken: () => apiClient.get('/admin/verify'),
};

// Health check
export const healthCheck = () => apiClient.get('/health');

export default {
  artworks: artworksAPI,
  events: eventsAPI,
  collections: collectionsAPI,
  artists: artistsAPI,
  newsletter: newsletterAPI,
  admin: adminAPI,
  healthCheck,
};