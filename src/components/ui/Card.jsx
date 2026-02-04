import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card Component
 * Provides consistent styling and optional hover effects
 * 
 * @param {Object} props - Card properties
 * @param {React.ReactNode} props.children - Card content
 * @param {boolean} props.hover - Enable hover effects
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onClick - Click handler (makes card clickable)
 * @param {string} props.padding - Padding size (sm, md, lg, none)
 */
const Card = ({
  children,
  hover = false,
  className = '',
  onClick,
  padding = 'md',
  ...props
}) => {
  // Base card classes
  const baseClasses = 'bg-white rounded-xl shadow-soft border border-gray-100';
  
  // Padding classes
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  
  // Hover classes
  const hoverClasses = hover || onClick 
    ? 'transition-all duration-300 hover:shadow-medium hover:-translate-y-1 cursor-pointer' 
    : '';
  
  // Combine all classes
  const cardClasses = `${baseClasses} ${paddingClasses[padding]} ${hoverClasses} ${className}`;
  
  // Animation variants
  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    hover: hover || onClick ? { y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' } : {},
  };
  
  return (
    <motion.div
      className={cardClasses}
      onClick={onClick}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Card Header Component
 * For consistent card header styling
 */
export const CardHeader = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>
    {children}
  </div>
);

/**
 * Card Title Component
 * For consistent card title styling
 */
export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
);

/**
 * Card Description Component
 * For consistent card description styling
 */
export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-sm text-gray-600 ${className}`}>
    {children}
  </p>
);

/**
 * Card Content Component
 * For main card content area
 */
export const CardContent = ({ children, className = '' }) => (
  <div className={`${className}`}>
    {children}
  </div>
);

/**
 * Card Footer Component
 * For card footer/actions area
 */
export const CardFooter = ({ children, className = '' }) => (
  <div className={`mt-4 pt-4 border-t border-gray-100 ${className}`}>
    {children}
  </div>
);

export default Card;