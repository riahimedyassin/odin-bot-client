import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const scanService = {
  async getStatus() {
    const response = await api.get('/scan/status');
    return response.data;
  },

  async getLatestScan() {
    const response = await api.get('/scan/latest');
    return response.data;
  },

  async triggerScan(scanType = 'complete') {
    const response = await api.post(`/scan/trigger?scan_type=${scanType}`);
    return response.data;
  },

  async getSoftware() {
    const response = await api.get('/software');
    return response.data;
  },

  async getHardware() {
    const response = await api.get('/hardware');
    return response.data;
  },

  async getNirdScore() {
    const response = await api.get('/nird/score');
    return response.data;
  },

  async checkCompatibility() {
    const response = await api.post('/compatibility/check');
    return response.data;
  },
};

export const alternativesService = {
  async findAlternative(softwareName) {
    const response = await api.post('/alternatives/find', {
      software_name: softwareName,
    });
    return response.data;
  },

  async getAlternative(softwareName) {
    const response = await api.get(`/alternatives/${encodeURIComponent(softwareName)}`);
    return response.data;
  },

  async getPopularAlternatives(limit = 10) {
    const response = await api.get(`/alternatives/popular/list?limit=${limit}`);
    return response.data;
  },

  async getRecentAlternatives(limit = 10) {
    const response = await api.get(`/alternatives/recent/list?limit=${limit}`);
    return response.data;
  },
};

export const cprService = {
  async analyzeFromScan({ budget, useCases, complaints } = {}) {
    const params = new URLSearchParams();
    if (budget) params.append('budget', budget);
    if (useCases) params.append('use_cases', useCases);
    if (complaints) params.append('complaints', complaints);
    
    const response = await api.get(`/cpr/analyze-from-scan?${params.toString()}`);
    return response.data;
  },

  async analyzeCustom(analysisInput) {
    const response = await api.post('/cpr/analyze', analysisInput);
    return response.data;
  },
};

