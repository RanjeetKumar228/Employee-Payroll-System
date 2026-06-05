import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import GlassCard from '../../components/ui/GlassCard';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);

  const statCardsData = [
    { title: "Managed Users", value: "842", icon: <Users size={48} />, trend: "up", trendValue: "5%", colorClass: "text-indigo" },
    { title: "Pending Approvals", value: "12", icon: <Clock size={48} />, trend: "down", trendValue: "2%", colorClass: "text-warning" },
    { title: "Processed Requests", value: "156", icon: <CheckCircle size={48} />, trend: "up", trendValue: "18%", colorClass: "text-success" },
    { title: "Reports Generated", value: "45", icon: <FileText size={48} />, trend: "up", trendValue: "10%", colorClass: "text-info" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="container-fluid p-0">
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <div>
          <h3 className="fw-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>Welcome back, {user?.fullName?.split(' ')[0] || 'Admin'}</h3>
          <p className="text-muted">Admin Overview: Monitor users and system workflows.</p>
        </div>
        <span className="badge bg-primary">Admin Access</span>
      </div>

      <div className="row g-4 mb-4">
        {statCardsData.map((card, index) => (
          <div className="col-12 col-md-6 col-xl-3" key={index}>
            <StatCard {...card} />
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-12">
          <GlassCard>
            <h5 className="fw-bold mb-4">Recent User Registrations</h5>
            <div className="table-responsive">
              <table className="table table-borderless align-middle mb-0">
                <thead className="border-bottom">
                  <tr>
                    <th className="text-muted small fw-medium pb-3">USER</th>
                    <th className="text-muted small fw-medium pb-3">ROLE</th>
                    <th className="text-muted small fw-medium pb-3">STATUS</th>
                    <th className="text-muted small fw-medium pb-3">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td colSpan="4" className="text-center py-4 text-muted">Placeholder for admin-level user list</td></tr>
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
