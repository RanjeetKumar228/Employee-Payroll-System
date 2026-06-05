import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import api from '../../services/axiosConfig';
import { Users, Activity, CreditCard, Box } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import GlassCard from '../../components/ui/GlassCard';
import { motion } from 'framer-motion';

const SuperAdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalUsers: 0, totalActivities: 0 });
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const statsRes = await api.get('/dashboard/stats');
        setStats(statsRes.data);

        const actRes = await api.get('/dashboard/activities');
        setActivities(actRes.data);
      } catch (err) {
        console.error("Failed to load dashboard data");
      }
    };
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const statCardsData = [
    { title: "Total Users", value: stats.totalUsers || "1,245", icon: <Users size={48} />, trend: "up", trendValue: "12%", colorClass: "text-primary" },
    { title: "Active Projects", value: "34", icon: <Box size={48} />, trend: "up", trendValue: "8%", colorClass: "text-success" },
    { title: "Total Revenue", value: "₹45,231", icon: <CreditCard size={48} />, trend: "up", trendValue: "23%", colorClass: "text-warning" },
    { title: "System Health", value: "99.9%", icon: <Activity size={48} />, trend: "up", trendValue: "0.1%", colorClass: "text-info" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container-fluid p-0"
    >
      <div className="mb-3 p-3 px-4 border border-light-subtle rounded-4 shadow-sm d-flex justify-content-between align-items-center position-relative z-1" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
        <div>
          <h3 className="fw-bold mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Welcome back, {user?.fullName?.split(' ')[0] || 'Super Admin'}
          </h3>
          <p className="text-muted small mb-0">Master Overview: Here is the entire system's performance.</p>
        </div>

        <div className="d-flex align-items-center gap-4">
          {/* Super Admin 3D Orb/Ring Animation */}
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
                background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(245, 158, 11, 0.15))',
                boxShadow: '0 0 20px rgba(239, 68, 68, 0.3), inset 0 0 12px rgba(255, 255, 255, 0.6)',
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
                <div className="rounded-circle" style={{ width: '22px', height: '22px', background: 'linear-gradient(135deg, #ef4444, #f59e0b)' }}></div>
              </motion.div>
            </motion.div>
          </div>

          <span className="badge bg-danger shadow-sm py-2 px-3">Super Admin Access</span>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {statCardsData.map((card, index) => (
          <motion.div 
            className="col-12 col-md-6 col-xl-3" 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <StatCard {...card} />
          </motion.div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-9">
          <GlassCard className="h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Super Admin</h5>
              <select className="form-select form-select-sm w-auto shadow-none">
                <option>This Year</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="d-flex align-items-center justify-content-center rounded overflow-hidden position-relative" style={{ height: '160px', background: 'linear-gradient(135deg, rgba(243,244,246,0.3) 0%, rgba(229,231,235,0.3) 100%)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="d-flex align-items-end justify-content-between w-100 h-100 px-4 pt-4 pb-2 position-absolute top-0 start-0 opacity-50">
                {[40, 70, 45, 90, 65, 85, 55, 100, 75, 60, 80, 50].map((height, i) => (
                  <motion.div 
                    key={i} 
                    className="bg-primary rounded-top" 
                    style={{ width: '6%' }} 
                    initial={{ height: 0 }} 
                    animate={{ height: `${height}%` }} 
                    transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }} 
                  />
                ))}
              </div>
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ duration: 3, repeat: Infinity }} 
                className="position-relative z-1 d-flex flex-column align-items-center gap-2"
              >
                <div className="bg-white p-3 rounded-circle shadow-sm">
                  <Activity className="text-primary" size={24} />
                </div>
                <p className="text-muted fw-medium mb-0 bg-white px-3 py-1 rounded-pill shadow-sm" style={{ fontSize: '0.85rem' }}>Global Chart</p>
              </motion.div>
            </div>
          </GlassCard>
        </div>
        <div className="col-lg-3">
          <GlassCard className="h-100">
            <h5 className="fw-bold mb-4">Global Activities</h5>
            <div className="d-flex flex-column gap-3">
              {activities.length > 0 ? (
                activities.slice(0, 5).map((act, idx) => (
                  <motion.div 
                    key={idx} 
                    className="d-flex gap-3 align-items-start p-2 rounded-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="bg-primary-subtle text-primary rounded-circle p-2 d-flex align-items-center justify-content-center shadow-sm">
                      <Activity size={16} />
                    </div>
                    <div>
                      <p className="mb-0 fw-medium" style={{ fontSize: '0.9rem' }}>{act.action}</p>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {new Date(act.timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </small>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center text-muted py-4 opacity-75">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                    <Activity size={32} className="mb-2" />
                  </motion.div>
                  <p className="mb-0">No recent activity</p>
                </div>
              )}
            </div>
            <button className="btn btn-link w-100 mt-3 text-decoration-none">View All Global Logs</button>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default SuperAdminDashboard;
