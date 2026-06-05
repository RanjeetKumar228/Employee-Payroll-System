import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  Shield, 
  Bell, 
  Activity, 
  Settings, 
  User, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';

const Sidebar = ({ isOpen, setIsOpen, isMobile }) => {
  const { user, logout } = useContext(AuthContext);

  const getMenuItems = () => {
    const role = user?.role || 'USER';
    
    const allItems = [
      { title: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/', roles: ['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'USER'] },
      { title: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics', roles: ['SUPER_ADMIN', 'ADMIN'] },
      { title: 'Users', icon: <Users size={20} />, path: '/users', roles: ['SUPER_ADMIN', 'ADMIN'] },
      { title: 'Roles', icon: <Shield size={20} />, path: '/roles', roles: ['SUPER_ADMIN'] },
      { title: 'Notifications', icon: <Bell size={20} />, path: '/notifications', roles: ['SUPER_ADMIN', 'ADMIN', 'MODERATOR'] },
      { title: 'Activity Logs', icon: <Activity size={20} />, path: '/activity-logs', roles: ['SUPER_ADMIN'] },
      { title: 'Settings', icon: <Settings size={20} />, path: '/settings', roles: ['SUPER_ADMIN', 'ADMIN', 'USER'] },
      { title: 'Profile', icon: <User size={20} />, path: '/profile', roles: ['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'USER'] },
    ];
    
    return allItems.filter(item => item.roles.includes(role));
  };

  const menuItems = getMenuItems();

  const sidebarVariants = {
    open: { width: isMobile ? '280px' : '220px', minWidth: isMobile ? '280px' : '220px', transition: { duration: 0.3 } },
    closed: { width: isMobile ? '280px' : '80px', minWidth: isMobile ? '280px' : '80px', transition: { duration: 0.3 } }
  };

  const getBrandText = () => {
    if (user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN') return 'Super Admin';
    return 'Employee Portal';
  };

  const getBrandInitial = () => {
    if (user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN') return 'S';
    return 'E';
  };

  return (
    <motion.div 
      initial={isOpen ? "open" : "closed"}
      animate={isOpen ? "open" : "closed"}
      variants={sidebarVariants}
      className="glass-card m-2 d-flex flex-column"
      style={{ height: 'calc(100vh - 16px)', zIndex: 10, position: 'relative' }}
    >
      <div className="d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)'}}>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="d-flex align-items-center gap-2">
            <div className="bg-primary rounded text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-purple) 100%)' }}>{getBrandInitial()}</div>
            <span className="fw-bold fs-5" style={{ fontFamily: 'Outfit, sans-serif' }}>{getBrandText()}</span>
          </motion.div>
        )}
        {!isOpen && (
          <div className="bg-primary rounded text-white d-flex align-items-center justify-content-center fw-bold mx-auto" style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-purple) 100%)' }}>{getBrandInitial()}</div>
        )}
      </div>

      <div className="flex-grow-1 overflow-y-auto mt-3 px-2 custom-scrollbar">
        {menuItems.map((item, index) => (
          <NavLink 
            to={item.path} 
            key={index}
            className={({ isActive }) => `d-flex align-items-center p-3 mb-2 rounded text-decoration-none transition-all ${isActive ? 'active-nav-item' : 'nav-item-hover'}`}
            style={({ isActive }) => ({
              color: isActive ? 'var(--accent-indigo)' : 'var(--text-muted)',
              background: isActive ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
              fontWeight: isActive ? '600' : '400'
            })}
          >
            <div className="d-flex align-items-center justify-content-center" style={{ minWidth: '40px' }}>
              {item.icon}
            </div>
            {isOpen && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ whiteSpace: 'nowrap' }}>{item.title}</motion.span>}
          </NavLink>
        ))}
      </div>

      <div className="p-3 border-top mt-auto">
        <button 
          onClick={logout}
          className="btn w-100 d-flex align-items-center nav-item-hover p-2 border-0" 
          style={{ color: '#EF4444' }}
        >
          <div className="d-flex align-items-center justify-content-center" style={{ minWidth: '40px' }}>
            <LogOut size={20} />
          </div>
          {isOpen && <span className="fw-medium">Logout</span>}
        </button>
      </div>

    </motion.div>
  );
};

export default Sidebar;
