import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import {jwtDecode} from 'jwt-decode'; // Import jwt-decode

const ProtectedAdminRoute = ({ children }) => {
  const { admin, dispatch } = useAuthContext();

  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken && !admin) {
      // If the token exists but admin is not set in the context, set it manually
      const decodedToken = jwtDecode(storedToken); 
      dispatch({ type: 'ADMIN_LOGIN_SUCCESS', payload: { email: decodedToken.email, role: decodedToken.role, token: storedToken } });
    }
  }, [admin, dispatch]);

  if (!admin || admin.role !== 'admin') {
    return <Navigate to="/admin/login" />;
  }

  return children;
};

export default ProtectedAdminRoute;
