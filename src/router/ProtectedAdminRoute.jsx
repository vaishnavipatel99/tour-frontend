// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuthContext } from '../context/AuthContext'; // Assuming you're using auth context

// const ProtectedAdminRoute = ({ children }) => {
//   const { admin } = useAuthContext(); // Retrieve the user from context
//   console.log('Admin data in ProtectedAdminRoute:', admin);

//   if (!admin || admin.role !== 'admin') {
//     // If no user or the role is not admin, redirect to the admin login
//     return <Navigate to="/admin/login" />;
//   }

//   // If the user is an admin, render the children (AdminDashboard)
//   return children;
// };

// export default ProtectedAdminRoute;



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
