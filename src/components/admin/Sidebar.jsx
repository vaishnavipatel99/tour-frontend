// import React from 'react';
// import '../../styles/sidebar.css';
// import { NavLink } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FaClipboardList, FaUserFriends, FaShoppingCart } from 'react-icons/fa';

// const Sidebar = () => {
//   return (
//     <div className="d-flex flex-column p-3 bg-light vh-100" style={{ width: '250px', fontFamily: 'poppins' }}>
//       <h3 className="text-center mb-4">Admin Panel</h3>
//       <hr />
//       <ul className="nav flex-column">
//         <li className="nav-item mb-2">
//           <NavLink to="/admin/tours" className="nav-link d-flex align-items-center">
//             <FaClipboardList className="me-2" /> Manage Tours
//           </NavLink>
//         </li>
//         <li className="nav-item mb-2">
//           <NavLink to="/admin/users" className="nav-link d-flex align-items-center">
//             <FaUserFriends className="me-2" /> Manage Users
//           </NavLink>
//         </li>
//         <li className="nav-item mb-2">
//           <NavLink to="/admin/bookings" className="nav-link d-flex align-items-center">
//             <FaShoppingCart className="me-2" /> Manage Bookings
//           </NavLink>
//         </li>
//       </ul>
//       <hr />
//       <NavLink to="/" className="nav-link text-center">
//         Travel World
//       </NavLink>
//     </div>
//   );
// };

// export default Sidebar;


import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import '../../styles/sidebar.css';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaShoppingCart } from 'react-icons/fa';
import { MdLogout } from 'react-icons/md'; // Import logout icon for design consistency
import { FcPositiveDynamic, FcConferenceCall, FcFeedback } from "react-icons/fc";
import { CgCopy } from "react-icons/cg";

const Sidebar = () => {
  const { admin, dispatch } = useContext(AuthContext);

  const handleLogout = () => {
    dispatch({ type: 'ADMIN_LOGOUT' });
    localStorage.removeItem('admin');
    window.location.href = '/admin/login';
  };

  return (
    <div
      className="d-flex flex-column justify-content-between p-3 bg-dark vh-100"
      style={{ width: '250px', fontFamily: 'poppins' }}>

      <div>
        <h3 className="text-center mb-2 pt-2 mx-2 text-light fw-semibold">Admin Panel</h3>
        {/* <img src={logo} */}
        <hr />
        <ul className="nav flex-column mt-5">
          <li className="nav-item mb-2">
            <NavLink to="/admin/dashboard" className="nav-link d-flex align-items-center text-white fs-6">
              <FcPositiveDynamic className="me-2 text-danger fs-5" /> Dashboard
            </NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink to="/admin/tours" className="nav-link d-flex align-items-center text-white fs-6">
              <CgCopy className="me-2 fs-5 text-primary" /> Manage Tours
            </NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink to="/admin/users" className="nav-link d-flex align-items-center text-white fs-6">
              <FcConferenceCall className="me-2 fs-5" /> Manage Users
            </NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink to="/admin/bookings" className="nav-link d-flex align-items-center text-white fs-6">
              <FaShoppingCart className="me-2 fs-5 text-warning" /> Manage Bookings
            </NavLink>
          </li>
          <li className="nav-item mb-2">
            <NavLink to="/admin/reviews" className="nav-link d-flex align-items-center text-white fs-6">
              <FcFeedback className="me-2 fs-5 text-warning" /> Manage Reviews
            </NavLink>
          </li>
        </ul>
      </div>

      <div>
        <button onClick={handleLogout} className="btn btn-outline-danger btn-lg d-flex align-items-center my-3 mx-auto">
          <MdLogout className="me-2" /> Logout
        </button>

      </div>
    </div>
  );
};

export default Sidebar;