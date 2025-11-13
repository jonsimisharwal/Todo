import axios from 'axios';
import { useAuthStore } from '../store/authStore';

// Base API URL - change this to your backend URL
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - logout user
      useAuthStore.getState().logout();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// ============================================
// AUTH API FUNCTIONS
// ============================================

export const authAPI = {
  // Signup
  signup: (data) => {
    return apiClient.post('/auth/signup', data);
  },

  // Login
  login: (data) => {
    return apiClient.post('/auth/login', data);
  },

  // Forgot Password
  forgotPassword: (data) => {
    return apiClient.post('/auth/forgot-password', data);
  },

  // Reset Password
  resetPassword: (data) => {
    return apiClient.post('/auth/reset-password', data);
  },
};

// ============================================
// TODO API FUNCTIONS
// ============================================

export const todoAPI = {
  // Get all todos
  getTodos: () => {
    return apiClient.get('/todos');
  },

  // Create todo
  createTodo: (data) => {
    return apiClient.post('/todos', data);
  },

  // Update todo
  updateTodo: (id, data) => {
    return apiClient.put(`/todos/${id}`, data);
  },

  // Delete todo
  deleteTodo: (id) => {
    return apiClient.delete(`/todos/${id}`);
  },

  // Toggle todo completion
  toggleTodo: (id) => {
    return apiClient.patch(`/todos/${id}/toggle`);
  },
};

export default apiClient;