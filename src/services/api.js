import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach JWT token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ── Auth ──
export const authAPI = {
  register: (userData) => API.post('/auth/register', userData),
  verifyOTP: (email, otp) => API.post('/auth/verify-otp', { email, otp }),
  login: (credentials) => API.post('/auth/login', credentials),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  requestDeleteOTP: () => API.post('/auth/request-delete'),
  deleteProfile: (otp) => API.delete('/auth/profile', { data: { otp } }),
};

// ── Villa ──
export const villaAPI = {
  getVilla: () => API.get('/villa'),
  updateVilla: (data) => API.put('/villa', data),
  checkAvailability: (dates) => API.post('/villa/availability', dates),
  getPrices: () => API.get('/villa/prices'),
  setPriceOverride: (data) => API.post('/villa/prices', data),
  deletePriceOverride: (date) => API.delete(`/villa/prices/${date}`),
  addReview: (id, reviewData) => API.post(`/villa/${id}/reviews`, reviewData),
  getAnalytics: () => API.get('/villa/analytics'),
};

// ── Bookings ──
export const bookingAPI = {
  create: (data) => API.post('/bookings', data),
  getAll: () => API.get('/bookings'),
  getById: (id) => API.get(`/bookings/${id}`),
  cancel: (id, reason) => API.put(`/bookings/${id}/cancel`, { reason }),
  confirm: (id) => API.put(`/bookings/${id}/confirm`),
  getStats: () => API.get('/bookings/owner/stats'),
};

// ── Calendar ──
export const calendarAPI = {
  getBookedDates: () => API.get('/calendar/booked-dates'),
  getBlockedDates: () => API.get('/calendar/blocked-dates'),
  blockDates: (data) => API.post('/calendar/block-dates', data),
  unblockDates: (id) => API.delete(`/calendar/block-dates/${id}`),
};

export default API;