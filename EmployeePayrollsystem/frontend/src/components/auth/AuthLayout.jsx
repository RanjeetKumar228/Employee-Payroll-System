import React from 'react';
import { motion } from 'framer-motion';
import AuthBackground3D from './AuthBackground3D';

const AuthLayout = ({ children, title, subtitle, isLogin }) => {
  return (
    <div className="position-relative min-vh-100 d-flex align-items-center justify-content-center overflow-hidden">
      {/* High-Tech 3D Animated Background */}
      <AuthBackground3D />
      
      {/* Main Content Wrapper */}
      <div className="container position-relative z-1 py-5">
        <div className="row align-items-center justify-content-center g-5">
          
          {/* Left Side: Branding / Marketing (Visible on lg screens) */}
          <div className="col-lg-6 d-none d-lg-block text-center text-lg-start pe-lg-5">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm mb-4 border border-light" style={{ width: '60px', height: '60px' }}>
                <div className="rounded-circle" style={{ width: '30px', height: '30px', background: 'linear-gradient(135deg, #6366F1 0%, #14B8A6 100%)' }}></div>
              </div>
              <h1 className="fw-bold mb-3 display-4 text-white" style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-1px' }}>
                Build the future <br />
                <span style={{ background: 'linear-gradient(135deg, #6366F1 0%, #14B8A6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  with confidence.
                </span>
              </h1>
              <p className="text-white opacity-75 fs-5 mb-5 pe-5 fw-light" style={{ lineHeight: '1.6' }}>
                Join thousands of forward-thinking teams utilizing our premium, secure, and lightning-fast SaaS architecture.
              </p>
              
              <div className="d-flex gap-4 align-items-center bg-white bg-opacity-50 p-3 rounded-4 shadow-sm border border-light d-inline-flex backdrop-blur">
                <div className="d-flex -space-x-2">
                  <img className="rounded-circle border border-2 border-white shadow-sm" src="https://ui-avatars.com/api/?name=Alex&background=E0E7FF&color=3730A3" width="40" height="40" alt="Avatar" />
                  <img className="rounded-circle border border-2 border-white shadow-sm" src="https://ui-avatars.com/api/?name=Sarah&background=CCFBF1&color=115E59" width="40" height="40" alt="Avatar" style={{ marginLeft: '-10px' }} />
                  <img className="rounded-circle border border-2 border-white shadow-sm" src="https://ui-avatars.com/api/?name=John&background=FEE2E2&color=991B1B" width="40" height="40" alt="Avatar" style={{ marginLeft: '-10px' }} />
                </div>
                <div>
                  <div className="d-flex text-warning mb-1" style={{ fontSize: '14px' }}>
                    {'★★★★★'}
                  </div>
                  <small className="text-muted fw-semibold">Loved by 10,000+ users</small>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Right Side: Auth Form */}
          <div className="col-12 col-md-8 col-lg-5 col-xl-4">
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
            >
              <div className="p-4 p-sm-5 position-relative overflow-hidden shadow-lg" style={{ background: 'var(--glass-bg)', backdropFilter: 'blur(24px)', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                <div className="text-center mb-4">
                  <h3 className="fw-bold mb-1" style={{ fontFamily: 'Outfit, sans-serif', color: 'var(--text-main)' }}>{title}</h3>
                  <p className="text-muted small mb-0">{subtitle}</p>
                </div>
                
                {children}
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
