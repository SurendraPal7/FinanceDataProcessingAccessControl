import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="page-content animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
