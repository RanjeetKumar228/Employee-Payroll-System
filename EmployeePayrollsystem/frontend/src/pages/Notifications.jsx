import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, BellOff, Trash2, CheckCheck, Info, AlertTriangle, Sparkles, IndianRupee, Settings } from 'lucide-react';
import { NotificationContext } from '../contexts/NotificationContext';
import GlassCard from '../components/ui/GlassCard';

const Notifications = () => {
  const { 
    notifications, 
    addNotification, 
    markAsRead, 
    markAllAsRead, 
    clearAll, 
    removeNotification 
  } = useContext(NotificationContext);

  const getIcon = (type) => {
    switch (type) {
      case 'payroll':
        return <div className="p-2 rounded bg-success-subtle text-success"><IndianRupee size={20} /></div>;
      case 'system':
        return <div className="p-2 rounded bg-danger-subtle text-danger"><AlertTriangle size={20} /></div>;
      case 'settings':
        return <div className="p-2 rounded bg-info-subtle text-info"><Settings size={20} /></div>;
      default:
        return <div className="p-2 rounded bg-primary-subtle text-primary"><Info size={20} /></div>;
    }
  };

  const handleSimulate = (type) => {
    if (type === 'payroll') {
      addNotification(
        'Payroll processed successfully',
        'Monthly payroll for June 2026 has been processed and is ready for dispersal.',
        'payroll'
      );
    } else if (type === 'system') {
      addNotification(
        'System update completed',
        'Database migration completed successfully. API latency reduced by 15%.',
        'system'
      );
    } else {
      addNotification(
        'Security settings modified',
        'Your profile security configuration was successfully updated from IP 192.168.1.1.',
        'settings'
      );
    }
  };

  const unreadCount = notifications.filter(n => n.status === 'UNREAD').length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="container-fluid px-0"
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Notifications</h3>
          <p className="text-muted mb-0">Manage and view system alerts and payroll logs.</p>
        </div>
        
        {notifications.length > 0 && (
          <div className="d-flex gap-2">
            <button 
              onClick={markAllAsRead} 
              className="btn btn-primary-custom py-2 px-3 d-flex align-items-center gap-2"
              style={{ fontSize: '0.9rem' }}
            >
              <CheckCheck size={16} /> Mark all read
            </button>
            <button 
              onClick={clearAll} 
              className="btn btn-outline-danger py-2 px-3 d-flex align-items-center gap-2"
              style={{ borderRadius: '8px', fontSize: '0.9rem' }}
            >
              <Trash2 size={16} /> Clear all
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {notifications.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="d-flex flex-column align-items-center justify-content-center text-center p-5 border-0" style={{ minHeight: '400px' }}>
              <div 
                className="position-relative mb-4 d-flex align-items-center justify-content-center"
                style={{ width: '90px', height: '90px' }}
              >
                {/* Glow Ring */}
                <div 
                  className="position-absolute rounded-circle bg-primary opacity-10 animate-pulse" 
                  style={{ width: '100%', height: '100%', filter: 'blur(8px)' }}
                ></div>
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center text-primary shadow-sm"
                  style={{ width: '70px', height: '70px', background: 'var(--bg-main)', border: '1px solid var(--glass-border)' }}
                >
                  <BellOff size={32} style={{ color: 'var(--accent-indigo)' }} />
                </div>
              </div>
              
              <h4 className="fw-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Nothing to show as notification</h4>
              <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '480px', fontSize: '0.95rem', lineHeight: '1.6' }}>
                You are completely caught up! There are no unread notifications or system logs to show at this time.
              </p>

              {/* Simulation Hub */}
              <div className="p-4 rounded-3 w-100 shadow-sm border" style={{ maxWidth: '550px', backgroundColor: 'var(--bg-main)', borderColor: 'var(--glass-border)' }}>
                <p className="fw-semibold text-center mb-3 small d-flex align-items-center justify-content-center gap-2" style={{ color: 'var(--accent-indigo)' }}>
                  <Sparkles size={14} /> Interactive Simulation Hub
                </p>
                <div className="d-flex flex-wrap justify-content-center gap-2">
                  <button 
                    onClick={() => handleSimulate('payroll')} 
                    className="btn btn-sm btn-outline-success px-3 py-2"
                    style={{ borderRadius: '8px', fontSize: '0.85rem' }}
                  >
                    + Simulate Payroll Alert
                  </button>
                  <button 
                    onClick={() => handleSimulate('system')} 
                    className="btn btn-sm btn-outline-danger px-3 py-2"
                    style={{ borderRadius: '8px', fontSize: '0.85rem' }}
                  >
                    + Simulate System Update
                  </button>
                  <button 
                    onClick={() => handleSimulate('settings')} 
                    className="btn btn-sm btn-outline-primary px-3 py-2"
                    style={{ borderRadius: '8px', fontSize: '0.85rem' }}
                  >
                    + Simulate Security Log
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div 
            key="list-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="row g-3"
          >
            <div className="col-12">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="small text-muted fw-semibold">
                  Showing {notifications.length} notifications ({unreadCount} unread)
                </span>
                <span className="small text-muted">
                  Click on an alert to mark it as read.
                </span>
              </div>
            </div>
            
            {notifications.map((notif) => (
              <motion.div 
                key={notif.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.2 }}
                className="col-12"
              >
                <GlassCard 
                  className={`p-3 d-flex justify-content-between align-items-center transition-all cursor-pointer ${notif.status === 'UNREAD' ? 'bg-primary-subtle border-start border-3 border-primary' : ''}`}
                  onClick={() => markAsRead(notif.id)}
                  style={{ borderRadius: '12px' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    {getIcon(notif.type)}
                    <div>
                      <div className="d-flex align-items-center gap-2">
                        <h6 className={`mb-1 ${notif.status === 'UNREAD' ? 'fw-bold' : 'fw-semibold'}`} style={{ color: 'var(--text-main)' }}>
                          {notif.title}
                        </h6>
                        {notif.status === 'UNREAD' && (
                          <span className="badge bg-primary rounded-pill" style={{ fontSize: '0.65rem' }}>New</span>
                        )}
                      </div>
                      <p className="mb-0 text-muted small" style={{ fontSize: '0.9rem' }}>{notif.message}</p>
                      <small className="text-muted d-block mt-1" style={{ fontSize: '0.75rem' }}>
                        {new Date(notif.createdAt).toLocaleString()}
                      </small>
                    </div>
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeNotification(notif.id);
                    }}
                    className="btn rounded-circle p-2 text-danger hover-bg-danger d-flex align-items-center justify-content-center"
                    style={{ width: '36px', height: '36px', border: '1px solid transparent' }}
                    title="Remove alert"
                  >
                    <Trash2 size={16} />
                  </button>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Notifications;
