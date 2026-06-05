import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { AlertTriangle, MessageSquare, ShieldAlert, CheckSquare } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import GlassCard from '../../components/ui/GlassCard';
import { motion } from 'framer-motion';

const ModeratorDashboard = () => {
  const { user } = useContext(AuthContext);

  const statCardsData = [
    { title: "Reported Content", value: "24", icon: <AlertTriangle size={36} />, trend: "down", trendValue: "12%", colorClass: "text-danger" },
    { title: "Active Discussions", value: "89", icon: <MessageSquare size={36} />, trend: "up", trendValue: "5%", colorClass: "text-primary" },
    { title: "Resolved Issues", value: "156", icon: <CheckSquare size={36} />, trend: "up", trendValue: "18%", colorClass: "text-success" },
    { title: "Security Alerts", value: "2", icon: <ShieldAlert size={36} />, trend: "down", trendValue: "50%", colorClass: "text-warning" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="container-fluid p-0">
      <div className="mb-3 p-3 px-4 border border-light-subtle rounded-4 shadow-sm d-flex justify-content-between align-items-center position-relative z-1" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
        <div>
          <h3 className="fw-bold mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Welcome back, {user?.fullName?.split(' ')[0] || 'Moderator'}</h3>
          <p className="text-muted small mb-0">Moderator Overview: Review content and manage user reports.</p>
        </div>

        <div className="d-flex align-items-center gap-4">
          <div style={{ perspective: '800px' }} className="d-none d-sm-flex align-items-center justify-content-center">
            <motion.div
              animate={{ rotateY: [0, 360], rotateX: [0, -15, 0, 15, 0] }}
              transition={{ rotateY: { duration: 12, repeat: Infinity, ease: "linear" }, rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" } }}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(79, 70, 229, 0.15))',
                boxShadow: '0 0 20px rgba(139, 92, 246, 0.3), inset 0 0 12px rgba(255, 255, 255, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.5)',
                transformStyle: 'preserve-3d'
              }}
            >
              <motion.div 
                animate={{ rotateZ: -360 }} 
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }} 
                style={{ transform: 'translateZ(15px)' }}
                className="bg-white rounded-circle p-1 shadow-sm d-flex align-items-center justify-content-center"
              >
                <div className="rounded-circle" style={{ width: '22px', height: '22px', background: 'linear-gradient(135deg, #8b5cf6, #4f46e5)' }}></div>
              </motion.div>
            </motion.div>
          </div>
          <span className="badge shadow-sm py-2 px-3" style={{ backgroundColor: 'var(--accent-purple)' }}>Moderator Access</span>
        </div>
      </div>

      <div className="row g-2 mb-2">
        {statCardsData.map((card, index) => (
          <div className="col-12 col-md-6 col-xl-3" key={index}>
            <StatCard {...card} />
          </div>
        ))}
      </div>

      <div className="row g-2">
        <div className="col-12">
          <GlassCard>
            <h5 className="fw-bold mb-4">Moderation Queue</h5>
            <div className="text-center py-5 text-muted">
              <ShieldAlert size={48} className="mb-3 opacity-50" />
              <p>No pending reports in the queue. Great job!</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default ModeratorDashboard;
