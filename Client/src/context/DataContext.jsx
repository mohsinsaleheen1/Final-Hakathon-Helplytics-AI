import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { requestService } from '../services/requestService';
import { notificationService } from '../services/notificationService';
import { userService } from '../services/userService';
import { mockRequests, mockNotifications, mockLeaderboard } from '../utils/mockData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [requests, setRequests] = useState(mockRequests);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [leaderboard, setLeaderboard] = useState(mockLeaderboard);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    loadRequests();
    loadNotifications();
  }, []);

  const loadRequests = async () => {
    setRequestsLoading(true);
    setRequestError('');
    try {
      const data = await requestService.fetchRequests();
      if (data?.length) setRequests(data);
    } catch (err) {
      setRequestError(err.message || 'Unable to fetch requests.');
    } finally {
      setRequestsLoading(false);
    }
  };

  const loadNotifications = async () => {
    setNotificationsLoading(true);
    try {
      const data = await notificationService.fetchNotifications();
      if (data?.length) setNotifications(data);
    } catch {
      // keep fallback data
    } finally {
      setNotificationsLoading(false);
    }
  };

  const addRequest = async (request) => {
    setRequestsLoading(true);
    try {
      const created = await requestService.createRequest(request);
      setRequests((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      setRequestError(err.message || 'Unable to create request.');
      throw err;
    } finally {
      setRequestsLoading(false);
    }
  };

  const markSolved = async (requestId) => {
    setRequests((prev) => prev.map((item) => (item.id === requestId ? { ...item, status: 'Solved' } : item)));
  };

  const value = useMemo(
    () => ({
      requests,
      notifications,
      leaderboard,
      requestsLoading,
      notificationsLoading,
      requestError,
      addRequest,
      loadRequests,
      markSolved,
    }),
    [requests, notifications, leaderboard, requestsLoading, notificationsLoading, requestError]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
