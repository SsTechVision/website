import axios from 'axios';

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: rawBaseUrl,
  // Allow enough time for Render free-tier cold starts (~30-50s)
  timeout: 60000,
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
