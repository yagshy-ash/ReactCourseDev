import React from 'react'
import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Footer'
import { Outlet } from 'react-router-dom'
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

function MainLayout() {
  const { theme } = useContext(ThemeContext);
  return (
    <>
        <div className={`flex flex-col min-h-screen ${theme === 'light' ? 'bg-gray-200 text-gray-800' : 'bg-gray-800 text-white'}`}>
        <Navbar />
        <div className="container mx-auto p-4">
            <Outlet />
        </div>
        <Footer />

        </div>
    </>
  )
}

export default MainLayout