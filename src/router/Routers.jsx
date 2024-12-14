import React from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import Home from './../pages/Home';
import Tours from './../pages/Tours';
import TourDetails from './../pages/TourDetails';
import Login from './../pages/Login';
import Register from './../pages/Register';
import SearchResultList from './../pages/SearchResultList';
import ThankYou from '../pages/ThankYou';
import Error404 from '../pages/Error404';
import MasonryImagesGallery from '../components/image-gallery/MasonryImagesGallery';
import AboutUs from '../pages/About';


// Importing Admin Components
import AdminLogin from '../pages/AdminLogin';
import AdminDashboard from '../components/admin/AdminDashboard';
import ProtectedAdminRoute from './ProtectedAdminRoute';
import TourManagement from '../components/admin/TourManagement';
import UserManagement from '../components/admin/UserManagement';
import BookingManagement from '../components/admin/BookingManagement';
import ReviewManagement from '../components/admin/ReviewManagement';
import NewTour from '../components/admin/NewTour'
import UpdateTour from '../components/admin/UpdateTour';


export const Routers = ({ }) => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path='/' element={<Navigate to='/home/' />} />
      <Route path='/home' element={<Home />} />
      <Route path='/tours' element={<Tours />} />
      <Route path='/tours/:id' element={<TourDetails />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/thank-you' element={<ThankYou />} />
      <Route path='/tours/search' element={<SearchResultList />} />
      <Route path='/gallery' element={<MasonryImagesGallery />} />
      <Route path='/about' element={<AboutUs />} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard/*"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/tours/"
        element={
          <ProtectedAdminRoute>
            <TourManagement />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/users/"
        element={
          <ProtectedAdminRoute>
            <UserManagement />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/tour/:id"
        element={
          <ProtectedAdminRoute>
            <UpdateTour />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/new-tour/"
        element={
          <ProtectedAdminRoute>
            <NewTour />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/bookings/"
        element={
          <ProtectedAdminRoute>
            <BookingManagement />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/reviews/"
        element={
          <ProtectedAdminRoute>
            <ReviewManagement />
          </ProtectedAdminRoute>
        }
      />
      <Route path='*' element={<Error404 />} />

    </Routes>
  );
};

export default Routers;
