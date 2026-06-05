import React from 'react';
import { motion } from 'framer-motion';

const Bubble = ({ size, color, delay, duration, initialX }) => (
  <motion.div
    initial={{ x: initialX, y: '110vh', opacity: 0, scale: 0.8 }}
    animate={{ 
      y: ['110vh', '-30vh'], 
      x: [initialX, `calc(${initialX} + 10vw)`, `calc(${initialX} - 10vw)`, initialX],
      opacity: [0, 0.8, 0.8, 0],
      scale: 1 
    }}
    transition={{
      y: { duration: duration, repeat: Infinity, ease: "linear", delay },
      x: { duration: duration * 1.5, repeat: Infinity, ease: "easeInOut", delay },
      opacity: { duration: duration, repeat: Infinity, ease: "easeInOut", delay },
      scale: { duration: 1.5, delay, type: 'spring' }
    }}
    style={{
      position: 'fixed',
      width: size,
      height: size,
      borderRadius: '50%',
      background: `radial-gradient(circle at 30% 30%, ${color} 0%, rgba(255,255,255,0.1) 70%, transparent 100%)`,
      boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.1), inset 10px 10px 20px rgba(255,255,255,0.6), 0 15px 35px rgba(0,0,0,0.15)`,
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      zIndex: -1,
      pointerEvents: 'none'
    }}
  />
);

const BubbleBackground = () => (
  <>
    <Bubble size={150} color="rgba(79, 70, 229, 0.4)" delay={0} duration={12} initialX="-5vw" />
    <Bubble size={120} color="rgba(236, 72, 153, 0.35)" delay={2} duration={15} initialX="80vw" />
    <Bubble size={200} color="rgba(16, 185, 129, 0.2)" delay={5} duration={18} initialX="40vw" />
    <Bubble size={100} color="rgba(245, 158, 11, 0.3)" delay={1} duration={14} initialX="15vw" />
    <Bubble size={160} color="rgba(59, 130, 246, 0.35)" delay={4} duration={16} initialX="75vw" />
    <Bubble size={130} color="rgba(139, 92, 246, 0.3)" delay={3} duration={13} initialX="50vw" />
    <Bubble size={90} color="rgba(239, 68, 68, 0.3)" delay={6} duration={11} initialX="85vw" />
    <Bubble size={140} color="rgba(20, 184, 166, 0.25)" delay={1.5} duration={17} initialX="10vw" />
  </>
);

export default BubbleBackground;
