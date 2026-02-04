import React from 'react';
import { motion } from 'framer-motion';

/**
 * Badge Component
 * For displaying skills, tags, status indicators, etc.
 * 
 * @param {Object} props - Badge properties
 * @param {React.ReactNode} props.children - Badge content
 * @param {string} props.variant - Badge color variant
 * @param {string} props.size - Badge size
 * @param {React.ReactNode} props.icon - Optional icon
 * @param {boolean} props.removable - Show remove button
 * @param {Function} props.onRemove - Remove handler
 * @param {string} props.className - Additional CSS classes
 */
const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  icon,
  removable = false,
  onRemove,
  className = '',
  ...props
}) => {
  // Base badge classes
  const baseClasses = 'inline-flex items-center font-medium rounded-full transition-all duration-200';
  
  // Variant styles
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
    primary: 'bg-primary-100 text-primary-800 hover:bg-primary-200',
    secondary: 'bg-secondary-100 text-secondary-800 hover:bg-secondary-200',
    success: 'bg-green-100 text-green-800 hover:bg-green-200',
    warning: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
    danger: 'bg-red-100 text-red-800 hover:bg-red-200',
    info: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    
    // Outline variants
    'outline-primary': 'border border-primary-300 text-primary-700 hover:bg-primary-50',
    'outline-success': 'border border-green-300 text-green-700 hover:bg-green-50',
    'outline-warning': 'border border-yellow-300 text-yellow-700 hover:bg-yellow-50',
    'outline-danger': 'border border-red-300 text-red-700 hover:bg-red-50',
  };
  
  // Size styles
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-sm',
  };
  
  // Combine all classes
  const badgeClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  // Remove button component
  const RemoveButton = () => (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onRemove && onRemove();
      }}
      className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-black hover:bg-opacity-10 focus:outline-none focus:bg-black focus:bg-opacity-10 transition-colors"
      aria-label="Remove"
    >
      <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
  
  return (
    <motion.span
      className={badgeClasses}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {icon && <span className="mr-1">{icon}</span>}
      {children}
      {removable && <RemoveButton />}
    </motion.span>
  );
};

/**
 * Skill Badge Component
 * Specialized badge for displaying skills with priority indicators
 */
export const SkillBadge = ({ 
  skill, 
  priority = 'normal', 
  demand = 'medium',
  learningTime,
  className = '',
  ...props 
}) => {
  // Priority-based variants
  const priorityVariants = {
    critical: 'danger',
    important: 'warning',
    normal: 'primary',
    'nice-to-have': 'default',
  };
  
  // Demand indicators
  const demandIcons = {
    high: '🔥',
    medium: '⭐',
    low: '💡',
  };
  
  return (
    <div className="relative group">
      <Badge
        variant={priorityVariants[priority]}
        className={`${className}`}
        {...props}
      >
        {demandIcons[demand] && (
          <span className="mr-1" title={`${demand} demand`}>
            {demandIcons[demand]}
          </span>
        )}
        {skill}
      </Badge>
      
      {/* Tooltip for additional info */}
      {(learningTime || priority !== 'normal') && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
          {priority !== 'normal' && (
            <div className="capitalize">{priority} priority</div>
          )}
          {learningTime && (
            <div>Learn in: {learningTime}</div>
          )}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  );
};

/**
 * Score Badge Component
 * For displaying scores with color coding
 */
export const ScoreBadge = ({ score, maxScore = 100, className = '', ...props }) => {
  // Calculate percentage
  const percentage = (score / maxScore) * 100;
  
  // Determine variant based on score
  let variant = 'danger';
  if (percentage >= 80) variant = 'success';
  else if (percentage >= 60) variant = 'warning';
  else if (percentage >= 40) variant = 'info';
  
  return (
    <Badge variant={variant} className={className} {...props}>
      {score}/{maxScore}
    </Badge>
  );
};

export default Badge;