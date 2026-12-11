/**
 * Jay Furniture — Admin Authentication State Management Context
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(() => {
    return localStorage.getItem('jay_admin_token') || null;
  });

  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('jay_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  // Sync token to API client and localStorage
  useEffect(() => {
    if (adminToken) {
      localStorage.setItem('jay_admin_token', adminToken);
      if (adminUser) {
        localStorage.setItem('jay_admin_user', JSON.stringify(adminUser));
      }
    } else {
      localStorage.removeItem('jay_admin_token');
      localStorage.removeItem('jay_admin_user');
    }
    setLoading(false);
  }, [adminToken, adminUser]);

  const login = async (identifier, password) => {
    const result = await api.adminLogin(identifier, password);
    if (result && result.success && result.data?.token) {
      setAdminToken(result.data.token);
      setAdminUser(result.data.admin);
      return result.data;
    }
    throw new Error(result?.message || 'Login failed. Please check your credentials.');
  };

  const logout = () => {
    setAdminToken(null);
    setAdminUser(null);
    localStorage.removeItem('jay_admin_token');
    localStorage.removeItem('jay_admin_user');
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminToken,
        adminUser,
        isAuthenticated: !!adminToken,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

export default AdminAuthContext;
