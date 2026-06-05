import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PasswordStrengthMeter = ({ password }) => {
  const [strength, setStrength] = useState(0);

  useEffect(() => {
    let score = 0;
    if (!password) {
      setStrength(0);
      return;
    }
    
    if (password.length > 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    setStrength(score);
  }, [password]);

  const getColor = () => {
    if (strength === 0) return '#E5E7EB'; // Default gray
    if (strength === 1) return '#EF4444'; // Red - Weak
    if (strength === 2) return '#F59E0B'; // Orange - Fair
    if (strength === 3) return '#10B981'; // Emerald - Good
    if (strength === 4) return '#4F46E5'; // Indigo - Strong
    return '#E5E7EB';
  };

  const getLabel = () => {
    if (strength === 0) return '';
    if (strength === 1) return 'Weak';
    if (strength === 2) return 'Fair';
    if (strength === 3) return 'Good';
    if (strength === 4) return 'Strong';
    return '';
  };

  return (
    <div className="mt-2">
      <div className="d-flex justify-content-between align-items-center mb-1">
        <small className="text-muted" style={{ fontSize: '0.75rem' }}>Password Strength</small>
        <small style={{ color: getColor(), fontWeight: '600', fontSize: '0.75rem' }}>{getLabel()}</small>
      </div>
      <div className="d-flex gap-1" style={{ height: '4px' }}>
        {[1, 2, 3, 4].map((step) => (
          <motion.div 
            key={step}
            className="flex-grow-1 rounded-pill"
            initial={{ backgroundColor: '#E5E7EB' }}
            animate={{ 
              backgroundColor: strength >= step ? getColor() : '#E5E7EB'
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
};

export default PasswordStrengthMeter;
