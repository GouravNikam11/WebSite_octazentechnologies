import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface TaglineProps {
  className?: string;
}

const Tagline: React.FC<TaglineProps> = ({ className = '' }) => {
  return (
    <motion.div
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 border ${className}`}
      style={{
        background: 'rgba(10, 17, 32, 0.85)',
        borderColor: 'rgba(42, 178, 242, 0.35)',
        color: '#7dd3fc',
      }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03, borderColor: 'rgba(42, 178, 242, 0.65)' }}
    >
      <motion.span
        animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-flex"
      >
        <Sparkles size={14} className="shrink-0" strokeWidth={2} />
      </motion.span>
      <span className="text-sm md:text-base font-medium tracking-wide whitespace-nowrap">
        Innovate. Elevate. Succeed.
      </span>
    </motion.div>
  );
};

export default Tagline;
