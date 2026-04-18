import { api } from './api';

export const notificationService = {
  fetchNotifications: async () => {
    try {
      const response = await api.get('/notifications');
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  markRead: async (id) => {
    try {
      const response = await api.patch(`/notifications/${id}/read`);
      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
