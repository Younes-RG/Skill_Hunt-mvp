import { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout, refreshToken } from '../services/api';
import api from '../services/api';

const AuthContext = createContext(null);

export const ROLES = {
  CANDIDATE: 'CANDIDATE',
  COMPANY: 'COMPANY',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check auth by asking backend on app start
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        // Ask backend if we are authenticated
        // HttpOnly cookies are sent automatically
        const response = await api.get('/auth/me/');
        
        if (response.data.status && response.data.user) {
          const userData = {
            id: response.data.user.id,
            email: response.data.user.email,
            role: response.data.user.role,
          };
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
        }
      } catch (err) {
        // Not authenticated or token expired
        setUser(null);
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    verifyAuth();
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const response = await apiLogin(email, password);
      
      if (!response.status || !response.user) {
        throw new Error('Login failed');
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
      // Backend clears HttpOnly cookies automatically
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
      await logout();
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