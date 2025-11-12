import axios from 'axios';
import { API_CONFIG, getAuthHeader } from '../config/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => apiClient.post(API_CONFIG.ENDPOINTS.LOGIN, credentials),
};

// Games API
export const gamesAPI = {
  getAll: () => apiClient.get(API_CONFIG.ENDPOINTS.GAMES),
  getById: (id) => apiClient.get(`${API_CONFIG.ENDPOINTS.GAMES}/${id}`),
  create: (data) => apiClient.post(API_CONFIG.ENDPOINTS.GAMES, data),
  update: (data) => apiClient.put(API_CONFIG.ENDPOINTS.GAMES, data),
  delete: (id) => apiClient.delete(`${API_CONFIG.ENDPOINTS.GAMES}/${id}`),
};

// Categories API
export const categoriesAPI = {
  getAll: () => apiClient.get(API_CONFIG.ENDPOINTS.CATEGORIES),
  getById: (id) => apiClient.get(`${API_CONFIG.ENDPOINTS.CATEGORIES}/${id}`),
};

// Publishers API
export const publishersAPI = {
  getAll: () => apiClient.get(API_CONFIG.ENDPOINTS.PUBLISHERS),
  getById: (id) => apiClient.get(`${API_CONFIG.ENDPOINTS.PUBLISHERS}/${id}`),
};

export default apiClient;
