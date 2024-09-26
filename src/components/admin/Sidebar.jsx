import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/admindahboard.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <ul>
        <li><NavLink to="/admin/tours">Manage Tours</NavLink></li>
        <li><NavLink to="/admin/users">Manage Users</NavLink></li>
        <li><NavLink to="/admin/bookings">Manage Booking</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;
