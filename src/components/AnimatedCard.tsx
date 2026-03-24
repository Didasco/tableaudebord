import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ 
  children, 
  className = '', 
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3, 
        delay: delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      className={`bg-white rounded-2xl border border-slate-100 shadow-sm ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
