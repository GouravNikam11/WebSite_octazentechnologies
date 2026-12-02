import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, className = '' }) => {
  const widthClass = {
    sm: 'w-[120px] sm:w-[140px]',
    md: 'w-[130px] sm:w-[160px] md:w-[220px] lg:w-[240px]',
    lg: 'w-[160px] sm:w-[200px] md:w-[260px] lg:w-[280px]',
  }[size];

  return (
    <div className={`flex items-center justify-start ${className}`}>
      <motion.div whileHover={{ scale: 1.03 }} className="relative leading-none">
        <img
          src="./octazen-logo.png?v=13"
          alt="Octazen Technologies"
          className={`h-auto object-contain object-left ${widthClass}`}
        />
      </motion.div>
    </div>
  );
};

export default Logo;
