import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import OverviewPage from './OverviewPage.jsx';
import TourManagement from './TourManagement.jsx';
import UserManagement from './UserManagement';
import BookingManagement from './BookingManagement.jsx';
import { Route, Routes } from 'react-router-dom';
// import '../../styles/admindashboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard d-flex" style={{ height: '100vh' }}>
      <Sidebar />
      <div className="main-content d-flex flex-column flex-grow-1">
        <Header />
        
        {/* Main content area with padding */}
        <div className="content flex-grow-1 p-4">
          <Routes>
            <Route path="/admin/dashboard" element={<OverviewPage />} />
            <Route path="/admin/tours" element={<TourManagement />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/bookings" element={<BookingManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
