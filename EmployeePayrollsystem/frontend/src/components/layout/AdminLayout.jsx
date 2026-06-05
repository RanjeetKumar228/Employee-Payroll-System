import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    // Auto-close sidebar on mobile by default
    if (window.innerWidth < 768) setSidebarOpen(false);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="d-flex position-relative" style={{ backgroundColor: 'var(--primary-bg)', minHeight: '100vh', overflow: 'hidden' }}>
      {isMobile && sidebarOpen && (
        <div className="mobile-overlay-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      <div className={isMobile ? "position-fixed z-3 h-100" : ""} style={{ left: isMobile && !sidebarOpen ? '-100%' : '0', transition: 'left 0.3s' }}>
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} isMobile={isMobile} />
      </div>

      <div className="d-flex flex-column" style={{ flex: '1 1 0%', minWidth: 0, overflowX: 'hidden' }}>
        <TopNavbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="p-4" style={{ flexGrow: 1, overflowY: 'auto', zIndex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
