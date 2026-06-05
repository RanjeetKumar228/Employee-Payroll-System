import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Bell, Globe, Lock, User as UserIcon, Settings as SettingsIcon } from 'lucide-react';
import BubbleBackground from '../components/ui/BubbleBackground';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('account');

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="container-fluid p-0 position-relative z-0">
      <BubbleBackground />
      
      <div className="mb-4 p-3 border border-light-subtle rounded-4 shadow-sm position-relative z-1 d-flex justify-content-between align-items-center" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
        <div>
          <h3 className="fw-bold mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Settings</h3>
          <p className="text-muted small mb-0">Configure your system preferences and security.</p>
        </div>
        <div style={{ perspective: '800px' }} className="d-none d-sm-flex align-items-center justify-content-center me-3">
          <motion.div
            animate={{ rotateY: [0, 360], rotateX: [0, 20, 0, -20, 0] }}
            transition={{ rotateY: { duration: 8, repeat: Infinity, ease: "linear" }, rotateX: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.15), rgba(6, 182, 212, 0.15))',
              boxShadow: '0 0 20px rgba(79, 70, 229, 0.3), inset 0 0 12px rgba(255, 255, 255, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              transformStyle: 'preserve-3d'
            }}
          >
            <motion.div 
              animate={{ rotateZ: 360 }} 
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }} 
              style={{ transform: 'translateZ(15px)' }}
              className="bg-white rounded-circle p-1 shadow-sm d-flex align-items-center justify-content-center"
            >
              <SettingsIcon size={20} className="text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="row g-4 position-relative z-1">
        <div className="col-12 col-md-6 col-lg-5 col-xl-4 d-flex">
          <GlassCard className="p-3 w-100 h-100">
            <div className="nav flex-column nav-pills">
              <button 
                onClick={() => setActiveTab('account')}
                className={`nav-link text-start px-4 py-3 mb-2 w-100 d-flex align-items-center justify-content-start gap-3 rounded-3 ${activeTab === 'account' ? 'active shadow-sm' : 'text-muted hover-bg-light'}`}
                style={activeTab === 'account' ? { background: 'linear-gradient(135deg, var(--accent-indigo), var(--accent-purple))', color: 'white' } : {}}
              >
                <div style={{ width: '24px', display: 'flex', justifyContent: 'center' }}>
                  <UserIcon size={20} />
                </div>
                <span className="fw-medium">Account</span>
              </button>
              <button 
                onClick={() => setActiveTab('security')}
                className={`nav-link text-start px-4 py-3 mb-2 w-100 d-flex align-items-center justify-content-start gap-3 rounded-3 ${activeTab === 'security' ? 'active shadow-sm' : 'text-muted hover-bg-light'}`}
                style={activeTab === 'security' ? { background: 'linear-gradient(135deg, var(--accent-indigo), var(--accent-purple))', color: 'white' } : {}}
              >
                <div style={{ width: '24px', display: 'flex', justifyContent: 'center' }}>
                  <Lock size={20} />
                </div>
                <span className="fw-medium">Security</span>
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`nav-link text-start px-4 py-3 mb-2 w-100 d-flex align-items-center justify-content-start gap-3 rounded-3 ${activeTab === 'notifications' ? 'active shadow-sm' : 'text-muted hover-bg-light'}`}
                style={activeTab === 'notifications' ? { background: 'linear-gradient(135deg, var(--accent-indigo), var(--accent-purple))', color: 'white' } : {}}
              >
                <div style={{ width: '24px', display: 'flex', justifyContent: 'center' }}>
                  <Bell size={20} />
                </div>
                <span className="fw-medium">Notifications</span>
              </button>
              <button 
                onClick={() => setActiveTab('preferences')}
                className={`nav-link text-start px-4 py-3 w-100 d-flex align-items-center justify-content-start gap-3 rounded-3 ${activeTab === 'preferences' ? 'active shadow-sm' : 'text-muted hover-bg-light'}`}
                style={activeTab === 'preferences' ? { background: 'linear-gradient(135deg, var(--accent-indigo), var(--accent-purple))', color: 'white' } : {}}
              >
                <div style={{ width: '24px', display: 'flex', justifyContent: 'center' }}>
                  <Globe size={20} />
                </div>
                <span className="fw-medium">Preferences</span>
              </button>
            </div>
          </GlassCard>
        </div>

        <div className="col-12 col-md-6 col-lg-7 col-xl-8 d-flex">
          <GlassCard className="w-100 h-100 min-vh-50 p-4">
            {activeTab === 'account' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="d-flex flex-column flex-md-row justify-content-between align-items-center h-100 p-2">
                <div className="mb-4 mb-md-0">
                  <h5 className="fw-bold mb-3">Account Settings</h5>
                  <p className="text-muted mb-4">These settings are managed in your Profile page.</p>
                  <button className="btn btn-primary-custom px-4 shadow-sm" style={{ background: 'linear-gradient(135deg, var(--accent-indigo), var(--accent-purple))', color: 'white' }}>Go to Profile</button>
                </div>
                
                {/* 3D User Profile Card Animation */}
                <div style={{ perspective: '1000px' }} className="d-none d-md-block me-md-5">
                  <motion.div
                    animate={{ rotateY: [0, 360] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    style={{
                      width: '140px',
                      height: '180px',
                      background: 'linear-gradient(135deg, rgba(79,70,229,0.1), rgba(6,182,212,0.1))',
                      borderRadius: '16px',
                      border: '1px solid rgba(255,255,255,0.4)',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.1), inset 0 0 20px rgba(255,255,255,0.6)',
                      transformStyle: 'preserve-3d',
                      position: 'relative'
                    }}
                    className="d-flex flex-column align-items-center justify-content-center p-3"
                  >
                    <motion.div style={{ transform: 'translateZ(30px)' }} className="bg-white rounded-circle p-3 shadow-sm mb-3 border border-light">
                      <UserIcon size={36} className="text-primary" />
                    </motion.div>
                    <motion.div style={{ transform: 'translateZ(20px)', height: '8px' }} className="w-75 bg-primary rounded-pill mb-2 opacity-50"></motion.div>
                    <motion.div style={{ transform: 'translateZ(15px)', height: '6px' }} className="w-50 bg-info rounded-pill opacity-50"></motion.div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h5 className="fw-bold mb-4">Security Preferences</h5>
                <div className="d-flex justify-content-between align-items-center mb-4 p-3 border rounded">
                  <div>
                    <h6 className="mb-1 fw-bold">Two-Factor Authentication</h6>
                    <p className="mb-0 text-muted small">Add an extra layer of security to your account.</p>
                  </div>
                  <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" role="switch" style={{ transform: 'scale(1.5)' }} />
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center p-3 border rounded">
                  <div>
                    <h6 className="mb-1 fw-bold">Login History</h6>
                    <p className="mb-0 text-muted small">View active sessions and login history.</p>
                  </div>
                  <button className="btn btn-light border">View Logs</button>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h5 className="fw-bold mb-4">Notification Preferences</h5>
                
                <h6 className="fw-bold mb-3 mt-4">Email Notifications</h6>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" defaultChecked />
                  <label className="form-check-label text-muted">Weekly Summary Reports</label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" defaultChecked />
                  <label className="form-check-label text-muted">New Feature Announcements</label>
                </div>

                <h6 className="fw-bold mb-3 mt-4">Push Notifications</h6>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" defaultChecked />
                  <label className="form-check-label text-muted">Direct Messages</label>
                </div>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label text-muted">System Alerts</label>
                </div>
              </motion.div>
            )}

            {activeTab === 'preferences' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h5 className="fw-bold mb-4">System Preferences</h5>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-medium">Language</label>
                    <select className="form-select bg-transparent border-opacity-50 text-muted">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-medium">Timezone</label>
                    <select className="form-select bg-transparent border-opacity-50 text-muted">
                      <option>(GMT-05:00) Eastern Time</option>
                      <option>(GMT-08:00) Pacific Time</option>
                      <option>(GMT+00:00) UTC</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary-custom mt-4 px-4">Save Preferences</button>
              </motion.div>
            )}
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;
