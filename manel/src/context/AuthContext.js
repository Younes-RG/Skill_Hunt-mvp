import { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout, refreshToken } from '../services/api';

const AuthContext = createContext(null);

export const ROLES = {
  CANDIDATE: 'CANDIDATE',
  COMPANY: 'COMPANY',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

const login = async (email, password) => {
  setError(null);
  try {
    const response = await apiLogin(email, password); // { status, user }

    if (!response.status || !response.user) {
      throw new Error("Login failed");
    }

    const userData = {
      id: response.user.id,
      email: response.user.email,
      role: response.user.role,
    };

    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return { success: true, role: userData.role };

  } catch (err) {
    const errorMsg = err.response?.data?.details || 'Authentication failed';
    setError(errorMsg);
    return { success: false, error: errorMsg };
  }
};

  const logout = async () => {
    try {
      await apiLogout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  const setUserRole = (role) => {
    const userData = { ...user, role };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const refreshAccessToken = async () => {
    try {
      await refreshToken();
      return true;
    } catch (err) {
      logout();
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        logout,
        setUserRole,
        refreshAccessToken,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
