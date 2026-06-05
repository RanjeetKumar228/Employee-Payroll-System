import React, { useState, useRef, useEffect, useContext } from 'react';
import { Search, Bell, BellOff, Trash2, MessageSquare, Moon, Sun, LogOut, User as UserIcon, Settings, CheckCircle, Menu } from 'lucide-react';
import { AuthContext } from '../../contexts/AuthContext';
import { ThemeContext } from '../../contexts/ThemeContext';
import { NotificationContext } from '../../contexts/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TopNavbar = ({ toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const { notifications, markAsRead, markAllAsRead, clearAll } = useContext(NotificationContext);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);

  const dropdownRef = useRef(null);
  const notifRef = useRef(null);
  const msgRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setDropdownOpen(false);
      if (notifRef.current && !notifRef.current.contains(event.target)) setNotificationsOpen(false);
      if (msgRef.current && !msgRef.current.contains(event.target)) setMessagesOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
  };

  const handleNavigation = (path) => {
    setDropdownOpen(false);
    navigate(path);
  };

  const unreadCount = notifications.filter(n => n.status === 'UNREAD').length;

  return (
    <div className="glass-card mt-2 me-1 mb-3 px-4 py-3 d-flex justify-content-between align-items-center gap-4" style={{ zIndex: 10, borderRadius: '16px' }}>
      <div className="d-flex align-items-center gap-3 flex-grow-1">
        <button
          onClick={toggleSidebar}
          className="btn rounded shadow-sm p-2 d-flex align-items-center justify-content-center nav-item-hover flex-shrink-0"
          style={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--glass-border)' }}
        >
          <Menu size={20} className="text-muted" />
        </button>
        <div className="position-relative flex-grow-1">
          <Search size={18} className="position-absolute text-muted" style={{ left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-control-custom w-100 shadow-sm py-2"
            placeholder="Search anything..."
            style={{ paddingLeft: '44px', borderRadius: '12px', backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', fontSize: '0.95rem' }}
          />
        </div>
      </div>

      <div className="d-flex align-items-center gap-3">
        <button
          onClick={toggleTheme}
          className="btn rounded-circle shadow-sm p-2 d-flex align-items-center justify-content-center nav-item-hover"
          style={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--glass-border)', width: '40px', height: '40px' }}
        >
          {isDarkMode ? <Sun size={20} className="text-warning" /> : <Moon size={20} className="text-muted" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="position-relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="btn rounded-circle shadow-sm p-2 d-flex align-items-center justify-content-center nav-item-hover position-relative"
            style={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--glass-border)', width: '40px', height: '40px' }}
          >
            <Bell size={20} className="text-muted" />
            {unreadCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light d-flex align-items-center justify-content-center" style={{ fontSize: '0.65rem', minWidth: '18px', height: '18px', padding: '2px', top: '5px', left: '32px' }}>
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="position-absolute end-0 mt-2 rounded-3 shadow-lg p-0"
                style={{ width: '300px', zIndex: 1000, backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.98)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)' }}
              >
                <div className="p-3 border-bottom d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--glass-border)' }}>
                  <h6 className="mb-0 fw-bold">Notifications</h6>
                  {unreadCount > 0 && (
                    <span className="badge bg-primary rounded-pill">{unreadCount} New</span>
                  )}
                </div>
                <div className="p-2" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-muted">
                      <BellOff size={28} className="mb-2 opacity-50 mx-auto text-primary" />
                      <p className="small mb-0 fw-medium">All caught up!</p>
                      <p className="text-muted mb-0 animate-pulse" style={{ fontSize: '0.75rem' }}>No new notifications</p>
                    </div>
                  ) : (
                    <>
                      <div style={{ maxHeight: '250px', overflowY: 'auto' }} className="custom-scrollbar">
                        {notifications.map((notif) => (
                          <div 
                            key={notif.id} 
                            onClick={() => markAsRead(notif.id)}
                            className={`p-2 mb-1 rounded nav-item-hover cursor-pointer position-relative ${notif.status === 'UNREAD' ? 'bg-primary-subtle border-start border-3 border-primary' : ''}`}
                          >
                            <div className="d-flex justify-content-between align-items-start">
                              <p className={`mb-0 small ${notif.status === 'UNREAD' ? 'fw-bold' : 'fw-semibold'}`} style={{ color: 'var(--text-main)' }}>{notif.title}</p>
                              {notif.status === 'UNREAD' && <span className="p-1 bg-primary rounded-circle" style={{ width: '6px', height: '6px', marginTop: '6px' }}></span>}
                            </div>
                            <p className="mb-1 text-muted small-text" style={{ fontSize: '0.8rem', lineHeight: '1.2' }}>{notif.message}</p>
                            <small className="text-muted" style={{ fontSize: '0.7rem' }}>
                              {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </small>
                          </div>
                        ))}
                      </div>
                      <div className="border-top pt-2 mt-2 d-flex justify-content-between px-1" style={{ borderColor: 'var(--glass-border)' }}>
                        <button onClick={markAllAsRead} className="btn btn-link text-primary p-0 text-decoration-none small fw-semibold" style={{ fontSize: '0.8rem' }}>
                          Mark all read
                        </button>
                        <button onClick={clearAll} className="btn btn-link text-danger p-0 text-decoration-none small d-flex align-items-center gap-1 fw-semibold" style={{ fontSize: '0.8rem' }}>
                          <Trash2 size={12} /> Clear all
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Messages Dropdown */}
        <div className="position-relative" ref={msgRef}>
          <button
            onClick={() => setMessagesOpen(!messagesOpen)}
            className="btn rounded-circle shadow-sm p-2 d-flex align-items-center justify-content-center nav-item-hover"
            style={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--glass-border)', width: '40px', height: '40px' }}
          >
            <MessageSquare size={20} className="text-muted" />
          </button>

          <AnimatePresence>
            {messagesOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="position-absolute end-0 mt-2 rounded-3 shadow-lg p-0"
                style={{ width: '280px', zIndex: 1000, backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)' }}
              >
                <div className="p-3 border-bottom d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--glass-border)' }}>
                  <h6 className="mb-0 fw-bold">Messages</h6>
                </div>
                <div className="p-3 text-center text-muted">
                  <MessageSquare size={24} className="mb-2 opacity-50" />
                  <p className="small mb-0">No new messages</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown Container */}
        <div className="position-relative ms-2 ps-3 border-start" style={{ borderColor: 'var(--glass-border)' }} ref={dropdownRef}>
          <div
            className="d-flex align-items-center gap-3 cursor-pointer p-2 rounded nav-item-hover"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{ cursor: 'pointer' }}
          >
            <div className="d-none d-md-block text-end">
              <p className="mb-0 fw-bold" style={{ lineHeight: '1.2', fontSize: '0.95rem' }}>{user?.fullName || 'Admin User'}</p>
              <small className="text-muted fw-medium" style={{ fontSize: '0.8rem' }}>{user?.role || 'SUPER_ADMIN'}</small>
            </div>
            <div className="rounded-circle overflow-hidden shadow-sm" style={{ width: '44px', height: '44px', border: '2px solid var(--glass-border)' }}>
              <img src={user?.profileImage || "https://ui-avatars.com/api/?name=Admin+User&background=4F46E5&color=fff"} alt="Profile" className="w-100 h-100 object-fit-cover" />
            </div>
          </div>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="position-absolute end-0 mt-2 rounded-3 shadow-lg p-2"
                style={{ width: '200px', zIndex: 1000, backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)' }}
              >
                <button onClick={() => handleNavigation('/profile')} className="btn w-100 text-start border-0 rounded-2 mb-1 d-flex align-items-center gap-2 nav-item-hover" style={{ color: 'var(--text-main)' }}>
                  <UserIcon size={16} /> My Profile
                </button>
                <button onClick={() => handleNavigation('/settings')} className="btn w-100 text-start border-0 rounded-2 mb-2 d-flex align-items-center gap-2 nav-item-hover" style={{ color: 'var(--text-main)' }}>
                  <Settings size={16} /> Settings
                </button>
                <hr className="my-1" style={{ borderColor: 'var(--glass-border)' }} />
                <button onClick={handleLogout} className="btn w-100 text-start border-0 rounded-2 text-danger d-flex align-items-center gap-2 hover-bg-danger">
                  <LogOut size={16} /> Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
