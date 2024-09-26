import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Header = () => {
  const { admin, dispatch } = useContext(AuthContext);

  const handleLogout = () => {
    dispatch({ type: 'ADMIN_LOGOUT' });
    localStorage.removeItem('admin');
    window.location.href = '/admin/login';
  };

  return (
    // <div className="header">
    //   <h2>Welcome, {admin?.email}</h2>
    //   <button onClick={handleLogout}>Logout</button>
    // </div>
    <header>
    {/* Admin-specific header elements */}
    <span >{admin.role}</span>
    <button onClick={handleLogout}>Logout</button>
  </header>
  );
};

export default Header;
