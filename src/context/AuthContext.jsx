import { createContext, useContext, useMemo, useState } from 'react';
import { api, setAuthToken } from '../services/api';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('auth_user')) || null;
  } catch (_error) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(localStorage.getItem('auth_token') || '');

  async function login(credentials) {
    const data = await api.login(credentials);
    const session = normalizeSession(data);
    persistSession(session.user, session.token);
    return session.user;
  }

  async function register(payload) {
    const data = await api.register(payload);
    const session = normalizeSession(data);
    persistSession(session.user, session.token);
    return session.user;
  }

  function updateStoredUser(nextUser) {
    setUser(nextUser);
    localStorage.setItem('auth_user', JSON.stringify(nextUser));
  }

  function persistSession(nextUser, nextToken) {
    setUser(nextUser);
    setToken(nextToken);
    setAuthToken(nextToken);
    localStorage.setItem('auth_user', JSON.stringify(nextUser));
  }

  function logout() {
    setUser(null);
    setToken('');
    setAuthToken('');
    localStorage.removeItem('auth_user');
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateStoredUser
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

function normalizeSession(data) {
  const token = data?.token || data?.accessToken || data?.jwt;
  const user = data?.user || data?.usuario || data?.data?.user || data?.data?.usuario;

  if (!token || !user) {
    throw new Error('Resposta de autenticacao invalida.');
  }

  return { token, user };
}
