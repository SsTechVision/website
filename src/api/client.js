import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function submitInquiry(payload) {
  return apiClient.post('/api/inquiries', payload);
}

export function submitAudit(payload) {
  return apiClient.post('/api/audits', payload);
}

export default apiClient;
