import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import TourManagement from './TourManagement.jsx';
import UserManagement from './UserManagement';
import BookingManagement from './BookingManagement.jsx';
import { Route, Routes } from 'react-router-dom';
import '../../styles/admindahboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Header />
        <Routes>
          <Route path="/admin/tours" element={<TourManagement />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/users" element={<BookingManagement />} />
        </Routes>
      </div>
    </div>
  );
};





export default AdminDashboard;
