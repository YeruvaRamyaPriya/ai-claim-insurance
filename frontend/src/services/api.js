import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile')
};

export const claimAPI = {
  createClaim: (formData) => api.post('/claims', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getMyClaims: () => api.get('/claims/my-claims'),
  getClaimById: (id) => api.get(`/claims/${id}`),
  getAllClaims: (params) => api.get('/claims/all', { params }),
  updateClaimStatus: (id, data) => api.patch(`/claims/${id}/status`, data),
  getStats: () => api.get('/claims/stats')
};

export default api;
