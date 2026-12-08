import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

function readStoredUser() {
  const storedUser = localStorage.getItem('medislot-user');
  if (!storedUser) {
    return null;
  }
  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem('medislot-user');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('medislot-token'));
  const [user, setUser] = useState(readStoredUser);
  const role = user?.role || null;

  const login = useCallback(({ token: nextToken, user: nextUser }) => {
    localStorage.setItem('medislot-token', nextToken);
    localStorage.setItem('medislot-user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('medislot-token');
    localStorage.removeItem('medislot-user');
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, token, role, login, logout }), [user, token, role]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
