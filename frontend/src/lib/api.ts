import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: API_BASE });

// Attach JWT token for admin requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('sw_admin_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// ── Public APIs ──────────────────────────────────────────────
export const getServices = () => api.get('/api/services');
export const submitBooking = (data: object) => api.post('/api/bookings', data);
export const verifyOTP = (bookingId: string, otpCode: string) => 
  api.post('/api/bookings/verify-otp', { bookingId, otpCode });

// ── Admin Auth ───────────────────────────────────────────────
export const adminLogin = (email: string, password: string) =>
  api.post('/api/auth/login', { email, password });

// ── Admin APIs ───────────────────────────────────────────────
export const getBookings = (params?: object) => api.get('/api/bookings', { params });
export const updateBookingStatus = (id: string, status: string) =>
  api.put(`/api/bookings/${id}/status`, { status });
export const getAnalytics = () => api.get('/api/bookings/analytics');

export const createService = (data: object) => api.post('/api/services', data);
export const updateService = (id: string, data: object) => api.put(`/api/services/${id}`, data);
export const deleteService = (id: string) => api.delete(`/api/services/${id}`);
