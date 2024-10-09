// import React, { useContext } from 'react';
// import { AuthContext } from '../../context/AuthContext';

// const Header = () => {
//   const { admin, dispatch } = useContext(AuthContext);

//   const handleLogout = () => {
//     dispatch({ type: 'ADMIN_LOGOUT' });
//     localStorage.removeItem('admin');
//     window.location.href = '/admin/login';
//   };

//   return (
//     <header>
//     <span >{admin.role}</span>
//     <button onClick={handleLogout}>Logout</button>
//   </header>
//   );
// };

// export default Header;



import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

const Header = () => {
  const { admin, dispatch } = useContext(AuthContext);

  const handleLogout = () => {
    dispatch({ type: 'ADMIN_LOGOUT' });
    localStorage.removeItem('admin');
    window.location.href = '/admin/login';
  };

  return (
    <header className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container d-flex justify-content-between ">
        {/* Admin role display */}
        <span className="navbar-brand mb-0 h1">
          Welcome, <strong>{admin?.role || 'Admin'}</strong>
        </span>
        
        {/* Logout button */}
        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;





