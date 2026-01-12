import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const MainLayout = () => {
  return (
    <div className="site-wrapper">
      <Navbar />
      <main className="main-content">
        {/* This is where Home, Login, etc. will appear */}
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;