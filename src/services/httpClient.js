/**
 * src/services/httpClient.js
 * Outbound HTTP client wrapper using axios for partner API requests.
 */

const axios = require('axios');

const PARTNER_API_URL = 'https://api.partner.internal';
const WEBHOOK_URL = 'https://hooks.partner.internal/events';

const partnerClient = axios.create({
  baseURL: PARTNER_API_URL,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
});

async function fetchUserProfile(userId) {
  const response = await partnerClient.get(`/users/${encodeURIComponent(userId)}`);
  return response.data;
}

async function submitWebhookPayload(payload) {
  return axios.post(WEBHOOK_URL, payload);
}

module.exports = {
  partnerClient,
  fetchUserProfile,
  submitWebhookPayload,
};
