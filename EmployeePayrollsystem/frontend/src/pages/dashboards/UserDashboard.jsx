import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { Briefcase, Calendar, IndianRupee, Clock, Star } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import GlassCard from '../../components/ui/GlassCard';
import { motion } from 'framer-motion';
import BubbleBackground from '../../components/ui/BubbleBackground';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const UserDashboard = () => {
  const { user } = useContext(AuthContext);

  const activities = [
    { date: "Today, 09:00 AM", title: "Clocked in for shift", status: "Completed", type: "time", color: "success" },
    { date: "Yesterday, 14:30 PM", title: "Leave Request (Sick leave)", status: "Pending", type: "leave", color: "warning" },
    { date: "Oct 25, 2023", title: "October Payroll Generated", status: "Processed", type: "payroll", color: "info" },
    { date: "Oct 22, 2023", title: "Completed Security Training", status: "Verified", type: "task", color: "primary" }
  ];

  const getActivityIcon = (type, color) => {
    switch (type) {
      case 'time': return <Clock size={22} className={`text-${color}`} />;
      case 'leave': return <Calendar size={22} className={`text-${color}`} />;
      case 'payroll': return <IndianRupee size={22} className={`text-${color}`} />;
      case 'task': return <Briefcase size={22} className={`text-${color}`} />;
      default: return <Clock size={22} className={`text-${color}`} />;
    }
  };

  const statCardsData = [
    { title: "Upcoming Payslip", value: "₹3,240", icon: <IndianRupee size={36} />, trend: "up", trendValue: "On track", colorClass: "text-success" },
    { title: "Pending Leaves", value: "3 Days", icon: <Calendar size={36} />, trend: "down", trendValue: "Used 10", colorClass: "text-warning" },
    { title: "Logged Hours", value: "156h", icon: <Clock size={36} />, trend: "up", trendValue: "This Month", colorClass: "text-info" },
    { title: "Projects", value: "4", icon: <Briefcase size={36} />, trend: "up", trendValue: "Active", colorClass: "text-primary" },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="container-fluid p-0 position-relative z-0"
    >
      <BubbleBackground />

      <motion.div variants={itemVariants} className="mb-3 p-2 px-3 border border-light-subtle rounded-4 shadow-sm d-flex justify-content-between align-items-center position-relative z-1" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
        <div>
          <h4 className="fw-bold mb-0" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {(() => {
              const hour = new Date().getHours();
              if (hour < 12) return 'Good morning';
              if (hour < 18) return 'Good afternoon';
              return 'Good evening';
            })()}, {user?.fullName?.split(' ')[0] || 'User'}
          </h4>
          <p className="text-muted small mb-0" style={{ fontSize: '0.8rem' }}>Personal Dashboard: Track your performance, payroll, and activities.</p>
        </div>
        
        <div className="d-flex align-items-center gap-4">
          {/* Sleek 3D Animated Ring */}
          <div style={{ perspective: '800px' }} className="d-none d-sm-flex align-items-center justify-content-center">
            <motion.div
              animate={{ rotateY: [0, 360], rotateX: [0, 15, 0, -15, 0] }}
              transition={{ rotateY: { duration: 10, repeat: Infinity, ease: "linear" }, rotateX: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(236, 72, 153, 0.15))',
                boxShadow: '0 0 20px rgba(168, 85, 247, 0.3), inset 0 0 12px rgba(255, 255, 255, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.5)',
                transformStyle: 'preserve-3d'
              }}
            >
              <motion.div 
                animate={{ rotateZ: 360 }} 
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }} 
                style={{ transform: 'translateZ(15px)' }}
                className="bg-white rounded-circle p-1 shadow-sm d-flex align-items-center justify-content-center"
              >
                <div className="bg-gradient-primary rounded-circle" style={{ width: '18px', height: '18px', background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}></div>
              </motion.div>
            </motion.div>
          </div>

          <motion.span whileHover={{ scale: 1.1 }} className="badge bg-secondary px-3 py-1 rounded-pill shadow-sm">
            {user?.role || 'Employee'}
          </motion.span>
        </div>
      </motion.div>

      <div className="row g-2 mb-2 position-relative z-1">
        {statCardsData.map((card, index) => (
          <motion.div variants={itemVariants} className="col-12 col-md-6 col-xl-3 d-flex" key={index}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-100 h-100">
              <StatCard {...card} />
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="row g-2 position-relative z-1">
        <motion.div variants={itemVariants} className="col-12 col-lg-8">
          <GlassCard className="h-100 p-2 px-3">
            <h6 className="fw-bold mb-2">Recent Activities</h6>
            <div className="pe-1">
              <div className="d-flex flex-column gap-1 pb-1">
                {activities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.01, x: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}
                    className="d-flex align-items-center p-1 px-2 rounded-3 border border-light-subtle shadow-sm position-relative overflow-hidden"
                    style={{ backgroundColor: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}
                  >
                    {/* Subtle left border accent */}
                    <div className={`position-absolute top-0 bottom-0 start-0 bg-${activity.color}`} style={{ width: '3px' }}></div>

                    <div className={`bg-${activity.color}-subtle p-2 rounded-circle ms-1 me-2 d-flex align-items-center justify-content-center shadow-sm`}>
                      {getActivityIcon(activity.type, activity.color)}
                    </div>

                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-0" style={{ fontSize: '0.85rem' }}>{activity.title}</h6>
                      <small className="text-muted d-flex align-items-center gap-1" style={{ fontSize: '0.7rem' }}>
                        <Clock size={12} /> {activity.date}
                      </small>
                    </div>

                    <div>
                      <span className={`badge bg-${activity.color}-subtle text-${activity.color} px-3 py-2 rounded-pill shadow-sm fw-bold`}>
                        {activity.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants} className="col-12 col-lg-4">
          <GlassCard className="h-100 p-2 px-3">
            <h6 className="fw-bold mb-2">Upcoming Tasks</h6>
            <div className="d-flex flex-column gap-1">
              <motion.div whileHover={{ x: 5, scale: 1.01, backgroundColor: 'rgba(255,255,255,0.08)' }} transition={{ type: 'spring', stiffness: 300 }} className="p-2 rounded-3 border border-light-subtle shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.02)', cursor: 'pointer' }}>
                <h6 className="fw-bold mb-0" style={{ fontSize: '0.85rem' }}>Q4 Performance Review</h6>
                <p className="text-muted" style={{ fontSize: '0.7rem', marginBottom: 0 }}>Nov 15, 2023</p>
              </motion.div>
              <motion.div whileHover={{ x: 5, scale: 1.01, backgroundColor: 'rgba(255,255,255,0.08)' }} transition={{ type: 'spring', stiffness: 300 }} className="p-2 rounded-3 border border-light-subtle shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.02)', cursor: 'pointer' }}>
                <h6 className="fw-bold mb-0" style={{ fontSize: '0.85rem' }}>Project Alpha Launch</h6>
                <p className="text-muted" style={{ fontSize: '0.7rem', marginBottom: 0 }}>Nov 30, 2023</p>
              </motion.div>
              <motion.div whileHover={{ x: 5, scale: 1.01, backgroundColor: 'rgba(255,255,255,0.08)' }} transition={{ type: 'spring', stiffness: 300 }} className="p-2 rounded-3 border border-light-subtle shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.02)', cursor: 'pointer' }}>
                <h6 className="fw-bold mb-0" style={{ fontSize: '0.85rem' }}>Submit Timesheet</h6>
                <p className="text-muted" style={{ fontSize: '0.7rem', marginBottom: 0 }}>Every Friday</p>
              </motion.div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default UserDashboard;
