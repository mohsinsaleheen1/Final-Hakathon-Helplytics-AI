import { api } from './api';

export const authService = {
  login: async ({ email, password }) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  signup: async ({ email, password, role, name }) => {
    try {
      const response = await api.post('/auth/signup', { email, password, role, name });
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  refreshProfile: async () => {
    try {
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
