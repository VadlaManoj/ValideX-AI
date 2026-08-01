// frontend/src/services/api.js
import axios from 'axios';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const client = axios.create({
  baseURL: BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
});

// Validation endpoints
export const validateIdea = (payload) => client.post('/validate/idea', payload);
export const getValidationReport = (id) => client.get(`/validate/report/${id}`);

// Profile endpoints
export const createProfile = (payload) => client.post('/profile', payload);
export const getProfile = (userId) => client.get(`/profile/${userId}`);
export const updateProfile = (userId, updates) => client.put(`/profile/${userId}`, updates);

export default client;
