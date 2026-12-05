// src/components/Layout.jsx
import React from 'react';
import { Outlet } from "react-router-dom";
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const Layout = () => {
    return (
      <div className='Layout'>
           <NavBar/>
            <main>
              <Outlet />
            </main>
           <Footer/>
       </div>
    );
};

export default Layout;

