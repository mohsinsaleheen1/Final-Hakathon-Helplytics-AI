import { api } from './api';

export const requestService = {
  fetchRequests: async () => {
    try {
      const response = await api.get('/requests');
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  fetchRequestById: async (id) => {
    try {
      const response = await api.get(`/requests/${id}`);
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  createRequest: async (payload) => {
    try {
      const response = await api.post('/requests', payload);
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  updateRequest: async (id, payload) => {
    try {
      const response = await api.put(`/requests/${id}`, payload);
      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
