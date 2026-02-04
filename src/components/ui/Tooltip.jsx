import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Tooltip Component
 * Provides contextual information on hover or focus
 * 
 * @param {Object} props - Tooltip properties
 * @param {React.ReactNode} props.children - Element that triggers the tooltip
 * @param {React.ReactNode} props.content - Tooltip content
 * @param {string} props.position - Tooltip position (top, bottom, left, right)
 * @param {number} props.delay - Delay before showing tooltip (ms)
 * @param {boolean} props.disabled - Disable tooltip
 * @param {string} props.className - Additional CSS classes
 */
const Tooltip = ({
  children,
  content,
  position = 'top',
  delay = 300,
  disabled = false,
  className = '',
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);
  
  // Don't render if disabled or no content
  if (disabled || !content) {
    return children;
  }
  
  // Handle mouse enter
  const handleMouseEnter = () => {
    const id = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    setTimeoutId(id);
  };
  
  // Handle mouse leave
  const handleMouseLeave = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
    setIsVisible(false);
  };
  
  // Position classes
  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  };
  
  // Arrow classes
  const arrowClasses = {
    top: 'top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900',
    bottom: 'bottom-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-b-gray-900',
    left: 'left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900',
    right: 'right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-900',
  };
  
  // Animation variants
  const tooltipVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: position === 'top' ? 10 : position === 'bottom' ? -10 : 0,
      x: position === 'left' ? 10 : position === 'right' ? -10 : 0,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      x: 0,
    },
  };
  
  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
      {...props}
    >
      {children}
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={`absolute z-50 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap ${positionClasses[position]} ${className}`}
            variants={tooltipVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.15 }}
          >
            {content}
            {/* Arrow */}
            <div className={`absolute ${arrowClasses[position]}`}></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Info Tooltip Component
 * Specialized tooltip with info icon trigger
 */
export const InfoTooltip = ({ content, className = '', ...props }) => {
  return (
    <Tooltip content={content} {...props}>
      <button
        type="button"
        className={`inline-flex items-center justify-center w-4 h-4 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 transition-colors ${className}`}
        aria-label="More information"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </Tooltip>
  );
};

/**
 * Help Tooltip Component
 * For form field help text
 */
export const HelpTooltip = ({ content, className = '', ...props }) => {
  return (
    <Tooltip content={content} position="right" {...props}>
      <button
        type="button"
        className={`inline-flex items-center justify-center w-5 h-5 text-gray-400 hover:text-primary-600 focus:outline-none focus:text-primary-600 transition-colors ${className}`}
        aria-label="Help"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </button>
    </Tooltip>
  );
};

export default Tooltip;