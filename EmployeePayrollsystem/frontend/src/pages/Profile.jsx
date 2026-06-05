import React, { useContext, useState, useEffect, useRef } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Camera, Mail, Shield, User as UserIcon } from 'lucide-react';
import api from '../services/axiosConfig';
import BubbleBackground from '../components/ui/BubbleBackground';
const SecurityBadge = () => (
  <GlassCard className="h-100 d-flex flex-column align-items-center justify-content-center position-relative overflow-hidden">
    <h5 className="fw-bold mb-5 position-relative z-1">Account Health</h5>
    
    <div style={{ perspective: '1000px' }} className="my-4">
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        style={{
          width: '120px',
          height: '120px',
          borderRadius: '25%',
          background: 'linear-gradient(135deg, #6366f1, #ec4899)',
          boxShadow: '0 20px 40px rgba(99, 102, 241, 0.4), inset 0 0 20px rgba(255,255,255,0.6)',
          transformStyle: 'preserve-3d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Shield size={60} color="white" style={{ transform: 'translateZ(40px)' }} />
      </motion.div>
    </div>

    <div className="text-center position-relative z-1 mt-4">
      <h3 className="fw-bold text-success mb-1">Excellent</h3>
      <p className="text-muted small">Your account is fully secured</p>
    </div>
    
    {/* Floating background 3D shapes */}
    <motion.div 
      animate={{ y: [-15, 15, -15], rotateX: [0, 180, 360], rotateY: [0, 180, 360] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      style={{
        position: 'absolute', top: '15%', right: '10%', width: '40px', height: '40px',
        border: '3px solid rgba(236, 72, 153, 0.3)', borderRadius: '12px', transformStyle: 'preserve-3d'
      }}
    />
    <motion.div 
      animate={{ y: [15, -15, 15], rotateX: [360, 180, 0], rotateZ: [0, 180, 360] }}
      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      style={{
        position: 'absolute', bottom: '20%', left: '10%', width: '30px', height: '30px',
        border: '3px solid rgba(99, 102, 241, 0.3)', borderRadius: '50%', transformStyle: 'preserve-3d'
      }}
    />
  </GlassCard>
);

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({ fullName: user?.fullName || '', email: user?.email || '', currentPassword: '', newPassword: '', profileImage: user?.profileImage || '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, fullName: user.fullName || '', email: user.email || '', profileImage: user.profileImage || '' }));
    }
  }, [user]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await api.put('/users/profile', { 
        fullName: formData.fullName,
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        profileImage: formData.profileImage
      });
      setUser(response.data);
      setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '' }));
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'danger', text: error.response?.data?.error || 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="container-fluid p-0 position-relative z-0">
      
      <BubbleBackground />

      <div className="mb-3 p-2 px-3 border border-light-subtle rounded-4 shadow-sm position-relative z-1" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
        <h3 className="fw-bold mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>My Profile</h3>
        <p className="text-muted small mb-0">Manage your account details and preferences.</p>
      </div>

      <div className="row g-2 position-relative z-1">
        {/* Left Column: Avatar */}
        <div className="col-12 col-lg-4 col-xl-3">
          <GlassCard className="text-center h-100">
            <div className="position-relative d-inline-block mb-2 mt-2">
              <img 
                src={formData.profileImage || user?.profileImage || `https://ui-avatars.com/api/?name=${user?.fullName || 'User'}&background=4F46E5&color=fff`} 
                alt="Profile" 
                className="rounded-circle border border-4 border-white shadow-lg" 
                style={{ width: '100px', height: '100px', objectFit: 'cover', backgroundColor: '#f8f9fa' }} 
              />
              <input 
                type="file" 
                accept="image/*" 
                className="d-none" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
              />
              <button 
                type="button"
                className="btn btn-primary rounded-circle position-absolute shadow p-2 d-flex align-items-center justify-content-center" 
                style={{ bottom: '5px', right: '5px' }}
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera size={18} />
              </button>
            </div>
            
            <h4 className="fw-bold mb-1">{user?.fullName || 'Admin User'}</h4>
            <span className="badge bg-primary-subtle text-primary mb-2 px-3 py-1 rounded-pill">
              {user?.role || 'SUPER_ADMIN'}
            </span>
            
            <hr className="opacity-25" />
            
            <div className="d-flex justify-content-around text-center mt-2">
              <div>
                <h5 className="fw-bold mb-0">84</h5>
                <small className="text-muted">Tasks</small>
              </div>
              <div>
                <h5 className="fw-bold mb-0">12</h5>
                <small className="text-muted">Projects</small>
              </div>
              <div>
                <h5 className="fw-bold mb-0">4.9</h5>
                <small className="text-muted">Rating</small>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Middle Column: Settings Form */}
        <div className="col-12 col-lg-8 col-xl-6">
          <GlassCard className="h-100">
            <h5 className="fw-bold mb-2">Personal Information</h5>
            
            {message.text && <div className={`alert alert-${message.type} p-2 text-center mb-2`} style={{ fontSize: '0.85rem' }}>{message.text}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <label className="form-label text-muted small fw-medium mb-1">Full Name</label>
                  <div className="position-relative">
                    <UserIcon size={18} className="position-absolute top-50 translate-middle-y ms-3 text-muted" />
                    <input type="text" name="fullName" className="form-control form-control-custom ps-5" value={formData.fullName} onChange={handleChange} />
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted small fw-medium mb-1">Email Address</label>
                  <div className="position-relative">
                    <Mail size={18} className="position-absolute top-50 translate-middle-y ms-3 text-muted" />
                    <input type="email" name="email" className="form-control form-control-custom ps-5" value={formData.email} onChange={handleChange} />
                  </div>
                </div>
              </div>

              <h5 className="fw-bold mb-2 mt-3">Security</h5>
              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <label className="form-label text-muted small fw-medium mb-1">Current Password</label>
                  <div className="position-relative">
                    <Shield size={18} className="position-absolute top-50 translate-middle-y ms-3 text-muted" />
                    <input type="password" name="currentPassword" value={formData.currentPassword} onChange={handleChange} className="form-control form-control-custom ps-5" placeholder="••••••••" />
                  </div>
                </div>
                <div className="col-md-6">
                  <label className="form-label text-muted small fw-medium mb-1">New Password</label>
                  <div className="position-relative">
                    <Shield size={18} className="position-absolute top-50 translate-middle-y ms-3 text-muted" />
                    <input type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} className="form-control form-control-custom ps-5" placeholder="••••••••" />
                  </div>
                </div>
              </div>

              <div className="text-end mt-3">
                <button type="button" className="btn btn-light me-3 px-4" onClick={() => {
                  setFormData({ fullName: user?.fullName || '', email: user?.email || '', currentPassword: '', newPassword: '' });
                  setMessage({ type: '', text: '' });
                }}>Cancel</button>
                <button type="submit" className="btn btn-primary-custom px-4" disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm" /> : 'Save Changes'}
                </button>
              </div>
            </form>
          </GlassCard>
        </div>

        {/* Right Column: 3D Animation */}
        <div className="col-12 col-xl-3">
          <SecurityBadge />
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
