// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import '../../styles/admindahboard.css';

// const Sidebar = () => {
//   return (
//     <div className="sidebar">
//       <ul>
//         <li><NavLink to="/admin/tours">Manage Tours</NavLink></li>
//         <li><NavLink to="/admin/users">Manage Users</NavLink></li>
//         <li><NavLink to="/admin/bookings">Manage Booking</NavLink></li>
//       </ul>
//     </div>
//   );
// };

// export default Sidebar;


import React from 'react';
import '../../styles/sidebar.css';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaClipboardList, FaUserFriends, FaShoppingCart } from 'react-icons/fa'; // Icons

const Sidebar = () => {
  return (
    <div className="d-flex flex-column p-3 bg-light vh-100" style={{ width: '250px' }}>
      <h5 className="text-center mb-4">Admin Panel</h5>
      <hr />
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <NavLink to="/admin/tours" className="nav-link d-flex align-items-center">
            <FaClipboardList className="me-2" /> Manage Tours
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/admin/users" className="nav-link d-flex align-items-center">
            <FaUserFriends className="me-2" /> Manage Users
          </NavLink>
        </li>
        <li className="nav-item mb-2">
          <NavLink to="/admin/bookings" className="nav-link d-flex align-items-center">
            <FaShoppingCart className="me-2" /> Manage Bookings
          </NavLink>
        </li>
      </ul>
      <hr />
      <NavLink to="/" className="nav-link text-center">
        Travel World
      </NavLink>
    </div>
  );
};

export default Sidebar;

