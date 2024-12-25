
import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { RiMenuFill } from 'react-icons/ri'; // Import menu icon for toggle
import { MdLogout } from 'react-icons/md'; // Import logout icon for design consistency

const Header = () => {
  const { admin, dispatch } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State to control the menu toggle

  const handleLogout = () => {
    dispatch({ type: 'ADMIN_LOGOUT' });
    localStorage.removeItem('admin');
    window.location.href = '/admin/login';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // Toggle the menu on mobile screens
  };

  return (
    <header className="navbar navbar-expand-lg navbar-light bg-light" style={{ fontFamily: 'Poppins' }}>
      <div className="container d-flex justify-content-between align-items-center">
        {/* Toggle button for small screens */}
        <button className="btn btn-dark d-lg-none" onClick={toggleMenu}>
          <RiMenuFill />
        </button>

        {/* Admin role display */}
        <span className="navbar-brand mb-0 h1">
          Welcome, <strong>{admin?.role || 'Admin'}</strong>
        </span>

        {/* Logout button styled from the template */}
        <div className={`navbar-collapse ${isMenuOpen ? 'show' : ''} d-lg-flex justify-content-end`}>
          <button onClick={handleLogout} className="btn btn-outline-danger d-flex align-items-center">
            <MdLogout className="me-2" /> Signout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;


