import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, icon, trend, trendValue, colorClass }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="glass-card p-4 h-100 position-relative overflow-hidden"
    >
      <div className={`position-absolute top-0 end-0 p-3 opacity-25 ${colorClass}`}>
        {icon}
      </div>

      <div className="d-flex flex-column h-100 justify-content-between position-relative z-1">
        <div>
          <p className="text-muted fw-medium mb-1 fs-6">{title}</p>
          <h3 className="fw-bold mb-0" style={{ fontFamily: 'Outfit, sans-serif' }}>{value}</h3>
        </div>

        <div className="mt-3 d-flex align-items-center">
          <span className={`badge ${trend === 'up' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'} rounded-pill px-2 py-1 d-flex align-items-center gap-1`}>
            {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {trendValue}
          </span>
          <span className="text-muted ms-2 fs-7" style={{ fontSize: '0.8rem' }}>vs last month</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
