// Layout.jsx
import React from 'react';
import { Header } from './../header/Header';
import { Routers } from '../../router/Routers';
import { Footer } from './../footer/Footer';
import { useLocation } from 'react-router-dom';

export const Layout = () => {
  // Get the current location
  const location = useLocation();
  
  // Check if the current route is an admin route
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Render Header only if not on admin routes */}
      {!isAdmin && <Header />} 

      {/* Render the main routes */}
      <Routers />

      {/* Render Footer only if not on admin routes */}
      {!isAdmin && <Footer />} 
    </>
  );
};
