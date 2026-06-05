import React from 'react';
import { motion } from 'framer-motion';

const AuthBackground2D = () => {
  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        zIndex: -1, 
        backgroundColor: '#FDFBF7', // Premium Cream Color
        overflow: 'hidden' 
      }}
    >
      {/* Soft abstract floating shape 1 */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          rotate: [0, 90, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-5%',
          width: '60vw',
          height: '60vw',
          borderRadius: '45% 55% 70% 30% / 30% 30% 70% 70%',
          background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.15) 0%, rgba(245, 158, 11, 0.05) 100%)',
          filter: 'blur(60px)'
        }}
      />

      {/* Soft abstract floating shape 2 */}
      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 80, 0],
          rotate: [0, -90, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-10%',
          width: '55vw',
          height: '55vw',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(124, 58, 237, 0.03) 100%)',
          filter: 'blur(80px)'
        }}
      />

      {/* Subtle floating circles */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '20%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          border: '1px solid rgba(217, 119, 6, 0.2)',
          background: 'transparent'
        }}
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        style={{
          position: 'absolute',
          bottom: '30%',
          left: '15%',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          border: '1px solid rgba(79, 70, 229, 0.2)',
          background: 'transparent'
        }}
      />

      {/* Noise texture overlay for a premium matte paper feel */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.25,
          background: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};

export default AuthBackground2D;
