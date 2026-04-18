import { api } from './api';

export const userService = {
  fetchProfile: async () => {
    try {
      const response = await api.get('/users/me');
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  updateProfile: async (payload) => {
    try {
      const response = await api.put('/users/me', payload);
      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
