import React from 'react';

/**
 * Container Component
 * Responsive container wrapper with consistent padding and max-width
 * 
 * @param {Object} props - Container properties
 * @param {React.ReactNode} props.children - Container content
 * @param {string} props.size - Container size (sm, md, lg, xl, full)
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.centerContent - Center content vertically
 */
const Container = ({
  children,
  size = 'lg',
  className = '',
  centerContent = false,
  ...props
}) => {
  // Size classes for different container widths
  const sizeClasses = {
    sm: 'max-w-2xl',      // ~672px
    md: 'max-w-4xl',      // ~896px  
    lg: 'max-w-6xl',      // ~1152px
    xl: 'max-w-7xl',      // ~1280px
    full: 'max-w-full',   // Full width
  };
  
  // Base container classes
  const baseClasses = 'mx-auto px-4 sm:px-6 lg:px-8';
  
  // Center content classes
  const centerClasses = centerContent 
    ? 'min-h-screen flex items-center justify-center' 
    : '';
  
  // Combine all classes
  const containerClasses = `${baseClasses} ${sizeClasses[size]} ${centerClasses} ${className}`;
  
  return (
    <div className={containerClasses} {...props}>
      {children}
    </div>
  );
};

/**
 * Section Container Component
 * Container with section-specific styling and spacing
 */
export const SectionContainer = ({
  children,
  size = 'lg',
  className = '',
  background = 'default',
  padding = 'default',
  ...props
}) => {
  // Background variants
  const backgroundClasses = {
    default: 'bg-white',
    gray: 'bg-gray-50',
    primary: 'bg-gradient-primary text-white',
    dark: 'bg-gray-900 text-white',
  };
  
  // Padding variants
  const paddingClasses = {
    none: '',
    sm: 'py-8',
    default: 'py-12 md:py-16',
    lg: 'py-16 md:py-20',
    xl: 'py-20 md:py-24',
  };
  
  return (
    <section 
      className={`${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`}
      {...props}
    >
      <Container size={size}>
        {children}
      </Container>
    </section>
  );
};

/**
 * Grid Container Component
 * Container with CSS Grid layout
 */
export const GridContainer = ({
  children,
  cols = 1,
  gap = 6,
  className = '',
  ...props
}) => {
  // Grid column classes
  const colClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  };
  
  // Gap classes
  const gapClasses = {
    2: 'gap-2',
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
    12: 'gap-12',
  };
  
  return (
    <div 
      className={`grid ${colClasses[cols]} ${gapClasses[gap]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Flex Container Component
 * Container with Flexbox layout
 */
export const FlexContainer = ({
  children,
  direction = 'row',
  align = 'start',
  justify = 'start',
  wrap = false,
  gap = 4,
  className = '',
  ...props
}) => {
  // Direction classes
  const directionClasses = {
    row: 'flex-row',
    col: 'flex-col',
    'row-reverse': 'flex-row-reverse',
    'col-reverse': 'flex-col-reverse',
  };
  
  // Align classes
  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
    baseline: 'items-baseline',
  };
  
  // Justify classes
  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };
  
  // Gap classes
  const gapClasses = {
    1: 'gap-1',
    2: 'gap-2',
    3: 'gap-3',
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
  };
  
  // Wrap class
  const wrapClass = wrap ? 'flex-wrap' : '';
  
  return (
    <div 
      className={`flex ${directionClasses[direction]} ${alignClasses[align]} ${justifyClasses[justify]} ${wrapClass} ${gapClasses[gap]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Content Container Component
 * Container optimized for readable content
 */
export const ContentContainer = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div 
      className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      <div className="prose prose-lg max-w-none">
        {children}
      </div>
    </div>
  );
};

export default Container;