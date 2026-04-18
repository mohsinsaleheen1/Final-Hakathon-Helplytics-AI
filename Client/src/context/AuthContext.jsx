import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

const savedToken = localStorage.getItem('helplytics_token');
const savedUser = localStorage.getItem('helplytics_user');

export function AuthProvider({ children }) {
  const [token, setToken] = useState(savedToken || '');
  const [user, setUser] = useState(savedUser ? JSON.parse(savedUser) : null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      localStorage.setItem('helplytics_token', token);
    } else {
      localStorage.removeItem('helplytics_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('helplytics_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('helplytics_user');
    }
  }, [user]);

  const login = async (credentials) => {
    setLoading(true);
    setError('');
    try {
      const response = await authService.login(credentials);
      setToken(response.token);
      setUser(response.user);
      return true;
    } catch (err) {
      setError(err.message || 'Unable to login.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    setError('');
    try {
      const response = await authService.signup(payload);
      setToken(response.token);
      setUser(response.user);
      return true;
    } catch (err) {
      setError(err.message || 'Unable to signup.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('helplytics_token');
    localStorage.removeItem('helplytics_user');
  };

  const value = useMemo(
    () => ({ token, user, loading, error, login, signup, logout, setUser }),
    [token, user, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
